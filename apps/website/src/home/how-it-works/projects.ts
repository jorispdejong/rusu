import type { StaticImageData } from 'next/image';

import thesisMark from '@rusu/brand/logo/var-01.svg';
import recipesMark from '@rusu/brand/logo/var-02.svg';
import homeLabMark from '@rusu/brand/logo/var-04.svg';
import billingApiMark from '@rusu/brand/logo/var-12.svg';
import gameJamMark from '@rusu/brand/logo/var-20.svg';

export interface Project {
  folder: string;
  mark: StaticImageData;
  size: number;
  place: string;
  thread: string;
  threadStart: number;
}

export const PROJECTS: Project[] = [
  {
    folder: '~/recipes',
    mark: recipesMark,
    size: 130,
    place: 'xl:top-[90px] xl:left-[760px]',
    thread: 'M572 206 C 660 206, 690 155, 776 155',
    threadStart: 206,
  },
  {
    folder: '~/billing-api',
    mark: billingApiMark,
    size: 170,
    place: 'xl:top-[120px] xl:left-[1060px]',
    thread: 'M572 282 C 820 282, 900 205, 1080 205',
    threadStart: 282,
  },
  {
    folder: '~/thesis',
    mark: thesisMark,
    size: 130,
    place: 'xl:top-[295px] xl:left-[800px]',
    thread: 'M572 358 C 680 358, 720 360, 816 360',
    threadStart: 358,
  },
  {
    folder: '~/home-lab',
    mark: homeLabMark,
    size: 210,
    place: 'xl:top-[360px] xl:left-[1160px]',
    thread: 'M572 434 C 840 434, 950 465, 1184 465',
    threadStart: 434,
  },
  {
    folder: '~/game-jam',
    mark: gameJamMark,
    size: 140,
    place: 'xl:top-[530px] xl:left-[830px]',
    thread: 'M572 510 C 670 510, 730 600, 847 600',
    threadStart: 510,
  },
];

const LINE_STEP_MILLISECONDS = 450;

export const lineStart = (order: number): number => order * LINE_STEP_MILLISECONDS;
