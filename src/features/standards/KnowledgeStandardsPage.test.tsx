import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { KnowledgeStandardsPage } from './KnowledgeStandardsPage';

describe('KnowledgeStandardsPage', () => {
  it('introduces the definition topic and marks granularity as the next stage', () => {
    render(<KnowledgeStandardsPage />);

    expect(
      screen.getByRole('heading', {
        name: '什么有资格成为知识资产？',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('定义与论证')).toBeInTheDocument();
    expect(screen.getByText('粒度与分类准入')).toBeInTheDocument();
    expect(screen.getByText('下一阶段')).toBeInTheDocument();
    expect(
      screen.getByText('被记录下来的内容就是知识吗？'),
    ).toBeInTheDocument();
  });
});
