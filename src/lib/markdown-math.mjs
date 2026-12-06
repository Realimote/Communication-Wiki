import { satteri } from '@astrojs/markdown-satteri';
import katex from 'katex';

// Skip literal Markdown and HTML before looking for math delimiters.
const markdownTokens = new RegExp([
  /^ {0,3}(?<fence>\x60{3,}|~{3,})[^\r\n]*\r?\n[\s\S]*?(?:^ {0,3}\k<fence>[\x60~]*[ \t]*$|(?![\s\S]))/,
  /(?<!\x60)(?<ticks>\x60+)(?!\x60)[\s\S]*?(?<!\x60)\k<ticks>(?!\x60)/,
  /<!--[\s\S]*?-->|<(?<literal>pre|code|script|style|textarea|option)\b[^>]*>[\s\S]*?<\/\k<literal>\s*>/,
  /<\/?[a-z][\w:-]*(?:[^"'<>]|"[^"]*"|'[^']*')*>|\\[^\r\n]/,
  /^ {0,3}\$\$[ \t]*\r?\n(?<block>[\s\S]+?)^ {0,3}\$\$[ \t]*$/,
  /^ {0,3}\$\$(?<single>(?:\\[^\r\n]|[^\\$\r\n])+)\$\$[ \t]*$/,
  /(?<!\$)\$(?![\s$])(?<inline>(?:\\[^\r\n]|[^\\$\r\n])+?)(?<!\s)\$(?!\$)/,
].map(pattern => pattern.source).join('|'), 'gim');

function replaceMath(source, format) {
  return source.replace(markdownTokens, (match, ...captures) => {
    const { block, single, inline } = captures.at(-1);
    const display = block ?? single;
    const tex = display ?? inline;
    return tex === undefined ? match : format(tex.trim(), display !== undefined);
  });
}

export function stripMarkdownMath(source) {
  return replaceMath(source, () => ' ');
}

export function markdownWithMath() {
  const processor = satteri();
  return {
    ...processor,
    async createRenderer(options) {
      const renderer = await processor.createRenderer(options);
      return {
        async render(source, options) {
          const formulas = [];
          // Keep TeX and the rendered markup out of the Markdown parser.
          const markdown = replaceMath(source, (tex, displayMode) => {
            let html;
            try {
              html = katex.renderToString(tex, { displayMode, strict: 'ignore' });
            } catch (cause) {
              const location = options?.fileURL ?? 'Markdown';
              throw new Error('Invalid LaTeX in ' + location + '\n' + cause.message, { cause });
            }
            const index = formulas.length;
            formulas.push(displayMode ? '<div class="math-display">' + html + '</div>' : html);
            const tag = displayMode ? 'div' : 'span';
            return '<' + tag + ' data-wiki-math="' + index + '"></' + tag + '>';
          });
          const result = await renderer.render(markdown, options);
          return {
            ...result,
            code: result.code.replace(/<(div|span) data-wiki-math="(\d+)"><\/\1>/g,
              (placeholder, _tag, index) => formulas[index] ?? placeholder),
          };
        },
      };
    },
  };
}
