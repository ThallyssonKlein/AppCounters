export interface AddCounterFormProps {
  name: string;
  onNameChange: (name: string) => void;
  onSubmit: () => void;
}
