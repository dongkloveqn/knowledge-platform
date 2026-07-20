export type JudgmentCategory =
  | '正式知识资产'
  | '候选知识'
  | '来源材料'
  | '信息不足';

export type JudgmentCase = {
  id: string;
  title: string;
  description: string;
  recommendation: JudgmentCategory;
  reason: string;
};

export const judgmentCategories: JudgmentCategory[] = [
  '正式知识资产',
  '候选知识',
  '来源材料',
  '信息不足',
];

export const judgmentCases: JudgmentCase[] = [
  {
    id: 'approved-policy',
    title: '一份已经审批的绩效制度文档',
    description: '审批完成，正文包含多项绩效规则和说明。',
    recommendation: '来源材料',
    reason:
      '审批提升了来源权威性，但整份文档尚未拆解为可复用、可验证的知识单元。',
  },
  {
    id: 'database-field',
    title: '数据库字段 region_score',
    description: '生产表中的区域绩效得分字段。',
    recommendation: '来源材料',
    reason:
      '字段是技术对象及语义映射来源，缺少业务含义、情境和使用目标时不能独立发布。',
  },
  {
    id: 'weight-claim',
    title: '“门店达成率权重为40%”',
    description: '一句看起来明确的绩效规则陈述。',
    recommendation: '候选知识',
    reason: '已形成业务主张，但缺少所属模型、岗位、时间、来源和发布状态。',
  },
  {
    id: 'expert-experience',
    title: '区域经理总结的绩效异常判断经验',
    description: '来自一线管理实践，但尚未形成正式规则。',
    recommendation: '候选知识',
    reason: '可能具有业务价值，但仍需外显、确认适用边界并通过案例验证。',
  },
  {
    id: 'ai-extraction',
    title: 'AI从会议纪要中提取的绩效规则',
    description: '模型自动识别出条件、权重和处理建议。',
    recommendation: '候选知识',
    reason: 'AI抽取是识别过程，不具备自动确认业务真实性和发布权限的资格。',
  },
  {
    id: 'governed-score',
    title: '完整治理并通过任务验证的“区域绩效分”',
    description: '具有定义、范围、证据、Owner、已审核版本和RB任务验证结果。',
    recommendation: '正式知识资产',
    reason: '同时满足知识价值条件、治理准入条件和本期规定的任务验证条件。',
  },
];

export type ChallengeItem = {
  id: string;
  question: string;
  position: string;
  evidenceSources: string[];
  evidence: string;
  rbExample: string;
  openBoundary: string;
};

export type DefinitionEvidenceGroup = {
  id: string;
  title: string;
  category: string;
  sources: string[];
  supports: string;
  limitation: string;
};

export const definitionEvidenceGroups: DefinitionEvidenceGroup[] = [
  {
    id: 'knowledge-nature',
    title: '知识本质依据',
    category: '标准 + 组织知识研究',
    sources: ['ISO 30401', 'Tsoukas', 'Nonaka', 'Cook & Brown'],
    supports:
      '知识依赖具体业务情境，通过组织互动形成，并应支持理解、判断、决策或行动。',
    limitation:
      '不能据此推出每条知识必须包含哪些字段，也不能直接给出正式发布门槛。',
  },
  {
    id: 'knowledge-expression',
    title: '知识表达依据',
    category: 'W3C 技术规范',
    sources: ['RDF', 'OWL', 'SKOS'],
    supports:
      '知识可以被稳定标识，并通过定义、范围、分类和关系形成机器可理解的语义网络。',
    limitation:
      '只能证明知识能够被规范表达，不能证明其中的业务主张在现实中正确。',
  },
  {
    id: 'enterprise-governance',
    title: '企业治理依据',
    category: '管理原则 + 企业制度',
    sources: ['PROV-O', 'ISO 30401', '企业内部规范'],
    supports:
      '来源、派生过程和责任可以被追溯；知识管理体系需要维护、评审和持续改进。',
    limitation:
      'Owner、版本、审核和评测阈值是企业治理决策，不能表述成国际统一要求。',
  },
];

