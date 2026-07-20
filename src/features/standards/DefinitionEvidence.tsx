import { BookOpenCheck, CircleAlert, CircleCheckBig } from 'lucide-react';
import { DefinitionEvidenceLibrary } from './DefinitionEvidenceLibrary';
import { EnterpriseDecisionBoundary } from './EnterpriseDecisionBoundary';
import { definitionEvidenceGroups } from './knowledgeStandardData';

export function DefinitionEvidence() {
  return (
    <section
      aria-labelledby="definition-evidence-title"
      className="definition-evidence"
    >
      <header className="standard-section-heading">
        <span>
          <BookOpenCheck size={15} /> 04 · 论证定义
        </span>
        <h2 id="definition-evidence-title">
          这个定义从哪里来，推导到哪里为止？
        </h2>
        <p>
          没有单一行业标准直接定义企业知识资产。这是基于外部可靠依据形成的企业综合定义，最终准入规则仍需企业自行制定并通过实际任务验证。
        </p>
      </header>

      <section aria-label="定义依据摘要" className="definition-evidence-grid">
        {definitionEvidenceGroups.map((group) => (
          <article className="definition-evidence-card" key={group.id}>
            <header>
              <small>{group.category}</small>
              <h3>{group.title}</h3>
            </header>
            <div className="definition-evidence-sources">
              {group.sources.map((source) => (
                <strong key={source}>{source}</strong>
              ))}
            </div>
            <div className="definition-evidence-support">
              <h4>
                <CircleCheckBig size={15} /> 支持什么
              </h4>
              <p>{group.supports}</p>
            </div>
            <div className="definition-evidence-limit">
              <h4>
                <CircleAlert size={15} /> 不能证明什么
              </h4>
              <p>{group.limitation}</p>
            </div>
          </article>
        ))}
      </section>

      <DefinitionEvidenceLibrary />

      <EnterpriseDecisionBoundary />

      <p className="definition-evidence-boundary">
        <strong>证据边界：</strong>
        行业标准提供原则和表达方法，但没有直接给出跨行业统一的知识资产对象结构、字段清单和评测阈值。因此，这是基于可靠依据形成的企业可执行定义，
        <strong>不是行业统一定义</strong>
        ，仍需通过案例、反例和实际任务持续验证。
      </p>
    </section>
  );
}
