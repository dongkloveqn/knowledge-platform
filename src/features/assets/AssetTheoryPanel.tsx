import { Boxes, CircleCheckBig, Eye, Network, ShieldCheck } from 'lucide-react';

const governanceQuestions = [
  '什么是知识',
  '是不是同一个对象',
  '谁对它负责',
  '为什么可信',
  '当前是否有效',
  '最终被谁使用',
];

export function AssetTheoryPanel() {
  return (
    <section
      className="panel asset-theory"
      aria-labelledby="asset-theory-title"
    >
      <div className="asset-theory-heading">
        <span>
          <Boxes size={20} />
        </span>
        <div>
          <small>CORE IDEA</small>
          <h2 id="asset-theory-title">知识资产中心核心思想</h2>
          <p>
            它不是文档库、元数据清单或术语目录，而是组织的
            <strong>知识对象注册与治理中心</strong>。
          </p>
        </div>
      </div>

      <div className="asset-not-list">
        <span>不是文档目录</span>
        <span>不是元数据列表</span>
        <span>不是数据资产盘点</span>
        <span>不是单纯搜索页面</span>
      </div>

      <div className="asset-governance-definition">
        <Network size={19} />
        <p>
          平台将分散在业务制度、指标、模型、字段和消费系统中的内容，沉淀为
          <strong>可定义、可负责、可验证、可关联、可复用、可消费</strong>
          的知识对象。
        </p>
      </div>

      <ol className="asset-value-levels" aria-label="知识资产价值层次">
        <li>
          <span>
            <Eye size={18} />
          </span>
          <div>
            <small>LEVEL 01</small>
            <strong>存在</strong>
            <p>平台登记了知识对象，拥有名称、类型、定义和唯一身份。</p>
          </div>
        </li>
        <li>
          <span>
            <ShieldCheck size={18} />
          </span>
          <div>
            <small>LEVEL 02</small>
            <strong>可信</strong>
            <p>具备 Owner、有效证据、审核结论、关系和当前生效版本。</p>
          </div>
        </li>
        <li>
          <span>
            <CircleCheckBig size={18} />
          </span>
          <div>
            <small>LEVEL 03</small>
            <strong>有价值</strong>
            <p>真正被项目、看板、API、搜索或 Agent 复用并产生结果。</p>
          </div>
        </li>
      </ol>

      <div className="asset-level-judgements">
        <strong>存在不等于可信</strong>
        <i>→</i>
        <strong>可信不等于被使用</strong>
        <i>→</i>
        <strong>被使用不一定产生价值</strong>
      </div>

      <div className="asset-governance-questions">
        <header>一个知识资产必须持续回答六个问题</header>
        <div>
          {governanceQuestions.map((question, index) => (
            <span key={question}>
              <small>{String(index + 1).padStart(2, '0')}</small>
              {question}
            </span>
          ))}
        </div>
      </div>

      <blockquote className="asset-theory-conclusion">
        <strong>组织当前形成的可信结论</strong>
        <p>
          知识资产不是“绝对真理”，而是组织在特定时间范围内，基于权威来源、责任人、
          证据与审核流程形成的共同认知，并且能够被持续治理和解释。
        </p>
      </blockquote>
    </section>
  );
}
