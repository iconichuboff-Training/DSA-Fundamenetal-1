/**
 * Modular Plug-and-Play Topic Registry
 *
 * To add a new lesson, drop a topic file in /src/topics/ and add it to TOPICS below.
 * Both the Tutor Remote dropdown and Student Live View pick it up automatically.
 */
import javaBasics from './javaBasics.js';
import controlTwoSum from './controlTwoSum.js';
import arraysIndex from './arraysIndex.js';
import practiceSum from './practiceSum.js';
import practiceSwap from './practiceSwap.js';
import stringFunctions from './stringFunctions.js';
import timeComplexity from './timeComplexity.js';
import searchLinear from './searchLinear.js';
import searchBinary from './searchBinary.js';
import sortBubble from './sortBubble.js';
import sortSelection from './sortSelection.js';
import sortInsertion from './sortInsertion.js';
import sortMerge from './sortMerge.js';
import sortQuick from './sortQuick.js';

export const TOPICS = [
  javaBasics,
  controlTwoSum,
  arraysIndex,
  practiceSum,
  practiceSwap,
  stringFunctions,
  timeComplexity,
  searchLinear,
  searchBinary,
  sortBubble,
  sortSelection,
  sortInsertion,
  sortMerge,
  sortQuick,
];

export const DEFAULT_TOPIC_ID = TOPICS[0].id;

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export function getTopicById(id) {
  return TOPIC_MAP[id] || TOPICS[0];
}

export function getGroupedTopics() {
  const groups = [];
  const map = new Map();
  for (const topic of TOPICS) {
    if (!map.has(topic.group)) {
      const bucket = { name: topic.group, topics: [] };
      map.set(topic.group, bucket);
      groups.push(bucket);
    }
    map.get(topic.group).topics.push(topic);
  }
  return groups;
}
