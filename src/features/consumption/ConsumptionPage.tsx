import {
  Braces,
  Check,
  Clipboard,
  Code2,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  type QueryType,
  runKnowledgeQuery,
} from '../../services/knowledgeQueries';
import { useDemo } from '../../state/DemoContext';
import { ConsumptionQuestionsPanel } from './ConsumptionQuestionsPanel';
import { ConsumptionTheoryPanel } from './ConsumptionTheoryPanel';

const services: {
  id: QueryType;
  method: string;
  name: string;
  description: string;
}[] = [
  {
    id: 'knowledge',
    method: 'GET',
    name: 'Knowledge Query',
    description: '知识定义与协议字段',
  },
  {
    id: 'relation',
    method: 'GET',
    name: 'Relation Query',
    description: '关系网络与关联对象',
  },
  {
    id: 'evidence',
    method: 'GET',
    name: 'Evidence Query',
    description: '来源与可信证据',
  },
  {
    id: 'version',
    method: 'GET',
    name: 'Version Query',
    description: '当前与历史版本',
  },
  {
    id: 'freshness',
    method: 'GET',
    name: 'Freshness Query',
    description: '健康度与复核原因',
  },
  {
    id: 'context',
    method: 'POST',
    name: 'Context API',
    description: '面向 Agent / RAG 的上下文',
  },
];

export function ConsumptionPage() {
  const { state } = useDemo();
  const [selected, setSelected] = useState<QueryType>('context');
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const response = useMemo(
    () => runKnowledgeQuery(selected, state),
    [selected, state],
  );
  const json = JSON.stringify(response, null, 2);
  const current =
    services.find((service) => service.id === selected) ?? services[0];
  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(json);
      setCopyFailed(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
      setCopyFailed(true);
      window.setTimeout(() => setCopyFailed(false), 1800);
    }
  };
  return (
    <div className="page consumption-page">
      <div className="page-heading compact">
        <div>
          <span className="eyebrow">KNOWLEDGE SERVICES</span>
          <h1>知识消费服务</h1>
          <p className="consumption-heading-statement">
            可信 Context
            不保证知识永远不会变化，而是保证来源、版本、权限和不确定性不会被隐藏。当知识可信时，它可以支持正式回答；当来源发生变化时，平台继续提供当前已发布版本，但会明确标记复核边界，避免
            Agent 把未确认内容说成最新事实。
          </p>
        </div>
        <span
          className={
            response.trustStatus === 'trusted'
              ? 'api-health trusted'
              : 'api-health review'
          }
        >
          <i />{' '}
          {response.trustStatus === 'trusted' ? '可信输出' : '复核边界已生效'}
        </span>
      </div>
      <ConsumptionTheoryPanel />
      <div className="api-workbench">
        <aside className="panel service-list">
          <header>
            <Braces size={18} />
            <div>
              <h2>服务目录</h2>
              <p>Knowledge Service v1</p>
            </div>
          </header>
          {services.map((service) => (
            <button
              className={selected === service.id ? 'active' : ''}
              type="button"
              key={service.id}
              onClick={() => setSelected(service.id)}
            >
              <span
                className={service.method === 'POST' ? 'method post' : 'method'}
              >
                {service.method}
              </span>
              <div>
                <strong>{service.name}</strong>
                <small>{service.description}</small>
              </div>
            </button>
          ))}
          <footer>
            <ShieldCheck size={15} />
            <span>全部服务默认执行生命周期、版本和权限裁剪。</span>
          </footer>
        </aside>
        <section className="panel api-console">
          <div className="console-header">
            <div>
              <span
                className={current.method === 'POST' ? 'method post' : 'method'}
              >
                {current.method}
              </span>
              <code>/api/v1/knowledge/{selected}</code>
            </div>
            <button className="run-button" type="button">
              <Play size={14} fill="currentColor" /> 运行查询
            </button>
          </div>
          <div className="request-bar">
            <Search size={15} />
            <code>knowledgeId</code>
            <strong>kb.rb.performance.region-score</strong>
            <span>version</span>
            <em>{state.knowledge.version}</em>
          </div>
          <div className="response-meta">
            <div>
              <span className="response-status">
                <Check size={13} /> 200 OK
              </span>
              <span>68 ms</span>
              <span>3.2 KB</span>
            </div>
            <button type="button" onClick={copy}>
              {copied ? <Check size={14} /> : <Clipboard size={14} />}{' '}
              {copied
                ? '已复制'
                : copyFailed
                  ? '复制失败，请手动复制'
                  : '复制响应'}
            </button>
          </div>
          <pre className="json-view">
            <code>{json}</code>
          </pre>
        </section>
      </div>
      <section className="context-explainer">
        <span>
          <Sparkles size={20} />
        </span>
        <div>
          <h3>Context API 如何保护可信边界？</h3>
          <p>
            当知识进入待复核状态，API 会保留当前已发布版本，同时返回{' '}
            <code>trustStatus: review_required</code> 和使用护栏。Agent
            可以解释已有知识，但会明确提示来源变化尚未完成确认。
          </p>
        </div>
        <div className="context-flow">
          <span>可信知识</span>
          <i>+</i>
          <span>关系证据</span>
          <i>+</i>
          <span>版本边界</span>
          <i>→</i>
          <strong>
            <Code2 size={14} /> Agent Context
          </strong>
        </div>
      </section>
      <ConsumptionQuestionsPanel />
    </div>
  );
}
