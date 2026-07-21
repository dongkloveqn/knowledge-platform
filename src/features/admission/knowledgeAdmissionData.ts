export type AdmissionChoice = '正式准入' | '候选池' | '来源材料' | '不应准入';

export type AdmissionCase = {
  id: string;
  title: string;
  description: string;
  recommendation: string;
  reason: string;
};

export type KnowledgeTypeProtocol = {
  name: '术语' | '事实' | '规则' | '模型' | '经验' | '文档';
  defaultPosition: Extract<AdmissionChoice, '候选池' | '来源材料'>;
  minimumUnit: string;
  evidence: string;
  validation: string;
  review: string;
  risk: string;
  basisConclusion: string;
  standards: Array<{
    id: StandardReferenceId;
    name: string;
    url: string;
    status: string;
    accessedAt: string;
    supportLevel: '直接规范对象或表达' | '提供治理或验证参考';
    contribution: string;
    limitation: string;
  }>;
  enterpriseBoundary: string;
};

export type AdmissionMatrixRow = {
  type: KnowledgeTypeProtocol['name'];
  source: string;
  candidate: string;
  formal: string;
  boundary: string;
};

export const admissionChoices: AdmissionChoice[] = [
  '正式准入',
  '候选池',
  '来源材料',
  '不应准入',
];

export const standardReferenceCatalog = {
  iso704: {
    id: 'iso704',
    name: 'ISO 704:2022',
    url: 'https://www.iso.org/standard/79077.html',
    status: '国际标准 · 2022',
  },
  skos: {
    id: 'skos',
    name: 'W3C SKOS',
    url: 'https://www.w3.org/TR/skos-reference/',
    status: 'W3C Recommendation · 2009',
  },
  rdf11: {
    id: 'rdf11',
    name: 'W3C RDF 1.1',
    url: 'https://www.w3.org/TR/rdf11-concepts/',
    status: 'W3C Recommendation · 2014',
  },
  provO: {
    id: 'provO',
    name: 'W3C PROV-O',
    url: 'https://www.w3.org/TR/prov-o/',
    status: 'W3C Recommendation · 2013',
  },
  shacl: {
    id: 'shacl',
    name: 'W3C SHACL',
    url: 'https://www.w3.org/TR/shacl/',
    status: 'W3C Recommendation · 2017',
  },
  dmn15: {
    id: 'dmn15',
    name: 'OMG DMN 1.5',
    url: 'https://www.omg.org/spec/DMN/1.5/About-DMN',
    status: 'OMG Formal Specification · 2024',
  },
  pmml: {
    id: 'pmml',
    name: 'PMML',
    url: 'https://dmg.org/pmml/',
    status: 'Data Mining Group 标准族',
  },
  nistAiRmf: {
    id: 'nistAiRmf',
    name: 'NIST AI RMF 1.0',
    url: 'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10',
    status: 'NIST AI 100-1 · 2023（自愿框架，修订中）',
  },
  iso30401: {
    id: 'iso30401',
    name: 'ISO 30401:2018',
    url: 'https://www.iso.org/standard/68683.html',
    status: '国际标准 · 2018',
  },
  iso15489: {
    id: 'iso15489',
    name: 'ISO 15489-1:2016',
    url: 'https://www.iso.org/standard/62542.html',
    status: '国际标准 · 2016',
  },
  iso10013: {
    id: 'iso10013',
    name: 'ISO 10013:2021',
    url: 'https://www.iso.org/standard/75736.html',
    status: '国际标准 · 2021（复审中）',
  },
} as const;

export type StandardReferenceId = keyof typeof standardReferenceCatalog;

const standardAccessDate = '2026-07-21';

