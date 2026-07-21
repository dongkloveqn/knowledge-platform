import { ArrowRight, Layers3, ShieldCheck } from 'lucide-react';

const admissionStages = [
  {
    title: '来源材料',
    body: '提供事实、制度或经验线索，但尚未形成独立、可治理的业务主张。',
  },
  {
    title: '候选知识',
    body: '已经形成业务含义或判断，但证据、边界、责任和验证仍待补齐。',
  },
  {
    title: '正式知识资产',
    body: '完成审核发布，具备稳定身份、依据、边界、Owner、版本和生命周期。',
  },
] as const;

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

      <section className="admission-funnel" aria-labelledby="admission-title">
        <header>
          <small>QUALIFICATION PATH</small>
          <h3 id="admission-title">
            内容如何进入正式资产，消费资格如何独立判断？
          </h3>
          <p>资产成熟度和消费授权是两个维度，不能画成同一条等级链。</p>
        </header>
        <div className="admission-funnel-flow">
          {admissionStages.map((stage, index) => (
            <div className="admission-stage-wrap" key={stage.title}>
              {index > 0 ? <ArrowRight size={18} /> : null}
              <article>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{stage.title}</strong>
                <p>{stage.body}</p>
              </article>
            </div>
          ))}
        </div>
        <aside className="consumption-gate-card">
          <div>
            <small>INDEPENDENT DECISION</small>
            <strong>消费资格 · 不是更高的资产等级</strong>
          </div>
          <p>
            正式知识资产发布后，还要根据消费主体、任务目的、使用版本、数据权限和风险等级，分别判断人、系统或
            Agent 能否使用。
          </p>
        </aside>
        <p className="admission-funnel-boundary">
          <strong>特别注意：</strong>
          正式发布不等于所有人都有权消费；允许查询不等于允许建议，允许建议也不等于允许自动执行。
        </p>
      </section>

      <div className="definition-conclusion">
        <ArrowRight size={18} />
        <p>
          <strong>核心结论：</strong>
          知识可能客观存在，但只有满足治理准入条件，才可以作为正式知识资产发布；是否允许特定主体消费或执行，必须另行判断。
        </p>
        <ShieldCheck size={20} />
      </div>
    </section>
  );
}