export type EvidenceItem = {
  claim: string;
  sourceName?: string;
  url?: string;
};

export type EvidenceGroup = {
  id: 'direct' | 'combined' | 'enterprise';
  title: string;
  description: string;
  items: EvidenceItem[];
};

export const evidenceGroups: EvidenceGroup[] = [
  {
    id: 'direct',
    title: '直接行业依据',
    description: '标准或标准组织公开说明能够直接支持的原则。',
    items: [
      {
        claim: '知识是支持特定情境下有效决策和行动的人或组织资产。',
        sourceName: 'ISO 30401',
        url: 'https://www.iso.org/standard/68683.html?browse=tc',
      },
      {
        claim:
          '组织知识存在于个人、团队和组织之内及其之间，并在互动中形成和变化。',
        sourceName: 'ISO/TC 260',
        url: 'https://committee.iso.org/sites/tc260/home/projects.html',
      },
      {
        claim: '资产的价值可以是潜在价值或实际价值，需要结合组织目标判断。',
        sourceName: 'ISO 55000',
        url: 'https://www.iso.org/news/2013/12/Ref1805.html',
      },
    ],
  },
  {
    id: 'combined',
    title: '组合性依据',
    description: '多个理论和技术规范共同支持，需要明确这是研究推导。',
    items: [
      {
        claim: '个体知识通过组织互动被表达、论证、放大并进入组织知识网络。',
        sourceName: 'Nonaka',
        url: 'https://doi.org/10.1287/orsc.5.1.14',
      },
      {
        claim: '知识的意义部分产生于其形成和使用的活动、情境与文化。',
        sourceName: '情境认知研究',
        url: 'https://doi.org/10.3102/0013189X018001032',
      },
      {
        claim: '来源、派生过程和责任主体可以被机器表达和追溯。',
        sourceName: 'PROV-O',
        url: 'https://www.w3.org/TR/prov-o/',
      },
      {
        claim: '对象结构和必要关系可以自动校验，但结构合规不等于业务内容正确。',
        sourceName: 'SHACL',
        url: 'https://www.w3.org/TR/shacl/',
      },
    ],
  },
  {
    id: 'enterprise',
    title: '企业必须自行规定',
    description: '行业没有提供统一答案，必须通过内部共识形成可执行规则。',
    items: [
      { claim: '哪些类型可以准入，以及每种类型采用什么字段协议。' },
      { claim: 'Owner、Reviewer和跨部门争议由谁负责与裁决。' },
      { claim: '证据如何分级，可信度和健康度如何计算。' },
      { claim: '状态、版本、生效期和复核周期如何运行。' },
      { claim: '正式发布需要满足什么门槛。' },
      { claim: '评测集、通过阈值和风险分级如何制定。' },
    ],
  },
];

export type ContextStep = {
  text: string;
  riskSolved: string;
};

export const contextSteps: ContextStep[] = [
  {
    text: '门店达成率权重为40%',
    riskSolved: '信息不足：尚未说明它属于哪个模型。',
  },
  {
    text: '属于RB区域绩效模型',
    riskSolved: '消除跨模型误用。',
  },
  {
    text: '适用于区域经理',
    riskSolved: '消除跨岗位误用。',
  },
  {
    text: '2026年上半年有效',
    riskSolved: '消除跨时间误用。',
  },
  {
    text: '来源于已审批制度和指标配置',
    riskSolved: '补充可追溯依据，并允许发现制度与系统冲突。',
  },
  {
    text: '当前发布版本为v1.0',
    riskSolved: '避免把草案或历史版本当作当前事实。',
  },
  {
    text: '用于绩效解释，不允许Agent直接修改配置',
    riskSolved: '明确知识的消费用途和行动权限边界。',
  },
];

export type ValidityLayer = {
  title: string;
  proves: string;
  doesNotProve: string;
};

