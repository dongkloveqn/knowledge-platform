export type ExperienceStage = {
  id: string;
  title: string;
  shortTitle: string;
  question: string;
  artifact: string;
  rbExample: string;
  risk: string;
  gate: string;
};

export type SemanticTeachingStatus =
  | 'W3C Recommendation'
  | 'W3C Member Submission'
  | 'OMG Specification + W3C Member Submission';

export type SemanticTeachingStandard = {
  id: string;
  abbreviation: string;
  fullName: string;
  status: SemanticTeachingStatus;
  format: string;
  positioning: string;
  plainExplanation: string;
  exampleGoal: string;
  code: string;
  syntaxNotes: string[];
  codeOutcome: string;
  artifact: string;
  platformUse: string;
  boundary: string;
  orderMapping: string;
  sourceUrl: string;
  sourceLabel?: string;
  secondaryExample?: {
    label: string;
    format: string;
    code: string;
  };
  companionSource?: {
    label: string;
    url: string;
  };
};

export const semanticDesignAdvantages = [
  {
    title: '职责分离',
    body: '事实、概念、术语、规则、流程与服务、权限、查询和目标各有边界，可分别检验。',
  },
  {
    title: '组合复用',
    body: '同一订单概念、术语和规则可被不同任务按需引用，不必复制进每个 Prompt。',
  },
  {
    title: '可信追溯',
    body: '判断可以回到来源、语义定义、规则版本、授权策略与评估记录。',
  },
  {
    title: '可执行、可评估',
    body: '把“知道什么”连接到受控行动，并用成功标准和业务反馈检验实际效果。',
  },
] as const;

export const semanticPowerLoop = [
  {
    label: '来源',
    body: '流程文档、代码、数据、非结构化材料与专家经验，说明业务事理从哪里来。',
  },
  {
    label: '语义契约',
    body: '7 类规范按需定义对象、术语、逻辑、流程服务、权限与查询，+1 对齐任务和评估。',
  },
  {
    label: 'AI 认知与行动',
    body: 'AI 在契约边界内形成可理解、推理与受控行动的能力：理解事实、推理事理、规划下一步，再调用真实系统。',
  },
  {
    label: '反馈',
    body: '质量检查、人工复核与业务效果形成评估结果回流，用来增强、收窄或撤销契约。',
  },
] as const;

