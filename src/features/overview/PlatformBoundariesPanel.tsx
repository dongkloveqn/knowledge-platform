import {
  BookOpenCheck,
  DatabaseZap,
  GitBranch,
  RefreshCcw,
  ShieldCheck,
  Waypoints,
} from 'lucide-react';
import type { PageId } from '../../types/navigation';

const moduleBoundaries: {
  name: string;
  responsibility: string;
  boundary: string;
  page: PageId;
  icon: typeof BookOpenCheck;
  tone: string;
}[] = [
  {
    name: '知识来源接入中心',
    responsibility: '知识材料从哪里来、发生了什么变化',
    boundary: '提供候选、证据、关系与变更信号',
    page: 'sources',
    icon: DatabaseZap,
    tone: 'cyan',
  },
  {
    name: '知识资产中心',
    responsibility: '什么已经成为可治理的知识对象',
    boundary: '统一对象协议、身份、Owner 与状态',
    page: 'assets',
    icon: BookOpenCheck,
    tone: 'blue',
  },
  {
    name: '生命周期与审核',
    responsibility: '候选内容能否成为正式发布知识',
    boundary: '控制候选、审核、发布与退出',
    page: 'lifecycle',
    icon: ShieldCheck,
    tone: 'amber',
  },
  {
    name: '关系与证据视图',
    responsibility: '知识为什么可信、关联了哪些对象',
    boundary: '管理关系、来源证据与可信等级',
    page: 'relations',
    icon: GitBranch,
    tone: 'violet',
  },
  {
    name: '保鲜与版本中心',
    responsibility: '来源变化后是否需要复核和更新',
    boundary: '保留生效区间、历史口径与变更影响',
    page: 'freshness',
    icon: RefreshCcw,
    tone: 'rose',
  },
  {
    name: '知识消费服务',
    responsibility: '当前知识能否被安全使用',
    boundary: '按版本、权限和可信状态输出 Context',
    page: 'consumption',
    icon: Waypoints,
    tone: 'green',
  },
];

type PlatformBoundariesPanelProps = {
  onNavigate: (page: PageId) => void;
};

export function PlatformBoundariesPanel({
  onNavigate,
}: PlatformBoundariesPanelProps) {
  return (
    <section
      className="panel platform-boundaries"
      aria-labelledby="platform-boundaries-title"
    >
      <header className="platform-boundaries-heading">
        <div>
          <small>SYSTEM RESPONSIBILITIES</small>
          <h2 id="platform-boundaries-title">六大模块职责边界</h2>
          <p>
            从来源进入、形成资产、审核发布、建立证据、持续保鲜到可信消费，六个模块共同构成知识治理闭环。
          </p>
        </div>
        <strong>来源接入不等于可信发布</strong>
      </header>
      <ol aria-label="知识平台模块职责">
        {moduleBoundaries.map((module, index) => {
          const Icon = module.icon;
          return (
            <li key={module.name}>
              <button
                className="platform-boundary-card"
                type="button"
                onClick={() => onNavigate(module.page)}
              >
                <span className={`boundary-icon tone-${module.tone}`}>
                  <Icon size={18} />
                </span>
                <div>
                  <small>{String(index + 1).padStart(2, '0')}</small>
                  <h3 className="platform-boundary-title">{module.name}</h3>
                  <strong>{module.responsibility}</strong>
                  <p>{module.boundary}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
      <footer>
        <span>来源材料</span>
        <i>→</i>
        <span>知识资产</span>
        <i>→</i>
        <span>审核发布</span>
        <i>→</i>
        <span>关系证据</span>
        <i>→</i>
        <span>保鲜版本</span>
        <i>→</i>
        <strong>可信消费</strong>
      </footer>
    </section>
  );
}
