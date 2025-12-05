import NodeRenderer from '@/components/NodeRenderer';
import { demoPageNodes } from '@/pageConfigs/demoPage';

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <a
        href="/canvas"
        className="fixed top-4 right-4 z-50 rounded-full bg-black/50 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/70"
      >
        Close
      </a>
      {demoPageNodes.map((node) => (
        <NodeRenderer key={node.id} node={node} />
      ))}
    </div>
  );
}
