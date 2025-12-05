import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { PageNode } from '@/types/nodes';

interface LoadProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLoadProject: (nodes: PageNode[]) => void;
}

interface Project {
    id: string;
    name: string;
    nodes: PageNode[];
    updated_at: string;
}

// Generate a deterministic gradient based on the project ID string
const getGradient = (id: string) => {
    const colors = [
        'from-pink-500 to-rose-500',
        'from-purple-500 to-indigo-500',
        'from-blue-500 to-cyan-500',
        'from-emerald-500 to-teal-500',
        'from-orange-500 to-amber-500',
        'from-fuchsia-500 to-violet-500',
    ];
    // Simple hash function
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
        hash = id.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
};

export default function LoadProjectModal({ isOpen, onClose, onLoadProject }: LoadProjectModalProps) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            fetchProjects();
        }
    }, [isOpen]);

    const fetchProjects = async () => {
        setIsLoading(true);
        try {
            const { data, error } = await supabase
                .from('pages')
                .select('*')
                .order('updated_at', { ascending: false });

            if (error) throw error;

            if (data) {
                setProjects(data as Project[]);
            }
        } catch (error) {
            console.error('Error fetching projects:', error);
            alert('Failed to load projects.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelectProject = (project: Project) => {
        onLoadProject(project.nodes);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-4xl rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl flex flex-col max-h-[80vh]">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
                    <h2 className="text-xl font-light text-zinc-100">Load Project</h2>
                    <button
                        onClick={onClose}
                        className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {isLoading ? (
                        <div className="flex h-40 items-center justify-center text-zinc-500">
                            Loading projects...
                        </div>
                    ) : projects.length === 0 ? (
                        <div className="flex h-40 items-center justify-center text-zinc-500">
                            No saved projects found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {projects.map((project) => (
                                <button
                                    key={project.id}
                                    onClick={() => handleSelectProject(project)}
                                    className="group relative flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 text-left transition-all hover:border-zinc-700 hover:ring-2 hover:ring-zinc-700 hover:ring-offset-2 hover:ring-offset-zinc-950"
                                >
                                    {/* Cover Image (Gradient) */}
                                    <div className={`h-32 w-full bg-gradient-to-br ${getGradient(project.id)} opacity-80 transition-opacity group-hover:opacity-100`} />

                                    {/* Info */}
                                    <div className="p-4">
                                        <h3 className="font-medium text-zinc-200 group-hover:text-white truncate">
                                            {project.name || 'Untitled Project'}
                                        </h3>
                                        <p className="mt-1 text-xs text-zinc-500">
                                            Last updated: {new Date(project.updated_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