export const semanticTeachingStandards: SemanticTeachingStandard[] = [
  {
    id: 'rdf',
    abbreviation: 'RDF',
    fullName: 'Resource Description Framework',
    status: 'W3C Recommendation',
    format: 'Turtle',
    positioning: '用三元组描述业务对象、属性和关系。',
    plainExplanation:
      '先给对象稳定标识，再把“谁—有什么关系—指向谁”写成机器可连接的图。',
    exampleGoal: '记录“订单 1001 由客户 A 创建，当前状态是已支付”。',
    code: `@prefix ex: <https://example.com/order/> .

ex:Order1001 a ex:Order ;
  ex:placedBy ex:CustomerA ;
  ex:status "PAID" .`,
    syntaxNotes: [
      '`@prefix ex:` 给一段长网址起短名；后面的 `ex:` 都代表这段网址。',
      '`Order1001` 就是“订单 1001”，`CustomerA` 就是“客户 A”，英文名只用来生成稳定标识。',
      '`a ex:Order` 等于“Order1001 是一个 Order（订单）”。这里的 `a` 是 RDF 对 `rdf:type` 的简写。',
      '`placedBy` 等于“由谁下单”，因此第二行表示订单 1001 由客户 A 创建。',
      '`status "PAID"` 表示状态字段的文字值是 PAID（已支付）；引号表示它是字符串。',
      '分号 `;` 表示后面继续描述同一个主语 Order1001，句点 `.` 表示这组描述结束。',
    ],
    codeOutcome: '形成 3 条三元组：订单类型、下单客户、订单状态。',
    artifact: '可保存到 RDF 图中的订单事实三元组',
    platformUse: '统一标识订单、客户和状态，并支持它们与规则、证据继续关联。',
    boundary: 'RDF 可表达不等于事实已验证；真实性、时效与来源仍须审核。',
    orderMapping: '把订单、客户和状态连成机器可以继续查询的关系。',
    sourceUrl: 'https://www.w3.org/TR/rdf11-concepts/',
  },
  {
    id: 'owl',
    abbreviation: 'OWL',
    fullName: 'Web Ontology Language',
    status: 'W3C Recommendation',
    format: 'Turtle',
    positioning: '描述类、属性、层级和可推理的逻辑公理。',
    plainExplanation:
      '在关系图上补充“它是什么、属于哪类、受什么逻辑约束”，让机器分类和推断。',
    exampleGoal: '定义“订单”和“优先订单”的类型关系，并声明订单有状态属性。',
    code: `@prefix ex: <https://example.com/order/> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

ex:Order a owl:Class .
ex:PriorityOrder a owl:Class ;
  rdfs:subClassOf ex:Order .
ex:status a owl:DatatypeProperty .`,
    syntaxNotes: [
      '`owl:Class` 表示“这是一个可以给业务对象分类的概念”。',
      '`Order` 是订单类；真实的 Order1001 可以声明为这个类的实例。',
      '`PriorityOrder` 是优先订单类，英文可直接理解为 Priority（优先）+ Order（订单）。',
      '`rdfs:subClassOf ex:Order` 表示每个优先订单也都是订单，机器可据此做分类推理。',
      '`status a owl:DatatypeProperty` 表示 status 是连接对象与字符串等字面值的属性。',
      '这段代码只声明类型关系；“状态必填”之类的数据校验通常还要使用 SHACL 或应用规则。',
    ],
    codeOutcome: '机器获得一个最小订单本体：订单类、优先订单子类和状态属性。',
    artifact: '订单类、子类和属性组成的本体片段',
    platformUse: '支撑概念分类、语义一致性检查和受控推理。',
    boundary:
      'OWL 公理不替代数据完整性校验；必填字段通常另用 SHACL 或应用规则。',
    orderMapping: '机器知道“优先订单一定也是订单”，但反过来不一定成立。',
    sourceUrl: 'https://www.w3.org/TR/owl2-overview/',
  },
  {
    id: 'skos',
    abbreviation: 'SKOS',
    fullName: 'Simple Knowledge Organization System',
    status: 'W3C Recommendation',
    format: 'Turtle',
    positioning: '组织术语、分类、别名和上下位概念。',
    plainExplanation:
      '把不同团队的叫法对齐到同一个概念，并保留首选名、别名和概念层级。',
    exampleGoal: '把“已支付”和“付款完成”对齐为同一个订单状态概念。',
    code: `@prefix ex: <https://example.com/order/> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

ex:OrderStatus a skos:Concept ;
  skos:prefLabel "订单状态"@zh .
ex:PaidStatus a skos:Concept ;
  skos:prefLabel "已支付"@zh ;
  skos:altLabel "付款完成"@zh ;
  skos:broader ex:OrderStatus .`,
    syntaxNotes: [
      '`skos:Concept` 表示“术语体系中的概念”，不是某一笔真实订单。',
      '`OrderStatus` 是“订单状态”概念，`PaidStatus` 是“已支付状态”概念。',
      '`prefLabel` 是平台推荐展示的标准名称；同一语言通常只保留一个首选名。',
      '`altLabel` 保存别名，所以搜索“付款完成”也能找到“已支付”。',
      '`broader` 表示更宽泛的上位概念：已支付属于订单状态的一种。',
      '`@zh` 是中文语言标签，后续还可以增加 `@en` 英文名称。',
    ],
    codeOutcome: '“已支付”和“付款完成”被映射到同一概念，并归入“订单状态”。',
    artifact: '订单状态术语表、标准名、别名与上下位关系',
    platformUse: '支撑术语检索、同义词召回和跨团队口径对齐。',
    boundary:
      'SKOS 组织概念，不负责证明业务规则正确，也不等同于 OWL 逻辑公理。',
    orderMapping: '解决运营、客服和系统字段对同一状态叫法不同的问题。',
    sourceUrl: 'https://www.w3.org/TR/skos-reference/',
  },
  {
    id: 'swrl',
    abbreviation: 'SWRL',
    fullName: 'Semantic Web Rule Language',
    status: 'W3C Member Submission',
    format: 'SWRL presentation syntax',
    positioning: '用“条件成立则推出结论”表达跨概念推理规则。',
    plainExplanation:
      '把专家判断写成可检查的条件与结论，但推理结果仍只是需要验证的判断。',
    exampleGoal: '当某个订单已经支付时，把它推导为“待发货候选”。',
    code: `Order(?order) ^
hasStatus(?order, "PAID")
-> ReadyToShip(?order)`,
    syntaxNotes: [
      '`?order` 是变量，可以先理解为“任意一笔待检查的订单”。',
      '`Order(?order)` 要求这个对象属于订单类。',
      '`hasStatus(?order, "PAID")` 要求这笔订单的状态是 PAID（已支付）。',
      '`^` 表示“并且”，即左侧两个条件必须同时成立。',
      '`->` 左边是条件，右边是推导结果；可直接读成“如果……那么……”。',
      '`ReadyToShip` 是“待发货候选”分类，不代表系统已经创建物流单。',
      '为便于阅读，示例省略了完整命名空间；实际规则要把 Order、hasStatus 等短名绑定到本体 IRI。',
    ],
    codeOutcome: '推理器可为已支付订单增加 ReadyToShip 候选分类。',
    artifact: '可执行检查的订单待发货推理规则',
    platformUse: '从图谱事实推导复核候选、风险标签或解释线索。',
    boundary:
      'SWRL 是 W3C Member Submission；规则命中不等于业务结论成立或动作获批。',
    orderMapping: '只生成待发货候选；库存、风控和地址校验仍需继续检查。',
    sourceUrl: 'https://www.w3.org/submissions/SWRL/',
  },
  {
    id: 'owl-s',
    abbreviation: 'BPMN 2.0 + OWL-S',
    fullName:
      'Business Process Model and Notation + Semantic Markup for Web Services',
    status: 'OMG Specification + W3C Member Submission',
    format: 'BPMN 2.0 XML + Turtle（OWL-S 1.1 词汇）',
    positioning:
      '用 BPMN 2.0 表达业务流程，用 OWL-S 描述机器可理解的服务语义。',
    plainExplanation:
      '业务人员通过 BPMN 图形表示看懂角色、步骤与流转，系统通过 BPMN XML 交换模型；OWL-S 再说明本例服务过程需要什么输入。',
    exampleGoal:
      '把“已支付订单进入创建物流单”画成可读流程，并描述创建物流单服务需要订单输入。',
    code: `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions
  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  targetNamespace="https://example.com/order/process">
  <bpmn:process id="OrderShipping" isExecutable="false">
    <bpmn:startEvent id="Paid" name="订单已支付" />
    <bpmn:task id="CheckStock" name="检查库存" />
    <bpmn:task id="CreateShipment" name="创建物流单" />
    <bpmn:endEvent id="Done" name="物流单已创建" />
    <bpmn:sequenceFlow id="flow1" sourceRef="Paid" targetRef="CheckStock" />
    <bpmn:sequenceFlow id="flow2" sourceRef="CheckStock" targetRef="CreateShipment" />
    <bpmn:sequenceFlow id="flow3" sourceRef="CreateShipment" targetRef="Done" />
  </bpmn:process>
</bpmn:definitions>`,
    secondaryExample: {
      label: 'OWL-S 1.1 机器服务语义示例',
      format: 'Turtle',
      code: `@prefix ex: <https://example.com/order/> .
@prefix service: <http://www.daml.org/services/owl-s/1.1/Service.owl#> .
@prefix process: <http://www.daml.org/services/owl-s/1.1/Process.owl#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ex:CreateShipmentService a service:Service ;
  service:describedBy ex:CreateShipmentProcess .
ex:CreateShipmentProcess a process:AtomicProcess ;
  process:hasInput ex:OrderInput .
ex:OrderInput a process:Input ;
  process:parameterType
    "https://example.com/order/Order"^^xsd:anyURI .`,
    },
    syntaxNotes: [
      '`BPMN 2.0 XML` 是 BPMN 流程图的标准机器交换形式；建模工具看到这些元素后，可以还原业务人员熟悉的流程图。',
      '`bpmn:process` 定义“订单发货”流程；`isExecutable="false"` 明确这只是用于对齐含义的描述模型，不声明可以直接运行。',
      '`startEvent` 是起点“订单已支付”，两个 `task` 是“检查库存”和“创建物流单”，`endEvent` 是结束状态。',
      '`sequenceFlow` 用 `sourceRef` 和 `targetRef` 把节点按“已支付 → 检查库存 → 创建物流单 → 完成”的顺序连接起来。',
      'BPMN 流程图负责让业务与技术对齐角色、步骤和流转，不代表页面或模型本身正在调度任务。',
      '`CreateShipmentService` 就是“创建物流单服务”，`Service` 声明它是一项服务。',
      '`describedBy` 表示这项服务由哪个过程模型说明。',
      '`CreateShipmentProcess` 是创建物流单过程；`AtomicProcess` 表示请求方视角下的一步过程，但完整调用仍需 Grounding。',
      '`hasInput` 表示过程需要输入，输入参数在这里命名为 `OrderInput`。',
      '`parameterType` 再说明这个输入值必须属于 Order（订单）类型。',
      '`^^xsd:anyURI` 表示前面的字符串按 URI 类型解释，而不是普通文字。',
      '完整 OWL-S 服务通常由 Profile（用于发布与发现）、Process（描述过程）和 Grounding（绑定协议、消息与端点）协作；本例只教学 Process 输入，省略 Profile、Grounding、输出、前提和效果，因此不能发现或直接调用 API。',
    ],
    codeOutcome:
      '同一段业务意图得到两种互补表达：BPMN XML 保存可还原为流程图的结构，OWL-S Process 片段表达“创建物流单服务需要订单输入”；本例不具备服务发现或调用条件。',
    artifact: '订单发货 BPMN 流程与创建物流单服务的 OWL-S 语义描述',
    platformUse:
      '用 BPMN 对齐业务流程；当前 OWL-S Process 片段只帮助理解候选服务的订单输入语义，若要发现与调用还需补 Profile 和 Grounding。',
    boundary:
      'BPMN 2.0 是 OMG 规范且支持描述可执行流程，但本例 isExecutable=false；OWL-S 是 W3C Member Submission，且本例没有 Grounding。两段示例都不代表接口可用、授权通过或调用成功。',
    orderMapping:
      '让人看懂订单如何进入物流步骤，让机器理解候选服务；真实流程引擎和 API 仍需单独实现。',
    sourceUrl: 'https://www.w3.org/submissions/OWL-S/',
    sourceLabel: 'W3C OWL-S 1.1 Member Submission',
    companionSource: {
      label: 'OMG BPMN 2.0.2',
      url: 'https://www.omg.org/spec/BPMN/2.0.2/',
    },
  },
  {
    id: 'odrl',
    abbreviation: 'ODRL',
    fullName: 'Open Digital Rights Language',
    status: 'W3C Recommendation',
    format: 'JSON-LD',
    positioning: '表达许可、禁止、义务以及策略约束。',
    plainExplanation:
      '说明谁可以对哪项资产做什么；真正鉴权和拦截仍要由运行系统完成。',
    exampleGoal: '表达“运营团队可以使用订单报表”这条策略。',
    code: `{
  "@context": "http://www.w3.org/ns/odrl.jsonld",
  "@type": "Set",
  "uid": "https://example.com/order/policy/order-report-use",
  "permission": [{
    "assignee": "https://example.com/order/team/operations",
    "action": "use",
    "target": "https://example.com/order/asset/order-report"
  }]
}`,
    syntaxNotes: [
      '`@context` 引入 ODRL 的官方 JSON-LD 词汇，让后面的短字段有统一含义。',
      '`@type: Set` 表示一组由发布方单向声明的策略。',
      '`uid` 是这条策略自己的唯一地址，ODRL Policy 必须有一个 uid。',
      '`permission` 表示下面描述的是“允许”，不是禁止或义务。',
      '`assignee` 是被授权方，这里是 operations（运营）团队。',
      '`action: use` 是 ODRL 的通用“使用”动作；更细的读取、导出可由企业 Profile 扩展。',
      '`target` 是权限作用的目标资产，这里是 order-report（订单报表）。',
      '策略需要交给企业鉴权与策略执行系统落实。',
    ],
    codeOutcome: '形成“运营团队可使用订单报表”的机器可读策略。',
    artifact: '订单报表的可机读使用策略',
    platformUse: '把资产、角色、允许动作和限制条件交给策略服务解释。',
    boundary: 'ODRL 只表达策略，不负责运行时鉴权与拦截。',
    orderMapping: '限制谁可以消费订单资产，不直接创建真实系统权限。',
    sourceUrl: 'https://www.w3.org/TR/odrl-model/',
  },
  {
    id: 'sparql',
    abbreviation: 'SPARQL',
    fullName: 'SPARQL Protocol and RDF Query Language',
    status: 'W3C Recommendation',
    format: 'SPARQL 查询',
    positioning: '查询、组合或更新 RDF 图中的语义数据。',
    plainExplanation:
      '像查询数据库一样沿图关系取回或维护语义数据，但不会替你执行真实业务操作。',
    exampleGoal: '从 RDF 图中找出所有状态为 PAID（已支付）的订单。',
    code: `PREFIX ex: <https://example.com/order/>

SELECT ?order ?status
WHERE {
  ?order a ex:Order ;
    ex:status ?status .
  FILTER (?status = "PAID")
}`,
    syntaxNotes: [
      '`PREFIX` 与 Turtle 一样给长网址起短名，避免查询里反复写完整 URI。',
      '`SELECT ?order ?status` 指定结果表要返回“订单”和“状态”两列。',
      '`WHERE` 里面写要在 RDF 图中匹配的关系模式。',
      '`?order a ex:Order` 表示只匹配类型为 Order 的对象；问号开头的是待查变量。',
      '`ex:status ?status` 读取每笔订单的状态，分号表示两条关系共用同一个订单主语。',
      '`FILTER` 再把结果限制为状态等于 PAID 的订单。',
    ],
    codeOutcome: '返回一张两列表格，例如 Order1001 | PAID。',
    artifact: '查询已支付订单的 SPARQL 语句',
    platformUse: '按任务检索所需语义上下文，为解释和复核提供可追溯输入。',
    boundary: 'SPARQL 查询或更新语义图数据，不等于真实业务动作已经执行。',
    orderMapping: '为 AI 或业务应用取回下一步需要检查的订单集合。',
    sourceUrl: 'https://www.w3.org/TR/sparql11-overview/',
  },
];

