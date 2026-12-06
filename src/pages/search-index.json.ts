import { getCollection } from 'astro:content';
import { stripMarkdownMath } from '../lib/markdown-math.mjs';
import { pageUrl } from '../lib/wiki';

function plain(value: string) {
  return stripMarkdownMath(value).replace(/<!--[^]*?-->/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\\([*`])/g, '$1')
    .replace(/(^|\s)[#`|]+(?=\s|$)/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

export async function GET() {
  const entries = await getCollection('docs');
  const records = entries.flatMap(entry => {
    const url = pageUrl(entry.id);
    const body = entry.body ?? '';
    const record = { url, title: entry.data.title, text: plain(body) };
    if (!['references/fan-6', 'references/proakis'].includes(entry.id)) return [record];

    const rows = Array.from(
      body.matchAll(/^\| <span id="(section-[^"]+)"><\/span>([^|]+) \| ([^|]+) \| ([^|]+) \|/gm),
      ([, anchor, number, name, pdf]) => ({
        url: url + '#' + anchor,
        title: plain(number + ' ' + name),
        text: entry.data.title + ' · PDF 第 ' + pdf.trim() + ' 页',
      })
    );
    return [record, ...rows];
  });

  return new Response(JSON.stringify(records), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
