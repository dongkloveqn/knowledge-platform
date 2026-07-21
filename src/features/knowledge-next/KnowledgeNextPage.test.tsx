import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { KnowledgeNextPage } from './KnowledgeNextPage';
import { experienceStages } from './knowledgeNextData';

describe('KnowledgeNextPage', () => {
  it('explains why tacit judgment must become a governed organizational asset', () => {
    render(<KnowledgeNextPage />);

    expect(
      screen.getByRole('heading', {
        name: '为什么文档知识还不够？',
        level: 2,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/异常处置里的判断路径/)).toBeInTheDocument();
    expect(screen.getByText(/可复制、可持续的组织能力/)).toBeInTheDocument();
    expect(screen.getByText('经验不等于事实')).toBeInTheDocument();
  });

  it('contrasts a business decision with a data platform incident', () => {
    render(<KnowledgeNextPage />);

    const cases = screen.getByRole('region', {
      name: '面对一条规则，为什么专家和新人采取不同动作？',
    });
    const caseCards = within(cases).getAllByRole('article');
    expect(caseCards).toHaveLength(2);

    const businessCase = within(cases).getByRole('article', {
      name: 'RB 绩效异常判断',
    });
    expect(
      within(businessCase).getByText(/从 87 分降到 76 分/),
    ).toBeInTheDocument();
    expect(
      within(businessCase).getByText(/销售目标达成（40%）/),
    ).toBeInTheDocument();
    expect(
      within(businessCase).getByText(/通常波动不超过 ±3 分/),
    ).toBeInTheDocument();
    expect(
      within(businessCase).getByText(/还不是已经确认的原因/),
    ).toBeInTheDocument();
    expect(
      within(businessCase).getByText('区域绩效分低于 80 分，发起绩效复核。'),
    ).toBeInTheDocument();
    expect(
      within(businessCase).getByText(/直接把下降归因/),
    ).toBeInTheDocument();
    expect(
      within(businessCase).getByText(/口径→同类门店→人员→活动/),
    ).toBeInTheDocument();

    const platformCase = within(cases).getByRole('article', {
      name: '主数据映射变更导致核心链路校验失败',
    });
    expect(
      within(platformCase).getByText(/门店组织主数据映射 v1.7/),
    ).toBeInTheDocument();
    expect(
      within(platformCase).getByText(
        /通过源字段 shop_code（STRING）关联门店主数据/,
      ),
    ).toBeInTheDocument();
    expect(
      within(platformCase).getByText(/17 家新店尚未建立映射关系/),
    ).toBeInTheDocument();
    expect(
      within(platformCase).getByText(/资源组使用率 93%/),
    ).toBeInTheDocument();
    expect(
      within(platformCase).getByText(/8:30 看板和 9:00 评分 API/),
    ).toBeInTheDocument();
    expect(
      within(platformCase).getByText(/刚发布变更引发的数据质量失败/),
    ).toBeInTheDocument();
    expect(
      within(platformCase).getByText(/立即全链路重跑/),
    ).toBeInTheDocument();

    const expertRow = within(platformCase)
      .getByText('专家首先会做')
      .closest('.kn-opening-case-row');
    expect(expertRow).not.toBeNull();
    expect(
      within(expertRow as HTMLElement).getByText(
        /旧字段仍在双写、失败分区可幂等重跑/,
      ),
    ).toBeInTheDocument();
    expect(
      within(expertRow as HTMLElement).getByText(/暂停当日分区发布/),
    ).toBeInTheDocument();

    const experienceRow = within(platformCase)
      .getByText('真正需要沉淀')
      .closest('.kn-opening-case-row');
    expect(experienceRow).not.toBeNull();
    expect(
      within(experienceRow as HTMLElement).getByText(
        /07:45 消费闸门仍未验证通过/,
      ),
    ).toBeInTheDocument();
    expect(
      within(cases).getByText(/资深区总和资深值班工程师明天离开/),
    ).toBeInTheDocument();
  });

  it('distinguishes facts, candidate rationale, controlled action, and feedback', () => {
    render(<KnowledgeNextPage />);

    const loop = screen.getByRole('region', {
      name: '事实—事理—行动—反馈闭环',
    });
    expect(within(loop).getByText('事实')).toBeInTheDocument();
    expect(within(loop).getByText('候选事理')).toBeInTheDocument();
    expect(within(loop).getByText('受控行动')).toBeInTheDocument();
    expect(within(loop).getByText('反馈验证')).toBeInTheDocument();
    expect(within(loop).getByText(/RB 达成率连续两周偏离/)).toBeInTheDocument();
  });

  it('shows the selected artifact, RB example, and risk for each experience stage', async () => {
    const user = userEvent.setup();
    render(<KnowledgeNextPage />);

    const flow = screen.getByRole('region', { name: '五步经验资产化' });
    const stageButtons = within(flow).getAllByRole('button');
    expect(stageButtons).toHaveLength(experienceStages.length);

    for (const [index, stage] of experienceStages.entries()) {
      await user.click(stageButtons[index]);
      expect(stageButtons[index]).toHaveAttribute('aria-pressed', 'true');
      expect(within(flow).getByText(stage.artifact)).toBeInTheDocument();
      expect(within(flow).getByText(stage.rbExample)).toBeInTheDocument();
      expect(within(flow).getByText(stage.risk)).toBeInTheDocument();
    }
  });

  it('keeps disputed and AI-summarized experience out of formal rules', () => {
    render(<KnowledgeNextPage />);

    const boundary = screen.getByRole('region', { name: '经验治理边界' });
    expect(
      within(boundary).getByText(/单人经验进入候选池/),
    ).toBeInTheDocument();
    expect(
      within(boundary).getByText(/冲突经验必须保留分歧/),
    ).toBeInTheDocument();
    expect(
      within(boundary).getByText(/AI 总结不能直接发布为规则/),
    ).toBeInTheDocument();
    expect(
      within(boundary).getByText(/不是监控员工工作过程/),
    ).toBeInTheDocument();
  });

  it('cites the research pages and leaves review questions for the team', () => {
    render(<KnowledgeNextPage />);

    const sources = screen.getByRole('region', { name: '研究来源' });
    for (const page of ['第 5 页', '第 11 页', '第 22—24 页']) {
      expect(within(sources).getByText(page)).toBeInTheDocument();
    }
    expect(
      within(sources).getByText('《本体驱动的 AI 数据管理》'),
    ).toBeInTheDocument();

    const questions = screen.getByRole('region', { name: '团队评审思考题' });
    expect(within(questions).getAllByRole('listitem')).toHaveLength(4);
    expect(
      within(questions).getByText(/谁有权把候选经验升级/),
    ).toBeInTheDocument();
  });
});
