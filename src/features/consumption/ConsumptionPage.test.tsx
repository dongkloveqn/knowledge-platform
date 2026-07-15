import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DemoProvider } from '../../state/DemoContext';
import { ConsumptionPage } from './ConsumptionPage';

describe('ConsumptionPage', () => {
  it('places the trusted context statement directly under the page title', () => {
    render(
      <DemoProvider>
        <ConsumptionPage />
      </DemoProvider>,
    );

    const title = screen.getByRole('heading', {
      name: '知识消费服务',
      level: 1,
    });
    const titleGroup = title.parentElement;
    const theory = screen.getByRole('region', {
      name: '知识消费服务核心思想',
    });

    expect(titleGroup).not.toBeNull();
    expect(
      within(titleGroup as HTMLElement).getByText(
        /可信 Context 不保证知识永远不会变化/,
      ),
    ).toBeInTheDocument();
    expect(within(theory).queryByText('现场这样说')).not.toBeInTheDocument();
    expect(theory.previousElementSibling).toBe(title.closest('.page-heading'));
  });

  it('explains trusted context, trust statuses, and consumption guardrails', () => {
    render(
      <DemoProvider>
        <ConsumptionPage />
      </DemoProvider>,
    );

    const theory = screen.getByRole('region', {
      name: '知识消费服务核心思想',
    });
    const statuses = within(theory).getByRole('list', {
      name: 'Context 可信状态',
    });
    const principles = within(theory).getByRole('list', {
      name: '可信消费设计原则',
    });

    expect(within(statuses).getAllByRole('listitem')).toHaveLength(3);
    expect(within(principles).getAllByRole('listitem')).toHaveLength(6);
    expect(
      within(theory).getByText('200 OK 不等于知识可信'),
    ).toBeInTheDocument();
    expect(within(theory).getByText('trusted')).toBeInTheDocument();
    expect(within(theory).getByText('review_required')).toBeInTheDocument();
    expect(within(theory).getByText('draft')).toBeInTheDocument();
    expect(
      within(theory).getByText('找到一份当前可以被正确使用的知识'),
    ).toBeInTheDocument();
    expect(
      within(theory).getByText('不确定性必须被明确披露'),
    ).toBeInTheDocument();
  });

  it('distinguishes the canonical knowledge query from the contextual consumption API', () => {
    render(
      <DemoProvider>
        <ConsumptionPage />
      </DemoProvider>,
    );

    const theory = screen.getByRole('region', {
      name: '知识消费服务核心思想',
    });

    expect(
      within(theory).getByRole('heading', {
        name: 'Knowledge Query 与 Context API 的定位',
      }),
    ).toBeInTheDocument();
    expect(within(theory).getByText('知识对象标准档案')).toBeInTheDocument();
    expect(
      within(theory).getByText('面向场景的可信消费包'),
    ).toBeInTheDocument();
    expect(within(theory).getByText('What we know')).toBeInTheDocument();
    expect(
      within(theory).getByText('What you may safely use now'),
    ).toBeInTheDocument();
    expect(
      within(theory).getByText('Context API 不复制新的知识对象'),
    ).toBeInTheDocument();
  });

  it('presents six review questions with expandable boundary conditions', () => {
    render(
      <DemoProvider>
        <ConsumptionPage />
      </DemoProvider>,
    );

    const questions = screen.getByRole('region', {
      name: '知识消费服务评审思考题',
    });
    const coreQuestions = within(questions).getByRole('list', {
      name: '六个知识消费核心问题',
    });
    const advancedQuestions = within(questions).getByRole('list', {
      name: '知识消费深入追问',
    });

    expect(within(coreQuestions).getAllByRole('listitem')).toHaveLength(6);
    expect(within(advancedQuestions).getAllByRole('listitem')).toHaveLength(18);
    expect(
      within(questions).getByText('谁来判定一份 Context 是否可信？'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('可信不是标签，而是一组可执行的消费决策。'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText(
        'Context API 不是第二份知识库，而是治理结果的动态投影。',
      ),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText(
        '知识消费服务的价值，不是返回了多少内容，而是减少了多少错误使用。',
      ),
    ).toBeInTheDocument();
  });
});
