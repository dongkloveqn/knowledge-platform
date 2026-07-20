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
