import type { DemoState } from '../types/knowledge';

export type QueryType =
  | 'knowledge'
  | 'relation'
  | 'evidence'
  | 'version'
  | 'freshness'
  | 'context';

export type QueryResponse = {
  service: QueryType;
  knowledgeId: string;
  version: string;
  trustStatus: 'trusted' | 'review_required' | 'draft';
  knowledgeStatus: DemoState['knowledge']['status'];
  permission: { visibility: string; mutation: string };
  summary: { relations: number; evidence: number };
  trustBoundary: string;
  generatedAt: string;
  data: unknown;
};

function getTrustStatus(state: DemoState): QueryResponse['trustStatus'] {
  if (
    state.stage === 'sourceChanged' ||
    state.stage === 'pendingReview' ||
    state.stage === 'updateRequired'
  )
    return 'review_required';
  if (state.stage === 'v1.1Draft') return 'draft';
  return 'trusted';
}

export function runKnowledgeQuery(
  type: QueryType,
  state: DemoState,
): QueryResponse {
  const common = {
    service: type,
    knowledgeId: state.knowledge.id,
    version: state.knowledge.version,
    trustStatus: getTrustStatus(state),
    knowledgeStatus: state.knowledge.status,
    permission: {
      visibility: 'RB 绩效激励成员',
      mutation: '仅 Owner 与 Reviewer 可维护',
    },
    summary: {
      relations: state.relationEdges.length,
      evidence: state.evidence.length,
    },
    trustBoundary:
      getTrustStatus(state) === 'trusted'
        ? '仅已发布版本可作为确认知识使用'
        : '当前已发布版本可解释；来源变化或草稿内容不可视为已确认最新知识',
    generatedAt: '2026-07-15T10:30:00+08:00',
  };

  if (type === 'knowledge') return { ...common, data: state.knowledge };
  if (type === 'relation')
    return {
      ...common,
      data: { nodes: state.relationNodes, edges: state.relationEdges },
    };
  if (type === 'evidence')
    return {
      ...common,
      data: { count: state.evidence.length, items: state.evidence },
    };
  if (type === 'version')
    return {
      ...common,
      data: { current: state.knowledge.version, history: state.versions },
    };
  if (type === 'freshness') {
    return {
      ...common,
      data: {
        healthScore: state.knowledge.healthScore,
        status: state.knowledge.status,
        reviewCycle: state.knowledge.reviewCycle,
        triggers: state.changeEvents,
        pendingTasks: state.reviewTasks.filter(
          (task) => task.status !== '已关闭',
        ),
      },
    };
  }
  return {
    ...common,
    data: {
      definition: state.knowledge.definition,
      owner: state.knowledge.owner,
      status: state.knowledge.status,
      applicableScope: 'RB 绩效激励 / 区域经营评价',
      relations: state.relationNodes.map((node) => ({
        name: node.name,
        type: node.kind,
      })),
      evidence: state.evidence.map((item) => ({
        name: item.name,
        source: item.source,
        level: item.level,
      })),
      guardrail:
        getTrustStatus(state) === 'trusted'
          ? '可用于项目交付与 Agent 回答'
          : '需在复核完成后用于正式回答',
    },
  };
}
