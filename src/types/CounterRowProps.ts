import type {Counter} from '@app-types/Counter';

export interface CounterRowProps {
  counter: Counter;
  isEditing: boolean;
  editingName: string;
  onEditingNameChange: (name: string) => void;
  onStartEditing: (counter: Counter) => void;
  onConfirmEditing: () => void;
  onDelete: (counter: Counter) => void;
}
