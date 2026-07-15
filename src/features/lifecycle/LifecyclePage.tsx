import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FilePenLine,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { LifecycleQuestionsPanel } from './LifecycleQuestionsPanel';
import { LifecycleTheoryPanel } from './LifecycleTheoryPanel';

const states = [
  '候选',
  '草稿',
  '待审核',
  '已发布',
  '使用中',
  '待复核',
  '待更新',
  '已归档',
];

export function LifecyclePage() {
  const { state, dispatch } = useDemo();
  const sampleStatus = state.lifecycleSampleStatus;
  const activeIndex =
    state.knowledge.status === '已发布'
      ? 3
      : state.knowledge.status === '待复核'
        ? 5
        : state.knowledge.status === '待更新'
          ? 6
          : 3;
  return (
    <div className="page">
      <div className="page-heading compact">
        <div>
          <span className="eyebrow">KNOWLEDGE LIFECYCLE</span>
          <h1>生命周期与审核</h1>
          <p>让知识经过责任人确认后发布，并在变化发生时回到可信治理流程。</p>
        </div>
        <button className="secondary-button" type="button">
          <FilePenLine size={16} /> 查看审核规则
        </button>
      </div>
      <LifecycleTheoryPanel />
      <section className="panel lifecycle-map">
        <div className="panel-heading">
          <div>
            <h2>知识可信生命周期</h2>
            <p>数据变化不会覆盖知识，而是触发复核与版本治理</p>
          </div>
          <span>当前对象：区域绩效分</span>
        </div>
        <div className="state-flow">
          {states.map((item, index) => (
            <div
              className={
                index === activeIndex
                  ? 'state-node active'
                  : index < activeIndex
                    ? 'state-node passed'
                    : 'state-node'
              }
              key={item}
            >
              <span>
                {index < activeIndex ? <CheckCircle2 size={15} /> : index + 1}
              </span>
              <strong>{item}</strong>
              {index < states.length - 1 ? <ArrowRight size={15} /> : null}
            </div>
          ))}
        </div>
      </section>
      <div className="lifecycle-columns">
        <section className="panel task-board">
          <div className="panel-heading">
            <div>
              <h2>治理任务</h2>
              <p>按风险和截止时间排序</p>
            </div>
            <span>
              {3 +
                state.reviewTasks.filter((task) => task.status !== '已关闭')
                  .length}{' '}
              项
            </span>
          </div>
          <div className="task-tabs">
            <button className="active" type="button">
              全部
            </button>
            <button type="button">
              待审核 <em>3</em>
            </button>
            <button type="button">
              待复核{' '}
              <em>
                {
                  state.reviewTasks.filter((task) => task.status !== '已关闭')
                    .length
                }
              </em>
            </button>
            <button type="button">待更新</button>
          </div>
          <div className="review-task-list">
            {state.reviewTasks
              .filter((task) => task.status !== '已关闭')
              .map((task) => (
                <article className="review-task urgent" key={task.id}>
                  <span>
                    <ShieldAlert size={18} />
                  </span>
                  <div>
                    <header>
                      <StatusBadge status="待复核" />
                      <small>刚刚创建</small>
                    </header>
                    <h3>{task.title}</h3>
                    <p>{task.reason}</p>
                    <footer>
                      <span>
                        <UserCheck size={14} /> {task.owner}
                      </span>
                      <span>
                        <Clock3 size={14} /> 今日处理
                      </span>
                    </footer>
                  </div>
                  <aside>
                    <button
                      className="secondary-button small"
                      type="button"
                      onClick={() => dispatch({ type: 'CONFIRM_NO_IMPACT' })}
                    >
                      确认无影响
                    </button>
                    <button
                      className="primary-button small"
                      type="button"
                      onClick={() => dispatch({ type: 'REQUIRE_UPDATE' })}
                    >
                      需要更新
                    </button>
                  </aside>
                </article>
              ))}
            <article className="review-task">
              <span className="amber">
                <FilePenLine size={18} />
              </span>
              <div>
                <header>
                  <StatusBadge status={sampleStatus} />
                  <small>2 小时前</small>
                </header>
                <h3>
                  {sampleStatus === '待审核'
                    ? '审核“门店经营质量”术语'
                    : sampleStatus === '已发布'
                      ? '门店经营质量已发布'
                      : '门店经营质量已归档'}
                </h3>
                <p>
                  {sampleStatus === '待审核'
                    ? '来自 IA 的业务术语已补齐定义和 Owner，等待发布确认。'
                    : sampleStatus === '已发布'
                      ? 'Reviewer 已确认定义，发布证据与生效记录已保存。'
                      : '该演示发布记录已退出当前任务，历史证据仍可追溯。'}
                </p>
                <footer>
                  <span>
                    <UserCheck size={14} /> 刘畅 · 经营分析
                  </span>
                  <span>
                    <Clock3 size={14} /> 明日 18:00
                  </span>
                </footer>
              </div>
              <aside>
                {sampleStatus === '待审核' ? (
                  <button
                    className="primary-button small"
                    type="button"
                    onClick={() =>
                      dispatch({ type: 'PUBLISH_LIFECYCLE_SAMPLE' })
                    }
                  >
                    审核并发布术语
                  </button>
                ) : sampleStatus === '已发布' ? (
                  <button
                    className="secondary-button small"
                    type="button"
                    onClick={() =>
                      dispatch({ type: 'ARCHIVE_LIFECYCLE_SAMPLE' })
                    }
                  >
                    归档发布记录
                  </button>
                ) : (
                  <span>已退出当前治理队列</span>
                )}
              </aside>
            </article>
            <article className="review-task">
              <span className="green">
                <CheckCircle2 size={18} />
              </span>
              <div>
                <header>
                  <StatusBadge status="已发布" />
                  <small>昨天</small>
                </header>
                <h3>区域绩效结果模型完成发布</h3>
                <p>已通过业务 Owner 和数据 Owner 双重确认。</p>
                <footer>
                  <span>
                    <UserCheck size={14} /> 系统自动归档审核证据
                  </span>
                </footer>
              </div>
              <aside>
                <button className="secondary-button small" type="button">
                  查看记录
                </button>
              </aside>
            </article>
          </div>
        </section>
        <aside className="panel governance-side">
          <div className="panel-heading">
            <div>
              <h2>责任分布</h2>
              <p>RB 绩效激励知识包</p>
            </div>
          </div>
          <div className="responsibility-list">
            {[
              ['Business Owner', '陈晓', '12'],
              ['Data Owner', '周屿', '9'],
              ['Reviewer', '林霁', '5'],
              ['Steward', '吴桐', '18'],
            ].map(([role, name, count], index) => (
              <div key={role}>
                <span className={`avatar-sm avatar-${index}`}>
                  {name.slice(0, 1)}
                </span>
                <p>
                  <strong>{name}</strong>
                  <small>{role}</small>
                </p>
                <em>{count} 项</em>
              </div>
            ))}
          </div>
          <div className="sla-card">
            <span>本月审核 SLA</span>
            <strong>96.8%</strong>
            <div>
              <i style={{ width: '96.8%' }} />
            </div>
            <small>平均处理时长 4.2 小时</small>
          </div>
        </aside>
      </div>
      <LifecycleQuestionsPanel />
    </div>
  );
}
