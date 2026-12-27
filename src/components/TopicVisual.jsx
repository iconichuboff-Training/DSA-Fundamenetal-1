import JavaBasicsVisual from './visuals/JavaBasicsVisual.jsx';
import TwoSumVisual from './visuals/TwoSumVisual.jsx';
import ArrayIndexVisual from './visuals/ArrayIndexVisual.jsx';
import PracticeSumVisual from './visuals/PracticeSumVisual.jsx';
import PracticeSwapVisual from './visuals/PracticeSwapVisual.jsx';
import StringFunctionsVisual from './visuals/StringFunctionsVisual.jsx';
import BigOGraphVisual from './visuals/BigOGraphVisual.jsx';
import SearchVisual from './visuals/SearchVisual.jsx';
import SortBarsVisual from './visuals/SortBarsVisual.jsx';
import MergeSortVisual from './visuals/MergeSortVisual.jsx';

const VISUAL_MAP = {
  'java-basics': JavaBasicsVisual,
  'two-sum': TwoSumVisual,
  'arrays-index': ArrayIndexVisual,
  'practice-sum': PracticeSumVisual,
  'practice-swap': PracticeSwapVisual,
  'string-functions': StringFunctionsVisual,
  'big-o': BigOGraphVisual,
  search: SearchVisual,
  'sort-bars': SortBarsVisual,
  'merge-sort': MergeSortVisual,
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
