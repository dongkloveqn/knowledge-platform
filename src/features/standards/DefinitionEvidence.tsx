import { BookOpenCheck, CircleAlert, CircleCheckBig } from 'lucide-react';
import { DefinitionEvidenceLibrary } from './DefinitionEvidenceLibrary';
import { definitionEvidenceGroups } from './knowledgeStandardData';

export function DefinitionEvidence() {
  return (
    <section
      aria-labelledby="definition-evidence-title"
      className="definition-evidence"
    >
      <header className="standard-section-heading">
        <span>
          <BookOpenCheck size={15} /> 定义证据链
        </span>
        <h2 id="definition-evidence-title">定义依据与推导边界</h2>
        <p>
          这不是从单一标准复制出的定义，而是把知识管理原则、组织知识研究、语义技术规范和企业治理选择组合成可执行规范。
        </p>
      </header>

      <div
        aria-label="定义依据摘要"
        className="definition-evidence-grid"
        role="group"
      >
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
      </div>

      <DefinitionEvidenceLibrary />

      <p className="definition-evidence-boundary">
        <strong>证据边界：</strong>
        行业标准提供原则和表达方法，但没有直接给出跨行业统一的知识资产对象结构、字段清单和评测阈值。因此，这是基于可靠依据形成的企业可执行定义，
        <strong>不是行业统一定义</strong>
        ，仍需通过案例、反例和实际任务持续验证。
      </p>
    </section>
  );
}
