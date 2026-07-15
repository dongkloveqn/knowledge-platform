import {
  Activity,
  ArrowDownToLine,
  CheckCircle2,
  PlugZap,
  Radio,
  Settings2,
} from 'lucide-react';
import { StatusBadge } from '../../components/StatusBadge';
import { sourceSystems } from '../../data/mockData';
import { useDemo } from '../../state/DemoContext';
import { SourceCasePanel } from './SourceCasePanel';
import { SourceQuestionsPanel } from './SourceQuestionsPanel';
import { SourceTheoryPanel } from './SourceTheoryPanel';

export function SourcesPage() {
  const { state } = useDemo();
  return (
    <div className="page">
      <div className="page-heading compact">
        <div>
          <span className="eyebrow">SOURCE ADAPTERS</span>
          <h1>知识来源接入中心</h1>
          <p>
            来源负责提供候选知识、关系、证据和变更事件；接入不等于可信发布。
          </p>
        </div>
        <button className="primary-button" type="button">
          <PlugZap size={16} /> 注册来源
        </button>
      </div>
      <SourceTheoryPanel />
      <section className="source-summary">
        <div>
          <span className="source-summary-icon">
            <Radio size={20} />
          </span>
          <p>
            <strong>8</strong>
            <span>运行中来源</span>
          </p>
          <small>1 个待配置</small>
        </div>
        <div>
          <span className="source-summary-icon cyan">
            <ArrowDownToLine size={20} />
          </span>
          <p>
            <strong>2,978</strong>
            <span>来源对象</span>
          </p>
          <small>今日新增 46</small>
        </div>
        <div>
          <span className="source-summary-icon violet">
            <Activity size={20} />
          </span>
          <p>
            <strong>{state.changeEvents.length || 126}</strong>
            <span>今日变更事件</span>
          </p>
          <small>均已完成分发</small>
        </div>
        <div>
          <span className="source-summary-icon green">
            <CheckCircle2 size={20} />
          </span>
          <p>
            <strong>99.6%</strong>
            <span>同步成功率</span>
          </p>
          <small>近 24 小时</small>
        </div>
      </section>
      <section className="source-grid">
        {sourceSystems.map((source) => (
          <article className="panel source-card" key={source.id}>
            <header>
              <span className={`source-logo source-${source.id}`}>
                {source.shortName}
              </span>
              <div>
                <h3>{source.name}</h3>
                <StatusBadge status={source.status} />
              </div>
              <button
                className="icon-button"
                type="button"
                aria-label={`配置${source.name}`}
              >
                <Settings2 size={16} />
              </button>
            </header>
            <p>{source.description}</p>
            <div className="source-role">
              <span>接入角色</span>
              <strong>{source.role}</strong>
            </div>
            <div className="source-card-stats">
              <div>
                <strong>{source.assets}</strong>
                <span>对象数</span>
              </div>
              <div>
                <StatusBadge status={source.trustLevel} />
                <span>可信等级</span>
              </div>
              <div>
                <strong>{source.lastSync}</strong>
                <span>最近同步</span>
              </div>
            </div>
            <footer>
              <span>
                <i className={source.status === '运行中' ? 'online' : ''} />{' '}
                {source.status === '运行中' ? 'Adapter 正常' : '等待连接配置'}
              </span>
              <button type="button">查看事件 →</button>
            </footer>
          </article>
        ))}
      </section>
      <section className="panel source-principle">
        <div>
          <PlugZap size={19} />
        </div>
        <section>
          <h3>统一来源接入协议</h3>
          <p>
            所有来源通过 Source Adapter Protocol 提供来源身份、对象类型、对象
            ID、版本、责任人、内容摘要与可信等级。来源对象发生变化时，只触发知识复核，不直接覆盖已发布知识。
          </p>
        </section>
        <code>source → candidate / evidence / change_event</code>
      </section>
      <SourceCasePanel />
      <SourceQuestionsPanel />
    </div>
  );
}
