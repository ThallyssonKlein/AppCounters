import {Alert} from 'react-native';
import {confirmDestructiveAction} from '@services/confirmDialog';

describe('confirmDestructiveAction', () => {
  afterEach(() => jest.restoreAllMocks());

  it('should ask the user with a cancel button and a destructive confirm button', () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);

    confirmDestructiveAction({
      title: 'Delete?',
      message: 'Really?',
      confirmLabel: 'Delete',
      onConfirm: jest.fn(),
    });

    expect(alert).toHaveBeenCalledWith('Delete?', 'Really?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Delete', style: 'destructive', onPress: expect.any(Function)},
    ]);
  });

  it('should run the action only when the confirm button is pressed', () => {
    const onConfirm = jest.fn();
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    confirmDestructiveAction({
      title: 'Delete?',
      message: 'Really?',
      confirmLabel: 'Delete',
      onConfirm,
    });
    const confirmButton = alert.mock.calls[0][2]?.[1];

    confirmButton?.onPress?.();

    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
