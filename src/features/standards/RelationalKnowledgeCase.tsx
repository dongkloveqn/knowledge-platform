import { ArrowDown, CheckCircle2, Network, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { contextSteps } from './knowledgeStandardData';

type RelationalKnowledgeCaseProps = {
  resetKey: number;
};

export function RelationalKnowledgeCase({
  resetKey,
}: RelationalKnowledgeCaseProps) {
  const [visibleCount, setVisibleCount] = useState(1);
  const isComplete = visibleCount === contextSteps.length;

  useEffect(() => {
    setVisibleCount(1);
  }, [resetKey]);

  return (
    <section aria-label="RB关系性案例" className="relational-case">
      <header className="standard-section-heading">
        <span>
          <Network size={15} /> 06 · RB关系性案例
        </span>
        <h2 id="relational-case-title">一句话如何成为可治理的知识资产？</h2>
        <p>
          从一句看似正确的权重描述开始，逐步补齐模型、岗位、时间、来源、版本和行动边界，观察每一步消除了什么误用风险。
        </p>
      </header>

      <div className="relational-case-flow">
        {contextSteps.slice(0, visibleCount).map((step, index) => (
          <div className="relational-step-wrap" key={step.text}>
            {index > 0 && <ArrowDown className="relational-arrow" size={18} />}
            <article
              className={
                index === 0 ? 'relational-step initial' : 'relational-step'
              }
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{step.text}</strong>
                <p>{step.riskSolved}</p>
              </div>
              {index > 0 && <CheckCircle2 size={18} />}
            </article>
          </div>
        ))}
      </div>

      {!isComplete && (
        <button
          className="relational-next-button"
          onClick={() =>
            setVisibleCount((count) => Math.min(count + 1, contextSteps.length))
          }
          type="button"
        >
          <Plus size={16} /> 补充下一项上下文
        </button>
      )}

      {isComplete && (
        <div className="relational-case-conclusion">
          <Network size={22} />
          <p>
            <strong>知识在意义上是关系性的，在治理上需要对象化。</strong>
            知识卡片提供稳定身份，但只有连接情境、证据、关系、版本和消费边界后，它才可能被正确理解和安全使用。
          </p>
        </div>
      )}
    </section>
  );
}
