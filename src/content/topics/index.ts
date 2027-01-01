import { de } from './de';
import { en } from './en';
import type { TopicId } from './types';

export type { Faq, PageId, Question, Topic, TopicId, TopicLink, TopicSection } from './types';
export const topicCopy = { en, de };
/** The three walkthroughs, in reading order. The features page lists everything. */
export const walkthroughs: readonly TopicId[] = ['plan', 'editor', 'publish'];
