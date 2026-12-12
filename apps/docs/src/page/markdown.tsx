import Link from 'next/link';
import type { ReactNode } from 'react';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { ExternalLink } from '@rusu/ui/external-link';

import { slugifyHeading } from './headings';

const SITE_PATH = /^\/(?!\/)/;
const IN_PAGE = /^#/;

function textOf(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(textOf).join('');
  if (children && typeof children === 'object' && 'props' in children) {
    return textOf((children.props as { children?: ReactNode }).children);
  }
  return '';
}

interface MarkdownProps {
  source: string;
}

export const Markdown = ({ source }: MarkdownProps) => (
  <div className='doc-prose'>
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      skipHtml
      components={{
        h2: ({ children }) => <h2 id={slugifyHeading(textOf(children))}>{children}</h2>,
        h3: ({ children }) => <h3 id={slugifyHeading(textOf(children))}>{children}</h3>,
        h4: ({ children }) => <h4 id={slugifyHeading(textOf(children))}>{children}</h4>,
        a: ({ href = '', children }) => {
          if (SITE_PATH.test(href)) return <Link href={href}>{children}</Link>;
          if (IN_PAGE.test(href)) return <a href={href}>{children}</a>;
          return <ExternalLink href={href}>{children}</ExternalLink>;
        },
      }}
    >
      {source}
    </ReactMarkdown>
  </div>
);
