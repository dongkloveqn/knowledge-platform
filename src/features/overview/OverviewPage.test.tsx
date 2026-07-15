import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DemoProvider } from '../../state/DemoContext';
import { OverviewPage } from './OverviewPage';

describe('OverviewPage', () => {
  it('shows the responsibility boundaries of all six platform modules', () => {
    render(
      <DemoProvider>
        <OverviewPage onNavigate={vi.fn()} />
      </DemoProvider>,
    );

    const boundaries = screen.getByRole('region', {
      name: '六大模块职责边界',
    });
    const modules = within(boundaries).getByRole('list', {
      name: '知识平台模块职责',
    });

    expect(within(modules).getAllByRole('listitem')).toHaveLength(6);
    expect(
      within(boundaries).getByText('知识材料从哪里来、发生了什么变化'),
    ).toBeInTheDocument();
    expect(
      within(boundaries).getByText('当前知识能否被安全使用'),
    ).toBeInTheDocument();
    expect(
      within(boundaries).getByText('来源接入不等于可信发布'),
    ).toBeInTheDocument();

    const pageHeading = screen
      .getByRole('heading', { name: '知识管理总览', level: 1 })
      .closest('.page-heading');
    expect(boundaries.previousElementSibling).toBe(pageHeading);
  });
});