export const validityQuestions = [
  '字段填写完整，能证明定义正确吗？',
  '三位专家意见一致，能证明事实正确吗？',
  '找到权威来源，能证明系统正在这样执行吗？',
  'Agent忠实引用知识，能证明底层知识正确吗？',
  '今天验证通过，能证明半年后仍然有效吗？',
];

export const validityLayers: ValidityLayer[] = [
  {
    title: '结构合规',
    proves: '对象符合企业 Knowledge Profile',
    doesNotProve: '业务事实正确',
  },
  {
    title: '语义清晰',
    proves: '不同角色理解相对稳定',
    doesNotProve: '团队没有共同理解错误',
  },
  {
    title: '事实正确',
    proves: '与制度、系统和现实相符',
    doesNotProve: '在目标任务中一定好用',
  },
  {
    title: '任务可用',
    proves: '可以支持指定问题或决策',
    doesNotProve: '适用于全部其他场景',
  },
  {
    title: '时间有效',
    proves: '当前版本在当前时间仍然适用',
    doesNotProve: '永久有效',
  },
];

export const consensusNow = [
  '接受“知识资产核心定义”与“正式治理准入”需要分层表达。',
  '接受知识成为资产需要具有潜在或实际业务价值。',
  '接受正式发布必须具备责任、依据、边界和生命周期等治理条件。',
  '接受结构、清晰性、正确性、可用性和时间有效性需要分别验证。',
  '接受知识有效性具有业务情境、版本和时间边界。',
];

export const nextStageTopics = [
  '知识资产的最小合理粒度',
  '术语、事实、规则、模型、经验和文档的分类准入',
  '不同知识类型分别需要哪些强制字段',
  '各项评测采用哪些指标和通过阈值',
  '高风险行动知识是否需要更严格的准入门槛',
];

