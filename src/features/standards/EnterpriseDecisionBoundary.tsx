import { Building2, CircleAlert } from 'lucide-react';
import { enterpriseDecisionItems } from './knowledgeStandardData';

export function EnterpriseDecisionBoundary() {
  return (
    <section
      aria-labelledby="enterprise-decision-title"
      className="enterprise-decision-boundary"
    >
      <header>
        <Building2 size={18} />
        <div>
          <small>ENTERPRISE DECISIONS</small>
          <h3 id="enterprise-decision-title">外部依据不能替企业决定什么？</h3>
          <p>
            标准提供原则与表达方法，但以下治理规则必须由企业结合风险、成本和使用场景形成共识。
          </p>
        </div>
      </header>
      <ul>
        {enterpriseDecisionItems.map((item) => (
          <li key={item}>
            <CircleAlert size={15} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
