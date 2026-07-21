import { CircleHelp } from 'lucide-react';
import type { PageId } from '../../types/navigation';
import { StandardsTopicTabs } from './StandardsTopicTabs';

const openingQuestions = [
  '被记录下来的内容就是知识吗？',
  '业务专家知道的内容都是企业资产吗？',
  'AI 识别出来的内容是否可以直接发布？',
  '正确但没有使用价值的内容，值得长期治理吗？',
];

const reviewPhases = [
  {
    phase: '阶段一',
    title: '提出问题',
    topics: [
      ['01', '问题边界', '#opening-title'],
      ['02', '直觉判断', '#judgment-lab-title'],
    ],
  },
  {
    phase: '阶段二',
    title: '建立定义',
    topics: [
      ['03', '工作定义', '#definition-layers-title'],
      ['04', '定义依据', '#definition-evidence-title'],
    ],
  },
  {
    phase: '阶段三',
    title: '应用与挑战',
    topics: [
      ['05', '对象化案例', '#relational-case-title'],
      ['06', '反向检验', '#challenge-title'],
    ],
  },
  {
    phase: '阶段四',
    title: '验证与共识',
    topics: [
      ['07', '双层评测', '#validity-title'],
      ['08', '初步共识', '#consensus-title'],
    ],
  },
] as const;

type StandardHeroProps = {
  onNavigate: (page: PageId) => void;
};

export function StandardHero({ onNavigate }: StandardHeroProps) {
  return (
    <>
      <header className="standard-page-heading">
        <div>
          <small>KNOWLEDGE ASSET STANDARD</small>
          <h1>什么有资格成为知识资产？</h1>
          <p>
            从行业依据、企业定义到准入评测，建立可讨论、可验证、可迭代的企业知识资产规范。
          </p>
        </div>
        <span className="standard-version">规范草案 v0.1</span>
      </header>

      <StandardsTopicTabs activePage="standards" onNavigate={onNavigate} />

      <nav className="standard-phase-map" aria-label="知识资产标准评审路径">
        <ol>
          {reviewPhases.map((phase) => (
            <li
              aria-label={`${phase.phase}：${phase.title}`}
              className="standard-phase-card"
              key={phase.phase}
            >
              <small>{phase.phase}</small>
              <strong className="standard-phase-title">{phase.title}</strong>
              <ul className="standard-phase-topics">
                {phase.topics.map(([number, label, href]) => (
                  <li key={number}>
                    <a href={href}>
                      <span className="standard-phase-topic-number">
                        {number}
                      </span>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </nav>

      <section
        className="standard-opening"
        aria-labelledby="opening-title"
        id="standard-opening"
      >
        <div className="standard-section-kicker">
          <CircleHelp size={18} /> 01 · 问题边界
        </div>
        <h2 id="opening-title">我们究竟在定义什么？</h2>
        <div className="standard-opening-questions">
          {openingQuestions.map((question) => (
            <p key={question}>{question}</p>
          ))}
        </div>
        <blockquote>
          我们不是定义哲学意义上的全部知识，而是在定义什么内容有资格进入企业知识资产治理体系。
        </blockquote>
      </section>
    </>
  );
}
