/**
 * Modular Plug-and-Play Topic Registry
 *
 * To add a new lesson, drop a topic file in /src/topics/ and add it to TOPICS below.
 * Both the Tutor Remote dropdown and Student Live View pick it up automatically.
 */
import linkedList from './linkedList.js';
import stackQueue from './stackQueue.js';
import tree from './tree.js';
import dynamicProgramming from './dynamicProgramming.js';
import practiceCoinChange from './practiceCoinChange.js';

export const TOPICS = [
  linkedList,
  stackQueue,
  tree,
  dynamicProgramming,
  practiceCoinChange,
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
