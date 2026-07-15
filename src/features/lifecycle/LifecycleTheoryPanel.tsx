import {
  ArrowRight,
  BookOpenCheck,
  GitPullRequestArrow,
  RefreshCcw,
  ShieldCheck,
} from 'lucide-react';

const formationSteps = [
  '来源材料',
  '候选知识',
  '审核发布',
  '正式知识',
  '可信消费',
] as const;

const governanceSteps = [
  '来源变化',
  '影响识别',
  '待复核',
  '审核判断',
  '继续可信消费',
] as const;

const caseStages = [
  {
    index: '01',
    title: '首次形成：从材料到正式知识',
    tag: '首次审核',
    description:
      '指标平台提供公式，IA 提供业务定义，平台将两者映射为“区域绩效分”候选知识；Owner 补齐责任信息，Reviewer 核对定义、证据和关系后发布 v1.0。',
    result: '结果：资产中心获得可追责、可引用的正式知识。',
  },
  {
    index: '02',
    title: '来源变化：不是直接覆盖知识',
    tag: '触发复核',
    description:
      '区域绩效分计算公式中，门店达成率分项权重拟由 40% 调整为 45%，同时经营质量分项权重由 35% 调整为 30%。来源接入产生变化事件后，保鲜机制识别受影响的知识、字段和消费关系，生命周期模块生成待复核任务。',
    result: '结果：当前 v1.0 继续生效，但健康度下降并明确复核边界。',
  },
  {
    index: '03',
    title: '审核裁决：决定知识如何继续生效',
    tag: '责任确认',
    description:
      'Reviewer 若确认无影响，关闭任务并恢复可信状态；若确认需要更新，则创建 v1.1 草稿，补齐新证据并再次审核，发布后替换当前生效版本。',
    result: '结果：变化、判断和发布结论都被保留为可追溯证据。',
  },
] as const;

function PathSteps({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="lifecycle-path-steps">
      {steps.map((step, index) => (
        <li key={step}>
          <span>{step}</span>
          {index < steps.length - 1 ? <ArrowRight size={14} /> : null}
        </li>
      ))}
    </ol>
  );
}

export function LifecycleTheoryPanel() {
  return (
    <section
      className="panel lifecycle-theory"
      aria-labelledby="lifecycle-theory-title"
    >
      <header className="lifecycle-theory-heading">
        <span>
          <BookOpenCheck size={20} />
        </span>
        <div>
          <small>CORE PRINCIPLE</small>
          <h2 id="lifecycle-theory-title">生命周期与审核核心思想</h2>
          <p>
            <strong>生命周期与审核是责任确认中枢，</strong>
            它不负责简单地把任务“点通过”，而是决定一项知识在当前来源、证据、版本和责任边界下，能否发布、继续生效或退出。
          </p>
        </div>
      </header>

      <div className="lifecycle-path-grid">
        <article className="formation-path">
          <header>
            <GitPullRequestArrow size={17} />
            <div>
              <small>KNOWLEDGE FORMATION</small>
              <h3>首次形成链路</h3>
            </div>
          </header>
          <PathSteps steps={formationSteps} />
          <p>
            回答的是<strong>“这项内容有没有资格成为正式知识”</strong>
            。关系与证据在审核前就可以收集，审核通过后才成为正式可信依据。
          </p>
        </article>

        <article className="governance-path">
          <header>
            <RefreshCcw size={17} />
            <div>
              <small>CONTINUOUS GOVERNANCE</small>
              <h3>发布后持续治理闭环</h3>
            </div>
          </header>
          <PathSteps steps={governanceSteps} />
          <p>
            回答的是<strong>“已经发布的知识还能不能继续相信”</strong>
            。审核判断可以保持原版本，也可以进入更新、生成新版本后再次发布。
          </p>
        </article>
      </div>

      <section
        className="lifecycle-case"
        aria-labelledby="lifecycle-case-title"
      >
        <header>
          <span>
            <ShieldCheck size={17} /> CASE
          </span>
          <div>
            <h3 id="lifecycle-case-title">区域绩效分生命周期案例</h3>
            <p>用同一个知识对象，看清首次审核和变化复核如何连接六个模块。</p>
          </div>
        </header>
        <ol>
          {caseStages.map((stage) => (
            <li key={stage.index}>
              <header>
                <span>{stage.index}</span>
                <em>{stage.tag}</em>
              </header>
              <h4>{stage.title}</h4>
              <p>{stage.description}</p>
              <strong>{stage.result}</strong>
            </li>
          ))}
        </ol>
      </section>

      <footer className="lifecycle-theory-conclusion">
        <strong>核心判断：</strong>
        审核不是知识形成链路的终点。知识发布后，任何有影响的来源变化都可能让它重新进入复核、版本和证据治理流程。
      </footer>
    </section>
  );
}