export const challengeItems: ChallengeItem[] = [
  {
    id: 'business-context',
    question: '为什么必须强调业务情境？',
    position:
      '相同陈述在岗位、组织、时间和任务变化后可能产生不同含义，脱离情境不能保证正确使用。',
    evidenceSources: ['ISO 30401', '情境认知研究'],
    evidence:
      'ISO 30401直接强调知识支持“情境中的”有效决策和行动；情境认知研究也认为知识部分产生于其形成和使用的活动、情境与文化。',
    rbExample: '“40%”必须说明所属绩效模型、适用岗位和生效期。',
    openBoundary: '情境字段应强制到什么粒度，需要由企业结合风险决定。',
  },
  {
    id: 'business-outcome',
    question: '为什么知识一定要支持理解、判断、决策或行动？',
    position:
      '企业将知识视为资产，需要说明潜在或实际使用价值；但并非每条知识都必须直接触发执行。',
    evidenceSources: ['ISO 30401', 'Tsoukas', 'Cook & Brown'],
    evidence:
      'ISO 30401把决策和行动作为知识价值出口；Tsoukas、Cook与Brown强调知识在判断和实践中的作用。',
    rbExample: '术语支持共同理解，规则支持判断，行动契约支持执行。',
    openBoundary: '基础知识的价值观察周期如何设置。',
  },
  {
    id: 'correct-information',
    question: '为什么正确的信息还不一定是知识资产？',
    position:
      '正确是必要质量维度，但缺少复用价值或治理资格时，仍不适合长期资产化。',
    evidenceSources: ['ISO 55000'],
    evidence:
      'ISO 55000把潜在或实际组织价值作为“资产”的关键特征，因此真实性不能单独完成资产判断。',
    rbExample: '一条正确但无人需要、没有适用任务的历史字段说明。',
    openBoundary: '潜在价值由谁提出、应在何时得到证明。',
  },
  {
    id: 'missing-owner',
    question: '没有Owner，知识就不存在了吗？',
    position:
      '知识可能存在，但没有责任主体时，不具备正式发布和持续维护的条件。',
    evidenceSources: ['ISO 30401', 'PROV-O'],
    evidence:
      'ISO承认知识可以存在于个人、团队和组织之间；PROV-O支持责任归属。逐项指定Owner是企业治理要求，不是知识存在的前提。',
    rbExample: '专家口头经验可以进入候选池，但不能直接成为正式绩效口径。',
    openBoundary: '临时Owner、共同Owner和兜底责任机制如何设计。',
  },
  {
    id: 'authoritative-source',
    question: '有权威来源，为什么还不能证明正确？',
    position:
      '来源权威只提升可信依据，内容仍可能过期、与系统行为冲突或被错误解释。',
    evidenceSources: ['PROV-O'],
    evidence:
      'PROV-O能够证明来源和派生关系，但不提供事实真值判定；业务正确性仍需制度、系统和案例交叉验证。',
    rbExample: '制度写40%，生产配置为45%时，平台必须暴露冲突。',
    openBoundary: '制度、系统和专家冲突时采用怎样的裁决顺序。',
  },
  {
    id: 'knowledge-card',
    question: '知识不能独立存在，为什么还要做知识卡片？',
    position:
      '卡片提供稳定身份和治理入口；完整意义仍由关系、情境、证据和版本共同构成。',
    evidenceSources: ['RDF', 'OWL', 'SKOS'],
    evidence:
      'RDF、OWL和SKOS以对象、概念和关系组织语义；对象化使知识可以治理，但不取消其关系性。',
    rbExample: '“区域绩效分”卡片连接模型、字段、制度和消费接口。',
    openBoundary: '卡片与知识包、知识网络之间的聚合边界。',
  },
  {
    id: 'organizational-recognition',
    question: '“组织认可”会不会垄断解释权？',
    position:
      '组织认可应是有证据、可申诉、可追溯的角色协作机制，而不是单个专家永久垄断。',
    evidenceSources: ['Nonaka'],
    evidence:
      '组织知识理论强调知识通过个体和群体互动得到表达、论证和放大，不能把组织认可简化为单人签字。',
    rbExample: 'Owner提出、Reviewer审核，冲突记录保留异议及其依据。',
    openBoundary: '最终裁决角色与跨部门仲裁机制如何确定。',
  },
  {
    id: 'potential-value',
    question: '“业务价值”短期无法量化怎么办？',
    position:
      '允许以预期用途和潜在价值进入候选治理，正式发布后再观察实际使用效果。',
    evidenceSources: ['ISO 55000'],
    evidence:
      'ISO 55000中的资产价值既可以是实际价值，也可以是潜在价值；具体价值证明方式由组织目标决定。',
    rbExample: '新绩效规则上线前尚无消费数据，但已有明确使用任务。',
    openBoundary: '多久未产生价值后，知识应被降级或退出。',
  },
  {
    id: 'reasonable-disagreement',
    question: '“可共享、可协调的理解”是否仍会压制合理分歧？',
    position:
      '目标是让含义、证据和分歧可见，不要求所有人对开放问题得出完全相同的结论。',
    evidenceSources: ['Nonaka'],
    evidence:
      'Nonaka强调知识通过对话和互动形成；共享知识并不等于消除情境差异和合理异议。',
    rbExample: '两个区域对异常判断存在差异时，可记录适用范围或保留并存版本。',
    openBoundary: '什么情况下允许多个解释或版本并存。',
  },
  {
    id: 'evaluation-cost',
    question: '每条知识都持续评测，治理成本是否过高？',
    position:
      '应按知识风险、变化频率和消费影响分级，不要求所有知识采用同一种评测强度。',
    evidenceSources: ['ISO 30401', '企业风险分级'],
    evidence:
      'ISO 30401要求维护、评审和改进知识管理体系，但具体频率和强度需结合组织情境；风险分级属于企业工程决策。',
    rbExample: '解释型术语低频复核，能够驱动绩效调整的规则采用高强度验证。',
    openBoundary: '风险分级方法与各等级的最低评测集合。',
  },
];
