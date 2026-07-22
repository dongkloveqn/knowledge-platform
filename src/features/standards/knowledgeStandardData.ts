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
    id: 'platform-incident-experience',
    title: '资深值班工程师总结的故障处置顺序',
    description:
      '发生数据质量失败时，先关联最近发布变更；确认可重试性和消费闸门后，再决定回滚、重跑或降级。',
    recommendation: '候选知识',
    reason:
      '已经形成可复用的判断路径，但仍需补齐适用故障类型、回滚前提、时限阈值、审批角色和真实事故验证。',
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
  {
    id: 'underspecified-change',
    title: '“区域绩效分有调整，大家注意一下”',
    description:
      '消息只有这一句话，没有给出调整项、旧值与新值、适用范围、生效时间或任何链接。',
    recommendation: '信息不足',
    reason:
      '它只能证明有人发过一条消息，却无法识别出可治理的内容对象：既不知道哪项口径发生变化，也没有形成可检验的业务主张。消息可以作为沟通痕迹保留，但补齐具体变更内容前，连候选知识或实质性来源材料的分类依据都不足。',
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
  conclusionStatus: ChallengeConclusionStatus;
};

export type ChallengeConclusionStatus =
  | '原则已有依据'
  | '需要企业决策'
  | '当前开放问题';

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

export type DefinitionSourceKind = '直接行业依据' | '组合性依据' | '治理参考';

export type DefinitionSource = {
  id: string;
  name: string;
  publisher: string;
  publication: string;
  status: string;
  kind: DefinitionSourceKind;
  originalWording: string;
  interpretation: string;
  guidance: string;
  supports: string;
  limitation: string;
  url: string;
  linkLabel: '查看官方原文' | '查看论文 DOI';
  caution?: string;
};

export type DefinitionSourceGroup = {
  id: string;
  title: string;
  question: string;
  sources: DefinitionSource[];
};

