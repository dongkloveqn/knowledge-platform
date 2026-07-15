import {
  Bot,
  Cable,
  FileText,
  GitPullRequestArrow,
  Lightbulb,
  ListChecks,
  UserRoundPen,
} from 'lucide-react';

const accessModes = [
  {
    name: '人工创建',
    description:
      '由业务专家录入术语、规则和经验，同样需要 Owner、审核与生命周期。',
    icon: UserRoundPen,
  },
  {
    name: '系统对接',
    description: '通过 API、消息或定时同步接入指标、元数据、模型与血缘对象。',
    icon: Cable,
  },
  {
    name: '文档关联',
    description: '关联制度、方案和需求文档，由人工或 AI 提取候选知识与证据。',
    icon: FileText,
  },
  {
    name: '任务成果接入',
    description: '将项目交付、审核和复核任务的成果沉淀为知识、证据或新版本。',
    icon: ListChecks,
  },
];

const outputs = [
  ['candidate', '候选知识', '等待治理和审核的内容'],
  ['evidence', '可信证据', '支撑定义、关系与发布判断'],
  ['relation', '候选关系', '连接业务、数据和消费对象'],
  ['change_event', '变更事件', '触发影响分析与知识复核'],
] as const;

export function SourceTheoryPanel() {
  return (
    <section
      className="panel source-theory"
      aria-labelledby="source-theory-title"
    >
      <header className="source-theory-heading">
        <span>
          <Lightbulb size={20} />
        </span>
        <div>
          <small>DESIGN PRINCIPLES</small>
          <h2 id="source-theory-title">知识来源接入设计理念</h2>
          <p>
            <strong>来源是知识供应商和证据供应商</strong>，
            接入中心负责统一接收外部知识原料、可信证据、候选关系和变更信号。
          </p>
        </div>
      </header>

      <div className="source-positioning">
        <article>
          <span>01</span>
          <div>
            <strong>接入不等于发布</strong>
            <p>同步成功只代表材料到达，不能证明内容已经可信或可以正式使用。</p>
          </div>
        </article>
        <article>
          <span>02</span>
          <div>
            <strong>来源不拥有最终解释权</strong>
            <p>
              BA、IA、指标、模型、元数据和血缘平台共同提供材料，由知识治理流程完成判断。
            </p>
          </div>
        </article>
        <article>
          <span>03</span>
          <div>
            <strong>变化触发治理</strong>
            <p>来源变化只产生变更事件和复核任务，不直接覆盖当前已发布知识。</p>
          </div>
        </article>
      </div>

      <section className="source-access-modes">
        <header>
          <GitPullRequestArrow size={18} />
          <div>
            <h3>四种来源接入方式</h3>
            <p>人工、系统、文档和任务可以同时存在，并统一进入后续治理流程。</p>
          </div>
        </header>
        <ol aria-label="四种来源接入方式">
          {accessModes.map((mode) => {
            const Icon = mode.icon;
            return (
              <li key={mode.name}>
                <span>
                  <Icon size={18} />
                </span>
                <div>
                  <strong>{mode.name}</strong>
                  <p>{mode.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="source-standard-outputs">
        <header>
          <Bot size={18} />
          <div>
            <h3>统一接入后的四类标准输出</h3>
            <p>
              Source Adapter 屏蔽来源差异，让下游模块只处理统一的知识治理对象。
            </p>
          </div>
        </header>
        <ol aria-label="来源标准输出">
          {outputs.map(([code, name, description]) => (
            <li key={code}>
              <code>{code}</code>
              <strong>{name}</strong>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <blockquote className="source-governance-boundary">
        <strong>来源只负责提供材料，知识平台负责判断是否成为正式知识。</strong>
        <p>
          文档不是天然知识，系统对象不是天然可信，AI
          抽取结果也不是天然可发布；它们都要经过对象协议、审核、证据、保鲜与版本机制。
        </p>
      </blockquote>
    </section>
  );
}