export const admissionCases: AdmissionCase[] = [
  {
    id: 'business-term',
    title: '“有效门店”及其适用范围',
    description: '给出了首选名称、定义、反例、适用区域和术语 Owner。',
    recommendation: '术语 · 可申请正式准入',
    reason: '概念边界可独立理解，也具备责任主体与组织适用范围。',
  },
  {
    id: 'verified-fact',
    title: '“2026 年 6 月华东区有效门店为 328 家”',
    description: '数值带统计口径、时间、区域和可追溯查询快照。',
    recommendation: '事实 · 可申请正式准入',
    reason: '事实陈述有明确时空边界，并能由确定证据复核。',
  },
  {
    id: 'approved-rule',
    title: '“退款金额超过 500 元必须由店长复核”',
    description: '规则已审批，说明了触发条件、动作、例外和生效时间。',
    recommendation: '规则 · 可申请正式准入',
    reason: '规则具备完整条件与责任边界；是否自动执行仍需独立授权。',
  },
  {
    id: 'scoring-model',
    title: '区域绩效分计算模型 v2.1',
    description: '包含输入、公式、参数、适用人群、验证报告和版本记录。',
    recommendation: '模型 · 可申请正式准入',
    reason: '模型整体保持可运行语义，同时内部规则可作为原子知识引用。',
  },
  {
    id: 'expert-experience',
    title: '资深运营经理总结的门店异常判断经验',
    description: '来自个人实践，尚未经过多案例复核，也未标注失效条件。',
    recommendation: '经验 · 进入候选池',
    reason: '经验有潜在价值，但需要案例证据、适用边界和同岗复核。',
  },
  {
    id: 'approved-document',
    title: '一份已经审批的绩效制度文档',
    description: '正文同时包含背景、术语、规则、示例、附件和修订说明。',
    recommendation: '来源材料',
    reason:
      '整份文档默认是来源材料；应提取可独立治理的知识单元，再保留文档作为证据与情境。',
  },
  {
    id: 'raw-record',
    title: '订单表中的一条退款原始记录',
    description: '只有字段值和技术时间戳，没有稳定业务主张或治理语境。',
    recommendation: '来源材料 · 作为事实证据保留',
    reason:
      '记录不作为独立知识资产发布，但应保留为事实或模型可追溯、可复算的证据材料。',
  },
  {
    id: 'ai-extraction',
    title: 'AI 从会议纪要抽取的折扣审批规则',
    description: '模型给出规则候选和原文定位，但尚无人确认例外与生效状态。',
    recommendation: '规则 · 进入候选池',
    reason: 'AI 可辅助识别与结构化，正式发布必须经过责任人核验和审批。',
  },
];

