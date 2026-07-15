import {
  ChevronRight,
  Filter,
  Plus,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import type { KnowledgeAsset, KnowledgeType } from '../../types/knowledge';
import type { PageId } from '../../types/navigation';
import { AssetQuestionsPanel } from './AssetQuestionsPanel';
import { AssetTheoryPanel } from './AssetTheoryPanel';
import { KnowledgeDetail } from './KnowledgeDetail';

type AssetsPageProps = { onNavigate?: (page: PageId) => void };

export function AssetsPage({ onNavigate }: AssetsPageProps) {
  const { state } = useDemo();
  const [type, setType] = useState<KnowledgeType | '全部'>('全部');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<KnowledgeAsset['status'] | '全部'>(
    '全部',
  );
  const [source, setSource] = useState('全部');
  const [health, setHealth] = useState<'全部' | '90以上' | '70-89' | '70以下'>(
    '全部',
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected =
    state.assets.find((asset) => asset.id === selectedId) ?? null;
  const filtered = useMemo(
    () =>
      state.assets.filter(
        (asset) =>
          (type === '全部' || asset.type === type) &&
          (status === '全部' || asset.status === status) &&
          (source === '全部' || asset.source === source) &&
          (health === '全部' ||
            (health === '90以上' && asset.healthScore >= 90) ||
            (health === '70-89' &&
              asset.healthScore >= 70 &&
              asset.healthScore < 90) ||
            (health === '70以下' && asset.healthScore < 70)) &&
          (asset.name.includes(query) || asset.definition.includes(query)),
      ),
    [state.assets, type, query, status, source, health],
  );

  return (
    <div className="page">
      <div className="page-heading compact">
        <div>
          <span className="eyebrow">KNOWLEDGE ASSETS</span>
          <h1>知识资产中心</h1>
          <p>
            将业务含义、数据关系和可信证据沉淀为可治理、可复用的知识对象。后续支持人工创建、系统对接、文档解析与关联、任务成果沉淀等多种知识形成方式。
          </p>
        </div>
        <button className="primary-button" type="button" disabled>
          <Plus size={16} /> 新建知识 · 规划中
        </button>
      </div>
      <AssetTheoryPanel />
      <section className="asset-category-strip">
        {(
          [
            ['全部', '1,284'],
            ['业务对象', '126'],
            ['业务术语', '342'],
            ['指标口径', '218'],
            ['模型关系', '196'],
            ['字段映射', '284'],
            ['消费关系', '118'],
          ] as const
        ).map(([label, count]) => (
          <button
            className={type === label ? 'active' : ''}
            key={label}
            type="button"
            onClick={() => setType(label)}
          >
            <span>{label}</span>
            <strong>{count}</strong>
          </button>
        ))}
      </section>
      <section className="panel asset-table-panel">
        <div className="table-toolbar">
          <div className="search-input">
            <Search size={16} />
            <input
              aria-label="搜索知识"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索知识名称或定义"
            />
          </div>
          <label className="select-control">
            <span className="sr-only">知识类型</span>
            <select
              aria-label="知识类型"
              value={type}
              onChange={(event) =>
                setType(event.target.value as KnowledgeType | '全部')
              }
            >
              <option>全部</option>
              <option>业务对象</option>
              <option>业务术语</option>
              <option>指标口径</option>
              <option>模型关系</option>
              <option>字段映射</option>
              <option>消费关系</option>
            </select>
            <Filter size={14} />
          </label>
          <label className="select-control">
            <select
              aria-label="知识状态"
              value={status}
              onChange={(event) =>
                setStatus(
                  event.target.value as KnowledgeAsset['status'] | '全部',
                )
              }
            >
              <option>全部</option>
              <option>候选</option>
              <option>草稿</option>
              <option>待审核</option>
              <option>已发布</option>
              <option>使用中</option>
              <option>待复核</option>
              <option>待更新</option>
              <option>已归档</option>
            </select>
          </label>
          <label className="select-control">
            <select
              aria-label="知识来源"
              value={source}
              onChange={(event) => setSource(event.target.value)}
            >
              <option>全部</option>
              {[...new Set(state.assets.map((asset) => asset.source))].map(
                (item) => (
                  <option key={item}>{item}</option>
                ),
              )}
            </select>
          </label>
          <label className="select-control">
            <select
              aria-label="健康度"
              value={health}
              onChange={(event) =>
                setHealth(event.target.value as typeof health)
              }
            >
              <option>全部</option>
              <option>90以上</option>
              <option>70-89</option>
              <option>70以下</option>
            </select>
            <SlidersHorizontal size={15} />
          </label>
          <span className="result-count">共 {filtered.length} 项</span>
        </div>
        <div className="asset-table">
          <div className="asset-row asset-header">
            <span>知识名称</span>
            <span>类型 / 来源</span>
            <span>状态</span>
            <span>健康度</span>
            <span>版本</span>
            <span>Owner</span>
            <span />
          </div>
          {filtered.map((asset) => (
            <button
              className="asset-row"
              type="button"
              key={asset.id}
              onClick={() => setSelectedId(asset.id)}
            >
              <span className="asset-name">
                <i>{asset.name.slice(0, 1)}</i>
                <span>
                  <strong>{asset.name}</strong>
                  <small>{asset.definition}</small>
                </span>
              </span>
              <span>
                <strong>{asset.type}</strong>
                <small>{asset.source}</small>
              </span>
              <span>
                <StatusBadge status={asset.status} />
              </span>
              <span className="score-cell">
                <strong className={asset.healthScore < 70 ? 'low' : ''}>
                  {asset.healthScore}
                </strong>
                <i>
                  <b style={{ width: `${asset.healthScore}%` }} />
                </i>
              </span>
              <span>
                <strong>{asset.version}</strong>
                <small>{asset.lastReviewedAt}</small>
              </span>
              <span>
                <strong>{asset.owner.split(' · ')[0]}</strong>
                <small>{asset.owner.split(' · ')[1]}</small>
              </span>
              <span>
                <ChevronRight size={16} />
              </span>
            </button>
          ))}
          {filtered.length === 0 ? (
            <div className="empty-state">
              <Search size={28} />
              <strong>没有找到匹配的知识</strong>
              <span>尝试调整筛选条件或搜索词</span>
            </div>
          ) : null}
        </div>
      </section>
      <AssetQuestionsPanel />
      {selected ? (
        <KnowledgeDetail
          asset={selected}
          onClose={() => setSelectedId(null)}
          onNavigate={(page) => {
            setSelectedId(null);
            onNavigate?.(page);
          }}
        />
      ) : null}
    </div>
  );
}
