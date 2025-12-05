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
    customTemplates: Record<string, SectionTemplate[]>;
}

export default function PropertiesPanel({
    selectedNode,
    onUpdateNode,
    onSaveTemplate,
    customTemplates
}: PropertiesPanelProps) {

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

        // When switching templates, we update the templateId
        // We also clear overrides to ensure the new template's defaults are used
        // unless it's a custom template which might rely on specific props being passed as overrides?
        // Actually, for custom templates, we saved the overrides AS props in the template definition.
        // So we should probably clear overrides to let the template props take over.
        // However, our system applies overrides ON TOP of template props.
        // If the custom template has "props", those are the BASE.
        // So clearing overrides is correct.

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
