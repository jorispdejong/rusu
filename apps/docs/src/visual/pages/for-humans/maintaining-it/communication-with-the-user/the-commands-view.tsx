import { TypedLine } from '@/figure/acts/typed-line';
import { Place } from '@/figure/drawings/place';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { HEADER, NO_LIMIT, PER_REFUND, QUESTION, QUESTION_ID } from './refund-question';
import { QuestionState, stateBeside } from './the-commands-state';
import { ANSWER_STEP, COMMANDS_STEP, READ_STEP, RESOLVE_STEP } from './the-commands-story';
import { ViewOption } from './view-option';

const ROW_DROP = { list: 76, header: 112, question: 138, first: 168, second: 196 };
const OPTION_INSET = 48;

interface CommandsViewProps {
  view: Box;
}

export const CommandsView = ({ view }: CommandsViewProps) => {
  const listAt = { x: view.x + 24, y: view.y + ROW_DROP.list };
  const optionX = view.x + OPTION_INSET;

  return (
    <>
      <Place {...view} name='what the user builds' isOutside delay={100} steps={[COMMANDS_STEP]} />
      <Part steps={[READ_STEP]} until={RESOLVE_STEP}>
        <TypedLine {...listAt} text={QUESTION_ID} className='fill-coral font-semibold' delay={300} hasCaret={false} />
        <QuestionState at={stateBeside(listAt)} />
        <FigureText x={view.x + 24} y={view.y + ROW_DROP.header} kind='caps' className='fill-ink/60' delay={900}>
          {HEADER}
        </FigureText>
        <FigureText x={view.x + 24} y={view.y + ROW_DROP.question} delay={1000}>
          {QUESTION}
        </FigureText>
        <ViewOption at={{ x: optionX, y: view.y + ROW_DROP.first }} text={NO_LIMIT} />
        <ViewOption at={{ x: optionX, y: view.y + ROW_DROP.second }} text={PER_REFUND} chosenFrom={ANSWER_STEP} />
      </Part>
    </>
  );
};
