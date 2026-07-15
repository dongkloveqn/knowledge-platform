import {
  assets,
  evidence,
  initialKnowledge,
  relationEdges,
  relationNodes,
  versions,
} from '../data/mockData';
import type {
  ChangeEvent,
  DemoAction,
  DemoState,
  ReviewTask,
} from '../types/knowledge';

export const initialDemoState: DemoState = {
  stage: 'initial',
  activeChangeType: null,
  lifecycleSampleStatus: '待审核',
  knowledge: initialKnowledge,
  assets,
  reviewTasks: [],
  changeEvents: [],
  versions,
  evidence,
  relationNodes,
  relationEdges,
};

const changeDetails = {
  metric: {
    title: '指标口径变更',
    source: '指标管理',
    summary: '门店达成率权重拟由 40% 调整为 45%，影响区域绩效分。',
  },
  mapping: {
    title: '字段映射变更',
    source: '元数据中心',
    summary: '绩效得分字段拟迁移至 score_v2，需要复核映射与消费链路。',
  },
} as const;

function updatePrimaryAsset(
  state: DemoState,
  knowledge: DemoState['knowledge'],
): DemoState['assets'] {
  return state.assets.map((asset) =>
    asset.id === knowledge.id ? knowledge : asset,
  );
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'TRIGGER_CHANGE': {
      if (state.stage !== 'initial') return state;
      const details = changeDetails[action.changeType];
      const event: ChangeEvent = {
        id: `change-${action.changeType}`,
        type: action.changeType,
        ...details,
        occurredAt: '2026-07-15 10:24',
      };
      return {
        ...state,
        stage: 'sourceChanged',
        activeChangeType: action.changeType,
        changeEvents: state.changeEvents.some((item) => item.id === event.id)
          ? state.changeEvents.map((item) =>
              item.id === event.id ? event : item,
            )
          : [...state.changeEvents, event],
      };
    }
    case 'MARK_PENDING_REVIEW': {
      if (state.stage !== 'sourceChanged' || !state.activeChangeType)
        return state;
      const details = changeDetails[state.activeChangeType];
      const task: ReviewTask = {
        id: `review-${state.activeChangeType}`,
        knowledgeId: state.knowledge.id,
        title: `复核「${state.knowledge.name}」`,
        reason: details.summary,
        status: '待处理',
        owner: state.knowledge.reviewer,
        createdAt: '2026-07-15 10:24',
      };
      const knowledge = {
        ...state.knowledge,
        status: '待复核' as const,
        healthScore: 68,
      };
      return {
        ...state,
        stage: 'pendingReview',
        knowledge,
        assets: updatePrimaryAsset(state, knowledge),
        reviewTasks: state.reviewTasks.some((item) => item.id === task.id)
          ? state.reviewTasks.map((item) => (item.id === task.id ? task : item))
          : [...state.reviewTasks, task],
      };
    }
    case 'CONFIRM_NO_IMPACT': {
      if (state.stage !== 'pendingReview') return state;
      const knowledge = {
        ...state.knowledge,
        status: '已发布' as const,
        healthScore: 92,
      };
      return {
        ...state,
        stage: 'initial',
        activeChangeType: null,
        knowledge,
        assets: updatePrimaryAsset(state, knowledge),
        reviewTasks: state.reviewTasks.map((task) => ({
          ...task,
          status: '已关闭' as const,
        })),
      };
    }
    case 'REQUIRE_UPDATE': {
      if (state.stage !== 'pendingReview') return state;
      const knowledge = {
        ...state.knowledge,
        status: '待更新' as const,
        healthScore: 61,
      };
      return {
        ...state,
        stage: 'updateRequired',
        knowledge,
        assets: updatePrimaryAsset(state, knowledge),
        reviewTasks: state.reviewTasks.map((task) => ({
          ...task,
          status: '需要更新' as const,
        })),
      };
    }
    case 'CREATE_VERSION': {
      if (state.stage !== 'updateRequired') return state;
      const mappingChange = state.activeChangeType === 'mapping';
      return {
        ...state,
        stage: 'v1.1Draft',
        versions: [
          ...state.versions,
          {
            version: 'v1.1',
            status: '草稿',
            effectiveFrom: '2026-08-01',
            effectiveTo: null,
            formula: mappingChange
              ? state.versions[0].formula
              : '门店达成率 × 45% + 经营质量 × 30% + 团队发展 × 25%',
            changeSummary: mappingChange
              ? '物理字段映射由 score 迁移至 score_v2'
              : '门店达成率权重由 40% 调整为 45%',
            changedBy: '周屿',
            differences: mappingChange
              ? [
                  {
                    field: '物理字段映射',
                    before: 'ads_region_incentive.score',
                    after: 'ads_region_incentive.score_v2',
                  },
                ]
              : [
                  { field: '门店达成率权重', before: '40%', after: '45%' },
                  { field: '经营质量权重', before: '35%', after: '30%' },
                ],
          },
        ],
      };
    }
    case 'PUBLISH_VERSION': {
      if (state.stage !== 'v1.1Draft') return state;
      const knowledge = {
        ...state.knowledge,
        status: '已发布' as const,
        version: 'v1.1',
        healthScore: 96,
      };
      return {
        ...state,
        stage: 'v1.1Published',
        knowledge,
        assets: updatePrimaryAsset(state, knowledge).map((asset) =>
          state.activeChangeType === 'mapping' && asset.type === '字段映射'
            ? {
                ...asset,
                version: 'v1.5',
                definition:
                  '区域绩效分到 ADS 激励结果表 score_v2 字段的权威映射。',
              }
            : asset,
        ),
        versions: state.versions.map((version) =>
          version.version === 'v1.1'
            ? { ...version, status: '已发布' as const }
            : { ...version, effectiveTo: '2026-07-31' },
        ),
        reviewTasks: state.reviewTasks.map((task) => ({
          ...task,
          status: '已关闭' as const,
        })),
      };
    }
    case 'PUBLISH_LIFECYCLE_SAMPLE':
      return state.lifecycleSampleStatus === '待审核'
        ? { ...state, lifecycleSampleStatus: '已发布' }
        : state;
    case 'ARCHIVE_LIFECYCLE_SAMPLE':
      return state.lifecycleSampleStatus === '已发布'
        ? { ...state, lifecycleSampleStatus: '已归档' }
        : state;
    case 'RESET_DEMO':
      return initialDemoState;
  }
}
