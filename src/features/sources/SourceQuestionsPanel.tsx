import { ChevronDown, MessageCircleQuestion, Quote } from 'lucide-react';

const coreQuestions = [
  {
    focus: '来源准入',
    title: '什么有资格被注册为知识来源？',
    question: '不是所有文件、系统和人工输入，都应该直接成为正式来源。',
    prompts: [
      '来源是否必须有明确 Owner？',
      '临时表格和聊天记录能否成为来源？',
      'AI 抽取结果属于来源，还是候选内容？',
      '来源是否必须提供稳定对象 ID？',
      '无法追溯原始地址的内容能否接入？',
    ],
    insight: '来源准入决定后续知识能否追责、复核和持续保鲜。',
  },
  {
    focus: '身份映射',
    title: '多个来源如何映射到同一个知识对象？',
    question: '来源对象身份与知识对象身份必须分离，并建立稳定映射。',
    prompts: [
      '项目文档、BA 和指标平台中的“区域绩效分”，如何识别为同一知识？',
      '同名不同义如何避免错误合并？',
      '同义不同名如何建立映射？',
      '来源对象重命名后，知识身份是否改变？',
      '一个来源对象能否支撑多个知识对象？',
    ],
    insight: '稳定的知识 ID 承接多来源贡献，来源变化不应该改变知识身份。',
  },
  {
    focus: '权威冲突',
    title: '多来源冲突时，谁拥有最终解释权？',
    question: '来源提供材料，但不能自行决定什么是正式知识。',
    prompts: [
      '制度文档与指标平台公式不一致时，以谁为准？',
      '系统最新值能否覆盖人工审核结果？',
      '权威来源是否按知识类型分别配置？',
      '来源 Owner、知识 Owner 和 Reviewer 如何分工？',
      '冲突未解决时，知识能否继续发布或消费？',
    ],
    insight: '技术同步无法替代业务裁决，最终解释权必须显式配置。',
  },
  {
    focus: '变化判定',
    title: '什么变化应该触发知识复核？',
    question: '不是所有来源变化都有业务影响，也不能把所有变化都忽略。',
    prompts: [
      '文案调整和公式变化是否采用相同处理？',
      'Owner 变化是否属于知识变化？',
      '字段迁移但业务含义不变，是否需要新版本？',
      '大量无意义变化如何降噪？',
      '一个变化影响几十个知识对象时如何批量处理？',
    ],
    insight: '变更事件需要语义分级和影响判断，否则会造成复核任务风暴。',
  },
  {
    focus: '异常边界',
    title: '来源异常时，已有知识如何处理？',
    question: '来源不可用不代表已发布知识立即失效，但可信边界必须变化。',
    prompts: [
      '来源系统暂时不可用时，是否保留最后一次同步结果？',
      '来源对象被删除后，知识应该失效、归档还是继续保留？',
      '来源长时间未同步，健康度如何下降？',
      '证据过期是否导致知识整体降级？',
      '权限收紧后，已经接入的内容如何撤回或裁剪？',
    ],
    insight: '来源状态、知识状态和消费状态必须分开管理，并通过规则联动。',
  },
  {
    focus: '治理价值',
    title: '如何证明来源接入产生了治理价值？',
    question: '接入系统数量不是价值，降低发现和变更响应成本才是价值。',
    prompts: [
      '候选知识转化率与自动关系确认率是多少？',
      '变更事件有效率和无效变化过滤率是多少？',
      '来源变化平均多久能被发现并触发复核？',
      '复核任务触发准确率如何计算？',
      '人工维护和重复确认工作量降低了多少？',
    ],
    insight: '接入价值要用可信知识转化、变化响应和人工成本降低来衡量。',
  },
] as const;

export function SourceQuestionsPanel() {
  return (
    <section
      className="panel governance-review-questions source-review-questions"
      aria-labelledby="source-review-questions-title"
    >
      <header className="governance-review-heading">
        <span>
          <MessageCircleQuestion size={20} />
        </span>
        <div>
          <small>REVIEW QUESTIONS</small>
          <h2 id="source-review-questions-title">来源接入中心评审思考题</h2>
          <p>
            <strong>真正复杂的不是把接口接通，</strong>
            而是持续判断来源身份、权威边界、变化影响和治理价值。
          </p>
        </div>
      </header>

      <ol
        className="governance-core-question-grid"
        aria-label="六个来源接入核心问题"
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
        <p>
          <strong>评审时最值得追问：</strong>
          接进来的究竟是材料、证据还是正式知识？多个来源冲突时谁负责裁决？来源变化以后，平台能否准确找到受影响的知识？
        </p>
      </footer>
    </section>
  );
}
