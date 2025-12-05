import Image from 'next/image';
import Link from 'next/link';

export default function CanvasHeader() {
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
            <Link
                href="/"
                className="text-sm text-zinc-100 transition-colors hover:text-white"
            >
                Preview →
            </Link>
        </header>
    );
}
