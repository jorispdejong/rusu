import { User } from '@/figure/drawings/user';
import type { Box, Point } from '@/figure/look/point';

import { Added } from './added';
import { Block } from './block';
import { OUTLINE_CORNER, OwnerOutline } from './owner-outline';
import type { Row } from './parts';
import { type Note, ScopeNote } from './scope-note';

export type UserLayout = { outline: Box; face: Point; file: Row; note: Note };

interface UserOutlineProps {
  user: UserLayout;
  name: string;
  note: string;
  step: number;
}

export const UserOutline = ({ user, name, note, step }: UserOutlineProps) => (
  <>
    <Added step={step} box={user.outline} corner={OUTLINE_CORNER}>
      <OwnerOutline {...user.outline} owner='user' label={name} steps={[step]} />
      <Block {...user.file} name='USER.md' owner='user' delay={150} steps={[step]} />
    </Added>
    <User {...user.face} steps={[step]} />
    <ScopeNote note={user.note} steps={[step]}>
      {note}
    </ScopeNote>
  </>
);
