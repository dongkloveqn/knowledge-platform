import { CircleHelp, MessageCircleQuestion, Quote } from 'lucide-react';

const coreQuestions = [
  {
    title: '什么时候需要保鲜？',
    question: '一个已经发布的知识，在什么情况下应该自动进入“待复核”？',
    prompts: [
      '来源文档、指标公式、字段映射、Owner 或证据失效，触发级别是否相同？',
      '由系统自动识别，还是允许人工主动发起？',
    ],
    focus: '发现机制',
  },
  {
    title: '谁来判断影响？',
    question: '来源发生变化后，谁有权判断“无影响”或“需要更新”？',
    prompts: [
      '知识 Owner、来源 Owner、Reviewer 分别承担什么责任？',
      '系统能够识别变化，但能否代替业务判断？',
    ],
    focus: '责任边界',
  },
  {
    title: '何时生成新版本？',
    question: '什么变化只需要复核，什么变化必须生成新版本？',
    prompts: [
      '文案修正、证据补充、公式变化和字段迁移是否同等处理？',
      '如何区分无影响关闭、轻微更新和重大版本升级？',
    ],
    focus: '版本规则',
  },
  {
    title: '待复核还能使用吗？',
    question: '知识进入“待复核”后，看板、API 和 Agent 应该继续消费吗？',
    prompts: [
      '继续使用并提示风险、回退旧版本，还是直接阻断？',
      '不同健康度和风险等级是否采用不同消费策略？',
    ],
    focus: '消费策略',
  },
  {
    title: '如何解释历史结果？',
    question: '半年后追问某次绩效结果时，能否还原当时使用的有效知识？',
    prompts: [
      '是否能还原当时的公式、字段、证据、审批人与生效区间？',
      '旧版本需要保留多久，历史结果能否重新解释和审计？',
    ],
    focus: '历史追溯',
  },
  {
    title: '如何证明真的保鲜？',
    question: '用什么指标证明保鲜机制有效，而不只是增加了一套流程？',
    prompts: [
      '过期知识占比、发现时长、复核时长和任务积压如何度量？',
      '能否衡量历史可解释率和消费端误用过期知识的次数？',
    ],
    focus: '治理度量',
  },
];

const advancedQuestions = [
  ['权威冲突', '多来源冲突时，以谁为准？'],
  ['版本并存', '同一个知识能否同时存在两个有效版本？'],
  ['生效策略', '新版本应该立即生效，还是允许预约未来生效？'],
  ['时间边界', '版本生效区间出现空档或重叠时怎么处理？'],
  ['批量影响', '一个来源变化影响几十个知识对象时，如何批量复核？'],
  ['任务升级', '复核任务超时后，是提醒、升级还是自动降级？'],
  ['AI 边界', 'AI 可以提出版本差异建议，但是否可以自动发布？'],
  ['按时查询', '消费方能否指定查询某个历史时间点的有效版本？'],
  ['来源删除', '删除来源后，关联知识是失效、归档还是继续保留？'],
  ['变更噪声', '如何防止频繁的小变化造成“版本爆炸”？'],
] as const;

export function FreshnessQuestionsPanel() {
  return (
    <section
      className="panel freshness-questions"
      aria-labelledby="freshness-questions-title"
    >
      <div className="freshness-questions-heading">
        <span>
          <MessageCircleQuestion size={20} />
        </span>
        <div>
          <small>REVIEW QUESTIONS</small>
          <h2 id="freshness-questions-title">保鲜与版本评审思考题</h2>
          <p>
            <strong>知识发布以后，治理才真正开始。</strong>
            下面的问题用于引发讨论，也展示这一模块背后的规则、责任和技术复杂度。
          </p>
        </div>
      </div>

      <ol className="core-question-grid" aria-label="六个核心思考问题">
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
              <strong>{item.question}</strong>
              <div className="question-prompts">
                {item.prompts.map((prompt) => (
                  <p key={prompt}>{prompt}</p>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>

      <div className="advanced-question-section">
        <div className="advanced-question-heading">
          <CircleHelp size={18} />
          <div>
            <h3>进一步追问：复杂性往往藏在边界条件里</h3>
            <p>当评审开始深入时，可继续用这些问题检验方案是否真正闭环。</p>
          </div>
        </div>
        <ul className="advanced-question-grid" aria-label="深入追问">
          {advancedQuestions.map(([category, question], index) => (
            <li key={question}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <small>{category}</small>
                <strong>{question}</strong>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="freshness-question-conclusion">
        <Quote size={18} />
        <p>
          <strong>这不只是一个版本记录页面。</strong>
          它真正控制的是：在来源变化和知识不确定的阶段，哪些知识仍然可以被可信消费，
          谁对判断负责，以及未来能否解释每一次历史决策。
        </p>
      </div>
    </section>
  );
}
