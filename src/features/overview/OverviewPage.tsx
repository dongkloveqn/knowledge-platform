import {
  ArrowRight,
  BookOpenCheck,
  type Boxes,
  DatabaseZap,
  GitBranch,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Waypoints,
} from 'lucide-react';
import { DemoGuide } from '../../components/DemoGuide';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import type { PageId } from '../../types/navigation';
import { PlatformBoundariesPanel } from './PlatformBoundariesPanel';

const capabilityData: {
  title: string;
  description: string;
  meta: string;
  icon: typeof Boxes;
  page: PageId;
  tone: string;
}[] = [
  {
    title: '知识协议管理',
    description: '统一知识对象、来源、证据与消费协议',
    meta: '8 类对象协议',
    icon: BookOpenCheck,
    page: 'assets',
    tone: 'blue',
  },
  {
    title: '知识生命周期管理',
    description: '从候选、审核到发布与退出的可信流转',
    meta: '3 项待处理',
    icon: ShieldCheck,
    page: 'lifecycle',
    tone: 'amber',
  },
  {
    title: '知识来源接入',
    description: '可插拔连接业务、数据与文档来源',
    meta: '8 / 9 运行中',
    icon: DatabaseZap,
    page: 'sources',
    tone: 'cyan',
  },
  {
    title: '关系与证据管理',
    description: '连接业务语义、数据资产和消费入口',
    meta: '2,486 条关系',
    icon: GitBranch,
    page: 'relations',
    tone: 'violet',
  },
  {
    title: '保鲜与版本管理',
    description: '变化触发复核，保留历史口径与证据',
    meta: '健康度 94.2%',
    icon: RefreshCcw,
    page: 'freshness',
    tone: 'rose',
  },
  {
    title: '知识消费服务',
    description: '面向项目、搜索与 Agent 输出可信上下文',
    meta: '6 类服务',
    icon: Waypoints,
    page: 'consumption',
    tone: 'green',
  },
];

