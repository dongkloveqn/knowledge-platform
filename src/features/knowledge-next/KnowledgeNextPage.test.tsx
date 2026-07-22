import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { KnowledgeNextPage } from './KnowledgeNextPage';
import {
  experienceStages,
  semanticGoalContract,
  semanticTeachingStandards,
} from './knowledgeNextData';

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

  it('orders the eight teaching chapters from document limits through governance boundaries', () => {
    render(<KnowledgeNextPage />);

    expect(
      [
        'kn-thesis-title',
        'kn-opening-case-title',
        'kn-loop-title',
        'kn-semantic-primer-title',
        'kn-experience-title',
        'kn-stage-title',
        'kn-rb-title',
        'kn-boundary-title',
      ].map((id) => document.getElementById(id)?.textContent),
    ).toEqual([
      '为什么文档知识还不够？',
      '面对一条规则，为什么专家和新人采取不同动作？',
      '事实—事理—行动—反馈闭环',
      '从业务事理到机器可用语义：7+1',
      '经验不是一句“最佳实践”',
      '五步经验资产化',
      'RB 异常处置：从专家判断到受控行动',
      '经验治理边界',
    ]);
    expect(
      screen
        .getAllByText(/^(0[1-8]) · /)
        .map((element) => element.textContent?.slice(0, 2)),
    ).toEqual(['01', '02', '03', '04', '05', '06', '07', '08']);
  });

  it('explains the design intent before the cards and closes with the combined power loop', () => {
    render(<KnowledgeNextPage />);
    const primer = screen.getByRole('region', {
      name: '从业务事理到机器可用语义：7+1',
    });

    const intent = within(primer).getByRole('region', {
      name: '为什么不是一种万能语言？',
    });
    expect(intent).toHaveTextContent(
      '7+1 把混杂在文档、代码、经验和 Prompt 中的业务判断，拆成可分别定义、验证、版本化和组合的业务契约。',
    );
    for (const advantage of [
      '职责分离',
      '组合复用',
      '可信追溯',
      '可执行、可评估',
    ]) {
      expect(within(intent).getByText(advantage)).toBeInTheDocument();
    }
    const overview = primer.querySelector('.kn-order-walkthrough');
    const firstCard = primer.querySelector('.kn-semantic-card');
    expect(overview).not.toBeNull();
    expect(firstCard).not.toBeNull();
    expect((overview as Node).compareDocumentPosition(intent)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(intent.compareDocumentPosition(firstCard as Node)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );

    const powerLoop = within(primer).getByRole('region', {
      name: '7+1 组合后有什么威力？',
    });
    for (const step of ['来源', '语义契约', 'AI 认知与行动', '反馈']) {
      expect(within(powerLoop).getByText(step)).toBeInTheDocument();
    }
    expect(powerLoop).toHaveTextContent(/材料与专家经验/);
    expect(powerLoop).toHaveTextContent(/可理解、推理与受控行动/);
    expect(powerLoop).toHaveTextContent(/评估结果回流/);
    const plusOne = primer.querySelector('.kn-plus-one-contract');
    expect(
      plusOne?.compareDocumentPosition(powerLoop) ??
        Node.DOCUMENT_POSITION_PRECEDING,
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it('teaches all seven specifications with syntax, artifact, use, boundary, and one connected example', () => {
    render(<KnowledgeNextPage />);
    const primer = screen.getByRole('region', {
      name: '从业务事理到机器可用语义：7+1',
    });

    expect(semanticTeachingStandards).toHaveLength(7);
    expect(
      semanticTeachingStandards.map(({ abbreviation }) => abbreviation),
    ).toEqual([
      'RDF',
      'OWL',
      'SKOS',
      'SWRL',
      'BPMN 2.0 + OWL-S',
      'ODRL',
      'SPARQL',
    ]);
    expect(semanticTeachingStandards.map(({ format }) => format)).toEqual([
      'Turtle',
      'Turtle',
      'Turtle',
      'SWRL presentation syntax',
      'BPMN 2.0 XML + Turtle（OWL-S 1.1 词汇）',
      'JSON-LD',
      'SPARQL 查询',
    ]);

    for (const standard of semanticTeachingStandards) {
      expect(standard.id.trim()).not.toBe('');
      expect(standard.fullName.trim()).not.toBe('');
      expect(standard.exampleGoal.trim()).not.toBe('');
      expect(standard.code.trim()).not.toBe('');
      expect(standard.codeOutcome.trim()).not.toBe('');
      expect(standard.syntaxNotes.length).toBeGreaterThan(0);
      expect(new URL(standard.sourceUrl).protocol).toBe('https:');
      expect(standard).toEqual(
        expect.objectContaining({
          fullName: expect.any(String),
          status: expect.any(String),
          format: expect.any(String),
          exampleGoal: expect.any(String),
          code: expect.any(String),
          syntaxNotes: expect.any(Array),
          codeOutcome: expect.any(String),
          artifact: expect.any(String),
          platformUse: expect.any(String),
          boundary: expect.any(String),
          orderMapping: expect.any(String),
        }),
      );
      const card = within(primer).getByRole('article', {
        name: `${standard.abbreviation} ${standard.fullName}`,
      });
      expect(within(card).getByText(standard.fullName)).toBeInTheDocument();
      expect(within(card).getByText(standard.status)).toBeInTheDocument();
      expect(within(card).getByText(standard.format)).toBeInTheDocument();
      expect(within(card).getByText(standard.artifact)).toBeInTheDocument();
      expect(within(card).getByText(standard.platformUse)).toBeInTheDocument();
      expect(within(card).getByText(standard.boundary)).toBeInTheDocument();
      expect(within(card).getByText(standard.exampleGoal)).toBeInTheDocument();
      expect(within(card).getByText(standard.codeOutcome)).toBeInTheDocument();
      expect(within(card).getByText(standard.orderMapping)).toBeInTheDocument();
      expect(card.querySelector('code')?.textContent).toBe(standard.code);
      if (standard.secondaryExample) {
        const exampleCodes = card.querySelectorAll(
          '.kn-semantic-code-scroll code',
        );
        expect(exampleCodes).toHaveLength(2);
        expect(exampleCodes[1]?.textContent).toBe(
          standard.secondaryExample.code,
        );
      }
      for (const note of standard.syntaxNotes) {
        expect(card).toHaveTextContent(note.replaceAll('`', ''));
      }
      const sourceLink = within(card).getByRole('link', {
        name: `查看 ${standard.sourceLabel ?? `${standard.abbreviation} ${standard.status}`} 规范证据（在新窗口打开）`,
      });
      expect(sourceLink).toHaveAttribute('href', standard.sourceUrl);
      expect(sourceLink).toHaveAttribute('target', '_blank');
      expect(sourceLink).toHaveAttribute('rel', 'noreferrer');
      expect(
        within(card).getByLabelText(
          `${standard.abbreviation} 教学代码，可横向滚动`,
        ),
      ).toHaveAttribute('tabindex', '0');
    }

    expect(new Set(semanticTeachingStandards.map(({ id }) => id)).size).toBe(7);
    expect(
      semanticTeachingStandards.map(({ abbreviation, status, sourceUrl }) => [
        abbreviation,
        status,
        sourceUrl,
      ]),
    ).toEqual([
      ['RDF', 'W3C Recommendation', 'https://www.w3.org/TR/rdf11-concepts/'],
      ['OWL', 'W3C Recommendation', 'https://www.w3.org/TR/owl2-overview/'],
      ['SKOS', 'W3C Recommendation', 'https://www.w3.org/TR/skos-reference/'],
      ['SWRL', 'W3C Member Submission', 'https://www.w3.org/submissions/SWRL/'],
      [
        'BPMN 2.0 + OWL-S',
        'OMG Specification + W3C Member Submission',
        'https://www.w3.org/submissions/OWL-S/',
      ],
      ['ODRL', 'W3C Recommendation', 'https://www.w3.org/TR/odrl-model/'],
      [
        'SPARQL',
        'W3C Recommendation',
        'https://www.w3.org/TR/sparql11-overview/',
      ],
    ]);
    expect(
      semanticTeachingStandards.find(
        ({ abbreviation }) => abbreviation === 'BPMN 2.0 + OWL-S',
      ),
    ).toMatchObject({
      status: 'OMG Specification + W3C Member Submission',
      sourceUrl: 'https://www.w3.org/submissions/OWL-S/',
      companionSource: {
        label: 'OMG BPMN 2.0.2',
        url: 'https://www.omg.org/spec/BPMN/2.0.2/',
      },
    });
    const processCard = within(primer).getByRole('article', {
      name: /BPMN 2\.0 \+ OWL-S/,
    });
    expect(
      within(processCard).getByRole('link', {
        name: /OMG BPMN 2\.0\.2.*在新窗口打开/,
      }),
    ).toHaveAttribute('href', 'https://www.omg.org/spec/BPMN/2.0.2/');
    const processStandard = semanticTeachingStandards.find(
      ({ abbreviation }) => abbreviation === 'BPMN 2.0 + OWL-S',
    );
    const bpmnDocument = new DOMParser().parseFromString(
      processStandard?.code ?? '',
      'application/xml',
    );
    expect(bpmnDocument.querySelector('parsererror')).toBeNull();
    const bpmnElements = Array.from(bpmnDocument.getElementsByTagName('*'));
    const ids = new Set(
      bpmnElements.map((element) => element.getAttribute('id')).filter(Boolean),
    );
    const sequenceFlows = bpmnElements.filter(
      (element) => element.localName === 'sequenceFlow',
    );
    expect(sequenceFlows).toHaveLength(3);
    for (const flow of sequenceFlows) {
      expect(ids.has(flow.getAttribute('sourceRef'))).toBe(true);
      expect(ids.has(flow.getAttribute('targetRef'))).toBe(true);
    }
    expect(processStandard?.secondaryExample?.code).toMatch(
      /describedBy ex:CreateShipmentProcess[\s\S]*AtomicProcess[\s\S]*Input[\s\S]*parameterType/,
    );
    expect(processStandard?.syntaxNotes.join(' ')).toMatch(
      /Profile.*Grounding.*省略.*不能发现或直接调用 API/,
    );
    const odrlCode = semanticTeachingStandards.find(
      ({ abbreviation }) => abbreviation === 'ODRL',
    )?.code;
    expect(JSON.parse(odrlCode ?? '{}')).toMatchObject({
      '@type': 'Set',
      uid: 'https://example.com/order/policy/order-report-use',
      permission: [{ action: 'use' }],
    });
  });

  it('separates evidence statuses, the plus-one JSON contract, and execution boundaries', () => {
    render(<KnowledgeNextPage />);
    const primer = screen.getByRole('region', {
      name: '从业务事理到机器可用语义：7+1',
    });

    expect(
      semanticTeachingStandards.find(
        ({ abbreviation }) => abbreviation === 'SWRL',
      ),
    ).toMatchObject({ status: 'W3C Member Submission' });
    expect(
      semanticTeachingStandards.find(
        ({ abbreviation }) => abbreviation === 'BPMN 2.0 + OWL-S',
      ),
    ).toMatchObject({
      status: 'OMG Specification + W3C Member Submission',
    });
    expect(
      within(primer).getByText(/华为“7\+1”是工程组合框架/),
    ).toBeInTheDocument();
    expect(
      within(primer).getByText(/不是一套整体的 W3C 标准/),
    ).toBeInTheDocument();
    expect(
      within(primer).getByText(/不是行业统一标准或已经被普遍实证的唯一方案/),
    ).toBeInTheDocument();
    expect(within(primer).getByText(/不是固定流水线/)).toBeInTheDocument();
    expect(
      within(primer).getByText(/并非所有知识资产都必须本体化/),
    ).toBeInTheDocument();
    expect(
      within(primer).getByRole('heading', {
        name: '+1 · 目标与评估合同',
        level: 3,
      }),
    ).toBeInTheDocument();
    expect(within(primer).getByText(/不是第八种语义语言/)).toBeInTheDocument();
    expect(
      within(primer).getAllByText(/ODRL 只表达策略，不负责运行时鉴权与拦截/),
    ).not.toHaveLength(0);
    expect(
      within(primer).getAllByText(
        /SPARQL 查询或更新语义图数据，不等于真实业务动作已经执行/,
      ),
    ).not.toHaveLength(0);
    const contractCode = primer.querySelector('.kn-plus-one-contract code');
    expect(contractCode).toHaveTextContent('判断订单是否可以发货');
    expect(contractCode).toHaveTextContent('successCriteria');
    expect(contractCode).toHaveTextContent('businessOutcome');
    expect(JSON.parse(contractCode?.textContent ?? '{}')).toEqual({
      task: '判断订单是否可以发货',
      successCriteria: [
        '只使用已支付且库存已锁定的订单',
        '说明判断依据与规则版本',
        '高风险订单必须转人工复核',
      ],
      businessOutcome: {
        metric: '误发货率',
        target: '<= 0.1%',
      },
    });
    for (const note of semanticGoalContract.syntaxNotes) {
      expect(primer).toHaveTextContent(note.replaceAll('`', ''));
    }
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
    for (const page of ['第 81—84 页', '第 5 页', '第 11 页', '第 22—24 页']) {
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
