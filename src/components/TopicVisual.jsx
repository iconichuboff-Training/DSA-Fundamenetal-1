import LinkedListVisual from './visuals/LinkedListVisual.jsx';
import StackQueueVisual from './visuals/StackQueueVisual.jsx';
import TreeVisual from './visuals/TreeVisual.jsx';
import DpTableVisual from './visuals/DpTableVisual.jsx';
import CoinChangeVisual from './visuals/CoinChangeVisual.jsx';

const VISUAL_MAP = {
  'linked-list': LinkedListVisual,
  'stack-queue': StackQueueVisual,
  tree: TreeVisual,
  'dp-table': DpTableVisual,
  'coin-change': CoinChangeVisual,
};

export default function TopicVisual({ topic, step }) {
  const Component = VISUAL_MAP[topic?.visualType];
  if (!Component || !step) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
      <Component state={step.state} topic={topic} />
    </div>
  );
}
