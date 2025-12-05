'use client';

import { useState, useEffect, useRef } from 'react';
import { demoPageNodes } from '@/pageConfigs/demoPage';
import { PageNode, NodeType } from '@/types/nodes';
import NodeRenderer from '@/components/NodeRenderer';
import CanvasHeader from '@/components/canvas/CanvasHeader';
import LayerCard from '@/components/canvas/LayerCard';
import PropertiesPanel from '@/components/canvas/PropertiesPanel';

import { supabase } from '@/lib/supabase';

import LoadProjectModal from '@/components/canvas/LoadProjectModal';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import InputDialog from '@/components/ui/InputDialog';

export default function CanvasPage() {
    const [nodes, setNodes] = useState<PageNode[]>(demoPageNodes);
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
        nodes[0]?.id ?? null
    );
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);

    // Dialog States
    const [isNewCanvasDialogOpen, setIsNewCanvasDialogOpen] = useState(false);
    const [deleteNodeId, setDeleteNodeId] = useState<string | null>(null);
    const [addNodeType, setAddNodeType] = useState<NodeType | null>(null);

    // Refs for scrolling
    const previewContainerRef = useRef<HTMLDivElement>(null);
    const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

    const selectedNode = nodes.find((n) => n.id === selectedNodeId);

    // Auto-scroll to selected section in preview
    useEffect(() => {
        if (selectedNodeId && sectionRefs.current[selectedNodeId] && previewContainerRef.current) {
            const sectionElement = sectionRefs.current[selectedNodeId];
            const container = previewContainerRef.current;

            if (sectionElement) {
                const containerTop = container.scrollTop;
                const containerHeight = container.clientHeight;
                const sectionTop = sectionElement.offsetTop - container.offsetTop;
                const sectionHeight = sectionElement.clientHeight;

                // Calculate scroll position to center the section
                const scrollTo = sectionTop - (containerHeight / 2) + (sectionHeight / 2);

                container.scrollTo({
                    top: scrollTo,
                    behavior: 'smooth'
                });
            }
        }
    }, [selectedNodeId]);

    // Drag and drop handlers
    const handleDragStart = (index: number) => {
        setDraggedIndex(index);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (dropIndex: number) => {
        if (draggedIndex === null || draggedIndex === dropIndex) return;

        const newNodes = [...nodes];
        const [draggedNode] = newNodes.splice(draggedIndex, 1);
        newNodes.splice(dropIndex, 0, draggedNode);

        setNodes(newNodes);
        setDraggedIndex(null);
    };

    const [customTemplates, setCustomTemplates] = useState<Record<string, any[]>>({});

    // Save current node configuration as a new template
    const handleSaveTemplate = (node: PageNode) => {
        // This function is a placeholder. `getTemplateIdsForType` is not defined in the provided context.
        // const baseTemplateIds = getTemplateIdsForType(node.type);
        // Find the base template to get its default props
        // Note: In a real app, we'd need a more robust way to look up the base template object
        // For now, we'll just use the current overrides as the base for the new template
        // or ideally, we should merge them.

        // Simple ID generation
        const newTemplateId = `${node.type}.custom.${Date.now()}`;
        const newTemplate = {
            id: newTemplateId,
            name: `Custom ${node.type} ${Object.keys(customTemplates[node.type] || {}).length + 1}`,
            description: 'Saved custom template',
            props: {
                // We would ideally merge base props here, but for now we'll rely on the fact
                // that the new template will be applied with these "props" as the base.
                // If we want to "bake in" the overrides, we should store them here.
                ...node.overrides,
                variant: node.overrides?.variant || 'default', // Ensure variant is captured
            },
        };

        setCustomTemplates(prev => ({
            ...prev,
            [node.type]: [...(prev[node.type] || []), newTemplate]
        }));
    };

    // This function is a placeholder. `updateNode` is not defined in the provided context.
    const updateNode = (nodeId: string, newProps: Record<string, any>) => {
        setNodes(prevNodes =>
            prevNodes.map(node =>
                node.id === nodeId
                    ? { ...node, overrides: { ...node.overrides, ...newProps } }
                    : node
            )
        );
    };

    // Handle AI Generation
    const handleAIGenerate = async (nodeId: string, prompt: string) => {
        const node = nodes.find(n => n.id === nodeId);
        if (!node) return;

        try {
            const response = await fetch('/api/ai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nodeType: node.type,
                    currentProps: node.overrides,
                    userPrompt: prompt
                })
            });

            if (!response.ok) throw new Error('Generation failed');

            const data = await response.json();

            // Update node with generated props
            updateNode(nodeId, data);

        } catch (error) {
            console.error('AI Generation error:', error);
            alert('Failed to generate design. Please try again.');
        }
    };

    // Handle Save Page to Supabase
    const handleSavePage = async () => {
        setIsSaving(true);
        try {
            // For this prototype, we'll use a fixed ID or name
            // In a real app, this would be dynamic based on the current page ID
            const { error } = await supabase
                .from('pages')
                .upsert({
                    name: 'Demo Page',
                    nodes: nodes,
                    updated_at: new Date().toISOString()
                }, { onConflict: 'name' }); // Upsert based on name for now to keep it simple

            if (error) throw error;

            alert('Page saved successfully!');
        } catch (error) {
            console.error('Save error:', error);
            alert('Failed to save page. Please check if you have run the SQL schema in Supabase.');
        } finally {
            setIsSaving(false);
        }
    };

    // Handle Load Project
    const handleLoadProject = (loadedNodes: PageNode[]) => {
        setNodes(loadedNodes);
        if (loadedNodes.length > 0) {
            setSelectedNodeId(loadedNodes[0].id);
        } else {
            setSelectedNodeId(null);
        }
        setIsLoadModalOpen(false); // Close modal after loading
    };

    // Handle New Canvas
    const handleNewCanvas = () => {
        setIsNewCanvasDialogOpen(true);
    };

    const confirmNewCanvas = () => {
        setNodes([]);
        setSelectedNodeId(null);
        setIsNewCanvasDialogOpen(false);
    };

    // Handle Add Node
    const handleAddNodeClick = (type: NodeType) => {
        setAddNodeType(type);
    };

    const confirmAddNode = (name: string) => {
        if (!addNodeType) return;

        const type = addNodeType;
        // Determine default template ID based on type
        let defaultTemplateId = 'default';
        switch (type) {
            case 'hero':
                defaultTemplateId = 'hero.masterpiece';
                break;
            case 'features':
                defaultTemplateId = 'features.default';
                break;
            case 'pricing':
                defaultTemplateId = 'pricing.default';
                break;
            case 'testimonials':
                defaultTemplateId = 'testimonials.default';
                break;
        }

        const newNode: PageNode = {
            id: `node-${Date.now()}`,
            type,
            name: name,
            templateId: defaultTemplateId,
            overrides: {},
        };

        setNodes(prev => [...prev, newNode]);
        setSelectedNodeId(newNode.id);
        setAddNodeType(null);

        // Scroll to bottom after adding
        setTimeout(() => {
            if (previewContainerRef.current) {
                previewContainerRef.current.scrollTop = previewContainerRef.current.scrollHeight;
            }
        }, 100);
    };

    // Handle Delete Node
    const handleDeleteNodeClick = (id: string) => {
        setDeleteNodeId(id);
    };

    const confirmDeleteNode = () => {
        if (!deleteNodeId) return;

        setNodes(prev => {
            const newNodes = prev.filter(n => n.id !== deleteNodeId);
            // If deleted node was selected, select the previous one or null
            if (selectedNodeId === deleteNodeId) {
                const index = prev.findIndex(n => n.id === deleteNodeId);
                const nextNode = newNodes[Math.max(0, index - 1)];
                setSelectedNodeId(nextNode ? nextNode.id : null);
            }
            return newNodes;
        });
        setDeleteNodeId(null);
    };

    // Handle Rename Node
    const handleRenameNode = (id: string, newName: string) => {
        setNodes(prev => prev.map(n => n.id === id ? { ...n, name: newName } : n));
    };

    // Handle Trash Drop
    const handleTrashDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (draggedIndex !== null) {
            const nodeToDelete = nodes[draggedIndex];
            if (nodeToDelete) {
                setDeleteNodeId(nodeToDelete.id);
            }
            setDraggedIndex(null);
        }
    };

    return (
        <div className="flex h-screen flex-col bg-zinc-950">
            <CanvasHeader
                onSave={handleSavePage}
                onLoad={() => setIsLoadModalOpen(true)}
                onNew={handleNewCanvas}
            />

            {/* Modals */}
            <LoadProjectModal
                isOpen={isLoadModalOpen}
                onClose={() => setIsLoadModalOpen(false)}
                onLoadProject={handleLoadProject}
            />

            <ConfirmDialog
                isOpen={isNewCanvasDialogOpen}
                title="Create New Canvas?"
                message="Are you sure you want to create a new canvas? Any unsaved changes will be lost."
                onConfirm={confirmNewCanvas}
                onCancel={() => setIsNewCanvasDialogOpen(false)}
                confirmText="Create New"
                isDestructive
            />

            <ConfirmDialog
                isOpen={!!deleteNodeId}
                title="Delete Section?"
                message="Are you sure you want to delete this section? This action cannot be undone."
                onConfirm={confirmDeleteNode}
                onCancel={() => setDeleteNodeId(null)}
                confirmText="Delete"
                isDestructive
            />

            <InputDialog
                isOpen={!!addNodeType}
                title="Add New Section"
                message={`Enter a name for your new ${addNodeType} section:`}
                defaultValue={addNodeType ? `${addNodeType.charAt(0).toUpperCase() + addNodeType.slice(1)} Section` : ''}
                placeholder="Section Name"
                onConfirm={confirmAddNode}
                onCancel={() => setAddNodeType(null)}
                confirmText="Add Section"
            />

            {/* Main Layout */}
            <div className="flex flex-1 overflow-hidden">
                {/* LEFT - Layers */}
                <aside className="flex w-80 flex-col border-r border-zinc-800/50 bg-zinc-900/30">
                    {/* Layers List */}
                    <div className="flex-1 overflow-y-auto px-6 py-6">
                        <div className="mb-4 flex items-center justify-between">
                            <div className="text-xs font-medium uppercase tracking-wider text-zinc-100">
                                Layers
                            </div>
                            <button
                                onClick={() => handleAddNodeClick('hero')} // Default to hero for quick add, or make a dropdown
                                className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                                title="Add Hero Section"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                            </button>
                        </div>

                        {/* Add Section Buttons */}
                        <div className="mb-6 grid grid-cols-2 gap-2">
                            {(['hero', 'features', 'pricing', 'testimonials'] as NodeType[]).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => handleAddNodeClick(type)}
                                    className="rounded border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs font-medium capitalize text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
                                >
                                    + {type}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-2">
                            {nodes.map((node, index) => (
                                <LayerCard
                                    key={node.id}
                                    node={node}
                                    index={index}
                                    isActive={selectedNodeId === node.id}
                                    isDragged={draggedIndex === index}
                                    onDragStart={handleDragStart}
                                    onDragOver={handleDragOver}
                                    onDrop={handleDrop}
                                    onClick={() => setSelectedNodeId(node.id)}
                                    // Removed onDelete prop as requested to use Drag to Delete
                                    onRename={handleRenameNode}
                                />
                            ))}
                            {nodes.length === 0 && (
                                <div className="py-8 text-center text-sm text-zinc-600">
                                    Canvas is empty.<br />Add a section to start.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Trash Bin Drop Zone */}
                    <div
                        onDragOver={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.add('bg-red-900/20', 'border-red-500/50', 'text-red-400');
                        }}
                        onDragLeave={(e) => {
                            e.currentTarget.classList.remove('bg-red-900/20', 'border-red-500/50', 'text-red-400');
                        }}
                        onDrop={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.remove('bg-red-900/20', 'border-red-500/50', 'text-red-400');
                            handleTrashDrop(e);
                        }}
                        className="m-6 mt-0 flex h-16 items-center justify-center gap-2 rounded-lg border-2 border-dashed border-zinc-800 bg-zinc-900/50 text-sm font-medium text-zinc-500 transition-all"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                        Drag here to delete
                    </div>

                    {/* Code Preview - Minimal */}
                    {selectedNode && (
                        <div className="border-t border-zinc-800/50 bg-zinc-950/50 px-6 py-4">
                            <div className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-100">
                                Code
                            </div>
                            <div className="overflow-x-auto rounded-md bg-black/40 p-3">
                                <pre className="text-xs leading-relaxed text-zinc-400">
                                    <code>{JSON.stringify(selectedNode, null, 2)}</code>
                                </pre>
                            </div>
                        </div>
                    )}
                </aside>

                {/* CENTER + RIGHT */}
                <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
                    {/* CENTER - Preview */}
                    <main
                        ref={previewContainerRef}
                        className="flex-1 overflow-y-auto bg-zinc-950"
                    >
                        <div className="mx-auto px-8 py-8" style={{ maxWidth: '1600px' }}>
                            <div className="mb-6 flex items-baseline gap-3">
                                <div className="text-xs font-medium uppercase tracking-wider text-zinc-100">
                                    Preview
                                </div>
                                <div className="text-xs text-zinc-400">
                                    Desktop scale
                                </div>
                            </div>
                            <div className="overflow-hidden rounded-xl border border-zinc-800/50">
                                {nodes.map((node) => (
                                    <div
                                        key={node.id}
                                        ref={(el) => {
                                            sectionRefs.current[node.id] = el;
                                        }}
                                    >
                                        <NodeRenderer node={node} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </main>

                    {/* RIGHT - Properties */}
                    <PropertiesPanel
                        selectedNode={selectedNode}
                        onUpdateNode={updateNode}
                        onSaveTemplate={handleSaveTemplate}
                        onGenerate={handleAIGenerate}
                        customTemplates={customTemplates}
                    />
                </div>
            </div>
        </div>
    );
}
