import { PageNode } from '@/types/nodes';

interface LayerCardProps {
    node: PageNode;
    index: number;
    isActive: boolean;
    isDragged: boolean;
    onDragStart: (index: number) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (index: number) => void;
    onClick: () => void;
}

export default function LayerCard({
    node,
    index,
    isActive,
    isDragged,
    onDragStart,
    onDragOver,
    onDrop,
    onClick,
}: LayerCardProps) {
    return (
        <div
            draggable
            onDragStart={() => onDragStart(index)}
            onDragOver={onDragOver}
            onDrop={() => onDrop(index)}
            onClick={onClick}
            className={`group cursor-move rounded-lg px-4 py-3 transition-all duration-300 ${isActive
                    ? 'scale-105 shadow-lg shadow-[#73FF00]/20'
                    : 'animated-border hover:bg-zinc-800/40'
                } ${isDragged ? 'opacity-40' : ''}`}
            style={{
                backgroundColor: isActive ? '#73FF00' : 'transparent',
                color: isActive ? '#000000' : '#ffffff',
            }}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span
                        className="text-xs"
                        style={{
                            color: isActive ? '#000000' : '#ffffff',
                        }}
                    >
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                        <div className="text-sm font-medium capitalize">{node.type}</div>
                        <div
                            className="mt-0.5 text-xs"
                            style={{
                                color: isActive ? '#000000' : '#ffffff',
                            }}
                        >
                            {node.templateId}
                        </div>
                    </div>
                </div>
                {node.overrides && Object.keys(node.overrides).length > 0 && (
                    <div
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                            backgroundColor: isActive ? '#000000' : '#f59e0b99',
                        }}
                    ></div>
                )}
            </div>
        </div>
    );
}
