import { ArrowRight, CheckCheck, MessagesSquare } from 'lucide-react';
import { consensusNow, nextStageTopics } from './knowledgeStandardData';

export function ConsensusBoard() {
  return (
    <section aria-labelledby="consensus-title" className="consensus-board">
      <header className="standard-section-heading">
        <span>
          <MessagesSquare size={15} /> 08 · 形成共识与下一步
        </span>
        <h2 id="consensus-title">这次讨论需要形成什么结果？</h2>
        <p>
          本轮只收敛定义与评测原则，不把粒度、分类协议和具体阈值混在同一次会议里解决。
        </p>
      </header>

      <div className="consensus-grid">
        <article className="consensus-card consensus-current">
          <header>
            <CheckCheck size={19} />
            <h3>建议本轮形成共识</h3>
          </header>
          <ul>
            {consensusNow.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="consensus-card consensus-next">
          <header>
            <ArrowRight size={19} />
            <h3>明确留到下一阶段</h3>
          </header>
          <ul>
            {nextStageTopics.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            <strong>下一议题：</strong>知识资产的合理粒度与分类准入
          </p>
        </article>
      </div>
    </section>
  );
}
