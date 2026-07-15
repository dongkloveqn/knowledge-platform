import { ChevronDown, MessageCircleQuestion, Quote } from 'lucide-react';

const coreQuestions = [
  {
    focus: '关系准入',
    title: '谁可以创建一条知识关系？',
    question: '关系本身也是知识，需要来源、证据、责任人和生命周期。',
    prompts: [
      '人工维护、系统发现和 AI 推断的关系是否具有相同可信等级？',
      'AI 推断关系能否直接进入正式图谱？',
      '血缘自动发现的关系是否需要人工确认？',
      '每条关系是否需要独立 Owner？',
      '关系是否拥有稳定 ID，还是依附于两个节点存在？',
    ],
    insight:
      '关系的生成方式决定其初始可信状态，任何关系都不能成为无来源的连线。',
  },
  {
    focus: '证据充分性',
    title: '多少证据才能让一条关系可信？',
    question: '证据数量不等于证据充分性，关键在权威性、相关性和有效性。',
    prompts: [
      '一项权威证据与六项普通材料，哪个更可信？',
      '证据是在证明知识节点，还是在证明节点之间的关系？',
      '审核发布记录能否作为业务定义的权威证据？',
      '关系是否必须同时拥有业务证据和技术证据？',
      '证据过期后，关系应该降级、待复核还是失效？',
    ],
    insight: '证据必须明确支撑对象或关系，不能只靠数量累加生成可信结论。',
  },
  {
    focus: '冲突治理',
    title: '多来源关系发生冲突时如何处理？',
    question: '图谱不能只记录一致关系，还必须表达冲突和待确认状态。',
    prompts: [
      'BA 认为“区总负责区域”，组织系统却显示已更换负责人，以谁为准？',
      '两个来源发现相同关系，是合并关系还是保留两条？',
      '同一对节点存在方向相反的关系怎么办？',
      '来源删除关系后，知识平台是否立即删除？',
      '冲突未解决的关系能否进入搜索、影响分析和 Context API？',
    ],
    insight:
      '冲突不是异常数据噪声，而是需要责任人裁决和生命周期管理的治理对象。',
  },
  {
    focus: '保鲜版本',
    title: '关系和证据如何持续保鲜？',
    question: '节点有效不代表关系仍然有效，关系必须拥有独立时间和版本边界。',
    prompts: [
      '关系是否需要生效时间和失效时间？',
      '来源对象变化时，哪些关联关系必须进入待复核？',
      '证据变化是否需要产生关系新版本？',
      '历史查询能否还原当时有效的关系网络？',
      '一项证据被撤销，会影响多少节点和关系？',
    ],
    insight: '关系与证据需要独立保鲜，才能解释当前网络和历史决策。',
  },
  {
    focus: '传播边界',
    title: '关系传播到哪里应该停止？',
    question: '影响分析不能无限遍历，必须按关系类型、方向、权限和场景控制。',
    prompts: [
      '业务关系是否应该传播到物理字段？',
      '字段血缘能否反向推导业务责任关系？',
      '影响分析默认展开几层，出现循环关系时如何处理？',
      '哪些关系可以进入 Agent Context，哪些只能用于内部治理？',
      '用户无权查看某个节点时，是否能通过关系推断其存在？',
    ],
    insight: '语义、物理和消费关系可以同图展示，但必须采用不同传播规则。',
  },
  {
    focus: '治理价值',
    title: '如何证明关系与证据产生了治理价值？',
    question: '节点和边的数量不是价值，准确解释、追溯和判断影响才是价值。',
    prompts: [
      '关键知识证据覆盖率和权威证据覆盖率是多少？',
      '关系来源可追溯率和历史关系可还原率是多少？',
      '冲突关系解决时长和失效关系发现时长是多少？',
      '影响分析准确率与错误关系误报率是多少？',
      'Context 引用关系完整率如何衡量？',
    ],
    insight: '图谱价值应由可信解释、影响判断和消费复用效果共同证明。',
  },
] as const;

const reviewConsensus = [
  '关系不是连线，而是一类具有来源、证据、责任和生命周期的知识。',
  '证据不是数量统计，而是对“为什么当前可以相信”的结构化解释。',
  '图谱价值不是边越多越好，而是能够控制哪些关系可以用于解释、影响分析和可信消费。',
] as const;

export function RelationsQuestionsPanel() {
  return (
    <section
      className="panel governance-review-questions relation-review-questions"
      aria-labelledby="relation-review-questions-title"
    >
      <header className="governance-review-heading">
        <span>
          <MessageCircleQuestion size={20} />
        </span>
        <div>
          <small>REVIEW QUESTIONS</small>
          <h2 id="relation-review-questions-title">关系与证据评审思考题</h2>
          <p>
            <strong>真正困难的不是把节点连起来，</strong>
            而是决定哪些关系在什么证据、版本和权限边界下可以被使用。
          </p>
        </div>
      </header>

      <ol
        className="governance-core-question-grid"
        aria-label="六个关系与证据核心问题"
      >
        {coreQuestions.map((item, index) => (
          <li key={item.title}>
            <article>
              <header>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <small>{item.focus}</small>
                  <h3>{item.title}</h3>
                </div>
              </header>
              <p>{item.question}</p>
              <details>
                <summary>
                  查看核心思考与深入追问 <ChevronDown size={15} />
                </summary>
                <div>
                  {item.prompts.map((prompt) => (
                    <p key={prompt}>{prompt}</p>
                  ))}
                </div>
                <blockquote>
                  <small>引出的核心思考</small>
                  <strong>{item.insight}</strong>
                </blockquote>
              </details>
            </article>
          </li>
        ))}
      </ol>

      <footer className="governance-question-conclusion">
        <Quote size={19} />
        <div>
          <strong>评审需要形成的三个共识</strong>
          {reviewConsensus.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </footer>
    </section>
  );
}