export const semanticGoalContract = {
  title: '+1 · 目标与评估合同',
  format: 'JSON 合同',
  artifact: 'AI 任务目标、成功标准与业务效果合同',
  platformUse: '在执行前约束任务，在执行后按质量与业务结果验收。',
  boundary: '它不是第八种语义语言，也不能把未经验证的模型输出变成业务事实。',
  exampleGoal: '定义 AI 判断“订单是否可以发货”的任务、质量门槛和业务结果。',
  orderMapping: '把前七项语义能力绑定到一个可验收的订单决策任务。',
  codeOutcome: '形成一份可由产品、业务、风控和技术共同验收的 AI 任务合同。',
  syntaxNotes: [
    'task 定义 AI 要完成的业务任务。',
    'successCriteria 同时检查版本证据、事实一致性和高风险人工复核。',
    'businessOutcome 用指标与目标值记录最终业务效果，而不是只记录“已完成”。',
  ],
  code: `{
  "task": "判断订单是否可以发货",
  "successCriteria": [
    "只使用已支付且库存已锁定的订单",
    "说明判断依据与规则版本",
    "高风险订单必须转人工复核"
  ],
  "businessOutcome": {
    "metric": "误发货率",
    "target": "<= 0.1%"
  }
}`,
} as const;

export const whyExperienceMatters = [
  {
    number: '01',
    title: '判断路径',
    body: '制度写下“是什么”，但异常处置里的判断路径，往往只存在于专家对信号、取舍和后果的长期记忆中。',
  },
  {
    number: '02',
    title: '例外边界',
    body: '标准流程覆盖常态，真正区分能力的是人如何识别例外、何时停下自动化，以及向谁升级。',
  },
  {
    number: '03',
    title: '复盘反馈',
    body: '行动结果会证明某个判断只在局部有效。没有反馈回流，昨天的最佳实践可能成为今天的风险。',
  },
];

