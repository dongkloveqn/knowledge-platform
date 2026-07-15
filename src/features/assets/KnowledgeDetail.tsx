import {
  ExternalLink,
  GitBranch,
  History,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { StatusBadge } from '../../components/StatusBadge';
import type { KnowledgeAsset } from '../../types/knowledge';
import type { PageId } from '../../types/navigation';

type KnowledgeDetailProps = {
  asset: KnowledgeAsset;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
};

const presenterGuide = {
  relations: {
    label: '关联关系',
    meaning: '知识与业务对象、模型、字段及消费端之间的连接。',
    counting:
      '统计当前知识关联的有效关系边；相同起点、终点和关系类型只计一次。',
    value: '用于看清上下游链路，并在知识变化时快速定位影响范围。',
    talk: '这 12 条关系把业务角色、指标、模型字段和最终看板/API 串成了一条可追溯链路。',
  },
  evidence: {
    label: '可信证据',
    meaning: '支撑知识定义、关系和发布结论的权威来源材料。',
    counting: '统计去重后的有效权威或可信证据；参考、失效和重复引用不计入。',
    value: '用于回答知识为什么可信，以及发生争议时可以回到哪里核验。',
    talk: '这 6 项证据覆盖业务规则、指标口径、模型、字段映射、血缘和审核发布记录。',
  },
  versions: {
    label: '历史版本',
    meaning: '知识每次发布形成一个不可覆盖的版本快照，并记录完整生效区间。',
    counting: '统计当前知识保留的已发布、已归档及审核中版本，草稿会单独标识。',
    value: '用于版本对比、历史追溯和按时间查询当时有效的知识口径。',
    talk: '平台不会用新口径覆盖旧口径，而是保留每个版本及其生效时间。',
  },
} as const;

type PresenterGuideKey = keyof typeof presenterGuide;

export function KnowledgeDetail({
  asset,
  onClose,
  onNavigate,
}: KnowledgeDetailProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const [guideKey, setGuideKey] = useState<PresenterGuideKey>('relations');
  const guide = presenterGuide[guideKey];
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previous?.focus();
    };
  }, [onClose]);
  return (
    <div className="drawer-backdrop">
      <aside
        ref={dialogRef}
        className="detail-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={`${asset.name}知识详情`}
      >
        <header>
          <div>
            <span className="protocol-label">KNOWLEDGE ASSET PROTOCOL</span>
            <h2>{asset.name}</h2>
            <div className="detail-subline">
              <StatusBadge status={asset.status} />
              <span>{asset.type}</span>
              <span>{asset.id}</span>
            </div>
          </div>
          <button
            ref={closeRef}
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="关闭"
          >
            <X size={19} />
          </button>
        </header>
        <div className="detail-scroll">
          <section className="definition-box">
            <span>知识定义</span>
            <p>{asset.definition}</p>
            <footer>
              <ShieldCheck size={14} /> 由 {asset.source}{' '}
              提供权威定义，最近复核于 {asset.lastReviewedAt}
            </footer>
          </section>
          <section>
            <div className="section-title">
              <h3>责任与生命周期</h3>
              <span>协议完整度 100%</span>
            </div>
            <div className="property-grid">
              <div>
                <span>Business Owner</span>
                <strong>{asset.owner}</strong>
              </div>
              <div>
                <span>Data Owner</span>
                <strong>{asset.dataOwner}</strong>
              </div>
              <div>
                <span>Reviewer</span>
                <strong>{asset.reviewer}</strong>
              </div>
              <div>
                <span>当前版本</span>
                <strong>{asset.version}</strong>
              </div>
              <div>
                <span>复核周期</span>
                <strong>{asset.reviewCycle}</strong>
              </div>
              <div>
                <span>适用范围</span>
                <strong>{asset.domain}</strong>
              </div>
              <div>
                <span>生效期</span>
                <strong>
                  {asset.effectiveFrom} — {asset.effectiveTo ?? '长期有效'}
                </strong>
              </div>
              <div>
                <span>权限摘要</span>
                <strong>{asset.permissionSummary}</strong>
              </div>
            </div>
          </section>
          <section>
            <div className="section-title">
              <h3>可信度与健康度</h3>
              <span
                className={
                  asset.healthScore < 70 ? 'danger-text' : 'success-text'
                }
              >
                {asset.healthScore >= 90
                  ? '健康'
                  : asset.healthScore >= 70
                    ? '需关注'
                    : '待复核'}
              </span>
            </div>
            <div className="health-detail">
              <div
                className="health-ring"
                style={
                  {
                    '--score': `${asset.healthScore * 3.6}deg`,
                  } as React.CSSProperties
                }
              >
                <span>
                  <strong>{asset.healthScore}</strong>
                  <small>/ 100</small>
                </span>
              </div>
              <div className="health-factors">
                <div>
                  <span>Owner 完整度</span>
                  <i>
                    <b style={{ width: '100%' }} />
                  </i>
                  <em>100</em>
                </div>
                <div>
                  <span>证据完整度</span>
                  <i>
                    <b style={{ width: '88%' }} />
                  </i>
                  <em>88</em>
                </div>
                <div>
                  <span>版本有效性</span>
                  <i>
                    <b style={{ width: `${asset.healthScore}%` }} />
                  </i>
                  <em>{asset.healthScore}</em>
                </div>
                <div>
                  <span>关系完整度</span>
                  <i>
                    <b style={{ width: '91%' }} />
                  </i>
                  <em>91</em>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="section-title">
              <h3>关系与证据摘要</h3>
              <button type="button" onClick={() => onNavigate('relations')}>
                查看全部 <ExternalLink size={13} />
              </button>
            </div>
            <div className="summary-cards">
              <button type="button" onClick={() => onNavigate('relations')}>
                <GitBranch size={18} />
                <strong>{asset.relationCount}</strong>
                <span>条关联关系</span>
                <small>对象 · 模型 · 字段 · 消费</small>
              </button>
              <button type="button" onClick={() => onNavigate('relations')}>
                <ShieldCheck size={18} />
                <strong>{asset.evidenceCount}</strong>
                <span>项可信证据</span>
                <small>规则 · 指标 · 模型 · 字段 · 血缘 · 审核</small>
              </button>
              <button type="button" onClick={() => onNavigate('freshness')}>
                <History size={18} />
                <strong>3</strong>
                <span>个历史版本</span>
                <small>完整生效区间</small>
              </button>
            </div>
            <div className="presenter-guide">
              <header>
                <strong>演示讲解助手</strong>
                <span>选择一项，照着下方要点讲即可</span>
              </header>
              <div
                className="presenter-tabs"
                role="tablist"
                aria-label="摘要讲解"
              >
                {(Object.keys(presenterGuide) as PresenterGuideKey[]).map(
                  (key) => (
                    <button
                      id={`presenter-tab-${key}`}
                      key={key}
                      type="button"
                      role="tab"
                      aria-controls="presenter-panel"
                      aria-selected={guideKey === key}
                      className={guideKey === key ? 'active' : ''}
                      onClick={() => setGuideKey(key)}
                    >
                      {presenterGuide[key].label}
                    </button>
                  ),
                )}
              </div>
              <div
                id="presenter-panel"
                className="presenter-panel"
                role="tabpanel"
                aria-labelledby={`presenter-tab-${guideKey}`}
              >
                <dl>
                  <div>
                    <dt>是什么</dt>
                    <dd>{guide.meaning}</dd>
                  </div>
                  <div>
                    <dt>怎么统计</dt>
                    <dd>{guide.counting}</dd>
                  </div>
                  <div>
                    <dt>有什么用</dt>
                    <dd>{guide.value}</dd>
                  </div>
                </dl>
                <blockquote>
                  <strong>现场这样说</strong>
                  <p>{guide.talk}</p>
                </blockquote>
              </div>
            </div>
          </section>
          <section>
            <div className="section-title">
              <h3>关联对象</h3>
            </div>
            <div className="relation-chips">
              {[
                '区总',
                '区域',
                '门店',
                '门店达成率',
                'region_performance_result',
                'ads_region_incentive.score',
                '区总绩效看板',
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>
        </div>
        <footer className="drawer-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={() => onNavigate('relations')}
          >
            <GitBranch size={15} /> 查看关系网络
          </button>
          <button
            className="primary-button"
            type="button"
            onClick={() => onNavigate('consumption')}
          >
            <Sparkles size={15} /> 生成可信 Context
          </button>
        </footer>
      </aside>
    </div>
  );
}
