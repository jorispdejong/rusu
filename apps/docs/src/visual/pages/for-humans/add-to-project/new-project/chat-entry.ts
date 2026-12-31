import type { ChatOption } from '@/visual/pages/for-humans/chat-bubble';

export type ChatEntry =
  | { kind: 'user'; lines: string[]; step: number }
  | { kind: 'agent'; lines: string[]; step: number }
  | {
      kind: 'options';
      title: string;
      question: string;
      options: ChatOption[];
      step: number;
      pickStep: number;
    }
  | { kind: 'work'; text: string; step: number }
  | { kind: 'command'; verb: string; name: string; step: number };