export const openingCases = [
  {
    label: '业务案例 · RB 绩效激励',
    title: 'RB 绩效异常判断',
    signal:
      '区域绩效分由销售目标达成（40%）、利润质量（25%）、客户体验（20%）和运营合规（15%）加权形成。本区域近 6 个月环比通常波动不超过 ±3 分，本月从 87 分降到 76 分，一次下降 11 分并跌破 80 分复核线；同期新增 3 家门店，新员工占比由 12% 升至 34%。这是需要解释的异常组合，但门店与人员变化还不是已经确认的原因。',
    writtenRule: '区域绩效分低于 80 分，发起绩效复核。',
    noviceMove: '看到低于 80 分，直接把下降归因为区域管理问题并启动问责。',
    expertMove:
      '仍按制度发起复核，但不直接认责；先确认四项得分和数据口径是否可比，再把成熟门店与新店分组，对照人员结构和活动变化，判断 11 分下降分别由哪些因素贡献。',
    hiddenExperience:
      '当降幅超过历史正常波动并跌破复核线时必须复核；若同期组织结构显著变化，应先按“口径→同类门店→人员→活动”建立可比基线。结构变化只能成为待验证假设，证据完成前不问责。',
  },
  {
    label: '平台案例 · 类 DataWorks 开发与运维中心',
    title: '主数据映射变更导致核心链路校验失败',
    signal:
      '开发中心提交“门店组织主数据映射 v1.7”，发布流程于 22:10 上线：目标字段 store_id（BIGINT）改为通过源字段 shop_code（STRING）关联门店主数据获得。02:06 运维中心收到非空校验告警，发现 17 家新店尚未建立映射关系；资源组使用率 93%，全链路重跑预计还要排队 35 分钟。下游 8:30 看板和 9:00 评分 API 都依赖该链路。',
    writtenRule:
      '通用运行手册：可重试型任务失败先重跑；连续两次失败再升级。它没有覆盖“刚发布变更引发的数据质量失败”。',
    noviceMove:
      '把所有失败都当作可重试故障，立即全链路重跑；这既不会补齐主数据映射，还可能重复写入已成功分区并加剧资源排队。',
    expertMove:
      '先关联发布记录与校验告警，对比 v1.6 / v1.7 并定位 17 家缺失门店；确认旧字段仍在双写、失败分区可幂等重跑后，回滚至 v1.6，只重跑失败分区。若 07:45 前仍无法完成校验，由值班负责人暂停当日分区发布，让看板和 API 继续读取带“数据延迟”标识的上一日快照，并通知两类消费负责人。',
    hiddenExperience:
      '先判断失败是否可重试，再决定是否重跑；只有旧契约可用且重跑幂等时才能回滚。到达 07:45 消费闸门仍未验证通过，就停止发布新分区、显式降级并立即升级，而不是继续赌一次重跑。',
  },
];

