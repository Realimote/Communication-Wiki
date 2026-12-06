import legacy from '../lib/legacy.json';

export function GET() {
  const links = JSON.stringify(legacy).replaceAll('<', '\\u003c');
  return new Response(`<!doctype html>
<html lang="zh-CN">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>课程入口 · 通信原理 Wiki</title>
  <p><a href="./">打开通信原理 Wiki</a></p>
  <script>
    const links = ${links};
    const key = location.hash.slice(1);
    const target = Object.hasOwn(links, key) ? links[key] : './';
    location.replace(new URL(target, location.href));
  </script>
</html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
