import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { DemoProvider, useDemo } from '../../state/DemoContext';
import { LifecyclePage } from './LifecyclePage';

describe('LifecyclePage', () => {
  function ResetButton() {
    const { dispatch } = useDemo();
    return (
      <button type="button" onClick={() => dispatch({ type: 'RESET_DEMO' })}>
        全局重置
      </button>
    );
  }

  it('explains the two lifecycle paths with a cross-module example below the heading', () => {
    render(
      <DemoProvider>
        <LifecyclePage />
      </DemoProvider>,
    );

    const theory = screen.getByRole('region', {
      name: '生命周期与审核核心思想',
    });
    expect(within(theory).getByText('首次形成链路')).toBeInTheDocument();
    expect(within(theory).getByText('发布后持续治理闭环')).toBeInTheDocument();
    expect(theory).toHaveTextContent(
      '来源材料候选知识审核发布正式知识可信消费',
    );
    expect(theory).toHaveTextContent(
      '来源变化影响识别待复核审核判断继续可信消费',
    );
    expect(theory).toHaveTextContent('区域绩效分生命周期案例');
    expect(theory).toHaveTextContent('生命周期与审核是责任确认中枢');
    expect(theory).toHaveTextContent(
      '区域绩效分计算公式中，门店达成率分项权重拟由 40% 调整为 45%，同时经营质量分项权重由 35% 调整为 30%',
    );

    const pageHeading = screen
      .getByRole('heading', { name: '生命周期与审核', level: 1 })
      .closest('.page-heading');
    const lifecycleMap = screen
      .getByRole('heading', { name: '知识可信生命周期', level: 2 })
      .closest('.lifecycle-map');
    expect(theory.previousElementSibling).toBe(pageHeading);
    expect(theory.nextElementSibling).toBe(lifecycleMap);
  });

  it('publishes a pending governance item and archives it', async () => {
    const user = userEvent.setup();
    render(
      <DemoProvider>
        <LifecyclePage />
      </DemoProvider>,
    );

    expect(screen.getByText('审核“门店经营质量”术语')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '审核并发布术语' }));
    expect(screen.getByText('门店经营质量已发布')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '归档发布记录' }));
    expect(screen.getByText('门店经营质量已归档')).toBeInTheDocument();
  });

  it('returns the lifecycle sample to pending review after global reset', async () => {
    const user = userEvent.setup();
    render(
      <DemoProvider>
        <LifecyclePage />
        <ResetButton />
      </DemoProvider>,
    );
    await user.click(screen.getByRole('button', { name: '审核并发布术语' }));
    await user.click(screen.getByRole('button', { name: '全局重置' }));
    expect(
      screen.getByRole('button', { name: '审核并发布术语' }),
    ).toBeInTheDocument();
  });

  it('presents six lifecycle governance questions at the bottom of the page', () => {
    render(
      <DemoProvider>
        <LifecyclePage />
      </DemoProvider>,
    );

    const questions = screen.getByRole('region', {
      name: '生命周期与审核评审思考题',
    });
    const coreQuestions = within(questions).getByRole('list', {
      name: '六个生命周期与审核核心问题',
    });
    expect(within(coreQuestions).getAllByRole('listitem')).toHaveLength(6);
    expect(questions).toHaveTextContent('生命周期管理的对象究竟是什么？');
    expect(questions).toHaveTextContent('谁拥有审核权和最终解释权？');
    expect(questions).toHaveTextContent('审核状态如何约束知识消费？');
    expect(questions).toHaveTextContent('如何证明审核产生了治理价值？');
    expect(questions).toHaveTextContent(
      '生命周期与审核不是审批工具，而是平台决定知识何时可以被相信、由谁负责以及在什么边界下可以被使用的治理机制。',
    );
    expect(questions.parentElement?.lastElementChild).toBe(questions);
  });
});