export const openingReflectionQuestion =
  '如果资深区总和资深值班工程师明天离开，他们脑中的判断顺序、例外边界和止损经验，今天沉淀在哪里？';

export const experienceIngredients = [
  ['触发信号', '看到了什么异常、变化或弱信号'],
  ['情境约束', '当时的目标、时间、组织和版本边界'],
  ['判断与取舍', '排除了哪些解释，为什么选择这条路径'],
  ['例外与反例', '在哪些情况下不能照搬'],
  ['行动与结果', '做了什么，结果是否支持原判断'],
];

export const captureChannels = [
  '异常工单与升级记录',
  '关键决策说明',
  '业务复盘与反例',
  '专家主动提交的经验卡',
];

export const reasoningLoop = [
  {
    label: '事实',
    subtitle: '现在发生了什么',
    body: 'RB 达成率连续两周偏离，3 家门店新员工占比同步上升。',
  },
  {
    label: '候选事理',
    subtitle: '可能为什么发生',
    body: '专家经验提出：结构变化期先排除人员爬坡影响，再判断是否进入绩效问责。',
  },
  {
    label: '受控行动',
    subtitle: '在边界内怎么做',
    body: 'AI 生成核查清单并建议发起复核；调整权重、认定责任仍由授权 Reviewer 决定。',
  },
  {
    label: '反馈验证',
    subtitle: '结果如何修正判断',
    body: '复核结果、后续达成率与反例回流，增强、收窄或撤销这条候选事理。',
  },
];

