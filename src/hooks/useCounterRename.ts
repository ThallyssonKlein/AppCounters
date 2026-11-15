import {useState} from 'react';
import {useCounters} from '@context/CountersContext';
import type {Counter} from '@app-types/Counter';

interface CounterRename {
  editingId?: string;
  editingName: string;
  setEditingName: (name: string) => void;
  startEditing: (counter: Counter) => void;
  confirmEditing: () => void;
}

export function useCounterRename(): CounterRename {
  const {renameCounter} = useCounters();
  const [editingId, setEditingId] = useState<string>();
  const [editingName, setEditingName] = useState('');

  const startEditing = (counter: Counter) => {
    setEditingId(counter.id);
    setEditingName(counter.name);
  };

  const stopEditing = () => {
    setEditingId(undefined);
    setEditingName('');
  };

  const confirmEditing = () => {
    const trimmedName = editingName.trim();
    if (editingId && trimmedName) renameCounter(editingId, trimmedName);

    stopEditing();
  };

  return {editingId, editingName, setEditingName, startEditing, confirmEditing};
}
