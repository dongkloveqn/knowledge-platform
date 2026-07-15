import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  CircleDashed,
  Clock3,
  Layers3,
  Search,
  ShieldCheck,
} from 'lucide-react';

const designPrinciples = [
  {
    title: '只把已发布版本作为确认知识',
    detail: '草稿和来源变化可以被解释，但不能伪装成最新确认结论。',
  },
  {
    title: '不确定性必须被明确披露',
    detail: '待复核时仍可返回旧版本，同时必须携带风险提示和使用护栏。',
  },
  {
    title: '权限随知识一起输出',
    detail: '可见范围、维护权限和敏感内容裁剪必须进入服务返回契约。',
  },
  {
    title: '每次输出绑定明确版本',
    detail: '消费端能够知道本次回答使用了哪一版知识以及何时生成。',
  },
  {
    title: '原子查询与组合服务分离',
    detail: '定义、关系、证据、版本可单独查询，Context API 按场景组合。',
  },
  {
    title: '输出必须可以回到治理依据',
    detail: '任何结论都能追溯 Owner、证据、关系、状态和历史版本。',
  },
];

export function ConsumptionTheoryPanel() {
  return (
    <section
      className="panel consumption-theory"
      aria-labelledby="consumption-theory-title"
    >
      <div className="consumption-theory-heading">
        <span>
          <BrainCircuit size={20} />
        </span>
        <div>
          <small>CORE IDEA</small>
          <h2 id="consumption-theory-title">知识消费服务核心思想</h2>
          <p>
            它是知识管理平台的<strong>对外服务出口</strong>
            ：把前面治理好的定义、关系、
            证据、版本和可信边界，转换成项目、搜索、API 与 Agent
            可以直接使用的知识契约。
          </p>
        </div>
      </div>

      <div className="search-context-comparison">
        <article>
          <span>
            <Search size={18} />
          </span>
          <div>
            <small>普通搜索解决</small>
            <strong>找到相关内容</strong>
            <p>
              返回文档、关键词或相似片段，但不一定说明版本、权限与使用风险。
            </p>
          </div>
        </article>
        <ArrowRight className="comparison-arrow" size={19} />
        <article className="trusted-context-card">
          <span>
            <ShieldCheck size={18} />
          </span>
          <div>
            <small>可信 Context 解决</small>
            <strong>找到一份当前可以被正确使用的知识</strong>
            <p>同时返回定义、关系、证据、版本、权限、可信状态与使用护栏。</p>
          </div>
        </article>
      </div>

      <section className="query-context-positioning">
        <header>
          <h3>Knowledge Query 与 Context API 的定位</h3>
          <p>前者提供稳定的知识对象，后者根据使用者与任务生成可信消费视图。</p>
        </header>
        <div className="query-context-cards">
          <article>
            <div className="query-context-card-title">
              <span className="query-method get">GET</span>
              <div>
                <small>Knowledge Query</small>
                <strong>知识对象标准档案</strong>
              </div>
            </div>
            <p>
              回答“平台存储了什么知识”，返回定义、Owner、状态、版本和完整协议字段。
            </p>
            <div className="query-context-tags">
              <span>知识管理页面</span>
              <span>治理系统</span>
              <span>普通搜索</span>
            </div>
            <blockquote>
              <small>核心定位</small>
              <strong>What we know</strong>
            </blockquote>
          </article>
          <div className="query-compose-arrow">
            <ArrowRight size={18} />
            <span>场景化组合</span>
          </div>
          <article className="context-position-card">
            <div className="query-context-card-title">
              <span className="query-method post">POST</span>
              <div>
                <small>Context API</small>
                <strong>面向场景的可信消费包</strong>
              </div>
            </div>
            <p>
              回答“当前使用者现在可以安全使用什么”，组合关系、证据、权限和使用护栏。
            </p>
            <div className="query-context-tags">
              <span>Agent / RAG</span>
              <span>项目交付</span>
              <span>智能问答</span>
            </div>
            <blockquote>
              <small>核心定位</small>
              <strong>What you may safely use now</strong>
            </blockquote>
          </article>
        </div>
        <footer>
          <ShieldCheck size={16} />
          <p>
            <strong>Context API 不复制新的知识对象</strong>
            ，而是在调用时读取 Knowledge、Relation、Evidence、Version 和
            Freshness 等原子服务，按场景组合、裁剪并添加可信护栏。
          </p>
        </footer>
      </section>

      <div className="dual-status-design">
        <div>
          <span className="http-status">200 OK</span>
          <section>
            <strong>技术调用状态</strong>
            <p>只表示接口成功处理并返回结果。</p>
          </section>
        </div>
        <i>≠</i>
        <div>
          <span className="trust-status">trustStatus</span>
          <section>
            <strong>业务可信状态</strong>
            <p>决定知识是否可以用于正式回答。</p>
          </section>
        </div>
        <blockquote>
          <strong>200 OK 不等于知识可信</strong>
          <p>服务成功与知识可信是两个必须分别判断的层次。</p>
        </blockquote>
      </div>

      <ol className="context-trust-statuses" aria-label="Context 可信状态">
        <li className="trusted">
          <span>
            <CheckCircle2 size={18} />
          </span>
          <div>
            <code>trusted</code>
            <strong>可信输出</strong>
            <p>当前版本已发布且没有未确认变化，可用于项目交付和 Agent 回答。</p>
          </div>
        </li>
        <li className="review">
          <span>
            <AlertTriangle size={18} />
          </span>
          <div>
            <code>review_required</code>
            <strong>需要复核</strong>
            <p>继续返回当前已发布版本，但必须说明来源变化尚未完成确认。</p>
          </div>
        </li>
        <li className="draft">
          <span>
            <CircleDashed size={18} />
          </span>
          <div>
            <code>draft</code>
            <strong>存在草稿</strong>
            <p>草稿可以参与审核和差异解释，但不能作为正式知识对外发布。</p>
          </div>
        </li>
      </ol>

      <div className="context-service-model">
        <header>
          <Layers3 size={18} />
          <div>
            <h3>原子查询 + 组合 Context</h3>
            <p>按需查询，也可以一次生成面向具体消费场景的可信知识包。</p>
          </div>
        </header>
        <div>
          <span>Knowledge</span>
          <span>Relation</span>
          <span>Evidence</span>
          <span>Version</span>
          <span>Freshness</span>
          <i>→</i>
          <strong>Context API</strong>
        </div>
      </div>

      <ol className="consumption-principles" aria-label="可信消费设计原则">
        {designPrinciples.map((principle, index) => (
          <li key={principle.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <strong>{principle.title}</strong>
              <p>{principle.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="context-state-evolution">
        <header>
          <Clock3 size={18} />
          <div>
            <h3>同一知识在消费端的可信状态演进</h3>
            <p>消费结果随治理状态联动，而不是重新复制一份静态内容。</p>
          </div>
        </header>
        <div className="context-evolution-steps">
          <article>
            <small>初始发布</small>
            <strong>v1.0 · trusted</strong>
            <p>允许正式使用</p>
          </article>
          <ArrowRight size={15} />
          <article>
            <small>来源变化</small>
            <strong>v1.0 · review_required</strong>
            <p>保留旧版并提示风险</p>
          </article>
          <ArrowRight size={15} />
          <article>
            <small>新版本草稿</small>
            <strong>v1.0 · draft</strong>
            <p>草稿不可正式消费</p>
          </article>
          <ArrowRight size={15} />
          <article>
            <small>审核发布</small>
            <strong>v1.1 · trusted</strong>
            <p>切换当前有效版本</p>
          </article>
        </div>
      </div>
    </section>
  );
}