export const experienceStages: ExperienceStage[] = [
  {
    id: 'externalize',
    title: '经验显性化',
    shortTitle: '经验显性化',
    question: '专家当时看见了什么，又为何没有直接套用制度？',
    artifact: '处置叙事卡',
    rbExample: '区总先核对门店结构变化，再决定是否进入绩效问责。',
    risk: '回忆偏差与事后合理化，可能把偶然结果包装成稳定逻辑。',
    gate: '保留原始情境、时间、参与角色与不确定表达。',
  },
  {
    id: 'candidate',
    title: '形成候选知识',
    shortTitle: '候选知识',
    question: '怎样把一次处置拆成可讨论、可反驳的判断单元？',
    artifact: '候选事理卡',
    rbExample: '当达成率偏离且新员工占比上升时，应先核验人员爬坡影响。',
    risk: '单个成功案例可能被过度泛化，条件和例外仍不完整。',
    gate: '只进入候选池，标注适用条件、证据缺口和提出者。',
  },
  {
    id: 'review',
    title: '验证审核',
    shortTitle: '验证审核',
    question: '什么证据足以让团队相信它不只是个人直觉？',
    artifact: '审核记录与适用边界',
    rbExample: 'Reviewer 对照反例门店与历史周期，确认结构变化只解释部分偏离。',
    risk: '证据不足或 Reviewer 缺位，会让高声量经验替代集体判断。',
    gate: '要求反例、事实证据、冲突意见和明确 Reviewer 共同在场。',
  },
  {
    id: 'action',
    title: '连接决策行动',
    shortTitle: '决策行动',
    question: '通过审核的事理可以触发什么，又必须在哪一步停下？',
    artifact: '受控决策建议',
    rbExample: '自动生成核查清单；发起问责、修改权重仍需业务负责人批准。',
    risk: '把建议误作指令，或让 AI 越过权限、流程与责任边界。',
    gate: '区分建议、需审批动作与禁止自动执行动作，并记录依据。',
  },
  {
    id: 'feedback',
    title: '反馈演化',
    shortTitle: '反馈演化',
    question: '行动结果怎样反过来改变这条经验的可信度？',
    artifact: '版本化事理与反馈证据',
    rbExample: '后续四周结果未支持原判断，规则收窄到新店开业后的首个周期。',
    risk: '只记录成功、不记录失败，会制造永远正确的经验幻觉。',
    gate: '持续记录结果、反例和版本，允许降级、撤销与重新审核。',
  },
];

