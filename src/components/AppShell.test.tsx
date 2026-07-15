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
});