type OverviewPageProps = { onNavigate: (page: PageId) => void };

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const { state } = useDemo();
  const pending = state.reviewTasks.filter(
    (task) => task.status !== '已关闭',
  ).length;
  const metrics = [
    { label: '知识资产总数', value: '1,284', note: '本月 +86', trend: '+7.2%' },
    {
      label: '已发布',
      value: state.knowledge.status === '已发布' ? '1,046' : '1,045',
      note: '可信资产占比',
      trend: '81.5%',
    },
    { label: '待审核', value: '18', note: '较昨日 -3', trend: '需关注' },
    {
      label: '待复核',
      value: String(27 + pending),
      note: pending ? '刚刚新增 1 项' : '本周到期 9 项',
      trend: pending ? '+1' : '2.1%',
    },
    {
      label: '低健康度',
      value: state.knowledge.healthScore < 70 ? '13' : '12',
      note: '低于 70 分',
      trend: '0.9%',
    },
  ];

  return (
    <div className="page page-overview">
      <div className="page-heading">
        <div>
          <span className="eyebrow">KNOWLEDGE OPERATIONS</span>
          <h1>知识管理总览</h1>
          <p>
            定义、治理、保鲜和服务企业业务知识，让每一条知识都有责任、有证据、可追溯。
          </p>
        </div>
        <div className="heading-badge">
          <Sparkles size={16} />
          <div>
            <span>平台运行平稳</span>
            <small>最后检查：1 分钟前</small>
          </div>
        </div>
      </div>
      <PlatformBoundariesPanel onNavigate={onNavigate} />
      <DemoGuide stage={state.stage} />
      <section className="metric-grid">
        {metrics.map((metric, index) => (
          <article className={`metric-card metric-${index}`} key={metric.label}>
            <div>
              <span>{metric.label}</span>
              <em>•••</em>
            </div>
            <strong>{metric.value}</strong>
            <footer>
              <small>{metric.note}</small>
              <span>{metric.trend}</span>
            </footer>
          </article>
        ))}
      </section>
      <div className="overview-layout">
        <section className="panel capabilities-panel">
          <div className="panel-heading">
            <div>
              <h2>核心能力运行图</h2>
              <p>围绕知识可信生命周期形成管理闭环</p>
            </div>
            <span className="live-label">
              <i /> 全部运行中
            </span>
          </div>
          <div className="capability-grid">
            {capabilityData.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  className="capability-card"
                  key={item.title}
                  onClick={() => onNavigate(item.page)}
                  type="button"
                >
                  <span className={`capability-icon tone-${item.tone}`}>
                    <Icon size={19} />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                    <small>{item.meta}</small>
                  </div>
                  <ArrowRight className="cap-arrow" size={16} />
                </button>
              );
            })}
          </div>
        </section>
        <aside className="panel knowledge-package-card">
          <div className="package-cover">
            <span>当前演示样例</span>
            <h2>
              RB 绩效激励
              <br />
              知识包
            </h2>
            <p>从业务定义到可信消费的完整知识链路</p>
            <div className="package-orbit">
              <span>RB</span>
            </div>
          </div>
          <div className="package-stats">
            <div>
              <strong>26</strong>
              <span>知识对象</span>
            </div>
            <div>
              <strong>48</strong>
              <span>关系</span>
            </div>
            <div>
              <strong>18</strong>
              <span>证据</span>
            </div>
          </div>
          <div className="coverage">
            <div>
              <span>知识覆盖度</span>
              <strong>86%</strong>
            </div>
            <div className="progress">
              <i style={{ width: '86%' }} />
            </div>
          </div>
          <button
            className="primary-button full"
            onClick={() => onNavigate('assets')}
            type="button"
          >
            进入知识包 <ArrowRight size={15} />
          </button>
        </aside>
      </div>
      <div className="overview-bottom">
        <section className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <h2>最近知识动态</h2>
              <p>来源、审核和消费产生的实时事件</p>
            </div>
            <button type="button">查看全部</button>
          </div>
          <div className="activity-list">
            {(state.changeEvents.length
              ? state.changeEvents
              : [
                  {
                    id: 'a1',
                    title: '区域绩效分完成月度复核',
                    source: '指标管理',
                    summary: '指标负责人确认口径仍然有效',
                    occurredAt: '12 分钟前',
                  },
                  {
                    id: 'a2',
                    title: '新增“区总”业务对象证据',
                    source: 'IA 信息架构',
                    summary: '补充组织角色与区域的管理关系',
                    occurredAt: '36 分钟前',
                  },
                  {
                    id: 'a3',
                    title: '绩效查询 API 建立消费关系',
                    source: '血缘平台',
                    summary: '自动识别字段到 API 的消费链路',
                    occurredAt: '1 小时前',
                  },
                ]
            )
              .slice(0, 3)
              .map((event, index) => (
                <div className="activity-item" key={event.id}>
                  <span className={`activity-symbol symbol-${index}`}>
                    <GitBranch size={15} />
                  </span>
                  <div>
                    <strong>{event.title}</strong>
                    <p>{event.summary}</p>
                  </div>
                  <aside>
                    <StatusBadge
                      status={event.source === '指标管理' ? '权威' : '可信'}
                    />
                    <small>{event.occurredAt}</small>
                  </aside>
                </div>
              ))}
          </div>
        </section>
        <section className="panel todo-panel">
          <div className="panel-heading">
            <div>
              <h2>我的待办</h2>
              <p>需要你确认的知识治理任务</p>
            </div>
            <span>{3 + pending}</span>
          </div>
          <div className="todo-list">
            <button type="button" onClick={() => onNavigate('lifecycle')}>
              <i className="todo-review" />
              <div>
                <strong>
                  {pending ? '区域绩效分等待复核' : '3 项知识等待审核'}
                </strong>
                <small>
                  {pending ? '指标来源发生变化' : '最早将在 2 天后超时'}
                </small>
              </div>
              <ArrowRight size={15} />
            </button>
            <button type="button" onClick={() => onNavigate('freshness')}>
              <i className="todo-health" />
              <div>
                <strong>12 项知识健康度偏低</strong>
                <small>主要缺少权威来源证据</small>
              </div>
              <ArrowRight size={15} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