export const governanceBoundaries = [
  {
    title: '单人经验',
    body: '单人经验进入候选池，必须补齐情境、事实证据、反例与 Reviewer，不能直接成为正式规则。',
  },
  {
    title: '冲突经验',
    body: '冲突经验必须保留分歧，不以职位或声量替代验证；必要时形成多个带适用范围的候选版本。',
  },
  {
    title: 'AI 总结',
    body: 'AI 总结不能直接发布为规则。AI 可以辅助结构化、找缺口和聚类，但不能成为事实来源或审核人。',
  },
  {
    title: '采集边界',
    body: '这不是监控员工工作过程；只采集与明确业务决策、异常处置和授权复盘有关的最小必要信息。',
  },
];

export const researchSources = [
  {
    page: '第 81—84 页',
    point:
      '“7+1”把七类语义规范与 AI 任务目标、质量标准和业务效果评估组合为工程框架。',
  },
  {
    page: '第 5 页',
    point: '隐性经验显性化为可计算的本体资产，支撑感知、推理与执行。',
  },
  {
    page: '第 11 页',
    point: '建模把个体经验转化为可复用组织资产，同时框定 AI 的行动边界。',
  },
  {
    page: '第 22—24 页',
    point: '治理对象从事实扩展到事理和行动，并由事实持续校验、反馈驱动演化。',
  },
];

export const reviewQuestions = [
  '哪些 RB 异常判断目前只存在于少数专家脑中？',
  '谁有权把候选经验升级为正式事理，又由谁承担结果责任？',
  '我们需要哪些反例和运行反馈，才能判断经验仍然有效？',
  '哪些动作可以自动建议，哪些必须由人审批，哪些永远不应自动执行？',
];
