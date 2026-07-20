import { ArrowRight, Layers3, ShieldCheck } from 'lucide-react';

export function DefinitionLayers() {
  return (
    <section
      aria-labelledby="definition-layers-title"
      className="definition-layers"
    >
      <header className="standard-section-heading">
        <span>
          <Layers3 size={15} /> 03 · 给出定义
        </span>
        <h2 id="definition-layers-title">
          知识资产是什么，以及凭什么正式发布？
        </h2>
        <p>
          带着前面案例可能产生的分歧，先判断一项内容是否具有知识资产属性，再判断它是否已经满足正式治理准入条件。
        </p>
      </header>

      <div className="definition-grid">
        <article className="definition-card definition-card-core">
          <small>核心定义 · 判断“是什么”</small>
          <h3>知识资产是什么？</h3>
          <p>
            企业知识资产，是组织在特定业务情境中形成、获得或认可，能够支持可共享、可协调的理解、判断、决策或行动，并因具有
            <strong>潜在或实际业务价值</strong>
            而被识别、复用和治理的组织知识单元。
          </p>
        </article>

        <article className="definition-card definition-card-admission">
          <small>治理准入 · 判断“能否正式发布”</small>
          <h3>凭什么正式发布？</h3>
          <p>
            一项组织知识要成为可正式发布和消费的知识资产，应具有
            <strong>可说明、可追溯的依据</strong>
            ，明确的适用边界与责任主体，并纳入关系、版本和生命周期治理，能够通过实际任务持续检验其清晰性、正确性和可用性。
          </p>
        </article>
      </div>

      <div className="definition-conclusion">
        <ArrowRight size={18} />
        <p>
          <strong>核心结论：</strong>
          知识可能客观存在，但只有满足治理准入条件，才可以作为正式知识资产发布和消费。
        </p>
        <ShieldCheck size={20} />
      </div>
    </section>
  );
}
