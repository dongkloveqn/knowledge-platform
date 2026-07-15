import { BookOpen, CircleCheck, ShieldCheck } from 'lucide-react';
import { StatusBadge } from '../../components/StatusBadge';

const levels = [
  {
    level: '权威' as const,
    title: '决定知识口径',
    definition:
      '来自该领域正式指定的权威来源，具有明确责任人，经过审核发布且仍在有效期内。',
    usage: '可以作为定义和发布依据。',
    examples: [
      'RB 绩效激励管理办法',
      '区域绩效分指标口径',
      '区域绩效结果逻辑模型',
    ],
  },
  {
    level: '可信' as const,
    title: '验证落地过程',
    definition:
      '来自可靠系统或治理流程，能够追溯和复现，但属于派生结果或辅助证明。',
    usage: '可以支撑和验证，但不能覆盖权威口径。',
    examples: [
      'score 字段映射',
      '绩效得分加工链路',
      '区域绩效分 v1.0 审核发布记录',
    ],
  },
  {
    level: '参考' as const,
    title: '提供发现线索',
    definition:
      '尚未完成审核、来源不明确、已经过期或与权威内容存在未解决冲突的材料。',
    usage: '只能提供线索，不能支撑正式发布。',
    examples: ['未审核文档', '过期截图', '来源不明的口径说明'],
  },
];

const dimensions = [
  '来源权威性',
  'Owner / Reviewer',
  '审核发布状态',
  '有效生效期',
  '可追溯性',
  '冲突状态',
];

export function EvidenceTheoryPanel() {
  return (
    <section
      className="panel evidence-theory"
      aria-labelledby="evidence-theory-title"
    >
      <header className="evidence-theory-heading">
        <span>
          <BookOpen size={17} /> THEORY
        </span>
        <div>
          <h2 id="evidence-theory-title">证据等级判定说明</h2>
          <p>
            <strong>权威</strong>回答“谁有最终解释权”，<strong>可信</strong>
            回答“有什么可验证材料支持它”。
          </p>
        </div>
      </header>

      <div className="evidence-level-grid">
        {levels.map((item) => (
          <article
            className={`evidence-level level-${item.level}`}
            key={item.level}
          >
            <header>
              <StatusBadge status={item.level} />
              <strong>{item.title}</strong>
            </header>
            <p>{item.definition}</p>
            <div className="evidence-usage">
              <CircleCheck size={13} /> {item.usage}
            </div>
            <h3>当前示例</h3>
            <ul>
              {item.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="evidence-rule-row">
        <div>
          <h3>六个判定维度</h3>
          <div className="evidence-dimensions">
            {dimensions.map((dimension) => (
              <span key={dimension}>{dimension}</span>
            ))}
          </div>
        </div>
        <aside>
          <ShieldCheck size={18} />
          <div>
            <strong>动态治理原则</strong>
            <p>
              权威不代表永远正确。来源变化、超过复核周期或出现冲突后，同样会进入待复核状态。
            </p>
          </div>
        </aside>
      </div>

      <blockquote className="evidence-presenter-copy">
        <strong>现场这样说</strong>
        <p>
          平台将证据划分为权威、可信和参考三个等级。权威证据决定知识口径，可信证据负责交叉验证和证明落地过程，参考证据只能提供线索。区域绩效分目前有
          3 项权威证据和 3
          项可信证据，共同回答定义从哪里来、为什么可信、最终落到了哪里。
        </p>
      </blockquote>
    </section>
  );
}
