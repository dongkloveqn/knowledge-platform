import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileDiff,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { FreshnessQuestionsPanel } from './FreshnessQuestionsPanel';
import { FreshnessTheoryPanel } from './FreshnessTheoryPanel';

export function FreshnessPage() {
  const { state, dispatch } = useDemo();
  const canTrigger = state.stage === 'initial';
  const canReview = state.stage === 'pendingReview';
  const canCreate = state.stage === 'updateRequired';
  const canPublish = state.stage === 'v1.1Draft';
  const latestVersion = state.versions.at(-1);
  const triggerChange = (changeType: 'metric' | 'mapping') => {
    dispatch({ type: 'TRIGGER_CHANGE', changeType });
    dispatch({ type: 'MARK_PENDING_REVIEW' });
  };
  return (
    <div className="page freshness-page">
      <div className="page-heading compact">
        <div>
          <span className="eyebrow">FRESHNESS & VERSION</span>
          <h1>保鲜与版本中心</h1>
          <p>让来源变化成为可治理的复核信号，让当前与历史口径始终可解释。</p>
        </div>
        <span className="scenario-label">
          <Sparkles size={15} /> 交互演示场景
        </span>
      </div>
      <FreshnessTheoryPanel />
      <section className="change-simulator panel">
        <div>
          <span className="simulator-icon">
            <RefreshCcw size={20} />
          </span>
          <section>
            <h2>模拟来源变化</h2>
            <p>
              选择一个真实变化信号，观察知识状态、健康度、任务和消费结果的联动。
            </p>
          </section>
        </div>
        <div className="simulation-actions">
          <button
            aria-label="模拟指标口径变更"
            type="button"
            disabled={!canTrigger}
            onClick={() => triggerChange('metric')}
          >
            <span>01</span>
            <div>
              <strong>模拟指标口径变更</strong>
              <small>门店达成率权重 40% → 45%</small>
            </div>
            <ArrowRight size={16} />
          </button>
          <button
            aria-label="模拟字段映射变更"
            type="button"
            disabled={!canTrigger}
            onClick={() => triggerChange('mapping')}
          >
            <span>02</span>
            <div>
              <strong>模拟字段映射变更</strong>
              <small>score 字段拟迁移至 score_v2</small>
            </div>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
      <div className="freshness-grid">
        <section className="panel health-panel">
          <div className="panel-heading">
            <div>
              <h2>知识健康度</h2>
              <p>区域绩效分 · {state.knowledge.version}</p>
            </div>
            <StatusBadge status={state.knowledge.status} />
          </div>
          <div className="large-health">
            <div
              className={
                state.knowledge.healthScore < 70
                  ? 'health-ring large low'
                  : 'health-ring large'
              }
              style={
                {
                  '--score': `${state.knowledge.healthScore * 3.6}deg`,
                } as React.CSSProperties
              }
            >
              <span>
                <strong>{state.knowledge.healthScore}</strong>
                <small>健康度</small>
              </span>
            </div>
            <div className="health-change">
              {state.knowledge.healthScore < 70 ? (
                <>
                  <AlertTriangle size={16} />
                  <strong>{state.knowledge.healthScore - 92}</strong>
                  <span>
                    来源版本不一致
                    <br />
                    需要 Owner 复核
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} />
                  <strong>良好</strong>
                  <span>证据与版本均有效</span>
                </>
              )}
            </div>
          </div>
          <div className="health-dimensions">
            {[
              ['Owner 完整度', 100],
              ['证据完整度', state.knowledge.healthScore < 70 ? 72 : 88],
              ['版本有效性', state.knowledge.healthScore < 70 ? 45 : 96],
              ['关系完整度', 91],
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <i>
                  <b
                    className={Number(value) < 70 ? 'low' : ''}
                    style={{ width: `${value}%` }}
                  />
                </i>
                <em>{value}</em>
              </div>
            ))}
          </div>
        </section>
        <section className="panel review-flow-panel">
          <div className="panel-heading">
            <div>
              <h2>复核与版本动作</h2>
              <p>当前阶段：{state.stage}</p>
            </div>
          </div>
          <div className="review-flow">
            <div
              className={
                state.stage !== 'initial' ? 'flow-item active' : 'flow-item'
              }
            >
              <span>1</span>
              <section>
                <strong>来源变化被识别</strong>
                <small>
                  {state.changeEvents.at(-1)?.summary ?? '等待来源变化信号'}
                </small>
              </section>
              {state.stage !== 'initial' ? <CheckCircle2 size={17} /> : null}
            </div>
            <div
              className={
                canReview
                  ? 'flow-item active'
                  : state.stage === 'updateRequired' ||
                      state.stage === 'v1.1Draft' ||
                      state.stage === 'v1.1Published'
                    ? 'flow-item completed'
                    : 'flow-item'
              }
            >
              <span>2</span>
              <section>
                <strong>Owner 影响复核</strong>
                <small>判断定义、公式或映射是否需要更新</small>
                {canReview ? (
                  <div className="inline-actions">
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'CONFIRM_NO_IMPACT' })}
                    >
                      确认无影响
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'REQUIRE_UPDATE' })}
                    >
                      判定需要更新
                    </button>
                  </div>
                ) : null}
              </section>
            </div>
            <div
              className={
                canCreate
                  ? 'flow-item active'
                  : state.stage === 'v1.1Draft' ||
                      state.stage === 'v1.1Published'
                    ? 'flow-item completed'
                    : 'flow-item'
              }
            >
              <span>3</span>
              <section>
                <strong>生成知识新版本</strong>
                <small>保留 v1.0 历史口径并创建差异</small>
                <button
                  className="flow-action"
                  type="button"
                  disabled={!canCreate}
                  onClick={() => dispatch({ type: 'CREATE_VERSION' })}
                >
                  生成 v1.1
                </button>
              </section>
            </div>
            <div
              className={
                canPublish
                  ? 'flow-item active'
                  : state.stage === 'v1.1Published'
                    ? 'flow-item completed'
                    : 'flow-item'
              }
            >
              <span>4</span>
              <section>
                <strong>审核并发布</strong>
                <small>Reviewer 确认后切换当前生效版本</small>
                <button
                  className="flow-action primary"
                  type="button"
                  disabled={!canPublish}
                  onClick={() => dispatch({ type: 'PUBLISH_VERSION' })}
                >
                  审核并发布 v1.1
                </button>
              </section>
            </div>
          </div>
        </section>
      </div>
      <section className="panel version-panel">
        <div className="panel-heading">
          <div>
            <h2>版本时间线与差异</h2>
            <p>
              {state.stage === 'v1.1Published'
                ? '当前发布版本 v1.1'
                : '当前发布版本 v1.0'}{' '}
              · 历史解释持续可追溯
            </p>
          </div>
          <button className="secondary-button" type="button">
            <FileDiff size={15} /> 查看完整变更单
          </button>
        </div>
        <div className="version-layout">
          <div className="version-timeline">
            {state.versions.map((version, index) => (
              <article
                key={version.version}
                className={version.version === 'v1.1' ? 'current' : ''}
              >
                <span>
                  {index === state.versions.length - 1 ? (
                    <ShieldCheck size={15} />
                  ) : (
                    index + 1
                  )}
                </span>
                <div>
                  <header>
                    <strong>
                      {version.version}
                      {version.status === '草稿' ? ' 草案' : ''}
                    </strong>
                    <StatusBadge
                      status={version.status === '草稿' ? '草稿' : '已发布'}
                    />
                  </header>
                  <p>{version.changeSummary}</p>
                  <small>
                    {version.effectiveFrom} —{' '}
                    {version.effectiveTo ?? '持续有效'} · {version.changedBy}
                  </small>
                </div>
              </article>
            ))}
          </div>
          <div className="version-diff">
            <header>
              <span>v1.0</span>
              <ArrowRight size={16} />
              <span>v1.1</span>
            </header>
            {latestVersion?.differences.length ? (
              latestVersion.differences.map((difference) => (
                <div key={difference.field}>
                  <small>{difference.field}</small>
                  <del>{difference.before}</del>
                  <ins>{difference.after}</ins>
                </div>
              ))
            ) : (
              <div className="unchanged">
                <small>等待新版本</small>
                <span>暂无差异</span>
                <em>v1.0 生效中</em>
              </div>
            )}
            <footer>
              <CheckCircle2 size={15} /> 关联对象 12 项 · 影响消费入口 2 个
            </footer>
          </div>
        </div>
      </section>
      <FreshnessQuestionsPanel />
    </div>
  );
}
