import Image from 'next/image';
import Link from 'next/link';

interface CanvasHeaderProps {
    onSave?: () => void;
    onLoad?: () => void;
    onNew?: () => void;
}

export default function CanvasHeader({ onSave, onLoad, onNew }: CanvasHeaderProps) {
    return (
        <header className="flex items-center justify-between border-b border-zinc-800/50 bg-zinc-900/50 px-8 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-6">
                <Image
                    src="/logo.png"
                    alt="БСАТ Logo"
                    width={40}
                    height={40}
                    className="rounded-lg"
                />
                <div className="flex items-baseline gap-4">
                    <h1 className="text-xl font-light tracking-tight text-zinc-100">
                        Canvas
                    </h1>
                    <span className="text-sm text-zinc-400">Drag to reorder</span>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button
                    onClick={onNew}
                    className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                >
                    New
                </button>
                <button
                    onClick={onLoad}
                    className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                >
                    Load
                </button>
                <button
                    onClick={onSave}
                    className="rounded-md bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-700 hover:text-white"
                >
                    Save
                </button>
                <Link
                    href="/preview"
                    className="text-sm text-zinc-100 transition-colors hover:text-white"
                >
                    Preview →
                </Link>
            </div>
        </header>
    );
}
