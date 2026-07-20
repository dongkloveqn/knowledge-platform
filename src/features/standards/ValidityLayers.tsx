import { CircleHelp, FlaskConical, ShieldCheck, ShieldX } from 'lucide-react';
import { validityLayers, validityQuestions } from './knowledgeStandardData';

export function ValidityLayers() {
  return (
    <section aria-labelledby="validity-title" className="validity-layers">
      <header className="standard-section-heading">
        <span>
          <FlaskConical size={15} /> 07 · 验证定义有效性
        </span>
        <h2 id="validity-title">如何证明定义清晰、正确并且可用？</h2>
        <p>
          “符合定义”不是一次检查。不同评测回答不同问题，任何单层通过都不能替代其他层次。
        </p>
      </header>

      <div className="validity-questions">
        {validityQuestions.map((question) => (
          <p key={question}>
            <CircleHelp size={16} /> {question}
          </p>
        ))}
      </div>

      <ol aria-label="知识资产五层有效性" className="validity-list">
        {validityLayers.map((layer, index) => (
          <li key={layer.title}>
            <span className="validity-index">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3>{layer.title}</h3>
            <div className="validity-proves">
              <strong>
                <ShieldCheck size={15} /> 能够证明
              </strong>
              <p>{layer.proves}</p>
            </div>
            <div className="validity-does-not-prove">
              <strong>
                <ShieldX size={15} /> 不能证明
              </strong>
              <p>{layer.doesNotProve}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="validity-conclusion">
        <strong>核心结论：</strong>
        有效不是永久标签，而是在规定情境、版本、证据和时间范围内，通过约定评测得到的暂时结论。
      </p>
    </section>
  );
}
