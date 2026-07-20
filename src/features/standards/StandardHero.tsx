import { CircleHelp } from 'lucide-react';

const openingQuestions = [
  '被记录下来的内容就是知识吗？',
  '业务专家知道的内容都是企业资产吗？',
  'AI 识别出来的内容是否可以直接发布？',
  '正确但没有使用价值的内容，值得长期治理吗？',
];

export function StandardHero() {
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

      <nav className="standard-topic-tabs" aria-label="知识资产标准主题">
        <span className="active">定义与论证</span>
        <span>
          粒度与分类准入 <em>下一阶段</em>
        </span>
      </nav>

      <section className="standard-opening" aria-labelledby="opening-title">
        <div className="standard-section-kicker">
          <CircleHelp size={18} /> 先不要急着接受定义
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
