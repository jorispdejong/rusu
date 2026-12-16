import Link from 'next/link';
import type { ReactNode } from 'react';

import ReactMarkdown, { type ExtraProps } from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { ExternalLink } from '@rusu/ui/external-link';

import { pageAddressOf } from '@/content-tree/markdown-address';

import type { Heading } from './headings';
import { linkKind } from './link-kind';
import './prose.css';

interface MarkdownProps {
  source: string;
  headings: Heading[];
  figures: ReadonlyMap<string, ReactNode>;
}

export const Markdown = ({ source, headings, figures }: MarkdownProps) => {
  const idByLine = new Map(headings.map(heading => [heading.line, heading.id]));
  const idOf = (node: ExtraProps['node']) => idByLine.get(node?.position?.start.line ?? -1);
  const figureAfter = (id: string | undefined) => (id ? figures.get(id) : null);

  return (
    <div className='doc-prose'>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          h2: ({ node, children }) => (
            <>
              <h2 id={idOf(node)}>{children}</h2>
              {figureAfter(idOf(node))}
            </>
          ),
          h3: ({ node, children }) => (
            <>
              <h3 id={idOf(node)}>{children}</h3>
              {figureAfter(idOf(node))}
            </>
          ),
          h4: ({ node, children }) => (
            <>
              <h4 id={idOf(node)}>{children}</h4>
              {figureAfter(idOf(node))}
            </>
          ),
          a: ({ href = '', children }) => {
            const kind = linkKind(href);
            if (kind === 'in-site') return <Link href={pageAddressOf(href)}>{children}</Link>;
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