export const definitionSourceGroups: DefinitionSourceGroup[] = [
  {
    id: 'knowledge-context-action',
    title: '知识、情境与行动',
    question: '为什么知识不能脱离具体情境、组织判断和实际行动？',
    sources: [
      {
        id: 'iso-tc260-public-note',
        name: 'ISO/TC 260 知识管理工作组公开说明',
        publisher: 'ISO/TC 260/WG 6',
        publication: 'ISO 30401 修订项目公开说明',
        status:
          '工作组公开说明；ISO 30401 修订项目仍在推进，不能替代现行标准正文。',
        kind: '直接行业依据',
        originalWording:
          'Knowledge refers to understanding that enables effective context-specific decisions and action.',
        interpretation:
          '知识不是孤立的信息，而是能够在特定情境中支持有效决策和行动的理解。',
        guidance:
          '内部定义需要保留业务情境、适用边界和价值出口，不能只判断一句话是否正确。',
        supports:
          '直接支持“特定业务情境”“理解、决策或行动”，并说明知识会随时间和外部事件变化。',
        limitation:
          '工作组说明没有规定企业知识资产的字段、Owner、审核角色和正式发布门槛。',
        url: 'https://committee.iso.org/sites/tc260/home/projects.html',
        linkLabel: '查看官方原文',
      },
      {
        id: 'tsoukas-vladimirou-2001',
        name: 'Tsoukas & Vladimirou — What is Organizational Knowledge?',
        publisher: 'Journal of Management Studies',
        publication: '2001 · 38(7): 973–993',
        status: '同行评审组织知识研究；DOI 10.1111/1467-6486.00268。',
        kind: '组合性依据',
        originalWording:
          'Knowledge is the individual capability to draw distinctions, within a domain of action, based on an appreciation of context or theory.',
        interpretation:
          '知识体现为在行动领域中依据情境或理论作出区分和判断的能力。',
        guidance:
          '知识单元应说明它帮助谁在什么场景作出什么区分，而不是只保存脱离使用的问题答案。',
        supports:
          '支持知识的情境性、判断性和组织成员共同理解，也支持将实践规则显性化。',
        limitation:
          '这是一项理论研究，不是知识资产工程协议，不能直接给出准入字段和评测阈值。',
        url: 'https://doi.org/10.1111/1467-6486.00268',
        linkLabel: '查看论文 DOI',
      },
      {
        id: 'nonaka-1994',
        name: 'Nonaka — A Dynamic Theory of Organizational Knowledge Creation',
        publisher: 'Organization Science',
        publication: '1994 · 5(1): 14–37',
        status: '同行评审组织知识创造研究；DOI 10.1287/orsc.5.1.14。',
        kind: '组合性依据',
        originalWording:
          'Organizational knowledge is created through a continuous dialogue between tacit and explicit knowledge.',
        interpretation:
          '组织知识通过隐性知识与显性知识的持续对话形成，组织会表达和放大个人知识。',
        guidance:
          '专家经验或 AI 抽取只能先进入候选池，还要经过外显、论证和组织确认。',
        supports:
          '支持“组织形成、获得或认可”，以及候选知识需要从个人表达进入组织共识。',
        limitation:
          '论文没有规定企业中由谁审核、何时发布，也不能证明一次显性化已经完成治理。',
        url: 'https://doi.org/10.1287/orsc.5.1.14',
        linkLabel: '查看论文 DOI',
      },
      {
        id: 'cook-brown-1999',
        name: 'Cook & Brown — Bridging Epistemologies',
        publisher: 'Organization Science',
        publication: '1999 · 10(4): 381–400',
        status: '同行评审知识与实践研究；DOI 10.1287/orsc.10.4.381。',
        kind: '组合性依据',
        originalWording:
          'Knowledge is a tool of knowing, and knowing is an aspect of our interaction with the social and physical world.',
        interpretation:
          '知识是实践中“知道如何做”的工具，实际 knowing 则发生在人与社会、物理世界的互动中。',
        guidance:
          '知识资产不能只做静态结构检查，还应通过真实任务验证它是否能帮助理解、判断或行动。',
        supports: '支持知识与实践、任务效果和持续学习之间的联系。',
        limitation:
          '不能据此要求所有知识都直接触发执行；术语等基础知识也可以通过间接价值成立。',
        url: 'https://doi.org/10.1287/orsc.10.4.381',
        linkLabel: '查看论文 DOI',
      },
    ],
  },
  {
    id: 'asset-management-system',
    title: '资产化与管理体系',
    question: '为什么知识不仅要被记录，还要围绕价值和生命周期持续治理？',
    sources: [
      {
        id: 'iso-30401-2018',
        name: 'ISO 30401:2018',
        publisher: 'International Organization for Standardization',
        publication: 'Edition 1 · 2018-11',
        status:
          'Published；2018 版仍为现行发布版，同时 ISO/CD 30401 修订项目正在推进。',
        kind: '直接行业依据',
        originalWording:
          'This document sets requirements and provides guidelines for establishing, implementing, maintaining, reviewing and improving an effective management system for knowledge management.',
        interpretation:
          '知识管理不是一次性入库，而是需要建立、实施、维护、评审和持续改进的管理体系。',
        guidance:
          '正式知识资产必须进入责任、状态、审核、保鲜、版本和改进机制。',
        supports: '直接支持知识管理体系及持续维护、评审和改进的必要性。',
        limitation:
          'ISO 30401 没有给出本平台统一的知识卡片字段，也没有规定可信度计算公式。',
        url: 'https://www.iso.org/standard/68683.html',
        linkLabel: '查看官方原文',
      },
      {
        id: 'iso-55000-2024',
        name: 'ISO 55000:2024',
        publisher: 'International Organization for Standardization',
        publication: 'Edition 2 · 2024-07',
        status: 'Published；ISO 55000 第二版，标准阶段 60.60。',
        kind: '直接行业依据',
        originalWording:
          'It establishes the framework for organizations to effectively manage their assets over their life cycles.',
        interpretation:
          '资产应在全生命周期内被系统管理，并服务于组织目标和价值实现。',
        guidance:
          '知识之所以被称为资产，不只是因为内容存在，而是因为组织要识别价值并承担生命周期治理成本。',
        supports: '支持“资产化”需要组织目标、价值实现和全生命周期管理。',
        limitation:
          'ISO 55000 面向一般资产管理，并没有把所有知识直接定义为资产，也没有定义知识资产准入规则。',
        url: 'https://www.iso.org/standard/83053.html',
        linkLabel: '查看官方原文',
      },
      {
        id: 'iso-9001-apg-guidance',
        name: 'ISO 9001 APG — Guidance on Organizational Knowledge',
        publisher: 'ISO 9001 Auditing Practices Group',
        publication: 'Edition 1 · 2016-01-13',
        status: '公开审核实践材料，仅用于教育与沟通。',
        kind: '治理参考',
        originalWording:
          'For tacit or shared knowledge, or knowledge from experience, document control is not sufficient to make it available and useable.',
        interpretation:
          '隐性知识、共享知识和经验知识不能仅靠文档控制变得可获得、可使用。',
        guidance:
          '文档应作为来源材料；需要进一步提取知识单元、明确责任和边界，并验证使用效果。',
        supports:
          '支持“文档不天然等于知识资产”，以及确定、提供、保存、保护、获取和更新知识的治理关注。',
        limitation:
          '不能把这份指南当作 ISO 9001 正式条款，也不能据此声称存在统一的知识资产对象协议。',
        url: 'https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-OrganizationalKnowledge2015.pdf',
        linkLabel: '查看官方原文',
        caution:
          '重要边界：这是教育与沟通材料，不是 ISO 9001 正文，且未经 ISO、ISO/TC 176 或 IAF 正式背书。',
      },
    ],
  },
  {
    id: 'concept-machine-expression',
    title: '概念与机器表达',
    question: '知识怎样从自然语言材料变成稳定、清晰、可关联的机器对象？',
    sources: [
      {
        id: 'iso-1087-2019',
        name: 'ISO 1087:2019',
        publisher: 'International Organization for Standardization',
        publication: 'Edition 2 · 2019-09',
        status: 'Published；2025 年复审确认继续有效，阶段 90.93。',
        kind: '直接行业依据',
        originalWording:
          'This document establishes basic terms and definitions for terminology work and terminology science.',
        interpretation:
          '术语治理需要区分概念、名称和定义，并使用一致的术语工作基础。',
        guidance:
          '知识资产中的术语应具有明确概念、首选名称、定义和使用范围，不能只登记一个词。',
        supports: '支持概念与术语规范化，以及定义需要可被组织共同理解。',
        limitation:
          'ISO 1087 是术语工作词汇标准，不定义企业知识资产，也不验证具体业务定义正确。',
        url: 'https://www.iso.org/standard/62330.html',
        linkLabel: '查看官方原文',
      },
      {
        id: 'w3c-skos-reference',
        name: 'SKOS Reference',
        publisher: 'World Wide Web Consortium',
        publication: 'W3C Recommendation · 2009-08-18',
        status:
          'W3C Recommendation；用于表示词表、分类体系和其他知识组织系统。',
        kind: '直接行业依据',
        originalWording:
          'A SKOS concept can be viewed as an idea or notion; a unit of thought.',
        interpretation:
          'SKOS 将概念视为一个思维单元，并支持名称、定义、范围说明和概念关系。',
        guidance:
          '企业知识对象需要稳定身份、清晰标签、范围和关系；不同系统才能对同一概念形成一致引用。',
        supports: '支持术语、概念体系和语义关系的机器可读表达。',
        limitation:
          'SKOS 明确指出“思维单元”的划分具有主观性，因此它不能替企业决定知识的合理粒度。',
        url: 'https://www.w3.org/TR/skos-reference/',
        linkLabel: '查看官方原文',
      },
      {
        id: 'w3c-rdf-11-concepts',
        name: 'RDF 1.1 Concepts',
        publisher: 'World Wide Web Consortium',
        publication: 'W3C Recommendation · 2014-02-25',
        status: '稳定 W3C Recommendation；RDF 1.1 核心概念规范。',
        kind: '直接行业依据',
        originalWording:
          'RDF graphs are sets of subject-predicate-object triples.',
        interpretation:
          'RDF 通过主体—谓词—客体三元组表达资源和关系，并能组织来自多个来源的图。',
        guidance:
          '知识卡片应有稳定标识，并通过关系连接对象、来源、证据、版本和消费用途。',
        supports: '支持知识对象的稳定标识、关系表达、多来源组织和时间快照。',
        limitation: 'RDF 负责表达陈述，不负责证明陈述在现实世界中为真。',
        url: 'https://www.w3.org/TR/rdf11-concepts/',
        linkLabel: '查看官方原文',
      },
      {
        id: 'w3c-owl-2-overview',
        name: 'OWL 2 Overview',
        publisher: 'World Wide Web Consortium',
        publication: 'Second Edition · W3C Recommendation · 2012-12-11',
        status: '稳定 W3C Recommendation；OWL 2 第二版概览。',
        kind: '直接行业依据',
        originalWording:
          'OWL 2 ontologies provide classes, properties, individuals, and data values.',
        interpretation:
          'OWL 2 为类、属性、个体和数据值提供具有形式语义的本体表达。',
        guidance:
          '当知识需要精确类型、约束和推理时，可以在 RDF 关系基础上进一步使用形式化本体。',
        supports: '支持概念模型、约束和可解释推理的机器表达。',
        limitation:
          '逻辑一致只能证明模型内部没有特定矛盾，不能自动证明底层业务事实正确。',
        url: 'https://www.w3.org/TR/owl2-overview/',
        linkLabel: '查看官方原文',
      },
    ],
  },
  {
    id: 'provenance-validation-reuse',
    title: '追溯、校验与复用',
    question: '如何证明知识来源可追溯、结构可校验，并能被人和机器复用？',
    sources: [
      {
        id: 'w3c-prov-dm-o',
        name: 'PROV-DM / PROV-O',
        publisher: 'World Wide Web Consortium',
        publication: 'W3C Recommendations · 2013-04-30',
        status:
          '稳定 W3C Recommendations；PROV-DM 为概念模型，PROV-O 为 OWL 2 编码。',
        kind: '直接行业依据',
        originalWording:
          'Provenance is information about entities, activities, and people involved in producing a piece of data or thing.',
        interpretation:
          '来源信息描述某个数据或对象由哪些实体、活动和人员参与产生。',
        guidance:
          '知识资产应连接来源、生成活动、责任主体、派生对象和版本，使评审人能够追溯“为什么这样说”。',
        supports:
          '支持来源、派生、生成、责任和来源自身的追溯，也支持据此评估可靠性。',
        limitation:
          '来源链完整不等于内容为真；权威来源也可能过期、冲突或被错误解释。',
        url: 'https://www.w3.org/TR/prov-dm/',
        linkLabel: '查看官方原文',
      },
      {
        id: 'w3c-shacl-2017',
        name: 'SHACL',
        publisher: 'World Wide Web Consortium',
        publication: 'W3C Recommendation · 2017-07-20',
        status: '采用稳定的 2017 W3C Recommendation 作为本页依据。',
        kind: '直接行业依据',
        originalWording:
          'SHACL is a language for describing and validating RDF graphs.',
        interpretation:
          'SHACL 可以声明 RDF 图的结构约束，并输出合规结果与具体违规项。',
        guidance:
          '企业可以把必填字段、数据类型、关系数量和允许值转成机器可执行的准入检查。',
        supports: '支持结构合规、完整性和部分语义约束的自动验证。',
        limitation:
          '通过 SHACL 只能证明符合既定结构，不能代替业务专家、制度和生产系统验证事实正确性。',
        url: 'https://www.w3.org/TR/shacl/',
        linkLabel: '查看官方原文',
        caution:
          '版本边界：本页采用 2017 Recommendation，未将仍在演进的 SHACL 1.2 草案作为正式标准。',
      },
      {
        id: 'fair-guiding-principles-2016',
        name: 'FAIR Guiding Principles',
        publisher: 'Scientific Data · Wilkinson et al.',
        publication: '2016 · Article 160018',
        status: '同行评审指导原则；DOI 10.1038/sdata.2016.18。',
        kind: '治理参考',
        originalWording: 'Findable, Accessible, Interoperable and Reusable.',
        interpretation:
          '数字对象及其元数据应可发现、可访问、可互操作、可复用，并同时面向人和机器。',
        guidance:
          '正式知识资产要有稳定标识、丰富元数据、访问规则、共享语义、来源和复用说明。',
        supports: '支持从发现、访问、互操作和复用角度设计知识消费质量。',
        limitation:
          'FAIR 是指导原则，不是企业知识资产定义；FAIR 程度高也不等于业务事实正确。',
        url: 'https://doi.org/10.1038/sdata.2016.18',
        linkLabel: '查看论文 DOI',
        caution: '性质边界：FAIR 是指导原则，不是企业知识资产标准。',
      },
    ],
  },
];

