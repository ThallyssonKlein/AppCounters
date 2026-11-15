import type {Counter} from '@app-types/Counter';

export interface CounterStepProps {
  counter: Counter;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
}
