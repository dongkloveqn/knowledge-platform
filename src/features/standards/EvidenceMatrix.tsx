import { ExternalLink, LibraryBig } from 'lucide-react';
import { evidenceGroups } from './knowledgeStandardData';

export function EvidenceMatrix() {
  return (
    <section
      aria-labelledby="evidence-matrix-title"
      className="evidence-matrix"
    >
      <header className="standard-section-heading">
        <span>
          <LibraryBig size={15} /> 05 · 依据分层
        </span>
        <h2 id="evidence-matrix-title">依据分层与正式引用</h2>
        <p>
          同样是“有依据”，证明力度并不相同：标准可以直接支持原则，多个来源可以形成组合推导，而具体治理规则仍要由企业决定。
        </p>
      </header>

      <div className="evidence-matrix-grid">
        {evidenceGroups.map((group) => (
          <article
            className={`evidence-group evidence-group-${group.id}`}
            key={group.id}
          >
            <header>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </header>
            <ul>
              {group.items.map((item) => (
                <li key={`${item.sourceName ?? group.id}-${item.claim}`}>
                  {item.sourceName && item.url && (
                    <a href={item.url} rel="noreferrer" target="_blank">
                      {item.sourceName} <ExternalLink size={13} />
                    </a>
                  )}
                  <span>{item.claim}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="evidence-matrix-declaration">
        <strong>引用结论：</strong>
        这不是行业颁布的唯一知识资产定义，而是企业基于行业原则建立的可执行定义。
      </p>
    </section>
  );
}
