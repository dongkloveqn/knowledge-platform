import {
  ArrowRight,
  BookOpenCheck,
  BrainCircuit,
  CheckCircle2,
  CircleAlert,
  FileSearch,
  MessageSquareText,
  RefreshCcw,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import {
  captureChannels,
  experienceIngredients,
  experienceStages,
  governanceBoundaries,
  openingCases,
  openingReflectionQuestion,
  reasoningLoop,
  researchSources,
  reviewQuestions,
  whyExperienceMatters,
} from './knowledgeNextData';
import { SemanticFrameworkPrimer } from './SemanticFrameworkPrimer';

export function KnowledgeNextPage() {
  const [activeStageId, setActiveStageId] = useState(experienceStages[0].id);
  const activeStage =
    experienceStages.find((stage) => stage.id === activeStageId) ??
    experienceStages[0];

  return (
    <div className="page knowledge-next-page">
      <div className="page-heading knowledge-next-heading">
        <div>
          <span className="eyebrow">FROM EXPERIENCE TO ACTION</span>
          <h1>知识的下一步：把人的判断变成组织能力</h1>
          <p>
            文档让知识可读，经验资产化让组织知道在什么情境下如何判断、何时停下，
            并用行动结果持续校正。
          </p>
        </div>
        <div className="heading-badge knowledge-next-badge">
          <BrainCircuit size={17} />
          <div>
            <span>认知演进议题</span>
            <small>不是第七个平台模块</small>
          </div>
        </div>
      </div>

      <section className="kn-thesis" aria-labelledby="kn-thesis-title">
        <div className="kn-thesis-copy">
          <span className="kn-section-kicker">01 · WHY EXPERIENCE</span>
          <h2 id="kn-thesis-title">为什么文档知识还不够？</h2>
          <p>
            企业真正稀缺的，不只是已经写下来的制度和口径，还有员工面对模糊信号、
            例外情况与结果复盘时形成的判断。把这部分经验结构化、验证并持续校正，
            才能成为可复制、可持续的组织能力。
          </p>
          <div className="kn-principle">
            <CircleAlert size={19} />
            <div>
              <strong>经验不等于事实</strong>
              <span>
                经验是对事实的解释与行动假设，必须接受证据、反例和反馈检验。
              </span>
            </div>
          </div>
        </div>
        <div className="kn-why-grid">
          {whyExperienceMatters.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="panel kn-opening-case-section"
        aria-labelledby="kn-opening-case-title"
      >
        <header className="kn-section-heading">
          <div>
            <span className="kn-section-kicker">02 · TWO DECISIONS</span>
            <h2 id="kn-opening-case-title">
              面对一条规则，为什么专家和新人采取不同动作？
            </h2>
            <p>
              文档给出触发条件，经验决定先看什么、如何止损，以及在哪一步不能继续自动执行。
            </p>
          </div>
          <MessageSquareText size={22} />
        </header>
        <div className="kn-opening-case-grid">
          {openingCases.map((item) => (
            <article aria-label={item.title} key={item.title}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <div className="kn-opening-signal">
                <strong>现场信号</strong>
                <p>{item.signal}</p>
              </div>
              <dl>
                <div className="kn-opening-case-row">
                  <dt>已有文档 / SOP</dt>
                  <dd>{item.writtenRule}</dd>
                </div>
                <div className="kn-opening-case-row">
                  <dt>新人可能会做</dt>
                  <dd>{item.noviceMove}</dd>
                </div>
                <div className="kn-opening-case-row">
                  <dt>专家首先会做</dt>
                  <dd className="kn-opening-case-expert">{item.expertMove}</dd>
                </div>
                <div className="kn-opening-case-row">
                  <dt>真正需要沉淀</dt>
                  <dd>{item.hiddenExperience}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <div className="kn-opening-question">
          <CircleAlert size={20} />
          <div>
            <span>请团队先回答</span>
            <strong>{openingReflectionQuestion}</strong>
          </div>
        </div>
      </section>

      <section
        className="panel kn-loop-section"
        aria-labelledby="kn-loop-title"
      >
        <header className="kn-section-heading">
          <div>
            <span className="kn-section-kicker">03 · REASONING LOOP</span>
            <h2 id="kn-loop-title">事实—事理—行动—反馈闭环</h2>
            <p>
              事理来自经验，但只有进入反馈闭环，才可能从“有人这么做过”走向“组织知道何时这样做”。
            </p>
          </div>
          <RefreshCcw size={22} />
        </header>
        <div className="kn-loop-grid">
          {reasoningLoop.map((item, index) => (
            <article key={item.label}>
              <div className="kn-loop-index">0{index + 1}</div>
              <span>{item.label}</span>
              <strong>{item.subtitle}</strong>
              <p>{item.body}</p>
              {index < reasoningLoop.length - 1 ? (
                <ArrowRight className="kn-loop-arrow" size={17} />
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <SemanticFrameworkPrimer />

      <section
        className="kn-experience-section"
        aria-labelledby="kn-experience-title"
      >
        <header className="kn-section-heading">
          <div>
            <span className="kn-section-kicker">05 · WHAT TO CAPTURE</span>
            <h2 id="kn-experience-title">经验不是一句“最佳实践”</h2>
            <p>资产化对象是一次判断的完整上下文，而不是脱离情境的结论。</p>
          </div>
          <MessageSquareText size={22} />
        </header>
        <div className="kn-experience-layout">
          <div className="kn-ingredient-list">
            {experienceIngredients.map(([title, body], index) => (
              <article key={title}>
                <span>{index + 1}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
          <aside className="kn-capture-card">
            <FileSearch size={22} />
            <h3>从哪里进入候选池？</h3>
            <p>只在明确业务节点、知情和最小必要原则下采集。</p>
            <ul>
              {captureChannels.map((channel) => (
                <li key={channel}>
                  <CheckCircle2 size={15} /> {channel}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section
        className="panel kn-stage-section"
        aria-labelledby="kn-stage-title"
      >
        <header className="kn-section-heading">
          <div>
            <span className="kn-section-kicker">06 · EXPERIENCE PIPELINE</span>
            <h2 id="kn-stage-title">五步经验资产化</h2>
            <p>
              点击任一阶段，查看它交付什么、RB
              案例如何推进，以及哪项风险仍未消失。
            </p>
          </div>
          <Sparkles size={22} />
        </header>
        <div className="kn-stage-tabs">
          {experienceStages.map((stage, index) => (
            <button
              aria-pressed={stage.id === activeStage.id}
              className={stage.id === activeStage.id ? 'active' : ''}
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              type="button"
            >
              <span>0{index + 1}</span>
              <strong>{stage.shortTitle}</strong>
            </button>
          ))}
        </div>
        <div className="kn-stage-layout" aria-live="polite">
          <div className="kn-stage-focus">
            <span>当前问题</span>
            <h3>{activeStage.title}</h3>
            <p>{activeStage.question}</p>
            <div>
              <BookOpenCheck size={18} />
              <span>阶段产物</span>
              <strong>{activeStage.artifact}</strong>
            </div>
          </div>
          <div className="kn-stage-details">
            <article>
              <span>RB 例子</span>
              <p>{activeStage.rbExample}</p>
            </article>
            <article className="risk">
              <span>未处理风险</span>
              <p>{activeStage.risk}</p>
            </article>
            <article className="gate">
              <span>进入下一步前</span>
              <p>{activeStage.gate}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="kn-rb-section" aria-labelledby="kn-rb-title">
        <header className="kn-section-heading">
          <div>
            <span className="kn-section-kicker">
              07 · RB EXCEPTION HANDLING
            </span>
            <h2 id="kn-rb-title">RB 异常处置：从专家判断到受控行动</h2>
            <p>
              同一个信号，不应直接跳到自动问责；经验先成为候选事理，再由审核决定可用边界。
            </p>
          </div>
          <Scale size={22} />
        </header>
        <div className="kn-case-grid">
          <article>
            <span>事实输入</span>
            <strong>达成率偏离 + 新员工占比上升</strong>
            <p>可追溯到门店、周期、方案版本和来源数据。</p>
          </article>
          <article>
            <span>经验形成的候选事理</span>
            <strong>结构变化期先核验爬坡影响</strong>
            <p>附带适用条件、反例、提出者和 Reviewer，不冒充客观事实。</p>
          </article>
          <article>
            <span>受控行动</span>
            <strong>生成核查清单并建议复核</strong>
            <p>AI 不得自动认定责任、修改方案或触发问责。</p>
          </article>
          <article>
            <span>运行反馈</span>
            <strong>结果回流，更新事理版本</strong>
            <p>支持原判断则增强证据，不支持则收窄范围或撤销。</p>
          </article>
        </div>
      </section>

      <section
        className="panel kn-boundary-section"
        aria-labelledby="kn-boundary-title"
      >
        <header className="kn-section-heading">
          <div>
            <span className="kn-section-kicker">
              08 · GOVERNANCE GUARDRAILS
            </span>
            <h2 id="kn-boundary-title">经验治理边界</h2>
            <p>资产化不是把人的判断神化，也不是把 AI 的概括包装成组织规则。</p>
          </div>
          <ShieldCheck size={22} />
        </header>
        <div className="kn-boundary-grid">
          {governanceBoundaries.map((boundary) => (
            <article key={boundary.title}>
              <span>{boundary.title}</span>
              <p>{boundary.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="kn-bottom-grid">
        <section
          className="kn-source-section"
          aria-labelledby="kn-source-title"
        >
          <span className="kn-section-kicker">RESEARCH NOTES</span>
          <h2 id="kn-source-title">研究来源</h2>
          <p className="kn-source-name">《本体驱动的 AI 数据管理》</p>
          <div>
            {researchSources.map((source) => (
              <article key={source.page}>
                <strong>{source.page}</strong>
                <p>{source.point}</p>
              </article>
            ))}
          </div>
          <small>
            页面内容为团队基于原文形成的产品化解读，不等同于原书正式定义。
          </small>
        </section>
        <section
          className="kn-question-section"
          aria-labelledby="kn-question-title"
        >
          <span className="kn-section-kicker">TEAM REVIEW</span>
          <h2 id="kn-question-title">团队评审思考题</h2>
          <ol>
            {reviewQuestions.map((question, index) => (
              <li key={question}>
                <span>0{index + 1}</span>
                <p>{question}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
