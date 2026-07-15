import type {
  RelationEdge,
  RelationLayer,
  RelationNode,
} from '../../types/knowledge';

const positions: Record<string, { x: number; y: number }> = {
  manager: { x: 80, y: 118 },
  region: { x: 245, y: 118 },
  store: { x: 410, y: 118 },
  metric: { x: 575, y: 118 },
  entity: { x: 575, y: 250 },
  field: { x: 575, y: 382 },
  dashboard: { x: 760, y: 340 },
  api: { x: 760, y: 430 },
};

type KnowledgeGraphProps = {
  nodes: RelationNode[];
  edges: RelationEdge[];
  visibleLayers: RelationLayer[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function KnowledgeGraph({
  nodes,
  edges,
  visibleLayers,
  selectedId,
  onSelect,
}: KnowledgeGraphProps) {
  const visible = nodes.filter((node) => visibleLayers.includes(node.layer));
  const visibleIds = new Set(visible.map((node) => node.id));
  return (
    <svg
      className="knowledge-graph"
      viewBox="0 0 880 520"
      aria-labelledby="knowledge-graph-title knowledge-graph-description"
    >
      <title id="knowledge-graph-title">区域绩效分关系与证据网络</title>
      <desc id="knowledge-graph-description">
        可使用 Tab 聚焦节点，并通过 Enter 或空格选择节点查看证据。
      </desc>
      <defs>
        <marker
          id="arrow"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L7,3 z" fill="#9babc1" />
        </marker>
        <filter id="shadow">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodOpacity=".1" />
        </filter>
      </defs>
      {edges
        .filter(
          (edge) => visibleIds.has(edge.source) && visibleIds.has(edge.target),
        )
        .map((edge) => {
          const from = positions[edge.source];
          const to = positions[edge.target];
          if (!from || !to) return null;
          const vertical = from.x === to.x;
          const path = vertical
            ? `M ${from.x} ${from.y + 30} L ${to.x} ${to.y - 30}`
            : `M ${from.x + 62} ${from.y} L ${to.x - 62} ${to.y}`;
          return (
            <g key={`${edge.source}-${edge.target}`}>
              <path className="graph-edge" d={path} markerEnd="url(#arrow)" />
              <text
                className="edge-label"
                x={(from.x + to.x) / 2}
                y={(from.y + to.y) / 2 - 8}
              >
                {edge.label}
              </text>
            </g>
          );
        })}
      {visible.map((node) => {
        const pos = positions[node.id];
        if (!pos) return null;
        return (
          // biome-ignore lint/a11y/useSemanticElements: SVG groups cannot be replaced with HTML buttons.
          <g
            className={`graph-node graph-${node.layer} ${selectedId === node.id ? 'selected' : ''}`}
            key={node.id}
            transform={`translate(${pos.x},${pos.y})`}
            onClick={() => onSelect(node.id)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') onSelect(node.id);
            }}
            role="button"
            aria-label={`${node.name}，${node.kind}`}
            tabIndex={0}
          >
            <rect
              x="-65"
              y="-31"
              width="130"
              height="62"
              rx="11"
              filter="url(#shadow)"
            />
            <circle cx="-47" cy="-13" r="5" />
            <text className="node-kind" x="-37" y="-9">
              {node.kind}
            </text>
            <text className="node-name" x="0" y="12" textAnchor="middle">
              {node.name.length > 22 ? `${node.name.slice(0, 20)}…` : node.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
