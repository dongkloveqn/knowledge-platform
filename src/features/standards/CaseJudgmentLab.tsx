import { CircleCheckBig, MessageCircleQuestion } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  type JudgmentCategory,
  judgmentCases,
  judgmentCategories,
} from './knowledgeStandardData';

type CaseJudgmentLabProps = {
  resetKey: number;
};

export function CaseJudgmentLab({ resetKey }: CaseJudgmentLabProps) {
  const [choices, setChoices] = useState<Record<string, JudgmentCategory>>({});
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  useEffect(() => {
    setChoices({});
    setRevealed(new Set());
  }, [resetKey]);

  function choose(caseId: string, category: JudgmentCategory) {
    setChoices((current) => ({ ...current, [caseId]: category }));
  }

  function reveal(caseId: string) {
    setRevealed((current) => new Set(current).add(caseId));
  }

  return (
    <section className="judgment-lab" aria-labelledby="judgment-lab-title">
      <header className="standard-section-heading">
        <span>
          <MessageCircleQuestion size={20} /> 02 · 先做判断
        </span>
        <h2 id="judgment-lab-title">
          你认为，哪些内容有资格进入知识资产治理体系？
        </h2>
        <p>
          先按你的直觉完成分类，再查看平台建议。这里不是考试，而是先用判断差异暴露我们需要共同定义的准入边界。
        </p>
      </header>

      <div className="judgment-grid">
        {judgmentCases.map((item, index) => (
          <article
            aria-label={item.title}
            className="judgment-card"
            key={item.id}
          >
            <header>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
            </header>
            <p>{item.description}</p>
            <fieldset className="judgment-choices">
              <legend>{item.title}分类选择</legend>
              {judgmentCategories.map((category) => (
                <button
                  aria-pressed={choices[item.id] === category}
                  key={category}
                  onClick={() => choose(item.id, category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </fieldset>
            <button
              className="judgment-reveal"
              disabled={!choices[item.id]}
              onClick={() => reveal(item.id)}
              type="button"
            >
              查看平台判断
            </button>
            {revealed.has(item.id) ? (
              <div className="judgment-recommendation">
                <strong>
                  <CircleCheckBig size={17} />
                  平台建议：{item.recommendation}
                </strong>
                <p>{item.reason}</p>
                <small>你的选择：{choices[item.id]}</small>
              </div>
            ) : null}
          </article>
        ))}
      </div>

      <p className="judgment-boundary-note">
        以上是当前工作定义下的平台建议，不是行业唯一答案。第二阶段讨论复合知识资产时，部分分类仍可以调整。
      </p>
    </section>
  );
}
