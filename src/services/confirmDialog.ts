import {Alert} from 'react-native';

const CANCEL_LABEL = 'Cancel';

interface ConfirmDestructiveActionParams {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
}

export function confirmDestructiveAction({
  title,
  message,
  confirmLabel,
  onConfirm,
}: ConfirmDestructiveActionParams): void {
  Alert.alert(title, message, [
    {text: CANCEL_LABEL, style: 'cancel'},
    {text: confirmLabel, style: 'destructive', onPress: onConfirm},
  ]);
}
