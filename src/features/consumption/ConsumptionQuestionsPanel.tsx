import {
  ChevronDown,
  CircleHelp,
  MessageCircleQuestion,
  Quote,
} from 'lucide-react';

const coreQuestions = [
  {
    focus: '可信判定',
    title: '谁来判定一份 Context 是否可信？',
    question: '知识存在、接口成功和查询有结果，都不等于它可以被业务正式使用。',
    prompts: [
      'trusted 的最低条件是什么，Owner、审核、版本、证据和健康度分别如何参与判断？',
      '一条证据失效，或多个知识对象可信状态不一致时，整份 Context 如何定级？',
    ],
    insight:
      '可信必须由状态、版本、证据、权限和时效规则共同计算，不能由接口自行声明。',
  },
  {
    focus: '消费策略',
    title: '不同可信状态下，调用方可以做什么？',
    question:
      'trusted、review_required 和 draft，必须对应不同的使用权限与回答方式。',
    prompts: [
      '待复核时应该提示风险、限制表达、回退旧版本，还是直接阻断？',
      '同一状态对搜索、看板、项目交付和 Agent 是否应采用不同策略？',
    ],
    insight:
      '可信状态只有转化成“提示、限制、阻断”等明确动作，才真正形成消费边界。',
  },
  {
    focus: 'Agent 护栏',
    title: 'Agent 能否忽略平台提供的可信护栏？',
    question: '如果风险信息只被展示，却不能影响 Agent 行为，它就只是免责声明。',
    prompts: [
      'Agent 是否必须根据 trustStatus 切换正常、谨慎或拒绝回答模式？',
      '高风险知识是否必须引用来源、禁止自主回答或转交人工确认？',
    ],
    insight: '可信护栏既要让人看懂，也要成为下游系统能够执行和审计的机器策略。',
  },
  {
    focus: '服务边界',
    title: 'Context API 如何避免成为第二份知识库？',
    question:
      'Context 应该动态组合治理结果，而不是复制一份需要再次维护的知识。',
    prompts: [
      '定义、关系、证据、版本和保鲜状态是否始终引用原子知识对象？',
      '知识或拼装规则发生变化后，缓存如何失效，输出如何保持可追溯？',
    ],
    insight:
      'Context 是按请求生成的消费投影，原始知识仍由知识对象协议和生命周期统一治理。',
  },
  {
    focus: '权限裁剪',
    title: '权限、身份和使用场景如何影响 Context？',
    question:
      '同一个问题，面对不同身份、权限和用途，可能需要返回不同的可信上下文。',
    prompts: [
      '多个对象组合时权限取交集还是并集，关系网络是否可能泄露敏感信息？',
      'Token 不足时，定义、证据、版本和风险说明应该按什么顺序保留？',
    ],
    insight:
      'Context 必须在不破坏知识原意的前提下，按身份、目的、权限和容量动态裁剪。',
  },
  {
    focus: '追溯度量',
    title: '如何证明某次回答使用了正确的知识？',
    question: '可信消费不仅要给出答案，还要能够解释、审计和重放答案形成过程。',
    prompts: [
      '是否完整记录知识 ID、版本、证据、生成时间、调用身份和使用策略？',
      '知识更新后，能否识别受影响的历史回答，并证明平台降低了错误使用？',
    ],
    insight:
      '真正的消费闭环必须同时支持来源引用、历史重放、影响识别和风险降低度量。',
  },
] as const;

const advancedQuestions = [
  ['可信状态', '200 OK 但 trustStatus 为 review_required，业务调用算成功吗？'],
  ['可信状态', '组合 Context 中只有一个对象待复核，整体是否必须降级？'],
  ['可信状态', '健康度刚好跨过阈值时，是否立即改变消费策略？'],
  ['Agent 行为', 'Agent 忽略 guardrail 继续回答时，平台如何发现和阻断？'],
  ['Agent 行为', '工具调用经过多个 Agent 后，可信状态如何避免丢失？'],
  ['Agent 行为', '哪些高风险问题必须强制引用证据或转人工确认？'],
  ['Context 组合', '关系网络过大时，Context 应该在第几层停止展开？'],
  ['Context 组合', '证据相互冲突时，应该返回结论、冲突还是拒绝组合？'],
  ['Context 组合', '版本变更后，已缓存的 Context 多久内必须失效？'],
  ['权限隐私', '用户能否知道知识存在，但无权查看定义和证据？'],
  ['权限隐私', '多个知识对象组合时，权限应取交集、并集还是逐字段裁剪？'],
  ['权限隐私', '下游保存或记录 Context 后，敏感信息如何继续受控？'],
  ['审计版本', '一次回答是否必须绑定 knowledgeId、version 和 evidenceIds？'],
  ['审计版本', '能否重放某个历史时间点实际生成的 Context？'],
  ['审计版本', 'Context 输出本身是否需要版本号、摘要或数字签名？'],
  ['价值度量', '平台拦截了多少次过时知识或无权限知识的使用？'],
  ['价值度量', '来源引用完整率、回答可追溯率和纠错次数如何计算？'],
  ['价值度量', '可信收益是否值得额外的响应时延和 Token 成本？'],
] as const;

const conclusions = [
  '可信不是标签，而是一组可执行的消费决策。',
  'Context API 不是第二份知识库，而是治理结果的动态投影。',
  '知识消费服务的价值，不是返回了多少内容，而是减少了多少错误使用。',
] as const;

export function ConsumptionQuestionsPanel() {
  return (
    <section
      className="panel consumption-review-questions"
      aria-labelledby="consumption-review-questions-title"
    >
      <div className="consumption-review-heading">
        <span>
          <MessageCircleQuestion size={20} />
        </span>
        <div>
          <small>REVIEW QUESTIONS</small>
          <h2 id="consumption-review-questions-title">
            知识消费服务评审思考题
          </h2>
          <p>
            <strong>消费服务真正承担的是“安全使用知识”的责任。</strong>
            下面的问题用于检验可信判断、机器护栏、权限裁剪和回答追溯是否形成闭环。
          </p>
        </div>
      </div>

      <ol
        className="consumption-core-question-grid"
        aria-label="六个知识消费核心问题"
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
              <p className="consumption-question-lead">{item.question}</p>
              <details>
                <summary>
                  查看核心思考与深入追问 <ChevronDown size={15} />
                </summary>
                <div className="consumption-question-prompts">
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

      <div className="consumption-advanced-questions">
        <div className="consumption-advanced-heading">
          <CircleHelp size={19} />
          <div>
            <h3>深入追问：复杂性藏在消费边界和异常路径里</h3>
            <p>用于继续检验 Context API 是否能在真实调用链中保持可信。</p>
          </div>
        </div>
        <ul aria-label="知识消费深入追问">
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

      <div className="consumption-question-conclusion">
        <Quote size={19} />
        <div>
          <strong>评审需要形成的三个共识</strong>
          {conclusions.map((conclusion) => (
            <p key={conclusion}>{conclusion}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