export const knowledgeTypeProtocols: KnowledgeTypeProtocol[] = [
  {
    name: '术语',
    defaultPosition: '候选池',
    minimumUnit: '一个概念及其首选名称、定义与范围',
    evidence: '制度、业务用法、术语来源与反例',
    validation: '跨角色同义理解，能区分近义和反例',
    review: '领域 Owner 与术语治理人共同复核',
    risk: '歧义、同名异义、范围漂移',
    basisConclusion:
      '术语结构有直接标准；Owner、准入状态与组织裁决规则属于企业设计。',
    standards: [
      {
        ...standardReferenceCatalog.iso704,
        accessedAt: standardAccessDate,
        supportLevel: '直接规范对象或表达',
        contribution: '规定对象、概念、定义和名称之间的术语工作原则。',
        limitation: '不规定企业候选池、Owner、审核流程或准入阈值。',
      },
      {
        ...standardReferenceCatalog.skos,
        accessedAt: standardAccessDate,
        supportLevel: '直接规范对象或表达',
        contribution: '支持概念标识、首选名称、备选名称和概念关系。',
        limitation: '解决机器表达与互操作，不判断术语是否应成为企业正式资产。',
      },
    ],
    enterpriseBoundary:
      '企业仍需决定术语域、权威 Owner、组织适用范围与冲突裁决机制。',
  },
  {
    name: '事实',
    defaultPosition: '候选池',
    minimumUnit: '一个可判断真假的主张及其时空口径',
    evidence: '数据快照、事件、查询与来源链路',
    validation: '按口径复算或由独立来源交叉确认',
    review: '事实 Owner 按时效与变更频率复核',
    risk: '过期、口径错配、以偏概全',
    basisConclusion:
      '事实的陈述、溯源和结构校验有标准；真实性与治理价值需另行验证。',
    standards: [
      {
        ...standardReferenceCatalog.rdf11,
        accessedAt: standardAccessDate,
        supportLevel: '直接规范对象或表达',
        contribution: '把关于现实世界的主张表达为可识别、可关联的陈述。',
        limitation: 'RDF 能表达主张，但不证明该主张在现实世界中为真。',
      },
      {
        ...standardReferenceCatalog.provO,
        accessedAt: standardAccessDate,
        supportLevel: '直接规范对象或表达',
        contribution: '描述事实由谁、通过什么活动和来源生成或推导。',
        limitation: '来源可追溯不自动等于来源权威，也不替代业务复核。',
      },
      {
        ...standardReferenceCatalog.shacl,
        accessedAt: standardAccessDate,
        supportLevel: '提供治理或验证参考',
        contribution: '为结构、数据类型和约束一致性提供机器校验机制。',
        limitation: '验证图是否符合约束，不能验证现实事实的真实性。',
      },
    ],
    enterpriseBoundary:
      '标准解决表达、溯源与校验；哪些事实值得长期治理仍由业务价值决定。',
  },
  {
    name: '规则',
    defaultPosition: '候选池',
    minimumUnit: '条件、动作、例外、责任与生效范围',
    evidence: '制度条款、审批记录与业务控制要求',
    validation: '正例、反例、边界例和冲突检测',
    review: '业务 Owner、合规与执行系统责任人复核',
    risk: '误触发、规则冲突、越权自动执行',
    basisConclusion:
      'DMN 直接支持决策规则表达；制度审批、责任和执行授权仍由企业治理。',
    standards: [
      {
        ...standardReferenceCatalog.dmn15,
        accessedAt: standardAccessDate,
        supportLevel: '直接规范对象或表达',
        contribution: '规范业务决策、输入、规则表、判断逻辑和决策结果。',
        limitation:
          '不覆盖所有制度性规则，也不规定企业审核、Owner 和执行权限。',
      },
    ],
    enterpriseBoundary:
      '规则通过知识审核不等于获得系统执行权限，执行仍需单独授权。',
  },
  {
    name: '模型',
    defaultPosition: '候选池',
    minimumUnit:
      '先区分确定性计算模型与统计/机器学习模型，再保持各自输入、逻辑与输出完整',
    evidence:
      '计算模型：公式、参数、代码与样例；统计/ML：训练数据、指标、模型文件与验证报告',
    validation:
      '计算模型复算公式、参数与边界值；统计/ML 评测性能、偏差、漂移和适用场景',
    review: '模型 Owner、业务专家与风险角色复核',
    risk: '漂移、偏差、黑箱与不当适用',
    basisConclusion:
      '不同模型子类使用不同规范；不存在覆盖全部模型的单一准入标准。',
    standards: [
      {
        ...standardReferenceCatalog.dmn15,
        accessedAt: standardAccessDate,
        supportLevel: '直接规范对象或表达',
        contribution: '支持确定性计算模型和决策模型的结构化表达。',
        limitation: '不适用于全部统计或机器学习模型，也不规定模型上线阈值。',
      },
      {
        ...standardReferenceCatalog.pmml,
        accessedAt: standardAccessDate,
        supportLevel: '直接规范对象或表达',
        contribution: '支持统计和机器学习模型的厂商无关表达与交换。',
        limitation: '解决模型交换，不证明模型准确、无偏或适合当前业务场景。',
      },
      {
        ...standardReferenceCatalog.nistAiRmf,
        accessedAt: standardAccessDate,
        supportLevel: '提供治理或验证参考',
        contribution: '为 AI 系统提供治理、测量、管理及测试评估验证参考。',
        limitation: '是自愿的 AI 风险管理框架，不适用于所有确定性计算模型。',
      },
    ],
    enterpriseBoundary:
      '准入时必须先区分确定性计算模型与统计/机器学习模型，两者不能共用同一套验证阈值。',
  },
  {
    name: '经验',
    defaultPosition: '候选池',
    minimumUnit: '场景、线索、判断、行动、结果与失效条件',
    evidence: '实践案例、复盘记录与同类结果',
    validation: '多案例复核、同岗评议与反例挑战',
    review: '经验贡献者与领域 Owner 联合复核',
    risk: '个人偏见、幸存者偏差、情境迁移失败',
    basisConclusion:
      '只有知识管理体系层参考；经验的结构和准入协议主要由企业设计。',
    standards: [
      {
        ...standardReferenceCatalog.iso30401,
        accessedAt: standardAccessDate,
        supportLevel: '提供治理或验证参考',
        contribution: '要求组织建立、维护、评审并持续改进知识管理体系。',
        limitation:
          '不规定单条经验必须包含哪些字段，也不支持本页经验协议本身。',
      },
    ],
    enterpriseBoundary:
      '“场景—线索—判断—行动—结果—失效条件”是内部协议，需通过企业评测集持续修正。',
  },
  {
    name: '文档',
    defaultPosition: '来源材料',
    minimumUnit: '只有整体语义不可拆时，才把文档作为复合对象',
    evidence: '原文、版本、审批、作者与引用关系',
    validation: '完整性、权威性、时效和可提取性检查',
    review: '文档 Owner 与所含知识类型的责任人复核',
    risk: '整篇入库、内容混杂、版本失控',
    basisConclusion:
      '记录和受控文件分别有标准；“文档默认作来源”是平台治理推导。',
    standards: [
      {
        ...standardReferenceCatalog.iso15489,
        accessedAt: standardAccessDate,
        supportLevel: '直接规范对象或表达',
        contribution: '规范记录、元数据、责任、业务环境及持续管理。',
        limitation: '适用于业务记录，不代表所有普通文档都属于受控记录。',
      },
      {
        ...standardReferenceCatalog.iso10013,
        accessedAt: standardAccessDate,
        supportLevel: '提供治理或验证参考',
        contribution: '指导形成文件的信息如何开发、维护和适配组织需要。',
        limitation:
          '面向管理体系形成文件的信息，不规定知识资产拆解和准入方式。',
      },
    ],
    enterpriseBoundary:
      '标准支持文档治理，但“文档默认作为来源材料”是平台基于可验证与可保鲜要求作出的治理推导。',
  },
];

