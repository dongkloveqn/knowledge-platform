import {
  ArrowRight,
  BookOpenCheck,
  FileText,
  GitBranch,
  RefreshCcw,
  Route,
  ShieldCheck,
} from 'lucide-react';

const contributions = [
  {
    source: 'RB 绩效激励方案',
    kind: '项目文档',
    access: '文档关联',
    material: '业务背景、激励规则',
    outputs: ['candidate', 'evidence'],
    icon: FileText,
  },
  {
    source: 'BA 业务架构',
    kind: '专业来源',
    access: '系统对接',
    material: '区总、区域、门店关系',
    outputs: ['relation', 'evidence'],
    icon: GitBranch,
  },
  {
    source: '指标管理',
    kind: '系统来源',
    access: '系统对接',
    material: '指标定义、公式、Owner',
    outputs: ['candidate', 'evidence'],
    icon: BookOpenCheck,
  },
  {
    source: '元数据中心',
    kind: '系统来源',
    access: '系统对接',
    material: 'score 字段映射',
    outputs: ['relation', 'evidence'],
    icon: Route,
  },
] as const;

const governanceTasks = [
  '定义确认',
  'Owner 确认',
  '多来源冲突处理',
  '证据等级判定',
  '发布审核',
] as const;

export function SourceCasePanel() {
  return (
    <section className="panel source-case" aria-labelledby="source-case-title">
      <header className="source-case-heading">
        <span>
          <Route size={20} />
        </span>
        <div>
          <small>END-TO-END EXAMPLE</small>
          <h2 id="source-case-title">区域绩效分多来源接入案例</h2>
          <p>
            用同一个知识对象说明材料如何进入平台、如何汇聚，以及什么时候才会产生治理任务。
          </p>
        </div>
      </header>

      <blockquote className="source-concept-equation">
        <strong>来源 ≠ 接入方式 ≠ 标准输出 ≠ 治理任务</strong>
        <p>
          项目文档是来源，文档关联是接入方式，候选知识是标准输出，定义确认才是治理任务。
        </p>
      </blockquote>

      <ol className="source-contribution-grid" aria-label="区域绩效分来源贡献">
        {contributions.map((item, index) => {
          const Icon = item.icon;
          return (
            <li key={item.source}>
              <header>
                <span>
                  <Icon size={18} />
                </span>
                <div>
                  <small>{item.kind}</small>
                  <h3>{item.source}</h3>
                </div>
              </header>
              <dl>
                <div>
                  <dt>接入方式</dt>
                  <dd>{item.access}</dd>
                </div>
                <div>
                  <dt>提供材料</dt>
                  <dd>{item.material}</dd>
                </div>
              </dl>
              <footer>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  {item.outputs.map((output) => (
                    <code key={output}>{output}</code>
                  ))}
                </div>
              </footer>
            </li>
          );
        })}
      </ol>

      <div className="source-case-aggregation">
        <div>
          <small>统一知识身份</small>
          <code>kb.rb.performance.region-score</code>
          <strong>区域绩效分</strong>
        </div>
        <ArrowRight size={20} />
        <section>
          <header>
            <ShieldCheck size={17} />
            <strong>进入治理流程，而不是直接发布</strong>
          </header>
          <ol aria-label="来源接入后的治理任务">
            {governanceTasks.map((task, index) => (
              <li key={task}>
                <span>{index + 1}</span>
                {task}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="source-change-example">
        <header>
          <RefreshCcw size={18} />
          <div>
            <h3>后续变化如何进入保鲜流程</h3>
            <p>指标管理修改权重后，来源接入中心报告变化，但不覆盖 v1.0。</p>
          </div>
        </header>
        <div>
          <span>指标公式变更</span>
          <i>→</i>
          <code>change_event</code>
          <i>→</i>
          <span>知识进入待复核</span>
          <i>→</i>
          <span>健康度下降</span>
          <i>→</i>
          <strong>生成并发布 v1.1</strong>
        </div>
      </section>
    </section>
  );
}
