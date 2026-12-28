import { Breakdown } from '@/visual/pages/ideas/orchestration/the-surface/breakdown';
import { type Example, forYou, notThere, toKnow } from '@/visual/pages/ideas/orchestration/the-surface/example';

const EXAMPLES: Example[] = [
  {
    says: ['Book the dentist on Tuesday'],
    shows: 'something to do is a reminder',
    entries: [forYou('Book the dentist', 'reminder, Tuesday')],
  },
  {
    says: ['Renew the passport by 1 May'],
    shows: 'the reminder comes in time, and the item gets the deadline',
    entries: [forYou('Renew the passport', 'reminder, 10 April'), forYou('In Actions', 'deadline 1 May')],
    isChain: true,
  },
  {
    says: ['Dentist on Thursday at 14:00,', 'and remind me the day before'],
    shows: 'an appointment is an event, and its reminder is a second entry',
    entries: [forYou('Dentist', 'event, Thu 14:00 to 15:00'), forYou('Dentist tomorrow', 'reminder, Wednesday')],
  },
  {
    says: ['The shop is closed on Friday'],
    shows: 'what is only good to know blocks no time',
    entries: [toKnow('The shop is closed', 'event, Friday, blocks nothing')],
  },
  {
    says: ['Learn Spanish some day'],
    shows: 'what has no time is not in the calendar',
    entries: [notThere('Not in the calendar', 'a one-off, without a time')],
  },
];

export const Once = () => (
  <Breakdown title='Once' summary='everything with a time is a reminder or an event' examples={EXAMPLES} />
);
