import { Filter, Focus, GitBranch, Maximize2, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import type { RelationLayer } from '../../types/knowledge';
import { EvidenceTheoryPanel } from './EvidenceTheoryPanel';
import { KnowledgeGraph } from './KnowledgeGraph';
import { RelationsQuestionsPanel } from './RelationsQuestionsPanel';

const layers: { id: RelationLayer; label: string }[] = [
  { id: 'business', label: '业务层' },
  { id: 'semantic', label: '语义 / 模型层' },
  { id: 'physical', label: '物理数据层' },
  { id: 'consumption', label: '消费层' },
];

export function RelationsPage() {
  const { state } = useDemo();
  const [visibleLayers, setVisibleLayers] = useState<RelationLayer[]>(
    layers.map((layer) => layer.id),
  );
  const [selectedId, setSelectedId] = useState('metric');
  const selected = state.relationNodes.find(
    (node) => node.id === selectedId && visibleLayers.includes(node.layer),
  );
  const relatedEvidence =
    selectedId === 'metric'
      ? state.evidence
      : state.evidence.filter((item) =>
          state.relationEdges.some(
            (edge) =>
              (edge.source === selectedId || edge.target === selectedId) &&
              edge.evidenceId === item.id,
          ),
        );
  const toggle = (layer: RelationLayer) =>
    setVisibleLayers((current) =>
      current.includes(layer)
        ? current.filter((item) => item !== layer)
        : [...current, layer],
    );
  return (
    <div className="page relations-page">
      <div className="page-heading compact">
        <div>
          <span className="eyebrow">RELATION & EVIDENCE</span>
          <h1>关系与证据视图</h1>
          <p>
            从业务含义追溯到数据字段和消费入口，回答“为什么可信、变化影响哪里”。
          </p>
        </div>
        <div className="heading-actions">
          <button className="secondary-button" type="button">
            <Focus size={15} /> 聚焦主链路
          </button>
          <button
            className="icon-button bordered"
            type="button"
            aria-label="全屏"
          >
            <Maximize2 size={17} />
          </button>
        </div>
      </div>
      <EvidenceTheoryPanel />
      <section className="relation-toolbar panel">
        <div className="relation-search">
          <GitBranch size={16} />
          <strong>区域绩效分</strong>
          <span>知识关系网络</span>
        </div>
        <div className="layer-filters">
          <Filter size={15} />
          {layers.map((layer) => (
            <button
              className={
                visibleLayers.includes(layer.id)
                  ? `layer-${layer.id} active`
                  : `layer-${layer.id}`
              }
              type="button"
              key={layer.id}
              onClick={() => toggle(layer.id)}
            >
              <i />
              {layer.label}
            </button>
          ))}
        </div>
        <span className="relation-count">
          {
            state.relationNodes.filter((node) =>
              visibleLayers.includes(node.layer),
            ).length
          }{' '}
          节点 · {state.relationEdges.length} 关系 · {state.evidence.length}{' '}
          证据
        </span>
      </section>
      <div className="relation-layout">
        <section className="panel graph-panel">
          <div className="graph-lane lane-business">
            <span>业务层</span>
          </div>
          <div className="graph-lane lane-semantic">
            <span>语义 / 模型层</span>
          </div>
          <div className="graph-lane lane-physical">
            <span>物理数据层</span>
          </div>
          <div className="graph-lane lane-consumption">
            <span>消费层</span>
          </div>
          <KnowledgeGraph
            nodes={state.relationNodes}
            edges={state.relationEdges}
            visibleLayers={visibleLayers}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </section>
        <aside className="panel evidence-inspector" aria-label="证据检查器">
          {selected ? (
            <>
              <header>
                <span className={`inspector-icon layer-${selected.layer}`}>
                  <GitBranch size={18} />
                </span>
                <div>
                  <small>{selected.kind}</small>
                  <h2>{selected.name}</h2>
                </div>
              </header>
              <div className="inspector-properties">
                <div>
                  <span>所属层级</span>
                  <strong>
                    {layers.find((layer) => layer.id === selected.layer)?.label}
                  </strong>
                </div>
                <div>
                  <span>权威来源</span>
                  <strong>{selected.source}</strong>
                </div>
                <div>
                  <span>可信状态</span>
                  <StatusBadge
                    status={
                      selected.source === '指标管理' || selected.source === 'IA'
                        ? '权威'
                        : '可信'
                    }
                  />
                </div>
                <div>
                  <span>最近更新</span>
                  <strong>2026-07-14</strong>
                </div>
              </div>
              <section>
                <h3>
                  关联证据 <span>{relatedEvidence.length}</span>
                </h3>
                {relatedEvidence.map((item) => (
                  <article className="evidence-item" key={item.id}>
                    <ShieldCheck size={16} />
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.summary}</p>
                      <footer>
                        <span>{item.source}</span>
                        <StatusBadge status={item.level} />
                      </footer>
                    </div>
                  </article>
                ))}
                {relatedEvidence.length === 0 ? (
                  <div className="empty-state">当前节点暂无关联证据</div>
                ) : null}
              </section>
              <section>
                <h3>关系解释</h3>
                <div className="relation-explanation">
                  该对象通过{' '}
                  <strong>
                    {
                      state.relationEdges.filter(
                        (edge) =>
                          edge.source === selected.id ||
                          edge.target === selected.id,
                      ).length
                    }
                  </strong>{' '}
                  条关系连接知识链路，所有关键关系均已关联来源证据。
                </div>
              </section>
            </>
          ) : (
            <div className="empty-state">
              {state.relationNodes.length === 0
                ? '暂无关系节点'
                : '当前节点已被层级筛选隐藏，请选择可见节点'}
            </div>
          )}
        </aside>
      </div>
      <RelationsQuestionsPanel />
    </div>
  );
}
