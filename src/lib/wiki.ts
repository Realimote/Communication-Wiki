import { getCollection } from 'astro:content';
import navigation from '../../nav.json';

export function pageUrl(slug: string) {
  return import.meta.env.BASE_URL + (slug === 'index' ? '' : slug + '/');
}

export async function loadWiki() {
  const entries = await getCollection('docs');
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  const page = (id: string) => {
    const entry = byId.get(id);
    if (!entry) throw new Error(`导航所指的 Markdown 页面不存在：${id}`);
    return { id, title: entry.data.title, lesson: entry.data.lesson, url: pageUrl(id) };
  };

  const sections = navigation.map(section => ({
    ...page(section.slug),
    name: section.title,
    groups: section.groups?.map(group => ({
      title: group.title,
      pages: group.pages.map(page),
    })) ?? [],
  }));
  const home = byId.get('index')?.body?.match(/<!-- guide:start -->([\s\S]+?)<!-- guide:end -->/)?.[1] ?? '';
  const guide = Array.from(home.matchAll(/^\d+\. \[[^\n]+\]\(([\w/-]+)\/\)$/gm), match => page(match[1]));
  if (!guide.length || guide.some(step => !step.lesson) || new Set(guide.map(step => step.id)).size !== guide.length) {
    throw new Error('学习路线需要有序列出各不重复的课程链接。每课须有 lesson 字段。');
  }

  const guidedIds = new Set(guide.map(step => step.id));
  const remaining = sections.flatMap(section => section.groups.flatMap(group => group.pages))
    .filter(entry => entry.lesson && !guidedIds.has(entry.id));
  return { entries, sections, guide, remaining };
}
