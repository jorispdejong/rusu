import { type ReactNode, ViewTransition } from 'react';

import './page-fade.css';

interface PageFadeProps {
  children: ReactNode;
}

export const PageFade = ({ children }: PageFadeProps) => (
  <ViewTransition enter='page-fade' exit='page-fade' default='none'>
    {children}
  </ViewTransition>
);
