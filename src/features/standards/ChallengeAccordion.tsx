import { ChevronDown, MessageSquareWarning } from 'lucide-react';
import { useEffect, useState } from 'react';
import { challengeItems } from './knowledgeStandardData';

type ChallengeAccordionProps = {
  resetKey: number;
};

export function ChallengeAccordion({ resetKey }: ChallengeAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setOpenId(null);
  }, [resetKey]);

  return (
    <section className="challenge-accordion">
      <header className="standard-section-heading">
        <span>
          <MessageSquareWarning size={15} /> 04 · 主动质疑
        </span>
        <h2>为什么这个定义可能不成立？</h2>
        <p>
          不急着接受定义。逐个打开反对意见，看清哪些有外部依据，哪些仍需要企业自己做决策。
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
                aria-label={item.question}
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
                </section>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
