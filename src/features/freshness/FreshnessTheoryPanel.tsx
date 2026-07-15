import {
  ArrowRight,
  Clock3,
  GitBranch,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react';

const governanceSteps = [
  '来源变化',
  '标记待复核',
  'Owner 判断影响',
  '生成新版本',
  'Reviewer 审核发布',
  '保留历史版本',
];

export function FreshnessTheoryPanel() {
  return (
    <section
      className="panel freshness-theory"
      aria-labelledby="freshness-theory-title"
    >
      <div className="freshness-theory-heading">
        <span>
          <Lightbulb size={19} />
        </span>
        <div>
          <small>CORE IDEA</small>
          <h2 id="freshness-theory-title">保鲜与版本核心思想</h2>
          <p>
            平台不仅要说明知识“从哪里来”，还要回答知识
            <strong>“在什么时间有效”</strong>。
          </p>
        </div>
      </div>

      <div className="traceability-comparison">
        <article>
          <span className="traceability-icon horizontal">
            <GitBranch size={18} />
          </span>
          <div>
            <strong>关系与证据是横向追溯</strong>
            <p>解释知识从哪里来、关联哪些对象、影响哪些看板与 API。</p>
            <small>关键词：来源 · 证据 · 关系 · 影响范围</small>
          </div>
        </article>
        <article>
          <span className="traceability-icon vertical">
            <Clock3 size={18} />
          </span>
          <div>
            <strong>保鲜与版本是纵向追溯</strong>
            <p>解释知识如何变化，以及任意时间点应采用哪个有效口径。</p>
            <small>关键词：变更 · 复核 · 版本 · 生效时间</small>
          </div>
        </article>
      </div>

      <div className="governance-loop">
        <header>
          <ShieldCheck size={17} />
          <div>
            <strong>知识变更治理闭环</strong>
            <small>变化是复核信号，不是直接覆盖指令</small>
          </div>
        </header>
        <div className="governance-steps">
          {governanceSteps.map((step, index) => (
            <div key={step}>
              <span>{step}</span>
              {index < governanceSteps.length - 1 ? (
                <ArrowRight size={14} />
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="freshness-principles">
        <div>
          <span>01</span>
          <p>
            <strong>发布不等于永远正确</strong>
            <br />
            已发布知识仍要持续监听来源、证据和字段的变化。
          </p>
        </div>
        <div>
          <span>02</span>
          <p>
            <strong>来源变化不直接覆盖知识</strong>
            <br />
            平台先降低健康度、创建复核任务，避免错误变化直接影响消费端。
          </p>
        </div>
        <div>
          <span>03</span>
          <p>
            <strong>先复核，再决定是否生成新版本</strong>
            <br />
            无实际影响则关闭任务；确认影响定义、公式或映射后才创建版本。
          </p>
        </div>
        <div>
          <span>04</span>
          <p>
            <strong>完整生效区间</strong>
            <br />
            新版本发布后不删除旧版本，明确每一版的开始与结束时间。
          </p>
        </div>
      </div>

      <blockquote className="freshness-talk-track">
        <strong>现场这样说</strong>
        <p>
          “关系与证据解决知识在空间上的追溯，保鲜与版本解决知识在时间上的追溯。
          来源变化后，平台不会直接覆盖当前知识，而是先触发复核；确认有影响后再生成新版本、审核发布，
          同时保留旧版本及其完整生效区间。因此，任何历史时间点都能解释当时使用的是哪一个有效口径。”
        </p>
      </blockquote>
    </section>
  );
}
