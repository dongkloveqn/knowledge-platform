/* biome-ignore-all lint/a11y/noNoninteractiveTabindex: overflowing code regions must be keyboard-scrollable */
import { Code2, ExternalLink, Goal, Network, ShieldAlert } from 'lucide-react';
import {
  semanticDesignAdvantages,
  semanticGoalContract,
  semanticPowerLoop,
  semanticTeachingStandards,
} from './knowledgeNextData';

const implementationBoundaries = [
  '机器可表达不等于事实已验证：来源、正确性、时效和业务认可必须独立检验。',
  'SWRL 与 OWL-S 是 W3C Member Submission，不按 W3C Recommendation 的成熟度宣传。',
  '本页 BPMN 示例被明确设为不可执行，OWL-S 示例也未提供 Grounding；二者都不能直接触发真实流程或 API。',
  '语义规范负责表达、查询和推理，不替代应用鉴权、业务审批与真实动作执行。',
];

const orderWalkthrough = [
  ['RDF', '记录订单 1001 已支付'],
  ['OWL', '定义订单与优先订单'],
  ['SKOS', '统一“已支付 / 付款完成”'],
  ['SWRL', '推导待发货候选'],
  ['BPMN 2.0 + OWL-S', '对齐发货流程并描述创建物流单服务'],
  ['ODRL', '表达谁可以使用订单报表'],
  ['SPARQL', '查询所有已支付订单'],
  ['+1', '验收 AI 是否安全完成发货判断'],
];

