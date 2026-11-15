import {useState} from 'react';
import {useCounters} from '@context/CountersContext';

interface AddCounterForm {
  newName: string;
  setNewName: (name: string) => void;
  submitNewCounter: () => void;
}

export function useAddCounterForm(): AddCounterForm {
  const {addCounter} = useCounters();
  const [newName, setNewName] = useState('');

  const submitNewCounter = () => {
    const trimmedName = newName.trim();
    if (!trimmedName) return;

    addCounter(trimmedName);
    setNewName('');
  };

  return {newName, setNewName, submitNewCounter};
}
