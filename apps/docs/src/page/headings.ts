export type Heading = { id: string; title: string; depth: number };

const HEADING_LINE = /^(#{2,4}) (.+)$/;
const CODE_FENCE = '```';
const INLINE_MARKS = /[*_`]/g;

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function extractHeadings(markdown: string): Heading[] {
  const found: { level: number; title: string }[] = [];
  let isInFence = false;

  for (const line of markdown.split('\n')) {
    if (line.startsWith(CODE_FENCE)) {
      isInFence = !isInFence;
      continue;
    }
    if (isInFence) continue;

    const match = line.match(HEADING_LINE);
    if (!match?.[1] || !match[2]) continue;
    found.push({ level: match[1].length, title: match[2].replace(INLINE_MARKS, '').trim() });
  }

  const shallowest = Math.min(...found.map(heading => heading.level));
  return found.map(heading => ({
    id: slugifyHeading(heading.title),
    title: heading.title,
    depth: heading.level - shallowest,
  }));
}
