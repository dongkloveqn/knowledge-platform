import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { DemoProvider } from '../../state/DemoContext';
import { FreshnessPage } from './FreshnessPage';

describe('FreshnessPage', () => {
  it('explains the core idea behind freshness and version governance', () => {
    render(
      <DemoProvider>
        <FreshnessPage />
      </DemoProvider>,
    );

    const theory = screen.getByRole('region', {
      name: '保鲜与版本核心思想',
    });

    expect(
      within(theory).getByText('关系与证据是横向追溯'),
    ).toBeInTheDocument();
    expect(
      within(theory).getByText('保鲜与版本是纵向追溯'),
    ).toBeInTheDocument();
    expect(
      within(theory).getByText('来源变化不直接覆盖知识'),
    ).toBeInTheDocument();
    expect(
      within(theory).getByText('先复核，再决定是否生成新版本'),
    ).toBeInTheDocument();
    expect(within(theory).getByText('完整生效区间')).toBeInTheDocument();
    expect(within(theory).getByText('现场这样说')).toBeInTheDocument();
    const pageHeading = screen
      .getByRole('heading', { name: '保鲜与版本中心', level: 1 })
      .closest('.page-heading');
    expect(theory.previousElementSibling).toBe(pageHeading);
  });

  it('shows core and advanced review questions that reveal governance complexity', () => {
    render(
      <DemoProvider>
        <FreshnessPage />
      </DemoProvider>,
    );

    const questions = screen.getByRole('region', {
      name: '保鲜与版本评审思考题',
    });
    const coreQuestions = within(questions).getByRole('list', {
      name: '六个核心思考问题',
    });
    const advancedQuestions = within(questions).getByRole('list', {
      name: '深入追问',
    });

    expect(within(coreQuestions).getAllByRole('listitem')).toHaveLength(6);
    expect(within(advancedQuestions).getAllByRole('listitem')).toHaveLength(10);
    expect(
      within(questions).getByText(
        '一个已经发布的知识，在什么情况下应该自动进入“待复核”？',
      ),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText(
        '知识进入“待复核”后，看板、API 和 Agent 应该继续消费吗？',
      ),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('多来源冲突时，以谁为准？'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('如何防止频繁的小变化造成“版本爆炸”？'),
    ).toBeInTheDocument();
  });

  it('runs the review and version publishing flow', async () => {
    const user = userEvent.setup();
    render(
      <DemoProvider>
        <FreshnessPage />
      </DemoProvider>,
    );

    expect(screen.getByRole('button', { name: '生成 v1.1' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: '模拟指标口径变更' }));
    expect(screen.getByText('待复核')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '判定需要更新' }));
    await user.click(screen.getByRole('button', { name: '生成 v1.1' }));
    expect(screen.getByText('v1.1 草案')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '审核并发布 v1.1' }));
    expect(screen.getByText(/当前发布版本 v1\.1/)).toBeInTheDocument();
  });
});
