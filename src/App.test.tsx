import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('opens the knowledge next page from cognitive evolution navigation', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: '知识的下一步' }));

    expect(
      screen.getByRole('heading', {
        name: '知识的下一步：把人的判断变成组织能力',
        level: 1,
      }),
    ).toBeInTheDocument();
  });

  it('navigates between both knowledge standard topics and keeps the sidebar active', async () => {
    const user = userEvent.setup();
    render(<App />);

    const standardsNavigation = screen.getByRole('button', {
      name: '知识资产标准',
    });
    await user.click(standardsNavigation);
    await user.click(screen.getByRole('button', { name: '粒度与分类准入' }));

    expect(
      screen.getByRole('heading', {
        name: '知识应该以多大粒度进入治理？',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(standardsNavigation).toHaveClass('active');

    await user.click(screen.getByRole('button', { name: '定义与论证' }));

    expect(
      screen.getByRole('heading', {
        name: '什么有资格成为知识资产？',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(standardsNavigation).toHaveClass('active');
  });
});
