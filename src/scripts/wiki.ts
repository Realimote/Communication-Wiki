type SearchEntry = { url: string; title: string; text: string };
type GuideEntry = { url: string; title: string; lesson: string };

const dialog = document.querySelector<HTMLDialogElement>('[data-search]');
const openSearch = document.querySelector<HTMLButtonElement>('[data-open-search]');

if (dialog && openSearch) {
  const field = dialog.querySelector<HTMLInputElement>('input[type=search]')!;
  const status = dialog.querySelector<HTMLElement>('[data-search-status]')!;
  const results = dialog.querySelector<HTMLOListElement>('[data-search-results]')!;
  const normalize = (text: string) => text.normalize('NFKC').toLowerCase();
  let index: Promise<SearchEntry[]> | undefined;
  let searchVersion = 0;

  const loadIndex = () => index ??= fetch(dialog.dataset.index!).then(response => {
    if (!response.ok) throw new Error('搜索索引不可用');
    return response.json() as Promise<SearchEntry[]>;
  }).catch(error => {
    index = undefined;
    throw error;
  });

  const search = async () => {
    const version = ++searchVersion;
    const terms = normalize(field.value.trim()).split(/\s+/).filter(Boolean);
    results.replaceChildren();
    status.textContent = terms.length ? '正在搜索…' : '输入关键词开始搜索。';
    if (!terms.length) return;

    try {
      const entries = await loadIndex();
      if (version !== searchVersion) return;
      const matches = entries.flatMap(entry => {
        const title = normalize(entry.title);
        const text = normalize(entry.text);
        if (!terms.every(term => title.includes(term) || text.includes(term))) return [];
        const rank = terms.reduce((sum, term) => sum + (title.includes(term) ? 4 : 1), 0);
        const exactTitle = title === terms.join(' ') || title.startsWith('§' + terms.join(' ') + ' ');
        return [{ entry, rank: rank + (exactTitle ? 5 : 0) }];
      }).sort((a, b) => b.rank - a.rank);
      const resultLimit = 15;
      status.textContent = matches.length > resultLimit
        ? `找到 ${matches.length} 项，显示前 ${resultLimit} 项。`
        : matches.length ? `找到 ${matches.length} 项。` : '没有找到匹配项。可以试试较短的词。';

      results.replaceChildren(...matches.slice(0, resultLimit).map(({ entry }) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = entry.url;
        link.textContent = entry.title;
        const excerpt = document.createElement('span');
        const firstMatch = normalize(entry.text).indexOf(terms[0]);
        const start = Math.max(0, firstMatch - 22);
        const end = start + 95;
        excerpt.textContent = (start ? '…' : '') + entry.text.slice(start, end) + (end < entry.text.length ? '…' : '');
        link.append(excerpt);
        item.append(link);
        return item;
      }));
    } catch {
      if (version === searchVersion) status.textContent = '搜索索引暂时不可用。重新输入可以重试。';
    }
  };

  function showSearch() {
    dialog!.showModal();
    field.focus();
    field.select();
  }

  openSearch.hidden = false;
  openSearch.addEventListener('click', showSearch);
  field.addEventListener('input', search);
  field.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      const first = results.querySelector('a');
      if (first) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  results.addEventListener('click', event => {
    if ((event.target as HTMLElement).closest('a')) dialog.close();
  });
  document.addEventListener('keydown', event => {
    if (dialog.open || event.altKey || event.isComposing) return;
    if ((event.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable]')) return;
    if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
      event.preventDefault();
      showSearch();
    }
  });
}

const navToggle = document.querySelector<HTMLButtonElement>('[data-toggle-nav]');
if (navToggle) {
  navToggle.hidden = false;
  navToggle.addEventListener('click', () => {
    navToggle.setAttribute('aria-expanded', String(navToggle.getAttribute('aria-expanded') !== 'true'));
  });
}

const progressKey = 'communications-course-completed';

function readProgress() {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(progressKey) ?? '[]');
    return new Set(Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []);
  } catch {
    return new Set<string>();
  }
}

const complete = document.querySelector<HTMLButtonElement>('button[data-lesson]');
const guideStatus = document.querySelector<HTMLElement>('[data-guide-status]');
const guideData = document.getElementById('wiki-guide');
const guide = guideData ? JSON.parse(guideData.textContent || '[]') as GuideEntry[] : [];
let completed = readProgress();

function showProgress() {
  if (complete) {
    const done = completed.has(complete.dataset.lesson!);
    complete.setAttribute('aria-pressed', String(done));
    complete.textContent = done ? '已学完' : '标为已学完';
  }

  if (guideStatus) {
    const count = guide.filter(step => completed.has(step.lesson)).length;
    guideStatus.textContent = `主线已学 ${count} / ${guide.length} 课`;
    const next = guide.find(step => !completed.has(step.lesson));
    if (next) {
      const link = document.createElement('a');
      link.href = next.url;
      link.textContent = `${count ? '继续学习' : '开始学习'} · ${next.title}`;
      guideStatus.append(link);
    }
  }
}

if (complete || guideStatus) {
  if (complete) {
    complete.hidden = false;
    complete.addEventListener('click', () => {
      const lesson = complete.dataset.lesson!;
      if (completed.has(lesson)) completed.delete(lesson);
      else completed.add(lesson);
      try {
        localStorage.setItem(progressKey, JSON.stringify([...completed]));
      } catch {
        // Keep progress for the current page if browser storage is blocked.
      }
      showProgress();
    });
  }
  if (guideStatus) guideStatus.hidden = false;
  showProgress();
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      completed = readProgress();
      showProgress();
    }
  });
  window.addEventListener('storage', event => {
    if (event.key === progressKey || event.key === null) {
      completed = readProgress();
      showProgress();
    }
  });
}

if (guideData) {
  const hash = location.hash;
  const labAnchors = ['lab', 'features', 'distribution', 'calibration', 'guide', 'classification', 'matrix', 'python', 'quiz'];
  const referenceAnchors = ['read-psk', 'read-awgn', 'read-detection', 'read-extensions', 'read-video'];
  if (labAnchors.includes(hash.slice(1))) location.replace(new URL('lab/' + hash, location.href));
  else if (referenceAnchors.includes(hash.slice(1)) || hash === '#references') {
    location.replace(new URL('references/fan-7/' + (hash === '#references' ? '' : hash), location.href));
  }
}
