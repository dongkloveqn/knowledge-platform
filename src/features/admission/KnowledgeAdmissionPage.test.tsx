import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { KnowledgeAdmissionPage } from './KnowledgeAdmissionPage';
import {
  admissionCases,
  admissionMatrix,
  knowledgeTypeProtocols,
  standardReferenceCatalog,
} from './knowledgeAdmissionData';

describe('KnowledgeAdmissionPage', () => {
  it('presents the complete eight-stage admission review path', () => {
    render(<KnowledgeAdmissionPage onNavigate={vi.fn()} />);

    expect(
      screen.getByRole('heading', {
        name: '知识应该以多大粒度进入治理？',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8);
    expect(screen.getByText(/携带必要上下文后/)).toBeInTheDocument();
    const granularity = screen.getByRole('region', {
      name: '一条知识应该拆到什么程度？',
    });
    for (const question of [
      '含义与边界',
      '上下文完整',
      '可单独验证',
      '责任可归属',
      '变化可管理',
      '可引用消费',
    ]) {
      expect(within(granularity).getByText(question)).toBeInTheDocument();
    }
    expect(within(granularity).getByText(/第一道门不通过/)).toBeInTheDocument();
    expect(within(granularity).getByText('拆得太粗')).toBeInTheDocument();
    expect(within(granularity).getByText('拆得太细')).toBeInTheDocument();
    expect(within(granularity).getByText('合理粒度')).toBeInTheDocument();
    expect(screen.getByText('原子知识')).toBeInTheDocument();
    expect(screen.getByText('复合知识对象')).toBeInTheDocument();
    expect(screen.getByText('知识包')).toBeInTheDocument();
    expect(screen.getByText('第二阶段初步共识 v0.1')).toBeInTheDocument();
  });

  it('defines eight cases, six type protocols, and a complete admission matrix', () => {
    expect(admissionCases).toHaveLength(8);
    expect(knowledgeTypeProtocols.map((protocol) => protocol.name)).toEqual([
      '术语',
      '事实',
      '规则',
      '模型',
      '经验',
      '文档',
    ]);
    for (const protocol of knowledgeTypeProtocols) {
      expect(protocol).toEqual(
        expect.objectContaining({
          defaultPosition: expect.any(String),
          minimumUnit: expect.any(String),
          evidence: expect.any(String),
          validation: expect.any(String),
          review: expect.any(String),
          risk: expect.any(String),
          basisConclusion: expect.any(String),
          standards: expect.arrayContaining([
            expect.objectContaining({
              id: expect.any(String),
              name: expect.any(String),
              url: expect.stringMatching(/^https:\/\//),
              status: expect.any(String),
              accessedAt: '2026-07-21',
              supportLevel:
                expect.stringMatching(/直接规范对象或表达|提供治理或验证参考/),
              contribution: expect.any(String),
              limitation: expect.any(String),
            }),
          ]),
          enterpriseBoundary: expect.any(String),
        }),
      );
    }
    expect(admissionMatrix).toHaveLength(6);
  });

  it('reveals the recommendation, reason, and participant choice only after selection', async () => {
    const user = userEvent.setup();
    render(<KnowledgeAdmissionPage onNavigate={vi.fn()} />);

    const caseCard = screen.getByRole('article', {
      name: '一份已经审批的绩效制度文档',
    });
    const reveal = within(caseCard).getByRole('button', {
      name: '查看平台建议',
    });
    expect(reveal).toBeDisabled();

    await user.click(within(caseCard).getByRole('radio', { name: '正式准入' }));
    await user.click(reveal);

    expect(
      within(caseCard).getByText('平台建议：来源材料'),
    ).toBeInTheDocument();
    expect(
      within(caseCard).getByText(/整份文档默认是来源材料/),
    ).toBeInTheDocument();
    expect(
      within(caseCard).getByText('你的选择：正式准入'),
    ).toBeInTheDocument();
  });

  it('resets all eight case choices without changing static content', async () => {
    const user = userEvent.setup();
    render(<KnowledgeAdmissionPage onNavigate={vi.fn()} />);

    const selectedChoices = admissionCases.map((caseItem) => {
      const caseCard = screen.getByRole('article', { name: caseItem.title });
      return within(caseCard).getByRole('radio', { name: '正式准入' });
    });
    for (const choice of selectedChoices) await user.click(choice);

    const firstCase = screen.getByRole('article', {
      name: admissionCases[0].title,
    });
    await user.click(
      within(firstCase).getByRole('button', { name: '查看平台建议' }),
    );
    expect(within(firstCase).getByRole('status')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '重新开始讨论' }));

    for (const choice of selectedChoices) expect(choice).not.toBeChecked();
    expect(within(firstCase).queryByRole('status')).not.toBeInTheDocument();
    expect(screen.getByText('六类知识的分类准入协议')).toBeInTheDocument();
  });

  it('keeps documents, experience, raw data, AI publication, and action risk inside their boundaries', () => {
    render(<KnowledgeAdmissionPage onNavigate={vi.fn()} />);

    expect(screen.getByText(/文档默认是来源材料/)).toBeInTheDocument();
    expect(screen.getByText(/经验默认进入候选池/)).toBeInTheDocument();
    expect(
      screen.getByText(/原始数据记录不天然等于知识资产/),
    ).toBeInTheDocument();
    expect(screen.getByText(/AI 抽取结果不得自动正式发布/)).toBeInTheDocument();
    expect(screen.getByText(/行动风险是跨类型叠加维度/)).toBeInTheDocument();
    expect(
      screen.getByText(/正式发布后的暂停、过期、废止/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/多个低风险对象聚合后也可能升级/),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/企业决定/).length).toBeGreaterThan(0);
  });

  it('states the evidence strength and official basis of every knowledge type', () => {
    render(<KnowledgeAdmissionPage onNavigate={vi.fn()} />);

    expect(
      screen.getByText(/不是某一项国际标准规定的统一分类/),
    ).toBeInTheDocument();
    expect(screen.getAllByText('直接规范对象或表达').length).toBeGreaterThan(0);
    expect(screen.getAllByText('提供治理或验证参考').length).toBeGreaterThan(0);
    expect(
      screen.getByText(/经验的结构和准入协议主要由企业设计/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'ISO 704:2022（在新窗口打开）' }),
    ).toHaveAttribute('href', 'https://www.iso.org/standard/79077.html');
    expect(
      screen.getAllByRole('link', { name: 'OMG DMN 1.5（在新窗口打开）' }),
    ).toHaveLength(2);
    expect(
      screen.getByRole('link', { name: 'ISO 30401:2018（在新窗口打开）' }),
    ).toBeInTheDocument();
    const standardCount = knowledgeTypeProtocols.reduce(
      (count, protocol) => count + protocol.standards.length,
      0,
    );
    expect(screen.getAllByText(/核对日期 2026-07-21/)).toHaveLength(
      standardCount,
    );
  });

  it('keeps one canonical official reference for every cited standard', () => {
    const references = Object.values(standardReferenceCatalog);
    expect(references).toHaveLength(11);
    expect(new Set(references.map((reference) => reference.id)).size).toBe(
      references.length,
    );
    expect(new Set(references.map((reference) => reference.url)).size).toBe(
      references.length,
    );
    for (const reference of references) {
      expect(() => new URL(reference.url)).not.toThrow();
      expect(reference.url).toMatch(/^https:\/\//);
    }
  });
});
