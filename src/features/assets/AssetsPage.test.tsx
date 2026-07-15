import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DemoProvider } from '../../state/DemoContext';
import { AssetsPage } from './AssetsPage';

describe('AssetsPage', () => {
  it('explains the asset governance model and its three value levels', () => {
    render(
      <DemoProvider>
        <AssetsPage />
      </DemoProvider>,
    );

    const theory = screen.getByRole('region', {
      name: '知识资产中心核心思想',
    });
    const levels = within(theory).getByRole('list', {
      name: '知识资产价值层次',
    });

    expect(within(levels).getAllByRole('listitem')).toHaveLength(3);
    expect(within(theory).getByText('存在不等于可信')).toBeInTheDocument();
    expect(within(theory).getByText('可信不等于被使用')).toBeInTheDocument();
    expect(
      within(theory).getByText('组织当前形成的可信结论'),
    ).toBeInTheDocument();
    const pageHeading = screen
      .getByRole('heading', { name: '知识资产中心', level: 1 })
      .closest('.page-heading');
    expect(theory.previousElementSibling).toBe(pageHeading);
  });

  it('shows six core review questions and detailed boundary questions', () => {
    render(
      <DemoProvider>
        <AssetsPage />
      </DemoProvider>,
    );

    const questions = screen.getByRole('region', {
      name: '知识资产评审思考题',
    });
    const coreQuestions = within(questions).getByRole('list', {
      name: '六个知识资产核心问题',
    });
    const advancedQuestions = within(questions).getByRole('list', {
      name: '知识资产深入追问',
    });

    expect(within(coreQuestions).getAllByRole('listitem')).toHaveLength(6);
    expect(within(advancedQuestions).getAllByRole('listitem')).toHaveLength(20);
    expect(
      within(questions).getByText(
        '文档、字段、指标、关系、规则和任务成果，满足什么条件后才能称为知识资产？',
      ),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText(
        '“区域绩效分”的指标口径、字段映射和消费关系，是一个知识还是多个知识？',
      ),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('系统流程不能代替业务责任'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('Agent 默认使用最新版本还是当前有效版本？'),
    ).toBeInTheDocument();
  });

  it('marks knowledge creation as planned and explains future ingestion paths', () => {
    render(
      <DemoProvider>
        <AssetsPage />
      </DemoProvider>,
    );

    expect(
      screen.getByRole('button', { name: /新建知识 · 规划中/ }),
    ).toBeDisabled();
    expect(
      screen.getByText(/人工创建、系统对接、文档解析与关联、任务成果沉淀/),
    ).toBeInTheDocument();
  });

  it('filters metric assets and opens the knowledge protocol detail', async () => {
    const user = userEvent.setup();
    render(
      <DemoProvider>
        <AssetsPage />
      </DemoProvider>,
    );

    await user.selectOptions(screen.getByLabelText('知识类型'), '指标口径');
    expect(screen.getByText('区域绩效分')).toBeInTheDocument();
    expect(screen.queryByText('区总')).not.toBeInTheDocument();

    await user.click(screen.getByText('区域绩效分'));
    const dialog = screen.getByRole('dialog', { name: '区域绩效分知识详情' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('v1.0')).toBeInTheDocument();
    expect(within(dialog).getAllByText('92').length).toBeGreaterThan(0);
    expect(
      within(dialog).getByText('陈晓 · 绩效业务负责人'),
    ).toBeInTheDocument();
    expect(within(dialog).getByText(/2026-07-01/)).toBeInTheDocument();
    expect(within(dialog).getByText(/RB 绩效激励成员可见/)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('provides a compact presenter guide for relations, evidence, and versions', async () => {
    const user = userEvent.setup();
    render(
      <DemoProvider>
        <AssetsPage />
      </DemoProvider>,
    );

    await user.click(screen.getByText('区域绩效分'));
    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getByRole('tab', { name: '关联关系' }),
    ).toHaveAttribute('aria-selected', 'true');
    expect(within(dialog).getByRole('tabpanel')).toHaveTextContent(
      '知识与业务对象、模型、字段及消费端之间的连接',
    );

    await user.click(within(dialog).getByRole('tab', { name: '可信证据' }));
    expect(within(dialog).getByRole('tabpanel')).toHaveTextContent(
      '去重后的有效权威或可信证据',
    );
    expect(within(dialog).getByRole('tabpanel')).toHaveTextContent(
      '现场这样说',
    );

    await user.click(within(dialog).getByRole('tab', { name: '历史版本' }));
    expect(within(dialog).getByRole('tabpanel')).toHaveTextContent(
      '每次发布形成一个不可覆盖的版本快照',
    );
  });

  it('traps focus and exposes real navigation entries in the detail dialog', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(
      <DemoProvider>
        <AssetsPage onNavigate={onNavigate} />
      </DemoProvider>,
    );
    await user.click(screen.getByText('区域绩效分'));
    const dialog = screen.getByRole('dialog');
    const close = within(dialog).getByRole('button', { name: '关闭' });
    const context = within(dialog).getByRole('button', {
      name: /生成可信 Context/,
    });
    expect(close).toHaveFocus();

    await user.keyboard('{Shift>}{Tab}{/Shift}');
    expect(context).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();

    await user.click(
      within(dialog).getByRole('button', { name: /查看关系网络/ }),
    );
    expect(onNavigate).toHaveBeenCalledWith('relations');

    await user.click(screen.getByText('区域绩效分'));
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: /项可信证据/,
      }),
    );
    expect(onNavigate).toHaveBeenCalledWith('relations');

    await user.click(screen.getByText('区域绩效分'));
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: /个历史版本/,
      }),
    );
    expect(onNavigate).toHaveBeenCalledWith('freshness');

    await user.click(screen.getByText('区域绩效分'));
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: /生成可信 Context/,
      }),
    );
    expect(onNavigate).toHaveBeenCalledWith('consumption');
  });

  it('filters by status, source, and health level', async () => {
    const user = userEvent.setup();
    render(
      <DemoProvider>
        <AssetsPage />
      </DemoProvider>,
    );

    await user.selectOptions(screen.getByLabelText('知识来源'), '元数据中心');
    expect(screen.getByText('绩效得分字段映射')).toBeInTheDocument();
    expect(screen.queryByText('区域绩效分')).not.toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('健康度'), '90以上');
    expect(screen.getByText('没有找到匹配的知识')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('知识来源'), '全部');
    await user.selectOptions(screen.getByLabelText('知识状态'), '已发布');
    expect(screen.getByText('区总')).toBeInTheDocument();
  });
});
