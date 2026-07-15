import { CircleHelp, MessageCircleQuestion, Quote } from 'lucide-react';

const coreQuestions = [
  {
    focus: '知识准入',
    title: '什么有资格成为知识资产？',
    question:
      '文档、字段、指标、关系、规则和任务成果，满足什么条件后才能称为知识资产？',
    prompts: [
      '整份制度文档是知识，还是文档中经过提炼与审核的规则才是知识？',
      'AI 抽取但未经审核的内容，是正式知识还是知识候选？',
    ],
    insight: '不能把所有信息都叫知识，否则资产中心会退化成另一个信息目录。',
  },
  {
    focus: '对象建模',
    title: '如何确定边界和唯一身份？',
    question:
      '“区域绩效分”的指标口径、字段映射和消费关系，是一个知识还是多个知识？',
    prompts: [
      '知识应该拆到什么粒度，同名、同义和跨业务域对象如何识别？',
      '人工、系统、文档和任务同时产生相同知识时如何去重？',
    ],
    insight: '对象身份与粒度决定最终形成知识网络，还是一堆重复卡片。',
  },
  {
    focus: '责任边界',
    title: '谁拥有最终解释权？',
    question:
      '来源系统提供内容、知识平台完成治理，但谁对最终发布的知识定义负责？',
    prompts: [
      'Business Owner、Data Owner、Reviewer 与来源 Owner 如何分工？',
      '多来源冲突或业务与数据负责人意见不一致时，谁做最终判断？',
    ],
    insight: '系统流程不能代替业务责任',
  },
  {
    focus: '可信判断',
    title: '为什么应该相信它？',
    question: '健康度 92 和六项可信证据，究竟证明了什么？',
    prompts: [
      '一项权威制度与六项普通材料，是否应该获得相同的证据分数？',
      '能否解释每个健康度维度、权重、阈值及扣分原因？',
    ],
    insight: '健康度衡量可治理、可验证、可使用状态，不是对真理程度打分。',
  },
  {
    focus: '关系治理',
    title: '知识关系如何保持可信？',
    question:
      '业务对象、指标、模型、字段、看板和 API 的关系，由人工维护、系统发现还是 AI 推断？',
    prompts: [
      '人工确认、血缘发现和 AI 推荐的关系是否具有相同可信等级？',
      '关系重复、冲突、失效或形成复杂网络时如何治理？',
    ],
    insight: '关系本身也是知识，需要来源、证据、责任人与生命周期。',
  },
  {
    focus: '消费价值',
    title: '知识资产产生了什么价值？',
    question:
      '如果一个知识已经发布，但从未被搜索、引用或消费，它还是高价值资产吗？',
    prompts: [
      '是否减少重复定义、口径争议和项目理解业务所需的时间？',
      '如何区分基础知识、活跃知识、高价值知识和高风险知识？',
    ],
    insight: '登记数量不是价值，可信复用并改善业务结果才是资产价值。',
  },
];

const advancedQuestions = [
  ['知识准入', '候选知识由谁审核进入资产中心？'],
  ['知识准入', '机器抽取内容能否批量进入候选池？'],
  ['知识准入', '临时知识是否需要设置自动失效时间？'],
  ['知识准入', '没有 Owner 的知识是否允许创建？'],
  ['知识准入', '没有消费场景的知识是否值得治理？'],
  ['分类协议', '六种知识类型是否足够，未来新增类型怎么办？'],
  ['分类协议', '所有知识类型共用一套协议，还是允许各自扩展？'],
  ['分类协议', '一项知识能否同时属于多个类型？'],
  ['分类协议', '类型发生变化是否需要产生新版本？'],
  ['分类协议', '业务术语和业务对象的边界如何判断？'],
  ['重复冲突', '同名不同义、同义不同名如何识别？'],
  ['重复冲突', '两个业务域维护同一术语时，应该合并还是隔离？'],
  ['重复冲突', '合并知识后，原有引用和历史版本如何处理？'],
  ['重复冲突', '来源系统删除对象后，知识资产是否同步删除？'],
  ['重复冲突', '系统接入的数据能否覆盖人工维护内容？'],
  ['权限消费', '用户能否看到知识存在，但看不到敏感定义？'],
  ['权限消费', 'Context API 返回内容时如何继承知识权限？'],
  ['权限消费', 'Agent 默认使用最新版本还是当前有效版本？'],
  ['权限消费', '未发布和待复核知识能否进入搜索结果？'],
  ['权限消费', '不同使用者是否可能看到同一知识的不同视图？'],
] as const;

export function AssetQuestionsPanel() {
  return (
    <section
      className="panel asset-review-questions"
      aria-labelledby="asset-review-questions-title"
    >
      <div className="asset-review-heading">
        <span>
          <MessageCircleQuestion size={20} />
        </span>
        <div>
          <small>REVIEW QUESTIONS</small>
          <h2 id="asset-review-questions-title">知识资产评审思考题</h2>
          <p>
            <strong>真正困难的不是把资产列出来，</strong>
            而是建立组织对知识的共同识别、共同责任和共同使用机制。
          </p>
        </div>
      </div>

      <ol
        className="asset-core-question-grid"
        aria-label="六个知识资产核心问题"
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
              <strong>{item.question}</strong>
              <div className="asset-question-prompts">
                {item.prompts.map((prompt) => (
                  <p key={prompt}>{prompt}</p>
                ))}
              </div>
              <blockquote>
                <small>引出的核心思考</small>
                <strong>{item.insight}</strong>
              </blockquote>
            </article>
          </li>
        ))}
      </ol>

      <div className="asset-advanced-questions">
        <div className="asset-advanced-heading">
          <CircleHelp size={18} />
          <div>
            <h3>深入追问：复杂性藏在准入、冲突与消费边界里</h3>
            <p>这些问题用于继续检验知识对象协议和治理规则是否真正闭环。</p>
          </div>
        </div>
        <ul aria-label="知识资产深入追问">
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

      <div className="asset-question-conclusion">
        <Quote size={18} />
        <p>
          <strong>评审时最值得追问：</strong>
          什么有资格成为知识资产？“区域绩效分”的口径、映射和消费关系是一个知识还是多个知识？
          如果没有任何人使用，它仍然是高价值资产吗？
        </p>
      </div>
    </section>
  );
}
