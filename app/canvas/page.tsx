'use client';

import { useState, useEffect, useRef } from 'react';
import { demoPageNodes } from '@/pageConfigs/demoPage';
import { PageNode } from '@/types/nodes';
import NodeRenderer from '@/components/NodeRenderer';
import CanvasHeader from '@/components/canvas/CanvasHeader';
import LayerCard from '@/components/canvas/LayerCard';
import PropertiesPanel from '@/components/canvas/PropertiesPanel';

export default function CanvasPage() {
    const [nodes, setNodes] = useState<PageNode[]>(demoPageNodes);
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
        nodes[0]?.id ?? null
    );
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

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

    return (
        <div className="flex h-screen flex-col bg-zinc-950">
            <CanvasHeader />

            {/* Main Layout */}
            <div className="flex flex-1 overflow-hidden">
                {/* LEFT - Layers */}
                <aside className="flex w-80 flex-col border-r border-zinc-800/50 bg-zinc-900/30">
                    {/* Layers List */}
                    <div className="flex-1 overflow-y-auto px-6 py-6">
                        <div className="mb-6 text-xs font-medium uppercase tracking-wider text-zinc-100">
                            Layers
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
                                />
                            ))}
                        </div>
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
                        customTemplates={customTemplates}
                    />
                </div>
            </div>
        </div>
    );
}
