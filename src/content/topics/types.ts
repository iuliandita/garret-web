export type TopicId = 'features' | 'plan' | 'editor' | 'publish';
export type PageId = TopicId | 'faq' | 'downloads' | 'guide' | 'about';

export interface TopicLink { page: PageId; hash?: string; label: string }
export interface TopicSection {
  id: string;
  title: string;
  text: readonly string[];
  points?: readonly { title: string; description: string }[];
  steps?: readonly string[];
  shot?: { src: string; alt: string; caption: string };
  link?: TopicLink;
}
export interface Topic {
  /** Short name for menus and links. */
  label: string;
  /** Search result title, without the site name. */
  documentTitle: string;
  /** Meta description. */
  description: string;
  title: string;
  intro: string;
  /** One sentence for links from other pages. */
  teaser: string;
  sections: readonly TopicSection[];
}
export interface Question { id: string; question: string; answer: readonly string[]; link?: TopicLink }
export interface Faq {
  label: string;
  documentTitle: string;
  description: string;
  title: string;
  intro: string;
  groups: readonly { id: string; title: string; questions: readonly Question[] }[];
}
export interface TopicCopy {
  contents: string;
  more: string;
  topics: Record<TopicId, Topic>;
  faq: Faq;
  home: {
    documentTitle: string;
    description: string;
    kinds: { title: string; intro: string; items: readonly { title: string; description: string }[] };
    deeper: { title: string; intro: string };
    questions: { title: string; all: string; ids: readonly string[] };
    allFeatures: string;
  };
}
