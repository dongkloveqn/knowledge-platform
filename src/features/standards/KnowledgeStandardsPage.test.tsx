import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { KnowledgeStandardsPage } from './KnowledgeStandardsPage';
import {
  contextSteps,
  definitionSourceGroups,
  judgmentCases,
} from './knowledgeStandardData';

describe('KnowledgeStandardsPage', () => {
  it('introduces the definition topic and links to granularity admission', () => {
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    expect(
      screen.getByRole('heading', {
        name: '什么有资格成为知识资产？',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('定义与论证')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '粒度与分类准入' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('被记录下来的内容就是知识吗？'),
    ).toBeInTheDocument();

    const reviewPath = screen.getByRole('navigation', {
      name: '知识资产标准评审路径',
    });
    expect(within(reviewPath).getAllByRole('link')).toHaveLength(8);
    expect(within(reviewPath).getByText('提出问题')).toBeInTheDocument();
    expect(within(reviewPath).getByText('建立定义')).toBeInTheDocument();
    expect(within(reviewPath).getByText('应用与挑战')).toBeInTheDocument();
    expect(within(reviewPath).getByText('验证与共识')).toBeInTheDocument();
  });

  it('preserves the eight reasoning chapters and inserts the semantic bridge after object formation', () => {
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual([
      '我们究竟在定义什么？',
      '你认为，哪些内容有资格进入知识资产治理体系？',
      '知识资产是什么，以及凭什么正式发布？',
      '这个定义从哪里来，推导到哪里为止？',
      '一句话如何成为可治理的知识资产？',
      '从合格知识资产到 AI 可用事理模型',
      '为什么这个定义仍然可能不成立？',
      '如何证明定义有效，也证明资产可用？',
      '这次讨论需要形成哪些初步共识？',
    ]);
    expect(screen.getByText(/02 · 先做判断/)).toBeInTheDocument();
    expect(screen.getByText(/03 · 给出定义/)).toBeInTheDocument();
    expect(screen.getByText(/04 · 论证定义/)).toBeInTheDocument();
  });

  it('keeps the participant choice and reveals the platform recommendation', async () => {
    const user = userEvent.setup();
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const card = screen.getByRole('article', {
      name: '“门店达成率权重为40%”',
    });
    const reveal = within(card).getByRole('button', {
      name: '查看平台判断',
    });
    expect(reveal).toBeDisabled();

    await user.click(
      within(card).getByRole('button', { name: '正式知识资产' }),
    );
    await user.click(reveal);

    expect(
      within(card).getByRole('button', { name: '正式知识资产' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(within(card).getByText('平台建议：候选知识')).toBeInTheDocument();
    expect(
      within(card).getByText(/缺少所属模型、岗位、时间/),
    ).toBeInTheDocument();
  });

  it('uses a data-platform experience to expose the candidate-knowledge boundary', async () => {
    const user = userEvent.setup();
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const card = screen.getByRole('article', {
      name: '资深值班工程师总结的故障处置顺序',
    });
    expect(within(card).getByText(/关联最近发布变更/)).toBeInTheDocument();
    expect(within(card).getByText(/回滚、重跑或降级/)).toBeInTheDocument();
    await user.click(within(card).getByRole('button', { name: '候选知识' }));
    await user.click(
      within(card).getByRole('button', { name: '查看平台判断' }),
    );
    expect(within(card).getByText('平台建议：候选知识')).toBeInTheDocument();
  });

  it('uses an underspecified change message as the eighth information-insufficient case', async () => {
    const user = userEvent.setup();
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    expect(judgmentCases).toHaveLength(8);
    expect(judgmentCases[7]).toMatchObject({
      id: 'underspecified-change',
      recommendation: '信息不足',
    });
    const card = screen.getByRole('article', {
      name: '“区域绩效分有调整，大家注意一下”',
    });
    expect(
      within(card).getByText(/没有给出调整项、旧值与新值/),
    ).toBeInTheDocument();
    await user.click(within(card).getByRole('button', { name: '候选知识' }));
    await user.click(
      within(card).getByRole('button', { name: '查看平台判断' }),
    );
    expect(within(card).getByText('平台建议：信息不足')).toBeInTheDocument();
    expect(
      within(card).getByText(/没有形成可检验的业务主张/),
    ).toBeInTheDocument();
    expect(within(card).getByText('你的选择：候选知识')).toBeInTheDocument();
  });

  it('resets all workshop choices', async () => {
    const user = userEvent.setup();
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const firstCard = screen.getByRole('article', {
      name: '一份已经审批的绩效制度文档',
    });
    await user.click(
      within(firstCard).getByRole('button', { name: '来源材料' }),
    );
    expect(
      within(firstCard).getByRole('button', { name: '来源材料' }),
    ).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: '重新开始讨论' }));

    expect(
      within(firstCard).getByRole('button', { name: '来源材料' }),
    ).toHaveAttribute('aria-pressed', 'false');
  });

  it('separates the core definition from formal governance admission', () => {
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const definitions = screen.getByRole('region', {
      name: '知识资产是什么，以及凭什么正式发布？',
    });
    expect(
      within(definitions).getByText('知识资产是什么？'),
    ).toBeInTheDocument();
    expect(
      within(definitions).getByText('凭什么正式发布？'),
    ).toBeInTheDocument();
    expect(
      within(definitions).getByText(/潜在或实际业务价值/),
    ).toBeInTheDocument();
    expect(
      within(definitions).getByText(/可说明、可追溯的依据/),
    ).toBeInTheDocument();
    expect(
      within(definitions).getByText(/知识可能客观存在，但只有满足治理准入条件/),
    ).toBeInTheDocument();
    const funnel = within(definitions).getByRole('region', {
      name: '内容如何进入正式资产，消费资格如何独立判断？',
    });
    for (const stage of ['来源材料', '候选知识', '正式知识资产']) {
      expect(within(funnel).getByText(stage)).toBeInTheDocument();
    }
    expect(
      within(funnel).getByText('消费资格 · 不是更高的资产等级'),
    ).toBeInTheDocument();
    expect(
      within(funnel).getByText(/允许建议也不等于允许自动执行/),
    ).toBeInTheDocument();
  });

  it('traces the definition to standards, research, and enterprise decisions', () => {
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const evidence = screen.getByRole('region', {
      name: '这个定义从哪里来，推导到哪里为止？',
    });

    expect(within(evidence).getByText('知识本质依据')).toBeInTheDocument();
    expect(within(evidence).getByText('知识表达依据')).toBeInTheDocument();
    expect(within(evidence).getByText('企业治理依据')).toBeInTheDocument();
    expect(within(evidence).getAllByText('ISO 30401')).toHaveLength(2);
    expect(within(evidence).getByText('SKOS')).toBeInTheDocument();
    expect(within(evidence).getByText('PROV-O')).toBeInTheDocument();
    const evidenceSummary = within(evidence).getByRole('region', {
      name: '定义依据摘要',
    });
    expect(within(evidenceSummary).getAllByText('支持什么')).toHaveLength(3);
    expect(within(evidenceSummary).getAllByText('不能证明什么')).toHaveLength(
      3,
    );
    expect(within(evidence).getByText(/不是行业统一定义/)).toBeInTheDocument();
  });

  it('keeps a complete and versioned definition source inventory', () => {
    expect(definitionSourceGroups).toHaveLength(4);
    expect(
      definitionSourceGroups.flatMap((group) => group.sources),
    ).toHaveLength(14);
    expect(
      definitionSourceGroups
        .flatMap((group) => group.sources)
        .map((source) => source.name),
    ).toEqual(
      expect.arrayContaining([
        'ISO/TC 260 知识管理工作组公开说明',
        'ISO 30401:2018',
        'ISO 55000:2024',
        'ISO 1087:2019',
        'SKOS Reference',
        'RDF 1.1 Concepts',
        'OWL 2 Overview',
        'PROV-DM / PROV-O',
        'SHACL',
        'FAIR Guiding Principles',
      ]),
    );
  });

  it('presents four groups of detailed definition evidence with source links', () => {
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);
    const library = screen.getByRole('region', { name: '权威依据资料库' });

    expect(within(library).getByText('知识、情境与行动')).toBeInTheDocument();
    expect(within(library).getByText('资产化与管理体系')).toBeInTheDocument();
    expect(within(library).getByText('概念与机器表达')).toBeInTheDocument();
    expect(within(library).getByText('追溯、校验与复用')).toBeInTheDocument();

    const iso30401 = within(library).getByRole('button', {
      name: /ISO 30401:2018/,
    });
    expect(iso30401).toHaveAttribute('aria-expanded', 'false');
    expect(
      within(library).getByRole('link', {
        name: '查看官方原文 ISO/TC 260 知识管理工作组公开说明',
      }),
    ).toHaveAttribute('target', '_blank');
  });

  it('expands individual sources and supports expand all and collapse all', async () => {
    const user = userEvent.setup();
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);
    const library = screen.getByRole('region', { name: '权威依据资料库' });
    const iso30401 = within(library).getByRole('button', {
      name: /ISO 30401:2018/,
    });

    await user.click(iso30401);
    expect(iso30401).toHaveAttribute('aria-expanded', 'true');
    expect(
      within(library).getByText(/建立、实施、维护、评审和持续改进/),
    ).toBeInTheDocument();

    await user.click(
      within(library).getByRole('button', { name: '展开全部依据' }),
    );
    expect(
      within(library).getAllByRole('button', { expanded: true }),
    ).toHaveLength(14);

    await user.click(
      within(library).getByRole('button', { name: '收起全部依据' }),
    );
    expect(
      within(library).getAllByRole('button', { expanded: false }),
    ).toHaveLength(14);
  });

  it('expands a challenge into four explicit reasoning layers', async () => {
    const user = userEvent.setup();
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const trigger = screen.getByRole('button', {
      name: /没有Owner，知识就不存在了吗？/,
    });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('我们的当前判断')).toBeInTheDocument();
    expect(screen.getByText('理论或标准依据')).toBeInTheDocument();
    expect(screen.getByText('RB具体案例')).toBeInTheDocument();
    expect(screen.getByText('尚待企业决定的边界')).toBeInTheDocument();
    expect(screen.getAllByText('原则已有依据').length).toBeGreaterThan(0);
    expect(screen.getByText('本题结论')).toBeInTheDocument();
    expect(
      screen.getByText(/知识可能存在，但没有责任主体时/),
    ).toBeInTheDocument();

    const detail = screen.getByRole('region', {
      name: '没有Owner，知识就不存在了吗？依据详情',
    });
    expect(within(detail).getByText('原则已有依据')).toBeInTheDocument();
    expect(within(detail).getByText('ISO 30401')).toHaveClass(
      'challenge-source-chip',
    );
    expect(within(detail).getByText('PROV-O')).toHaveClass(
      'challenge-source-chip',
    );
  });

  it('collapses the open challenge when the discussion is restarted', async () => {
    const user = userEvent.setup();
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const trigger = screen.getByRole('button', {
      name: /没有Owner，知识就不存在了吗？/,
    });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByRole('button', { name: '重新开始讨论' }));

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps enterprise decisions inside the definition argument', () => {
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const evidence = screen.getByRole('region', {
      name: '这个定义从哪里来，推导到哪里为止？',
    });
    expect(
      within(evidence).getByText('外部依据不能替企业决定什么？'),
    ).toBeInTheDocument();
    expect(within(evidence).getByText(/证据如何分级/)).toBeInTheDocument();
    expect(screen.queryByText('依据分层与正式引用')).not.toBeInTheDocument();
  });

  it('builds the RB claim into a contextual knowledge unit and resets it', async () => {
    const user = userEvent.setup();
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const rbCase = screen.getByRole('region', { name: 'RB关系性案例' });
    expect(within(rbCase).getByText('门店达成率权重为40%')).toBeInTheDocument();
    expect(
      within(rbCase).queryByText('属于RB区域绩效模型'),
    ).not.toBeInTheDocument();

    await user.click(
      within(rbCase).getByRole('button', { name: '补充下一项上下文' }),
    );
    expect(within(rbCase).getByText('属于RB区域绩效模型')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '重新开始讨论' }));
    expect(
      within(rbCase).queryByText('属于RB区域绩效模型'),
    ).not.toBeInTheDocument();
  });

  it('assigns a responsible owner before the knowledge version is published', () => {
    const ownerIndex = contextSteps.findIndex(({ text }) =>
      text.includes('Business Owner'),
    );
    const sourceIndex = contextSteps.findIndex(({ text }) =>
      text.includes('来源于已审批制度'),
    );
    const versionIndex = contextSteps.findIndex(({ text }) =>
      text.includes('当前发布版本'),
    );

    expect(sourceIndex).toBeGreaterThanOrEqual(0);
    expect(ownerIndex).toBeGreaterThanOrEqual(0);
    expect(versionIndex).toBeGreaterThanOrEqual(0);
    expect(
      contextSteps.filter(({ text }) => text.includes('Business Owner')),
    ).toHaveLength(1);
    expect(ownerIndex).toBeGreaterThan(sourceIndex);
    expect(ownerIndex).toBeLessThan(versionIndex);
    expect(contextSteps[ownerIndex]).toEqual({
      text: 'Business Owner：陈晓 · 绩效业务负责人',
      riskSolved:
        '明确由谁对业务定义、冲突处理、变更发起和到期复核负责；正式发布仍需Reviewer独立审核。',
    });
  });

  it('separates definition evaluation from five-layer asset evaluation', () => {
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    const definitionEvaluation = screen.getByRole('region', {
      name: '用正例、反例和边界例检验定义',
    });
    for (const caseType of [
      '正例 · 业务规则',
      '正例 · 实践经验',
      '反例 · 孤立数据',
      '反例 · 原始材料',
      '边界例 · 价值不足',
      '边界例 · 组织属性不足',
    ]) {
      expect(
        within(definitionEvaluation).getByText(caseType),
      ).toBeInTheDocument();
    }
    expect(
      within(definitionEvaluation).getByText('跨角色分类一致率'),
    ).toBeInTheDocument();
    expect(
      within(definitionEvaluation).getByText('非知识内容误识别率'),
    ).toBeInTheDocument();
    expect(
      within(definitionEvaluation).getByText(/不满足核心定义/),
    ).toBeInTheDocument();

    const assetEvaluation = screen.getByRole('region', {
      name: '用五层评测检验单条知识资产',
    });
    const list = within(assetEvaluation).getByRole('list', {
      name: '知识资产五层有效性',
    });
    expect(within(list).getAllByRole('listitem')).toHaveLength(5);
    expect(within(list).getByText('结构合规')).toBeInTheDocument();
    expect(within(list).getByText('语义清晰')).toBeInTheDocument();
    expect(within(list).getByText('事实正确')).toBeInTheDocument();
    expect(within(list).getByText('任务可用')).toBeInTheDocument();
    expect(within(list).getByText('时间有效')).toBeInTheDocument();
    expect(screen.getByText(/有效不是永久标签/)).toBeInTheDocument();
  });

  it('separates current consensus from the next granularity topic', () => {
    render(<KnowledgeStandardsPage onNavigate={vi.fn()} />);

    expect(screen.getByText('本次初步共识 v0.1')).toBeInTheDocument();
    expect(screen.getByText('待团队确认')).toBeInTheDocument();
    expect(screen.getByText(/不是行业最终标准/)).toBeInTheDocument();
    expect(screen.getByText('建议确认的初步共识')).toBeInTheDocument();
    expect(screen.getByText('明确留到下一阶段')).toBeInTheDocument();
    expect(screen.getByText('知识资产的最小合理粒度')).toBeInTheDocument();
    expect(
      screen.getByText('术语、事实、规则、模型、经验和文档的分类准入'),
    ).toBeInTheDocument();
  });

  it('keeps only a short semantic bridge between object formation and reverse validation', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(<KnowledgeStandardsPage onNavigate={onNavigate} />);

    const objectCase = screen.getByRole('region', { name: 'RB关系性案例' });
    const bridge = screen.getByRole('region', {
      name: '从合格知识资产到 AI 可用事理模型',
    });
    const challenge = screen.getByRole('region', {
      name: '为什么这个定义仍然可能不成立？',
    });

    expect(objectCase.compareDocumentPosition(bridge)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(bridge.compareDocumentPosition(challenge)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(
      within(bridge).getByText(/05B · 从资格到机器表达/),
    ).toBeInTheDocument();
    expect(within(bridge).getByText(/准入先于语义建模/)).toBeInTheDocument();
    expect(
      within(bridge).getByText(/完整的 7\+1 教学模块放在“知识的下一步”/),
    ).toBeInTheDocument();
    for (const fullName of [
      'Resource Description Framework',
      'Web Ontology Language',
      'Simple Knowledge Organization System',
      'Semantic Web Rule Language',
      'Semantic Markup for Web Services',
      'Open Digital Rights Language',
      'SPARQL Protocol and RDF Query Language',
    ]) {
      expect(within(bridge).queryByText(fullName)).not.toBeInTheDocument();
    }
    expect(
      within(bridge).getByRole('heading', {
        name: '从合格知识资产到 AI 可用事理模型',
        level: 2,
      }),
    ).toBeInTheDocument();

    await user.click(
      within(bridge).getByRole('button', {
        name: '去“知识的下一步”查看完整 7+1',
      }),
    );
    expect(onNavigate).toHaveBeenCalledWith('knowledge-next');
  });
});
