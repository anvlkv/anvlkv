// Blog entries embed Vimeo players as the snippet Vimeo hands out: a div with
// an inline `padding-top` aspect box wrapping an absolutely-positioned iframe.
// Inline styles beat stylesheets, so the prose fixes in global.css could not
// reach them — the embed stayed at whatever the snippet said. This plugin
// moves the ratio and the iframe onto classes, the same shape as a Markdown
// image, rendered inside a `<figure>`:
//
//   <figure class="embed">
//     <iframe class="embed-frame" style="aspect-ratio: 16 / 9"
//             src="https://player.vimeo.com/video/…">…</iframe>
//     (and the caption paragraph, when one follows, as a <figcaption>)
//   </figure>
//
// Stylesheet: `.prose .embed` in src/styles/global.css.
//
// Astro runs user rehype plugins before its own rehype-raw pass, so a raw
// `<div>…</div>` in Markdown is still an opaque `raw` node here. The plugin
// reads that string directly: a wrapper div holding one Vimeo iframe.

interface AstNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  value?: string;
  children?: AstNode[];
}

const VIMEO = /^https?:\/\/(?:player\.)?vimeo\.com\//;

/** Decode the handful of entities the paste snippets use in attribute values. */
function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

/** Read attributes from an opening tag's source text. */
function readAttrs(source: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([a-zA-Z][\w:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(source))) {
    attrs[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? '');
  }
  return attrs;
}

/**
 * `padding: 56.25% 0 0 0` or `padding-top: 61.11%` from the embed snippet, read
 * as `width / height` for `aspect-ratio`. Defaults to 16:9 when absent.
 */
function readRatio(style: string): string {
  const match = style.match(/padding(?:-top)?\s*:\s*([\d.]+)%/);
  const pct = match ? Number(match[1]) : NaN;
  if (!Number.isFinite(pct) || pct <= 0) return '16 / 9';
  return `100 / ${pct}`;
}

/** Parse a snippet string into a trimmed element + caption node pair, or null. */
function parseSnippet(raw: string): { figure: AstNode; caption: string } | null {
  const trimmed = raw.trim();
  if (!/^<div\b/i.test(trimmed)) return null;

  const openMatch = trimmed.match(/^<div\b([^>]*)>/i);
  if (!openMatch) return null;
  const wrapperAttrs = readAttrs(openMatch[1]);

  const iframeMatch = trimmed.match(/<iframe\b([^>]*)>(?:<\/iframe>)?/i);
  if (!iframeMatch) return null;
  const frameAttrs = readAttrs(iframeMatch[1]);
  const src = frameAttrs.src ?? '';
  if (!VIMEO.test(src)) return null;

  const ratio = readRatio(wrapperAttrs.style ?? frameAttrs.style ?? '');

  // Keep the meaningful frame attributes; the rest was placement.
  const keep: Record<string, unknown> = {};
  for (const key of ['src', 'title', 'allow', 'allowfullscreen', 'loading', 'referrerpolicy']) {
    const value = frameAttrs[key];
    if (value !== undefined && value !== '') keep[key] = value;
  }
  keep.class = ['embed-frame'];
  keep.style = `aspect-ratio: ${ratio}`;
  keep.loading = keep.loading ?? 'lazy';

  return {
    figure: {
      type: 'element',
      tagName: 'figure',
      properties: { class: ['embed'] },
      children: [{ type: 'element', tagName: 'iframe', properties: keep, children: [] }],
    },
    caption: '',
  };
}

function isElement(node: AstNode, tag: string): boolean {
  return node.type === 'element' && node.tagName === tag;
}



export default function rehypeVimeo() {
  return (tree: AstNode) => {
    const transform = (parent: AstNode) => {
      const children = parent.children;
      if (!children) return;

      for (let i = 0; i < children.length; i += 1) {
        const node = children[i];

        if (node.type === 'raw' && typeof node.value === 'string') {
          const parsed = parseSnippet(node.value);
          if (!parsed) continue;

          const figure = parsed.figure;
          // The caption paragraph sits after the embed, possibly behind a
          // whitespace text node.
          let j = i + 1;
          while (j < children.length && children[j].type === 'text' && !children[j].value?.trim()) {
            j += 1;
          }
          // A paragraph directly after the embed is its caption; it is
          // absorbed into the figure instead of standing beside it. The
          // caption's children are copied (not referenced): later passes
          // mutate nodes in place, and a shared array would leave the
          // original paragraph behind as a duplicate.
          const caption = children[j];
          if (caption && isElement(caption, 'p')) {
            figure.children!.push({
              type: 'element',
              tagName: 'figcaption',
              properties: {},
              children: structuredClone(caption.children ?? []),
            });
            children.splice(i, j - i + 1, figure);
          } else {
            children.splice(i, 1, figure);
          }
          continue;
        }

        if (node.type === 'element' && node.tagName === 'div') {
          // Already-parsed wrapper (e.g. passed through raw HTML earlier).
          const frame = (node.children ?? []).find(
            (c) => isElement(c, 'iframe') && VIMEO.test(String(c.properties?.src ?? '')),
          );
          if (frame) {
            const frameAttrs = Object.fromEntries(
              Object.entries(frame.properties ?? {}).map(([k, v]) => [k, String(v)]),
            );
            const wrapperStyle = String(node.properties?.style ?? '');
            const ratio = readRatio(wrapperStyle || frameAttrs.style || '');
            frame.properties = {
              ...frame.properties,
              class: ['embed-frame'],
              style: `aspect-ratio: ${ratio}`,
            };
            node.tagName = 'figure';
            node.properties = { class: ['embed'] };
            node.children = [frame];
            continue;
          }
        }

        transform(node);
      }
    };

    transform(tree);
  };
}