function renderInlineCode(note: string) {
  return note.split(/(`[^`]+`)/g).map((part, index) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code className="kn-inline-code" key={`${part}-${index}`}>
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}

export function SemanticFrameworkPrimer() {
  return (
    <section
      aria-labelledby="kn-semantic-primer-title"
      className="panel kn-semantic-primer"
    >
      <header className="kn-section-heading">
        <div>
          <span className="kn-section-kicker">04 · SEMANTIC TOOLBOX</span>
          <h2 id="kn-semantic-primer-title">从业务事理到机器可用语义：7+1</h2>
          <p>
            这里采用华为《本体驱动的 AI
            数据管理》提出的企业事理建模工程参考框架：把七类语义规范与“目标及评估”组合为
            7+1，用于把业务事理转成 AI 可理解、可推理、可调用且可评估的资产。
          </p>
        </div>
        <Network size={22} />
      </header>

      <div className="kn-semantic-context">
        <div>
          <small>先有可信事理</small>
          <strong>资格、证据、责任和版本已被治理</strong>
        </div>
        <div>
          <small>再按任务选能力</small>
          <strong>表达、推理、服务、策略、查询与评估</strong>
        </div>
        <p>
          <strong>不是固定流水线：</strong>
          七项是可组合的能力工具箱，不要求每条知识依次经过全部规范。
          也并非所有知识资产都必须本体化；仅在高价值、高复用、高风险或需要 AI
          推理执行时择机建模。
        </p>
      </div>

      <div className="kn-semantic-status-note">
        <ShieldAlert size={18} />
        <p>
          <strong>证据状态要分开：</strong>
          华为“7+1”是工程组合框架，不是一套整体的 W3C
          标准，也不是行业统一标准或已经被普遍实证的唯一方案；组合中的规范分别标注
          OMG Specification、W3C Recommendation 或 Member Submission。
        </p>
      </div>

      <div className="kn-order-walkthrough">
        <div>
          <small>贯穿案例</small>
          <strong>一笔订单，分别用 7+1 回答八个不同问题</strong>
          <p>
            它们不是把同一件事重复写八遍，而是按任务分别补足事实、概念、术语、规则、服务、权限、查询和验收目标。
            代码只使用 Order、Customer、Status、Paid、Shipment
            等基础业务词，并在每段下面逐词解释。
          </p>
        </div>
        <ol>
          {orderWalkthrough.map(([standard, meaning]) => (
            <li key={standard}>
              <b>{standard}</b>
              <span>{meaning}</span>
            </li>
          ))}
        </ol>
      </div>

      <section
        aria-labelledby="kn-semantic-intent-title"
        className="kn-semantic-intent"
      >
        <div className="kn-semantic-intent-copy">
          <small>团队产品化解读 · 设计意图</small>
          <h3 id="kn-semantic-intent-title">为什么不是一种万能语言？</h3>
          <p>
            7+1 把混杂在文档、代码、经验和 Prompt
            中的业务判断，拆成可分别定义、验证、版本化和组合的业务契约。
            事实、术语、规则、权限和任务目标的结构、责任人及变更周期不同，因此不适合塞进一种万能表达。
          </p>
          <strong>多语言的本质是职责分离，不是技术堆叠。</strong>
        </div>
        <ul>
          {semanticDesignAdvantages.map((advantage) => (
            <li key={advantage.title}>
              <strong>{advantage.title}</strong>
              <span>{advantage.body}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="kn-semantic-grid">
        {semanticTeachingStandards.map((standard, index) => (
          <article
            aria-label={`${standard.abbreviation} ${standard.fullName}`}
            className="kn-semantic-card"
            key={standard.id}
          >
            <header>
              <span className="kn-semantic-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>
                  <span>{standard.abbreviation}</span>
                  <small>{standard.fullName}</small>
                </h3>
              </div>
              <em
                className={
                  standard.status === 'W3C Recommendation'
                    ? 'recommendation'
                    : standard.status === 'W3C Member Submission'
                      ? 'submission'
                      : 'combined'
                }
              >
                {standard.status}
              </em>
            </header>

            <p className="kn-semantic-positioning">{standard.positioning}</p>
            <p className="kn-semantic-plain">{standard.plainExplanation}</p>
            <div className="kn-semantic-example-goal">
              <small>这段示例要回答</small>
              <p>{standard.exampleGoal}</p>
            </div>

            <div className="kn-semantic-code-heading">
              <span>
                <Code2 size={14} /> 官方语法的最小教学示例
              </span>
              <strong>{standard.format}</strong>
            </div>
            <section
              aria-label={`${standard.abbreviation} 教学代码，可横向滚动`}
              className="kn-semantic-code-scroll"
              tabIndex={0}
            >
              <pre>
                <code>{standard.code}</code>
              </pre>
            </section>
            {standard.secondaryExample ? (
              <>
                <div className="kn-semantic-code-heading">
                  <span>
                    <Code2 size={14} /> {standard.secondaryExample.label}
                  </span>
                  <strong>{standard.secondaryExample.format}</strong>
                </div>
                <section
                  aria-label={`${standard.abbreviation} ${standard.secondaryExample.label}，可横向滚动`}
                  className="kn-semantic-code-scroll"
                  tabIndex={0}
                >
                  <pre>
                    <code>{standard.secondaryExample.code}</code>
                  </pre>
                </section>
              </>
            ) : null}
            <div className="kn-semantic-code-notes">
              <strong>代码怎么看</strong>
              <ul>
                {standard.syntaxNotes.map((note) => (
                  <li key={note}>{renderInlineCode(note)}</li>
                ))}
              </ul>
            </div>
            <div className="kn-semantic-code-outcome">
              <strong>读完这段代码，你得到了什么？</strong>
              <p>{standard.codeOutcome}</p>
            </div>

            <dl>
              <div>
                <dt>教学产物</dt>
                <dd>{standard.artifact}</dd>
              </div>
              <div>
                <dt>平台怎么用</dt>
                <dd>{standard.platformUse}</dd>
              </div>
              <div>
                <dt>订单案例对应</dt>
                <dd>{standard.orderMapping}</dd>
              </div>
              <div className="boundary">
                <dt>使用边界</dt>
                <dd>{standard.boundary}</dd>
              </div>
            </dl>

            <div className="kn-semantic-sources">
              <a
                aria-label={`查看 ${standard.sourceLabel ?? `${standard.abbreviation} ${standard.status}`} 规范证据（在新窗口打开）`}
                href={standard.sourceUrl}
                rel="noreferrer"
                target="_blank"
              >
                {standard.sourceLabel ?? '查看规范证据'}{' '}
                <ExternalLink size={13} />
              </a>
              {standard.companionSource ? (
                <a
                  aria-label={`查看 ${standard.companionSource.label} 规范证据（在新窗口打开）`}
                  href={standard.companionSource.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {standard.companionSource.label} <ExternalLink size={13} />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <article className="kn-plus-one-contract">
        <div className="kn-plus-one-copy">
          <span>
            <Goal size={19} /> GOAL &amp; EVALUATION
          </span>
          <h3>{semanticGoalContract.title}</h3>
          <p>把“AI 要完成什么、怎样算成功、业务效果如何确认”写成独立合同。</p>
          <div className="kn-semantic-example-goal">
            <small>这段示例要回答</small>
            <p>{semanticGoalContract.exampleGoal}</p>
          </div>
          <dl>
            <div>
              <dt>格式 / 语法</dt>
              <dd>{semanticGoalContract.format}</dd>
            </div>
            <div>
              <dt>教学产物</dt>
              <dd>{semanticGoalContract.artifact}</dd>
            </div>
            <div>
              <dt>平台怎么用</dt>
              <dd>{semanticGoalContract.platformUse}</dd>
            </div>
            <div>
              <dt>订单案例对应</dt>
              <dd>{semanticGoalContract.orderMapping}</dd>
            </div>
            <div className="boundary">
              <dt>使用边界</dt>
              <dd>{semanticGoalContract.boundary}</dd>
            </div>
          </dl>
        </div>
        <div className="kn-plus-one-code">
          <section
            aria-label="目标与评估合同教学代码，可横向滚动"
            className="kn-semantic-code-scroll"
            tabIndex={0}
          >
            <pre>
              <code>{semanticGoalContract.code}</code>
            </pre>
          </section>
          <div className="kn-semantic-code-notes">
            <strong>合同字段怎么看</strong>
            <ul>
              {semanticGoalContract.syntaxNotes.map((note) => (
                <li key={note}>{renderInlineCode(note)}</li>
              ))}
            </ul>
          </div>
          <div className="kn-semantic-code-outcome">
            <strong>读完这段代码，你得到了什么？</strong>
            <p>{semanticGoalContract.codeOutcome}</p>
          </div>
        </div>
      </article>

      <section
        aria-labelledby="kn-semantic-power-title"
        className="kn-semantic-power"
      >
        <header>
          <small>基于华为图 5-8 的团队产品化解读</small>
          <h3 id="kn-semantic-power-title">7+1 组合后有什么威力？</h3>
          <p>
            它把来源证据、可治理的语义契约、AI
            的认知与受控行动，以及可量化反馈连成可追溯闭环。
          </p>
        </header>
        <ol>
          {semanticPowerLoop.map((step, index) => (
            <li key={step.label}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{step.label}</strong>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="kn-semantic-power-boundary">
          这是按场景组合、持续反馈的能力闭环，不是要求所有材料依次通过全部规范的强制流水线。
        </p>
      </section>

      <div className="kn-semantic-boundaries">
        <strong>企业实现责任</strong>
        <ul>
          {implementationBoundaries.map((boundary) => (
            <li key={boundary}>{boundary}</li>
          ))}
        </ul>
        <small>
          来源定位：《本体驱动的 AI 数据管理》PDF 第 81—84 页、第 5 章 5.4、图
          5-8、表 5-2 及 5.5
          节工程实施思路；本页的优势总结与闭环是基于原文的产品化解读，代码均为教学示例，不是生产配置。
        </small>
      </div>
    </section>
  );
}
