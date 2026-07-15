import { ChevronDown, MessageCircleQuestion, Quote } from 'lucide-react';

const coreQuestions = [
  {
    focus: '审核对象',
    title: '生命周期管理的对象究竟是什么？',
    question:
      '平台必须先明确审核的是材料、知识对象、关系、证据，还是某个知识版本。',
    prompts: [
      '一份制度文档接入后，是审核整份文档，还是审核从中提炼出的知识对象？',
      '业务定义、指标公式、字段映射和消费关系是否需要分别审核？',
      '一项知识包含多个组成部分时，能否只发布审核通过的部分？',
      'AI 抽取但未经确认的内容属于候选知识、草稿，还是参考证据？',
      '关系和证据是否拥有独立生命周期，还是跟随知识对象一起发布？',
      '一个知识包整体通过，是否意味着其中每项知识都可信？',
    ],
    insight:
      '生命周期管理的基本单位应当是可独立识别、审核、版本化和追责的知识对象，而不是整份来源材料。',
  },
  {
    focus: '责任权限',
    title: '谁拥有审核权和最终解释权？',
    question: '审核不是一个通用按钮，而是按知识类型、风险和变化配置的决策权。',
    prompts: [
      'Business Owner、Data Owner、Reviewer 和 Steward 分别负责什么？',
      '来源 Owner 是否有权直接发布来源产生的知识？',
      '指标公式同时涉及业务口径和数据实现时，是否需要双重审核？',
      '多名 Reviewer 意见不一致时，由谁作最终裁决？',
      'Reviewer 离职、休假或超时未处理时，任务如何转交？',
      '高风险知识能否由知识 Owner 自己提交并自己审核？',
      'AI 是否可以自动通过低风险变化？自动通过的责任由谁承担？',
    ],
    insight:
      '审核不是简单的角色权限，而是一套按照知识类型、风险等级和变更类型配置的决策权模型。',
  },
  {
    focus: '通过标准',
    title: '满足什么条件才能审核通过？',
    question: '信息填写完整不等于知识已经可信，审核需要判断内容和使用边界。',
    prompts: [
      '是否必须同时具备定义、Owner、来源、证据、关系和版本？',
      '一项权威证据是否比六项普通材料更有决定力？',
      '证据仍在有效期内，但来源已经不可访问，能否继续发布？',
      '定义审核通过但字段映射仍待确认，能否先发布业务知识？',
      '审核是否只判断内容正确，还要判断权限、时效和消费风险？',
      '不同知识类型是否采用不同审核清单？',
      '可以“附条件通过”吗？附带条件未完成时如何限制消费？',
    ],
    insight:
      '审核通过不是字段完整度检查，而是对内容正确性、证据充分性、责任清晰度和使用边界的综合判断。',
  },
  {
    focus: '变更版本',
    title: '来源变化、复核和版本如何联动？',
    question: '来源变化应先形成事件，再经过影响判断、复核和版本决策。',
    prompts: [
      '文案调整、公式变化、Owner 变化和字段迁移是否采用相同流程？',
      '谁负责判断来源变化是否影响知识含义？',
      'Reviewer 点击“确认无影响”时，必须提交什么判断依据？',
      '什么变化需要产生新版本，什么变化只更新元数据？',
      '多个来源同时变化时，是生成一个任务还是多个任务？',
      'v1.1 审核期间再次发生变化，是更新当前草稿还是生成另一个版本？',
      '来源对象被删除后，知识应该失效、归档还是保留最后一个可信版本？',
      '历史查询能否还原某个日期当时有效的知识、关系和证据？',
    ],
    insight:
      '来源变化不会直接修改正式知识，而是先产生变化事件，再经过影响判断、复核和版本决策。',
  },
  {
    focus: '消费约束',
    title: '审核状态如何约束知识消费？',
    question: '知识状态和消费资格必须分离，并按风险和使用场景决定提示或阻断。',
    prompts: [
      '待复核期间，当前已发布版本是否继续生效？',
      '哪些变化只需要提示风险，哪些变化必须阻断消费？',
      '搜索结果是否需要显示“当前知识正在复核”？',
      'Context API 应该返回 trusted、review_required 还是 blocked？',
      'Agent 能否引用待复核知识回答正式业务问题？',
      '同一知识在内部分析和正式绩效结算场景中，是否采用不同限制？',
      '用户没有权限查看审核证据时，能否看到知识结论？',
      '新版本发布后，历史报表还能否使用当时的旧版本解释结果？',
    ],
    insight:
      '知识状态和消费资格必须分开管理；待复核不必然等于不可用，但风险和不确定性不能被隐藏。',
  },
  {
    focus: '治理价值',
    title: '如何证明审核产生了治理价值？',
    question: '审核完成数量和处理速度不能单独证明知识治理有效。',
    prompts: [
      '审核记录是否保存审核人、时间、差异、证据快照和结论？',
      '能否回答“为什么 v1.0 当时可以被发布”？',
      '审核通过后又被撤回的比例是多少？',
      '“确认无影响”任务中，有多少后来被证明判断错误？',
      '来源变化到复核完成的平均时间是多少？',
      '审核 SLA 应该只统计处理速度，还是同时统计判断质量？',
      '审核过程减少了多少错误消费、错误解释和重复确认？',
      '哪些 Reviewer 长期积压任务，哪些知识长期无人负责？',
      '自动审核节省了多少人工工作，又产生了多少误判？',
    ],
    insight:
      '审核价值不在于完成了多少任务，而在于是否留下可解释的决策证据，并有效降低错误知识进入正式消费的风险。',
  },
] as const;

export function LifecycleQuestionsPanel() {
  return (
    <section
      className="panel governance-review-questions lifecycle-review-questions"
      aria-labelledby="lifecycle-review-questions-title"
    >
      <header className="governance-review-heading">
        <span>
          <MessageCircleQuestion size={20} />
        </span>
        <div>
          <small>REVIEW QUESTIONS</small>
          <h2 id="lifecycle-review-questions-title">
            生命周期与审核评审思考题
          </h2>
          <p>
            <strong>真正困难的不是把任务“点通过”，</strong>
            而是明确审核谁、依据什么、由谁负责，以及结论如何约束后续使用。
          </p>
        </div>
      </header>

      <ol
        className="governance-core-question-grid"
        aria-label="六个生命周期与审核核心问题"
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
          <strong>圆桌形成的核心判断</strong>
          <p>
            生命周期与审核不是审批工具，而是平台决定知识何时可以被相信、由谁负责以及在什么边界下可以被使用的治理机制。
          </p>
        </div>
      </footer>
    </section>
  );
}
