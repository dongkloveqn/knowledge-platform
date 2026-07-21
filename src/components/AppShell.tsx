import {
  Activity,
  Boxes,
  BrainCircuit,
  ChevronDown,
  CircleHelp,
  DatabaseZap,
  GitBranch,
  Layers3,
  Menu,
  RefreshCcw,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Waypoints,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useDemo } from '../state/DemoContext';
import type { PageId } from '../types/navigation';

const navItems: { id: PageId; label: string; icon: typeof Boxes }[] = [
  { id: 'overview', label: '总览工作台', icon: Layers3 },
  { id: 'assets', label: '知识资产中心', icon: Boxes },
  { id: 'sources', label: '来源接入中心', icon: DatabaseZap },
  { id: 'lifecycle', label: '生命周期与审核', icon: ShieldCheck },
  { id: 'relations', label: '关系与证据', icon: GitBranch },
  { id: 'freshness', label: '保鲜与版本', icon: RefreshCcw },
  { id: 'consumption', label: '知识消费服务', icon: Waypoints },
];

const governanceNavItems: {
  id: PageId;
  label: string;
  icon: typeof Boxes;
}[] = [{ id: 'standards', label: '知识资产标准', icon: Scale }];

const evolutionNavItems: {
  id: PageId;
  label: string;
  icon: typeof Boxes;
}[] = [{ id: 'knowledge-next', label: '知识的下一步', icon: BrainCircuit }];

type AppShellProps = {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  children: ReactNode;
};

export function AppShell({ activePage, onNavigate, children }: AppShellProps) {
  const { state, dispatch } = useDemo();
  const pending = state.reviewTasks.filter(
    (task) => task.status !== '已关闭',
  ).length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={20} />
          </div>
          <div>
            <strong>Knowledge OS</strong>
          </div>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-icon">企</div>
          <div>
            <span>企业知识空间</span>
            <small>业务知识管理平台</small>
          </div>
          <ChevronDown size={15} />
        </div>
        <nav className="main-nav" aria-label="主导航">
          <span className="nav-section-label">平台能力</span>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={
                  activePage === item.id ? 'nav-item active' : 'nav-item'
                }
                key={item.id}
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
                {item.id === 'lifecycle' && pending > 0 ? (
                  <em>{pending}</em>
                ) : null}
              </button>
            );
          })}
          <span className="nav-section-label governance-nav-label">
            治理方法
          </span>
          {governanceNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activePage === item.id ||
              (item.id === 'standards' && activePage === 'standards-admission');
            return (
              <button
                aria-current={isActive ? 'page' : undefined}
                className={isActive ? 'nav-item active' : 'nav-item'}
                key={item.id}
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <span className="nav-section-label knowledge-next-nav-label">
            认知演进
          </span>
          {evolutionNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={
                  activePage === item.id ? 'nav-item active' : 'nav-item'
                }
                key={item.id}
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-insight">
          <div className="insight-icon">
            <Activity size={17} />
          </div>
          <div>
            <span>平台健康度</span>
            <strong>94.2%</strong>
          </div>
          <small>+2.6%</small>
        </div>
        <div className="sidebar-footer">
          <CircleHelp size={16} /> 演示说明 <span>⌘ K</span>
        </div>
      </aside>
      <section className="workspace">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            type="button"
            aria-label="菜单"
          >
            <Menu size={18} />
          </button>
          <div className="global-search">
            <Search size={17} />
            <span>搜索知识、对象、指标或关系</span>
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar-actions">
            <button
              className="package-chip"
              onClick={() => onNavigate('assets')}
              type="button"
            >
              <span className="live-dot" /> 当前样例：RB 绩效激励{' '}
              <ChevronDown size={14} />
            </button>
            <button
              className="reset-button"
              onClick={() => dispatch({ type: 'RESET_DEMO' })}
              type="button"
            >
              <RefreshCcw size={15} /> 重置演示
            </button>
            <div className="avatar">WD</div>
          </div>
        </header>
        <main className="main-content">{children}</main>
      </section>
    </div>
  );
}
