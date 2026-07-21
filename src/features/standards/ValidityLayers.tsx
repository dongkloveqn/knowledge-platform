import { CircleHelp, FlaskConical, ShieldCheck, ShieldX } from 'lucide-react';
import {
  definitionEvaluationCases,
  definitionEvaluationMetrics,
  validityLayers,
  validityQuestions,
} from './knowledgeStandardData';

export function ValidityLayers() {
  return (
    <section aria-labelledby="validity-title" className="validity-layers">
      <header className="standard-section-heading">
        <span>
          <FlaskConical size={15} /> 07 · 双层有效性评测
        </span>
        <h2 id="validity-title">如何证明定义有效，也证明资产可用？</h2>
        <p>
          先用评测集检验这套定义能否稳定区分知识资产，再用五层评测检验某一条资产是否值得在当前情境中使用。
        </p>
      </header>

      <section
        aria-labelledby="definition-evaluation-title"
        className="definition-evaluation"
      >
        <header>
          <small>07A · DEFINITION EVALUATION</small>
          <h3
            className="validity-subsection-title"
            id="definition-evaluation-title"
          >
            用正例、反例和边界例检验定义
          </h3>
          <p>
            评测的不是大家是否背得出定义，而是不同角色使用它时，能否得到相对稳定、可解释的判断。
          </p>
        </header>
        <div className="definition-evaluation-grid">
          {definitionEvaluationCases.map((item) => (
            <article key={item.type}>
              <span className="definition-evaluation-type">{item.type}</span>
              <strong>{item.example}</strong>
              <p>{item.expected}</p>
            </article>
          ))}
        </div>
        <div className="definition-evaluation-metrics">
          <strong>建议观察，而不是现在拍脑袋确定阈值</strong>
          <div>
            {definitionEvaluationMetrics.map((metric) => (
              <span key={metric}>{metric}</span>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="asset-validity-title"
        className="asset-validity-evaluation"
      >
        <header>
          <small>07B · ASSET EVALUATION</small>
          <h3 className="validity-subsection-title" id="asset-validity-title">
            用五层评测检验单条知识资产
          </h3>
          <p>
            定义能够识别对象，不代表对象已经正确、可用；五个层次回答的是不同问题。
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
      </section>

      <p className="validity-conclusion">
        <strong>核心结论：</strong>
        有效不是永久标签，而是在规定情境、版本、证据和时间范围内，通过约定评测得到的暂时结论。
      </p>
    </section>
  );
}
