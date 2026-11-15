import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {ResetAllFooter} from '@components/ResetAllFooter';

describe('ResetAllFooter', () => {
  it('should call onResetAll when Reset all is pressed', async () => {
    const onResetAll = jest.fn();
    await render(<ResetAllFooter onResetAll={onResetAll} />);

    await userEvent.press(screen.getByText('Reset all'));

    expect(onResetAll).toHaveBeenCalledTimes(1);
  });
});
