import {
  Boxes,
  CheckCircle2,
  CircleHelp,
  Layers3,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import type { PageId } from '../../types/navigation';
import { StandardsTopicTabs } from '../standards/StandardsTopicTabs';
import {
  type AdmissionChoice,
  admissionCases,
  admissionChoices,
  admissionConsensus,
  admissionMatrix,
  boundaryQuestions,
  knowledgeTypeProtocols,
} from './knowledgeAdmissionData';

type KnowledgeAdmissionPageProps = {
  onNavigate: (page: PageId) => void;
};

const objectLayers = [
  {
    name: '原子知识',
    description: '可独立定义、验证、负责和版本化的最小知识主张。',
    example: '例如：一个术语定义、一条带边界的规则或一个可核验事实。',
  },
  {
    name: '复合知识对象',
    description: '由多个原子知识按稳定关系组成，整体承担一项完整业务语义。',
    example: '例如：绩效指标、评分模型、处置方案或端到端业务流程。',
  },
  {
    name: '知识包',
    description: '围绕任务或场景编排多个对象、来源材料与消费说明。',
    example: '例如：区域绩效评审包或门店异常诊断包。',
  },
] as const;

const granularityExamples = [
  {
    label: '拆得太粗',
    content: '整份《门店退款管理制度》',
    explanation: '混合了背景、术语、多条规则和附件，无法分别负责、验证和变更。',
    tone: 'coarse',
  },
  {
    label: '拆得太细',
    content: '“超过 500 元”',
    explanation:
      '丢失了业务对象、适用范围、触发动作和生效条件，已经无法表达知识。',
    tone: 'fragment',
  },
  {
    label: '合理粒度',
    content:
      '直营网点单笔退款超过 500 元时，必须由店长复核；2026 年 7 月 1 日生效。',
    explanation: '保留了核心主张与必要环境，同时可以单独验证、负责和版本化。',
    tone: 'right',
  },
] as const;

const granularityGates = [
  {
    name: '第一道门 · 语义完整性',
    question: '拆开以后，它还是一条完整知识吗？',
    decision: '缺少核心主张或必要上下文时，必须停止拆分。',
    checks: [
      ['含义与边界', '说清楚发生了什么、为什么或应该怎么做。'],
      ['上下文完整', '保留适用对象、场景、时间、条件、关系与例外。'],
    ],
  },
  {
    name: '第二道门 · 可单独治理',
    question: '语义完整以后，是否值得成为一个治理对象？',
    decision: '四项越能单独成立，越适合作为原子知识治理。',
    checks: [
      ['可单独验证', '能针对主张及其上下文提供证据并判断有效性。'],
      ['责任可归属', '有明确 Owner 对正确性、边界和保鲜负责。'],
      ['变化可管理', '变化时能识别影响范围并形成独立版本。'],
      ['可引用消费', '人、系统或 Agent 会把它作为完整单元使用。'],
    ],
  },
] as const;

export function KnowledgeAdmissionPage({
  onNavigate,
}: KnowledgeAdmissionPageProps) {
  const [choices, setChoices] = useState<Record<string, AdmissionChoice>>({});
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());

  function choose(caseId: string, choice: AdmissionChoice) {
    if (choices[caseId] === choice) return;
    setChoices((current) => ({ ...current, [caseId]: choice }));
    setRevealed((current) => {
      const next = new Set(current);
      next.delete(caseId);
      return next;
    });
  }

  function reveal(caseId: string) {
    setRevealed((current) => new Set(current).add(caseId));
  }

  function resetDiscussion() {
    setChoices({});
    setRevealed(new Set());
  }

  return (
    <div className="knowledge-admission-page">
      <header className="standard-page-heading admission-page-heading">
        <div>
          <small>KNOWLEDGE ADMISSION STANDARD</small>
          <h1>知识应该以多大粒度进入治理？</h1>
          <p>从粒度、类型和对象层级建立可执行、可复核的分类准入协议。</p>
        </div>
        <span className="standard-version">规范草案 v0.1</span>
      </header>

      <StandardsTopicTabs
        activePage="standards-admission"
        onNavigate={onNavigate}
      />

      <section
        className="admission-section admission-opening"
        aria-labelledby="admission-cases-title"
      >
        <div className="standard-section-kicker">
          <CircleHelp size={18} /> 01 · 先做判断
        </div>
        <h2 id="admission-cases-title">这些内容应该以什么方式准入？</h2>
        <p>
          先判断准入状态，再对照平台给出的知识类型与理由，避免把“是什么”和“能否发布”混为一谈。
        </p>
        <div className="admission-case-grid">
          {admissionCases.map((caseItem, index) => {
            const choice = choices[caseItem.id];
            const isRevealed = revealed.has(caseItem.id);
            return (
              <article
                aria-label={caseItem.title}
                className="admission-case-card"
                key={caseItem.id}
              >
                <header>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{caseItem.title}</h3>
                </header>
                <p>{caseItem.description}</p>
                <fieldset aria-label={`${caseItem.title}准入选择`}>
                  <legend>你的判断</legend>
                  {admissionChoices.map((option) => (
                    <label className="admission-choice-option" key={option}>
                      <input
                        checked={choice === option}
                        name={`${caseItem.id}-admission-choice`}
                        onChange={() => choose(caseItem.id, option)}
                        type="radio"
                        value={option}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </fieldset>
                <button
                  className="admission-reveal-button"
                  disabled={!choice}
                  onClick={() => reveal(caseItem.id)}
                  type="button"
                >
                  查看平台建议
                </button>
                {isRevealed && choice ? (
                  <div
                    aria-live="polite"
                    className="admission-case-answer"
                    role="status"
                  >
                    <strong>平台建议：{caseItem.recommendation}</strong>
                    <p>{caseItem.reason}</p>
                    <span className="admission-choice-summary">
                      你的选择：{choice}
                    </span>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="admission-section granularity-principle"
        aria-labelledby="granularity-title"
      >
        <div className="standard-section-kicker">02 · 理解粒度</div>
        <h2 id="granularity-title">一条知识应该拆到什么程度？</h2>
        <blockquote>
          <strong>最小合理粒度：</strong>
          携带必要上下文后，可以被单独治理的最小完整业务主张。
        </blockquote>
        <div className="granularity-formula">
          <span className="granularity-formula-label">知识单元</span>
          <b>=</b>
          <strong>核心业务主张</strong>
          <b>+</b>
          <strong>必要上下文</strong>
          <small>不是脱离环境的最短文本片段</small>
        </div>
        <div className="granularity-example-grid">
          {granularityExamples.map((example) => (
            <article
              className={`granularity-example ${example.tone}`}
              key={example.label}
            >
              <span className="granularity-example-label">{example.label}</span>
              <strong>{example.content}</strong>
              <p>{example.explanation}</p>
            </article>
          ))}
        </div>
        <div className="granularity-gates">
          {granularityGates.map((gate) => (
            <article key={gate.name}>
              <header>
                <span>{gate.name}</span>
                <h3>{gate.question}</h3>
              </header>
              <div className="granularity-checks">
                {gate.checks.map(([title, description]) => (
                  <div key={title}>
                    <strong>{title}</strong>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
              <p className="granularity-gate-decision">{gate.decision}</p>
            </article>
          ))}
        </div>
        <p className="granularity-decision-note">
          <strong>判断顺序：</strong>
          先保证语义和上下文完整，再判断能否单独治理。第一道门不通过，就不能为了“颗粒细”继续拆；第二道门不通过，可以保留为复合对象的属性、关系或来源材料。
        </p>
      </section>

      <section className="admission-section" aria-labelledby="protocol-title">
        <div className="standard-section-kicker">03 · 分类协议</div>
        <h2 id="protocol-title">六类知识的分类准入协议</h2>
        <p>类型不是标签列表；每一类都要明确默认定位、最小单元和准入证据。</p>
        <aside className="protocol-standard-declaration">
          <ShieldAlert size={18} />
          <p>
            <strong>依据声明：</strong>
            这六类不是某一项国际标准规定的统一分类，而是平台使用成熟标准作为积木形成的企业治理框架。下面逐条说明标准支持什么、不支持什么，以及仍需企业决定的边界。
          </p>
        </aside>
        <div className="knowledge-protocol-grid">
          {knowledgeTypeProtocols.map((protocol) => (
            <article className="knowledge-protocol-card" key={protocol.name}>
              <header>
                <Sparkles size={17} />
                <h3>{protocol.name}</h3>
                <span>{protocol.defaultPosition}</span>
              </header>
              <dl>
                <div>
                  <dt>最小治理单元</dt>
                  <dd>{protocol.minimumUnit}</dd>
                </div>
                <div>
                  <dt>证据</dt>
                  <dd>{protocol.evidence}</dd>
                </div>
                <div>
                  <dt>验证</dt>
                  <dd>{protocol.validation}</dd>
                </div>
                <div>
                  <dt>复核</dt>
                  <dd>{protocol.review}</dd>
                </div>
                <div>
                  <dt>主要风险</dt>
                  <dd>{protocol.risk}</dd>
                </div>
              </dl>
              <section className="protocol-standard-basis">
                <header>
                  <span>依据结论</span>
                </header>
                <p className="protocol-basis-conclusion">
                  {protocol.basisConclusion}
                </p>
                <ul>
                  {protocol.standards.map((standard) => (
                    <li key={standard.id}>
                      <div className="protocol-standard-heading">
                        <a
                          aria-label={`${standard.name}（在新窗口打开）`}
                          href={standard.url}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {standard.name} ↗
                        </a>
                        <span className="protocol-standard-support-level">
                          {standard.supportLevel}
                        </span>
                      </div>
                      <small>
                        {standard.status} · 核对日期 {standard.accessedAt}
                      </small>
                      <p>
                        <strong>支持：</strong>
                        {standard.contribution}
                      </p>
                      <p>
                        <strong>不支持：</strong>
                        {standard.limitation}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="protocol-enterprise-boundary">
                  <strong>企业决策边界：</strong>
                  {protocol.enterpriseBoundary}
                </p>
              </section>
            </article>
          ))}
        </div>
      </section>

      <section
        className="admission-section"
        aria-labelledby="object-layer-title"
      >
        <div className="standard-section-kicker">04 · 组织对象</div>
        <h2 id="object-layer-title">三层知识对象如何组合？</h2>
        <p>三个层级描述组合关系，不代表质量、价值或治理等级。</p>
        <div className="knowledge-object-layers">
          {objectLayers.map((layer, index) => (
            <article key={layer.name}>
              <span>{index + 1}</span>
              <div>
                <h3>{layer.name}</h3>
                <p>{layer.description}</p>
                <small>{layer.example}</small>
              </div>
            </article>
          ))}
        </div>
        <aside className="consumption-boundary">
          <Layers3 size={18} />
          <p>
            <strong>组合状态不能简单取平均：</strong>
            复合对象与知识包只有在必需组件均达到要求、版本关系一致时才能正式准入；任一关键组件失效，都应触发整体复核或降级。
          </p>
        </aside>
      </section>

      <section className="admission-section" aria-labelledby="matrix-title">
        <div className="standard-section-kicker">05 · 一致判断</div>
        <h2 id="matrix-title">用准入矩阵检查状态与边界</h2>
        <p>来源材料、候选知识和正式知识资产是治理状态；消费授权另行判断。</p>
        <div className="admission-matrix-wrap">
          <table className="admission-matrix">
            <thead>
              <tr>
                <th>类型</th>
                <th>来源材料</th>
                <th>候选知识</th>
                <th>正式准入</th>
                <th>决策边界</th>
              </tr>
            </thead>
            <tbody>
              {admissionMatrix.map((row) => (
                <tr key={row.type}>
                  <th data-label="类型" scope="row">
                    {row.type}
                  </th>
                  <td data-label="来源材料">{row.source}</td>
                  <td data-label="候选知识">{row.candidate}</td>
                  <td data-label="正式准入">{row.formal}</td>
                  <td data-label="决策边界">{row.boundary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <aside className="consumption-boundary">
          <ShieldAlert size={18} />
          <p>
            <strong>消费授权不是资产等级：</strong>
            能否查看、建议、决策或执行，要在准入之后按角色和风险独立授权。
          </p>
        </aside>
        <p className="enterprise-boundary-note">
          本矩阵只描述<strong>准入阶段</strong>
          。正式发布后的暂停、过期、废止、替代和重新申请，由生命周期与版本机制继续治理。
        </p>
      </section>

      <section className="admission-section" aria-labelledby="boundary-title">
        <div className="standard-section-kicker">06 · 边界追问</div>
        <h2 id="boundary-title">哪些问题必须继续由团队追问？</h2>
        <div className="admission-boundary-grid">
          {boundaryQuestions.map((question, index) => (
            <article key={question}>
              <span>{index + 1}</span>
              <p>{question}</p>
            </article>
          ))}
        </div>
        <div className="admission-hard-boundaries">
          <p>
            <strong>文档默认是来源材料</strong>
            ，不是因为文档无价值，而是其中常混合多类、多个粒度的知识。
          </p>
          <p>
            <strong>经验默认进入候选池</strong>
            ，需通过案例、边界和同行复核后再申请正式准入。
          </p>
          <p>
            <strong>原始数据记录不天然等于知识资产</strong>
            ，但可以成为事实与模型的重要证据。
          </p>
          <p>
            <strong>AI 抽取结果不得自动正式发布</strong>
            ，责任人确认、证据核验和审批不能被模型置信度替代。
          </p>
        </div>
      </section>

      <section
        className="admission-section action-risk-section"
        aria-labelledby="action-risk-title"
      >
        <div className="standard-section-kicker">07 · 风险叠加</div>
        <h2 id="action-risk-title">为什么行动风险不能成为第七种知识类型？</h2>
        <p>
          行动风险是跨类型叠加维度：术语、事实、规则、模型、经验和文档都可能被用于理解、建议、决策或执行。
        </p>
        <div className="action-risk-levels">
          <span className="action-risk-level">理解 · 基础控制</span>
          <span className="action-risk-level">建议 · 解释校验</span>
          <span className="action-risk-level">决策 · 明确授权</span>
          <span className="action-risk-level">执行 · 强控制</span>
        </div>
        <blockquote>
          风险由知识敏感度、使用情境和组合效应共同决定；多个低风险对象聚合后也可能升级。风险越高，所需证据、复核、权限和运行时控制越强。
        </blockquote>
      </section>

      <section
        className="admission-section admission-consensus"
        aria-labelledby="admission-consensus-title"
      >
        <div className="standard-section-kicker">08 · 确认共识</div>
        <h2 id="admission-consensus-title">第二阶段形成哪些初步共识？</h2>
        <header>
          <Layers3 size={20} />
          <div>
            <small>TEAM REVIEW BASELINE</small>
            <h3>第二阶段初步共识 v0.1</h3>
          </div>
          <span>待团队确认</span>
        </header>
        <ul>
          {admissionConsensus.map((item) => (
            <li key={item}>
              <CheckCircle2 size={16} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="enterprise-boundary-note">
          <Boxes size={18} />{' '}
          这是一组评审起点，不是行业最终标准；企业仍需确认阈值、角色、证据等级和例外机制。
        </p>
      </section>

      <button
        className="standard-reset-button"
        onClick={resetDiscussion}
        type="button"
      >
        <RotateCcw size={16} /> 重新开始讨论
      </button>
    </div>
  );
}
