import { ChevronDown, MessageSquareWarning } from 'lucide-react';
import { useEffect, useState } from 'react';
import { challengeItems } from './knowledgeStandardData';

const statusClassNames = {
  原则已有依据: 'supported',
  需要企业决策: 'decision',
  当前开放问题: 'unresolved',
} as const;

const statusExplanations = {
  原则已有依据:
    '外部依据能够支持当前定义原则，但具体字段、粒度和执行方式仍需企业决定。',
  需要企业决策:
    '外部依据只能提供方向，企业尚未完成选择前，不能把这一边界写成正式规则。',
  当前开放问题:
    '现有依据与案例仍不足以形成稳定判断，应保留分歧并继续补充反例和验证。',
} as const;

type ChallengeAccordionProps = {
  resetKey: number;
};

export function ChallengeAccordion({ resetKey }: ChallengeAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setOpenId(null);
  }, [resetKey]);

  return (
    <section aria-labelledby="challenge-title" className="challenge-accordion">
      <header className="standard-section-heading">
        <span>
          <MessageSquareWarning size={15} /> 06 · 反向检验
        </span>
        <h2 id="challenge-title">为什么这个定义仍然可能不成立？</h2>
        <p>
          定义经过案例应用后仍需要接受反向检验。每个问题都给出结论状态：原则已有依据、需要企业决策，或仍作为当前开放问题。
        </p>
      </header>

      <div className="challenge-list">
        {challengeItems.map((item, index) => {
          const isOpen = openId === item.id;
          const panelId = `challenge-${item.id}`;

          return (
            <article
              className={`challenge-item${isOpen ? ' is-open' : ''}`}
              key={item.id}
            >
              <button
                aria-label={`${item.question}，结论状态：${item.conclusionStatus}`}
                aria-controls={panelId}
                aria-expanded={isOpen}
                className="challenge-trigger"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                type="button"
              >
                <span className="challenge-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{item.question}</span>
                <small
                  className={`challenge-status challenge-status-${statusClassNames[item.conclusionStatus]}`}
                >
                  {item.conclusionStatus}
                </small>
                <ChevronDown className="challenge-chevron" size={18} />
              </button>

              {isOpen && (
                <section
                  aria-label={`${item.question}依据详情`}
                  className="challenge-detail-grid"
                  id={panelId}
                >
                  <section className="challenge-detail-position">
                    <h4>我们的当前判断</h4>
                    <p>{item.position}</p>
                  </section>
                  <section className="challenge-detail-evidence">
                    <h4>理论或标准依据</h4>
                    <div className="challenge-source-list">
                      {item.evidenceSources.map((source) => (
                        <strong className="challenge-source-chip" key={source}>
                          {source}
                        </strong>
                      ))}
                    </div>
                    <p>{item.evidence}</p>
                  </section>
                  <section className="challenge-detail-example">
                    <h4>RB具体案例</h4>
                    <p>{item.rbExample}</p>
                  </section>
                  <section className="challenge-detail-boundary">
                    <h4>尚待企业决定的边界</h4>
                    <p>{item.openBoundary}</p>
                  </section>
                  <div className="challenge-detail-conclusion">
                    <strong>本题结论</strong>
                    <span>{item.conclusionStatus}</span>
                    <p>{statusExplanations[item.conclusionStatus]}</p>
                  </div>
                </section>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
