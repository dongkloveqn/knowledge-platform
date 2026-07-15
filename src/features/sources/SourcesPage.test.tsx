import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DemoProvider } from '../../state/DemoContext';
import { SourcesPage } from './SourcesPage';

describe('SourcesPage', () => {
  it('explains source positioning, access modes, standard outputs, and governance boundaries', () => {
    render(
      <DemoProvider>
        <SourcesPage />
      </DemoProvider>,
    );

    const theory = screen.getByRole('region', {
      name: '知识来源接入设计理念',
    });
    const accessModes = within(theory).getByRole('list', {
      name: '四种来源接入方式',
    });
    const outputs = within(theory).getByRole('list', {
      name: '来源标准输出',
    });

    expect(within(accessModes).getAllByRole('listitem')).toHaveLength(4);
    expect(within(outputs).getAllByRole('listitem')).toHaveLength(4);
    expect(
      within(theory).getByText('来源是知识供应商和证据供应商'),
    ).toBeInTheDocument();
    expect(
      within(theory).getByText(
        '来源只负责提供材料，知识平台负责判断是否成为正式知识。',
      ),
    ).toBeInTheDocument();
    expect(within(theory).getByText('人工创建')).toBeInTheDocument();
    expect(within(theory).getByText('系统对接')).toBeInTheDocument();
    expect(within(theory).getByText('文档关联')).toBeInTheDocument();
    expect(within(theory).getByText('任务成果接入')).toBeInTheDocument();
    expect(within(theory).getByText('candidate')).toBeInTheDocument();
    expect(within(theory).getByText('change_event')).toBeInTheDocument();
    const pageHeading = screen
      .getByRole('heading', { name: '知识来源接入中心', level: 1 })
      .closest('.page-heading');
    expect(theory.previousElementSibling).toBe(pageHeading);
  });

  it('uses region score to distinguish sources, access methods, outputs, and governance tasks', () => {
    render(
      <DemoProvider>
        <SourcesPage />
      </DemoProvider>,
    );

    const example = screen.getByRole('region', {
      name: '区域绩效分多来源接入案例',
    });
    const contributions = within(example).getByRole('list', {
      name: '区域绩效分来源贡献',
    });
    const tasks = within(example).getByRole('list', {
      name: '来源接入后的治理任务',
    });

    expect(within(contributions).getAllByRole('listitem')).toHaveLength(4);
    expect(within(tasks).getAllByRole('listitem')).toHaveLength(5);
    expect(
      within(example).getByText('来源 ≠ 接入方式 ≠ 标准输出 ≠ 治理任务'),
    ).toBeInTheDocument();
    expect(
      within(example).getByText('kb.rb.performance.region-score'),
    ).toBeInTheDocument();
    expect(within(example).getByText('change_event')).toBeInTheDocument();
    expect(within(example).getByText('生成并发布 v1.1')).toBeInTheDocument();
  });

  it('presents six source governance questions with deeper prompts', () => {
    render(
      <DemoProvider>
        <SourcesPage />
      </DemoProvider>,
    );

    const questions = screen.getByRole('region', {
      name: '来源接入中心评审思考题',
    });
    const coreQuestions = within(questions).getByRole('list', {
      name: '六个来源接入核心问题',
    });

    expect(within(coreQuestions).getAllByRole('listitem')).toHaveLength(6);
    expect(
      within(questions).getByText('什么有资格被注册为知识来源？'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('多个来源如何映射到同一个知识对象？'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('多来源冲突时，谁拥有最终解释权？'),
    ).toBeInTheDocument();
    expect(
      within(questions).getByText('如何证明来源接入产生了治理价值？'),
    ).toBeInTheDocument();
  });
});