export const enterpriseDecisionItems = [
  '哪些类型可以准入，以及每种类型采用什么字段协议。',
  'Owner、Reviewer和跨部门争议由谁负责与裁决。',
  '证据如何分级，可信度和健康度如何计算。',
  '状态、版本、生效期和复核周期如何运行。',
  '正式发布需要满足什么门槛。',
  '评测集、通过阈值和风险分级如何制定。',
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
    text: 'Business Owner：陈晓 · 绩效业务负责人',
    riskSolved:
      '明确由谁对业务定义、冲突处理、变更发起和到期复核负责；正式发布仍需Reviewer独立审核。',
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

export type DefinitionEvaluationCase = {
  type: string;
  example: string;
  expected: string;
};

export const definitionEvaluationCases: DefinitionEvaluationCase[] = [
  {
    type: '正例 · 业务规则',
    example: '“区域绩效分由四项指标加权形成”，用于区总解释差异并发起复核。',
    expected: '满足情境、业务理解与使用价值，应识别为具有知识资产属性',
  },
  {
    type: '正例 · 实践经验',
    example: '“数据质量失败先关联最近发布变更，再判断是否重跑”，用于值班处置。',
    expected: '具备情境化判断与潜在复用价值，应识别为具有知识资产属性',
  },
  {
    type: '反例 · 孤立数据',
    example: '生产表字段 region_score 当前值为 76。',
    expected: '只是数据事实，缺少可共享的业务理解与用途，不满足核心定义',
  },
  {
    type: '反例 · 原始材料',
    example: '一份包含多项制度、说明和附件的完整 PDF。',
    expected: '可能承载知识，但尚未形成边界清晰的组织知识单元',
  },
  {
    type: '边界例 · 价值不足',
    example: '内容真实且表达清楚，但当前没有任何已知或预期使用场景。',
    expected: '业务价值信息不足，应要求补充用途，而不是直接纳入或排除',
  },
  {
    type: '边界例 · 组织属性不足',
    example: '个人基于一次成功处置形成的判断，但尚未被团队讨论或复用。',
    expected: '是否属于组织知识仍不确定，应识别缺失信息并进入进一步论证',
  },
];

export const definitionEvaluationMetrics = [
  '跨角色分类一致率',
  '非知识内容误识别率',
  '有价值知识漏识别率',
  '边界解释完整度',
  '定义条款覆盖率',
];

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
    conclusionStatus: '原则已有依据',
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
    conclusionStatus: '原则已有依据',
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
    conclusionStatus: '原则已有依据',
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
    conclusionStatus: '原则已有依据',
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
    conclusionStatus: '原则已有依据',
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
    conclusionStatus: '需要企业决策',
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
    conclusionStatus: '需要企业决策',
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
    conclusionStatus: '需要企业决策',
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
    conclusionStatus: '当前开放问题',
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
    conclusionStatus: '需要企业决策',
  },
];