export const admissionMatrix: AdmissionMatrixRow[] = [
  {
    type: '术语',
    source: '名称与用法材料',
    candidate: '定义和范围待统一',
    formal: '概念稳定且组织认可',
    boundary: '企业决定术语域与权威角色',
  },
  {
    type: '事实',
    source: '记录与查询证据',
    candidate: '主张或口径待核验',
    formal: '证据可复算且时空明确',
    boundary: '企业决定保鲜周期',
  },
  {
    type: '规则',
    source: '制度与审批材料',
    candidate: '条件或例外待确认',
    formal: '治理审批通过且边界明确',
    boundary: '企业决定执行权限',
  },
  {
    type: '模型',
    source: '设计、代码与样本',
    candidate: '性能或边界待评测',
    formal: '验证通过且版本受控',
    boundary: '企业决定风险阈值',
  },
  {
    type: '经验',
    source: '个人叙述与复盘',
    candidate: '默认状态，等待验证',
    formal: '多案例支持且边界清晰',
    boundary: '企业决定充分证据',
  },
  {
    type: '文档',
    source: '默认状态',
    candidate: '仅在整体语义需保留时',
    formal: '复合对象完整且可治理',
    boundary: '企业决定整文准入例外',
  },
];

export const boundaryQuestions = [
  '同一句话拆开后，是否仍能保持完整含义与适用情境？',
  '复合对象变化时，哪些原子知识必须独立版本化？',
  '复合对象含候选、失效或多版本组件时，整体应如何降级并传播状态？',
  '什么证据足以让候选经验转为正式资产？',
  '文档在哪些极少数场景必须整体治理，而不能只作为来源？',
  'AI 推荐由谁复核，什么情况下必须升级审批？',
  '正式资产可以被谁查看、建议、决策或自动执行？',
];

export const admissionConsensus = [
  '粒度不是越细越好；最小单元既能独立治理，也必须保留完整含义与情境。',
  '原子知识、复合知识对象、知识包是组合层级，不是资产等级。',
  '六类知识共享治理底座，但证据、验证、复核与风险要求不同。',
  '来源、候选、正式准入与消费授权分开判断，获准消费不是更高等级。',
  '所有准入阈值、责任分工、风险分级与例外仍由企业决定。',
];
