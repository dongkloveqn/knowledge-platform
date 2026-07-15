export type DemoStage =
  | 'initial'
  | 'sourceChanged'
  | 'pendingReview'
  | 'updateRequired'
  | 'v1.1Draft'
  | 'v1.1Published';

export type KnowledgeStatus =
  | '候选'
  | '草稿'
  | '待审核'
  | '已发布'
  | '使用中'
  | '待复核'
  | '待更新'
  | '已归档';

export type KnowledgeType =
  | '业务对象'
  | '业务术语'
  | '指标口径'
  | '模型关系'
  | '字段映射'
  | '消费关系';

export type RelationLayer =
  | 'business'
  | 'semantic'
  | 'physical'
  | 'consumption';

export type Evidence = {
  id: string;
  type: string;
  name: string;
  source: string;
  level: '权威' | '可信' | '参考';
  updatedAt: string;
  summary: string;
};

export type RelationNode = {
  id: string;
  name: string;
  kind: string;
  layer: RelationLayer;
  source: string;
};

export type RelationEdge = {
  source: string;
  target: string;
  label: string;
  evidenceId: string;
};

export type KnowledgeVersion = {
  version: string;
  status: '已发布' | '草稿' | '已归档';
  effectiveFrom: string;
  effectiveTo: string | null;
  formula: string;
  changeSummary: string;
  changedBy: string;
  differences: { field: string; before: string; after: string }[];
};

export type KnowledgeAsset = {
  id: string;
  name: string;
  type: KnowledgeType;
  domain: string;
  definition: string;
  owner: string;
  dataOwner: string;
  reviewer: string;
  status: KnowledgeStatus;
  version: string;
  healthScore: number;
  source: string;
  evidenceCount: number;
  relationCount: number;
  lastReviewedAt: string;
  reviewCycle: string;
  effectiveFrom: string;
  effectiveTo: string | null;
  permissionSummary: string;
  tags: string[];
};

export type ReviewTask = {
  id: string;
  knowledgeId: string;
  title: string;
  reason: string;
  status: '待处理' | '需要更新' | '已关闭';
  owner: string;
  createdAt: string;
};

export type ChangeEvent = {
  id: string;
  type: 'metric' | 'mapping';
  title: string;
  source: string;
  summary: string;
  occurredAt: string;
};

export type SourceSystem = {
  id: string;
  name: string;
  shortName: string;
  role: string;
  status: '运行中' | '待配置';
  trustLevel: '权威' | '可信' | '参考';
  assets: number;
  lastSync: string;
  description: string;
};

export type DemoState = {
  stage: DemoStage;
  activeChangeType: ChangeEvent['type'] | null;
  lifecycleSampleStatus: '待审核' | '已发布' | '已归档';
  knowledge: KnowledgeAsset;
  assets: KnowledgeAsset[];
  reviewTasks: ReviewTask[];
  changeEvents: ChangeEvent[];
  versions: KnowledgeVersion[];
  evidence: Evidence[];
  relationNodes: RelationNode[];
  relationEdges: RelationEdge[];
};

export type DemoAction =
  | { type: 'TRIGGER_CHANGE'; changeType: 'metric' | 'mapping' }
  | { type: 'MARK_PENDING_REVIEW' }
  | { type: 'CONFIRM_NO_IMPACT' }
  | { type: 'REQUIRE_UPDATE' }
  | { type: 'CREATE_VERSION' }
  | { type: 'PUBLISH_VERSION' }
  | { type: 'PUBLISH_LIFECYCLE_SAMPLE' }
  | { type: 'ARCHIVE_LIFECYCLE_SAMPLE' }
  | { type: 'RESET_DEMO' };
