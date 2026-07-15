import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { DemoProvider } from '../../state/DemoContext';
import { initialDemoState } from '../../state/demoState';
import { RelationsPage } from './RelationsPage';

describe('RelationsPage', () => {
  it('explains evidence levels with definitions, examples, and presenter copy', () => {
    render(
      <DemoProvider>
        <RelationsPage />
      </DemoProvider>,
    );

    const theory = screen.getByRole('region', {
      name: '证据等级判定说明',
    });
    expect(theory).toHaveTextContent(
      '权威回答“谁有最终解释权”，可信回答“有什么可验证材料支持它”',
    );
    expect(theory).toHaveTextContent('可以作为定义和发布依据');
    expect(theory).toHaveTextContent('可以支撑和验证，但不能覆盖权威口径');
    expect(theory).toHaveTextContent('只能提供线索，不能支撑正式发布');
    expect(theory).toHaveTextContent('RB 绩效激励管理办法');
    expect(theory).toHaveTextContent('score 字段映射');
    expect(theory).toHaveTextContent('来源权威性');
    expect(theory).toHaveTextContent('权威不代表永远正确');
    expect(theory).toHaveTextContent('现场这样说');
    const pageHeading = screen
      .getByRole('heading', { name: '关系与证据视图', level: 1 })
      .closest('.page-heading');
    expect(theory.previousElementSibling).toBe(pageHeading);
  });

  it('shows all six asset-level evidence items for the primary knowledge node', () => {
    render(
      <DemoProvider>
        <RelationsPage />
      </DemoProvider>,
    );

    const inspector = screen.getByRole('complementary', {
      name: '证据检查器',
    });
    expect(
      within(inspector).getByText('RB 绩效激励管理办法'),
    ).toBeInTheDocument();
    expect(
      within(inspector).getByText('区域绩效分 v1.0 审核发布记录'),
    ).toBeInTheDocument();
    expect(
      within(inspector).getByText('关联证据').parentElement,
    ).toHaveTextContent('6');
  });

  it('shows explicit empty states for missing nodes and evidence', () => {
    const emptyState = {
      ...initialDemoState,
      relationNodes: [],
      relationEdges: [],
      evidence: [],
    };
    render(
      <DemoProvider initialState={emptyState}>
        <RelationsPage />
      </DemoProvider>,
    );
    expect(screen.getByText('暂无关系节点')).toBeInTheDocument();
  });

  it('reports when the selected node is hidden by a layer filter', async () => {
    const user = userEvent.setup();
    render(
      <DemoProvider>
        <RelationsPage />
      </DemoProvider>,
    );
    await user.click(screen.getByRole('button', { name: '语义 / 模型层' }));
    expect(
      screen.getByText('当前节点已被层级筛选隐藏，请选择可见节点'),
    ).toBeInTheDocument();
  });

  it('shows an empty evidence state without substituting unrelated evidence', () => {
    render(
      <DemoProvider initialState={{ ...initialDemoState, evidence: [] }}>
        <RelationsPage />
      </DemoProvider>,
    );
    expect(screen.getByText('当前节点暂无关联证据')).toBeInTheDocument();
    expect(
      within(
        screen.getByRole('complementary', { name: '证据检查器' }),
      ).queryByText('区域绩效分指标口径'),
    ).not.toBeInTheDocument();
  });

  it('presents six relationship and evidence governance questions', () => {
    render(
      <DemoProvider>
        <RelationsPage />
      </DemoProvider>,
    );

    const questions = screen.getByRole('region', {
      name: '关系与证据评审思考题',
    });
    const coreQuestions = within(questions).getByRole('list', {
      name: '六个关系与证据核心问题',
    });
    expect(within(coreQuestions).getAllByRole('listitem')).toHaveLength(6);
    expect(
      within(questions).getByText('谁可以创建一条知识关系？'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('多少证据才能让一条关系可信？'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('关系传播到哪里应该停止？'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('如何证明关系与证据产生了治理价值？'),
    ).toBeInTheDocument();
    expect(questions).toHaveTextContent(
      '关系不是连线，而是一类具有来源、证据、责任和生命周期的知识。',
    );
  });
});
