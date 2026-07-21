import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DemoProvider } from '../state/DemoContext';
import { AppShell } from './AppShell';

describe('AppShell', () => {
  it('uses only the English platform name', () => {
    render(
      <DemoProvider>
        <AppShell activePage="overview" onNavigate={vi.fn()}>
          <div>页面内容</div>
        </AppShell>
      </DemoProvider>,
    );

    expect(screen.getByText('Knowledge OS')).toBeInTheDocument();
    expect(screen.queryByText('企业知识管理平台')).not.toBeInTheDocument();
    expect(screen.queryByText('知序')).not.toBeInTheDocument();
  });

  it('separates governance methods from platform capabilities', () => {
    render(
      <DemoProvider>
        <AppShell activePage="overview" onNavigate={vi.fn()}>
          <div>页面内容</div>
        </AppShell>
      </DemoProvider>,
    );

    expect(screen.getByText('治理方法')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '知识资产标准' }),
    ).toBeInTheDocument();
  });

  it('separates the next knowledge topic into a cognitive evolution group', () => {
    const onNavigate = vi.fn();
    render(
      <DemoProvider>
        <AppShell activePage="overview" onNavigate={onNavigate}>
          <div>页面内容</div>
        </AppShell>
      </DemoProvider>,
    );

    expect(screen.getByText('认知演进')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '知识的下一步' }),
    ).toBeInTheDocument();
  });

  it('keeps the knowledge asset standards entry active on the admission topic', () => {
    render(
      <DemoProvider>
        <AppShell activePage="standards-admission" onNavigate={vi.fn()}>
          <div>准入页面</div>
        </AppShell>
      </DemoProvider>,
    );

    expect(screen.getByRole('button', { name: '知识资产标准' })).toHaveClass(
      'active',
    );
  });
});
