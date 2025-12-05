import { useState } from 'react';
import { PageNode, NodeType } from '@/types/nodes';
import { SectionTemplate } from '@/types/templates';
import { heroTemplates } from '@/templates/heroTemplates';
import { featuresTemplates } from '@/templates/featuresTemplates';
import { pricingTemplates } from '@/templates/pricingTemplates';
import { testimonialsTemplates } from '@/templates/testimonialsTemplates';

interface PropertiesPanelProps {
    selectedNode: PageNode | undefined;
    onUpdateNode: (nodeId: string, updates: Partial<PageNode>) => void;
    onSaveTemplate: (node: PageNode) => void;
    onGenerate: (nodeId: string, prompt: string) => Promise<void>;
    customTemplates: Record<string, SectionTemplate[]>;
}

export default function PropertiesPanel({
    selectedNode,
    onUpdateNode,
    onSaveTemplate,
    onGenerate,
    customTemplates
}: PropertiesPanelProps) {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async () => {
        if (!selectedNode || !prompt.trim()) return;

        setIsGenerating(true);
        try {
            await onGenerate(selectedNode.id, prompt);
            setPrompt(''); // Clear prompt on success
        } catch (error) {
            console.error('Generation failed:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    const getAllTemplates = (type: NodeType): SectionTemplate[] => {
        const builtIn = (() => {
            switch (type) {
                case 'hero': return heroTemplates;
                case 'features': return featuresTemplates;
                case 'pricing': return pricingTemplates;
                case 'testimonials': return testimonialsTemplates;
                default: return [];
            }
        })();

        const custom = customTemplates[type] || [];
        return [...builtIn, ...custom];
    };

    const handleTemplateSelect = (template: SectionTemplate) => {
        if (!selectedNode) return;

        onUpdateNode(selectedNode.id, {
            templateId: template.id,
            overrides: {} // Reset overrides
        });
    };

    return (
        <aside className="w-80 overflow-y-auto border-l border-zinc-800/50 bg-zinc-900/30 px-6 py-6 flex flex-col h-full">
            <div className="mb-6 text-xs font-medium uppercase tracking-wider text-zinc-100">
                Properties
            </div>

            {!selectedNode ? (
                <div className="flex h-64 items-center justify-center">
                    <p className="text-sm text-zinc-400">Select a layer</p>
                </div>
            ) : (
                <div className="space-y-8 pb-20">
                    {/* Node Info */}
                    <div>
                        <div className="text-lg font-light capitalize text-zinc-100">
                            {selectedNode.type}
                        </div>
                        <div className="mt-1 font-mono text-xs text-zinc-500">
                            {selectedNode.id}
                        </div>
                    </div>

                    {/* AI Generation */}
                    <div className="rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-4">
                        <div className="mb-3 flex items-center gap-2">
                            <span className="text-lg">✨</span>
                            <span className="text-xs font-medium uppercase tracking-wider text-zinc-100">
                                AI Generation
                            </span>
                        </div>
                        <div className="space-y-3">
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Describe the design..."
                                className="w-full h-24 rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-200 placeholder-zinc-600 focus:border-[#73FF00] focus:outline-none focus:ring-1 focus:ring-[#73FF00]"
                            />
                            <button
                                onClick={handleGenerate}
                                disabled={isGenerating || !prompt.trim()}
                                className="w-full rounded-lg bg-[#73FF00] px-4 py-2 text-sm font-medium text-black transition-all hover:bg-[#62d900] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isGenerating ? 'Generating...' : 'Generate Design'}
                            </button>
                        </div>
                    </div>

                    {/* Template Selector */}
                    <div>
                        <div className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-400">
                            Templates
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {getAllTemplates(selectedNode.type).map((template) => (
                                <button
                                    key={template.id}
                                    onClick={() => handleTemplateSelect(template)}
                                    className={`group relative flex flex-col items-start gap-2 rounded-lg border p-3 text-left transition-all hover:bg-zinc-800/50 ${selectedNode.templateId === template.id
                                        ? 'border-[#73FF00] bg-zinc-800/30'
                                        : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
                                        }`}
                                >
                                    {/* Visual Placeholder */}
                                    <div className={`h-16 w-full rounded-md border border-zinc-700/50 ${selectedNode.templateId === template.id ? 'bg-[#73FF00]/10' : 'bg-zinc-950'
                                        } flex items-center justify-center overflow-hidden`}>
                                        <div className="text-[10px] text-zinc-600 font-mono">
                                            {template.id.split('.').pop()}
                                        </div>
                                    </div>

                                    <div className="w-full">
                                        <div className={`text-xs font-medium truncate ${selectedNode.templateId === template.id ? 'text-[#73FF00]' : 'text-zinc-300'
                                            }`}>
                                            {template.name}
                                        </div>
                                    </div>

                                    {/* Active Indicator */}
                                    {selectedNode.templateId === template.id && (
                                        <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#73FF00] shadow-[0_0_8px_#73FF00]"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Save Template Action */}
                    <div className="pt-4 border-t border-zinc-800/50">
                        <button
                            onClick={() => onSaveTemplate(selectedNode)}
                            className="w-full flex items-center justify-center gap-2 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium text-zinc-200 transition-all hover:bg-zinc-700 hover:text-white active:scale-95"
                        >
                            <span className="text-lg">💾</span>
                            Save as Template
                        </button>
                        <p className="mt-2 text-[10px] text-zinc-500 text-center">
                            Save current layout for future use
                        </p>
                    </div>

                    {/* Active Overrides (Read-only view) */}
                    {selectedNode.overrides &&
                        Object.keys(selectedNode.overrides).length > 0 && (
                            <div>
                                <div className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                                    Current Overrides
                                </div>
                                <ul className="space-y-1">
                                    {Object.entries(selectedNode.overrides).map(([key, value]) => (
                                        <li key={key} className="text-xs flex justify-between">
                                            <span className="font-mono text-zinc-500 truncate max-w-[120px]">
                                                {key}
                                            </span>
                                            <span className="font-mono text-[#73FF00] truncate max-w-[100px]">
                                                ...
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                </div>
            )}
        </aside>
    );
}
