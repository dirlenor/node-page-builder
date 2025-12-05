import { useState, useRef, useEffect } from 'react';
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
    onDelete?: (id: string) => void;
    onRename?: (id: string, newName: string) => void;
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
    onDelete,
    onRename,
}: LayerCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(node.name || node.type);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleRenameSubmit = () => {
        if (onRename && editName.trim()) {
            onRename(node.id, editName.trim());
        } else {
            setEditName(node.name || node.type); // Revert if empty
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleRenameSubmit();
        } else if (e.key === 'Escape') {
            setEditName(node.name || node.type);
            setIsEditing(false);
        }
    };

    return (
        <div
            draggable
            onDragStart={() => onDragStart(index)}
            onDragOver={onDragOver}
            onDrop={() => onDrop(index)}
            onClick={onClick}
            className={`group relative cursor-move rounded-lg px-4 py-3 transition-all duration-300 ${isActive
                ? 'scale-105 shadow-lg shadow-[#73FF00]/20'
                : 'animated-border hover:bg-zinc-800/40'
                } ${isDragged ? 'opacity-40' : ''}`}
            style={{
                backgroundColor: isActive ? '#73FF00' : 'transparent',
                color: isActive ? '#000000' : '#ffffff',
            }}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 overflow-hidden">
                    <span
                        className="text-xs shrink-0"
                        style={{
                            color: isActive ? '#000000' : '#ffffff',
                        }}
                    >
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                        {isEditing ? (
                            <input
                                ref={inputRef}
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                onBlur={handleRenameSubmit}
                                onKeyDown={handleKeyDown}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    e.preventDefault();
                                }}
                                onMouseDown={(e) => e.stopPropagation()}
                                draggable={false}
                                className="w-full bg-transparent text-sm font-medium focus:outline-none"
                                style={{ color: isActive ? '#000000' : '#ffffff' }}
                            />
                        ) : (
                            <div
                                className="flex items-center gap-2"
                            >
                                <div
                                    className="text-sm font-medium capitalize truncate"
                                    onDoubleClick={(e) => {
                                        e.stopPropagation();
                                        setIsEditing(true);
                                    }}
                                    title="Double click to rename"
                                >
                                    {node.name || node.type}
                                </div>
                                {/* Edit Button - Visible on group hover */}
                                {onRename && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setIsEditing(true);
                                        }}
                                        className={`opacity-0 transition-opacity hover:opacity-100 group-hover:opacity-100 ${isActive ? 'text-black/50 hover:text-black' : 'text-zinc-500 hover:text-white'}`}
                                        title="Rename"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                                        </svg>
                                    </button>
                                )}
                            </div>
                        )}
                        <div
                            className="mt-0.5 text-xs truncate opacity-70"
                            style={{
                                color: isActive ? '#000000' : '#ffffff',
                            }}
                        >
                            {node.templateId}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {node.overrides && Object.keys(node.overrides).length > 0 && (
                        <div
                            className="h-1.5 w-1.5 rounded-full shrink-0"
                            style={{
                                backgroundColor: isActive ? '#000000' : '#f59e0b99',
                            }}
                        ></div>
                    )}

                    {/* Delete Button - Only show on hover or if active */}
                    {onDelete && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                if (confirm('Are you sure you want to delete this section?')) {
                                    onDelete(node.id);
                                }
                            }}
                            className={`opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100 ${isActive ? 'text-black/50' : 'text-zinc-500'}`}
                            title="Delete section"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
