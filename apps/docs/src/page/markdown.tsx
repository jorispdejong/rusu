import Link from 'next/link';

import ReactMarkdown, { type ExtraProps } from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { ExternalLink } from '@rusu/ui/external-link';

import type { Heading } from './headings';
import { linkKind } from './link-kind';

interface MarkdownProps {
  source: string;
  headings: Heading[];
}

export const Markdown = ({ source, headings }: MarkdownProps) => {
  const idByLine = new Map(headings.map(heading => [heading.line, heading.id]));
  const idOf = (node: ExtraProps['node']) => idByLine.get(node?.position?.start.line ?? -1);

  return (
    <div className='doc-prose'>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          h2: ({ node, children }) => <h2 id={idOf(node)}>{children}</h2>,
          h3: ({ node, children }) => <h3 id={idOf(node)}>{children}</h3>,
          h4: ({ node, children }) => <h4 id={idOf(node)}>{children}</h4>,
          a: ({ href = '', children }) => {
            const kind = linkKind(href);
            if (kind === 'in-site') return <Link href={href}>{children}</Link>;
            if (kind === 'in-page') return <a href={href}>{children}</a>;
            return <ExternalLink href={href}>{children}</ExternalLink>;
          },
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
};
