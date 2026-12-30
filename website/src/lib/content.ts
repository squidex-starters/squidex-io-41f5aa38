import 'server-only';

import { cache } from 'react';
import { getClient, REVALIDATE_SECONDS } from './squidex';

export interface Button {
    label: string;
    url: string;
    style?: string;
}

export interface Link {
    group?: string;
    label: string;
    url: string;
}

export interface Settings {
    name: string;
    logo?: string[];
    menu?: Link[];
    buttons?: Button[];
    communityLabel?: string;
    community?: { label: string; url: string; image?: string[] }[];
    footer?: Link[];
    ctaTitle?: string;
    ctaText?: string;
    ctaLabel?: string;
    ctaUrl?: string;
}

export interface Labels {
    blogTitle: string;
    blogDescription?: string;
    blogUpdated: string;
    blogNext: string;
    home: string;
    blog: string;
    previousPost: string;
    nextPost: string;
    backToBlog: string;
    share: string;
    shareX: string;
    shareLinkedIn: string;
    shareHackerNews: string;
}

export interface Testimonial {
    id: string;
    text: string;
    name: string;
    company?: string;
    companyUrl?: string;
    photo?: string[];
    logo?: string[];
}

export interface Comparison {
    id: string;
    title: string;
    slug: string;
    order?: number;
    summary: string;
    logo?: string[];
    originalUrl?: string;
    ownName?: string;
    ownPrice?: string;
    ownPoints?: string[];
    otherName?: string;
    otherPoints?: string[];
    footnote?: string;
    body?: string;
}

export type PostSection = { schemaName: 'rich-text'; text: string } | { schemaName: 'figure'; image?: string[]; alt: string };

export interface Post {
    id: string;
    title: string;
    slug: string;
    summary: string;
    published: string;
    readTime?: string;
    originalUrl?: string;
    sections?: PostSection[];
}

export interface Plan {
    id: string;
    name: string;
    order?: number;
    badge?: string;
    price: string;
    period?: string;
    yearly?: string;
    points?: string[];
    excluded?: string[];
    buttonLabel: string;
    buttonUrl: string;
    note?: string;
    noteImage?: string[];
}

export interface Faq {
    id: string;
    question: string;
    answer: string;
    order?: number;
}

export interface Card {
    image?: string[];
    title: string;
    subtitle?: string;
    text: string;
    linkLabel?: string;
    linkUrl?: string;
}

export interface TopicItem {
    image?: string[];
    badge?: string;
    title: string;
    text: string;
    linkIntro?: string;
    linkLabel?: string;
    linkUrl?: string;
    secondLabel?: string;
    secondUrl?: string;
}

export interface HostingOption {
    name: string;
    badge?: string;
    prefix?: string;
    price: string;
    period?: string;
    text?: string;
    points?: string[];
    buttonLabel?: string;
    buttonUrl?: string;
}

export type Section =
    | {
          schemaName: 'hero';
          badge?: string;
          eyebrow?: string;
          title: string;
          highlight?: string;
          titleAfter?: string;
          titleSecond?: string;
          highlightSecond?: string;
          lines?: string[];
          buttons?: Button[];
          points?: string[];
          screenshot?: string[];
          screenshotAlt?: string;
          screenshotUrl?: string;
      }
    | { schemaName: 'page-header'; title: string; text?: string }
    | {
          schemaName: 'steps';
          title: string;
          text?: string;
          stepsTitle?: string;
          stepsText?: string;
          steps?: string[];
          details?: { question: string; answer: string }[];
          buttonLabel?: string;
          buttonUrl?: string;
      }
    | { schemaName: 'card-grid'; anchor?: string; title: string; text?: string; cards?: Card[] }
    | { schemaName: 'code-example'; title: string; text?: string; code: string; linkLabel?: string; linkUrl?: string }
    | { schemaName: 'quotes'; title?: string; testimonials?: string[] }
    | { schemaName: 'comparison-list'; title: string; versus: string; buttonLabel: string }
    | {
          schemaName: 'image-text';
          title: string;
          subtitle?: string;
          text?: string;
          image?: string[];
          points?: string[];
          buttonLabel?: string;
          buttonUrl?: string;
      }
    | { schemaName: 'post-list'; title: string; linkLabel: string; limit?: number }
    | { schemaName: 'topic'; anchor: string; title: string; text?: string; items?: TopicItem[] }
    | { schemaName: 'hosting-options'; title: string; options?: HostingOption[] }
    | { schemaName: 'plan-list'; anchor?: string; title: string }
    | { schemaName: 'faq-list'; title: string }
    | { schemaName: 'rich-text'; anchor?: string; text: string };

export interface Page {
    id: string;
    title: string;
    slug: string;
    description?: string;
    showCallToAction?: boolean;
    sections?: Section[];
}

// The website is small, so all published contents of a schema are loaded with one request.
const getAll = cache(async (schema: string) => {
    const { items } = await getClient().contents.getContents(schema, { flatten: true, $top: 200 }, {
        next: { revalidate: REVALIDATE_SECONDS, tags: [schema] },
    } as RequestInit);

    return items.map(x => ({ ...x.data, id: x.id }));
});

const byOrder = (a: { order?: number }, b: { order?: number }) => (a.order ?? 0) - (b.order ?? 0);

export const getPages = () => getAll('pages') as Promise<Page[]>;

export const getTestimonials = () => getAll('testimonials') as Promise<Testimonial[]>;

export const getComparisons = async () => ((await getAll('comparisons')) as Comparison[]).sort(byOrder);

export const getPlans = async () => ((await getAll('plans')) as Plan[]).sort(byOrder);

export const getFaqs = async () => ((await getAll('faqs')) as Faq[]).sort(byOrder);

export const getPosts = async () => ((await getAll('posts')) as Post[]).sort((a, b) => b.published.localeCompare(a.published));

export const postUrl = (post: Post) => (post.sections?.length ? `/post/${post.slug}` : post.originalUrl || '/blog');

export async function getSettings() {
    const [settings] = (await getAll('settings')) as Settings[];

    return settings;
}

export async function getLabels() {
    const [labels] = (await getAll('labels')) as Labels[];

    return labels;
}
