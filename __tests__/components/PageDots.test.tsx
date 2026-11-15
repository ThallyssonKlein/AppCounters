import React from 'react';
import {render, screen} from '@testing-library/react-native';
import {PageDots} from '@components/PageDots';

describe('PageDots', () => {
  it('should show one dot per page with only the active one highlighted', async () => {
    await render(<PageDots count={3} activeIndex={1} />);

    expect(screen.getAllByTestId('page-dot')).toHaveLength(2);
    expect(screen.getAllByTestId('active-page-dot')).toHaveLength(1);
  });
});
