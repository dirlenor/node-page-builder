import NodeRenderer from '@/components/NodeRenderer';
import { demoPageNodes } from '@/pageConfigs/demoPage';

export default function Home() {
  return (
    <div className="min-h-screen">
      {demoPageNodes.map((node) => (
        <NodeRenderer key={node.id} node={node} />
      ))}
    </div>
  );
}
