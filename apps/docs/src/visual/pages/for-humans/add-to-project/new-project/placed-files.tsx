import { FolderCard } from '@/figure/drawings/folder-card';
import { PlaceName } from '@/figure/drawings/place';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';

import { COPIED, EXISTING, type FilesLayout, PROJECT, RECORD, RUSU, TEMPLATES } from './project-files';

interface PlacedFilesProps {
  layout: FilesLayout;
  label: string;
}

export const PlacedFiles = ({ layout, label }: PlacedFilesProps) => (
  <>
    <PlaceName {...layout.project} name={PROJECT} delay={100} />
    <FolderCard {...layout.rusu} name={RUSU} delay={200} />
    <Block {...layout.existing} name={EXISTING} owner='project' delay={300} />
    {COPIED.map(({ name, owner }, index) => (
      <Block key={name} {...layout.copied[index]!} name={name} owner={owner} delay={300} />
    ))}
    <Block {...layout.record} name={RECORD} owner='engine' delay={300} />
    <OwnerOutline {...layout.templates.outline} owner='project' label={label} delay={300} />
    {TEMPLATES.map(({ name, owner }, index) => (
      <Block key={name} {...layout.templates.rows[index]!} name={name} owner={owner} delay={300} />
    ))}
  </>
);
