import { ChevronDown, ExternalLink, LibraryBig } from 'lucide-react';
import { useState } from 'react';
import {
  type DefinitionSourceKind,
  definitionSourceGroups,
} from './knowledgeStandardData';

const firstSourceId = definitionSourceGroups[0]?.sources[0]?.id;

const kindClassNames: Record<DefinitionSourceKind, string> = {
  直接行业依据: 'kind-direct',
  组合性依据: 'kind-combined',
  治理参考: 'kind-guidance',
};

const allSourceIds = definitionSourceGroups.flatMap((group) =>
  group.sources.map((source) => source.id),
);

export function DefinitionEvidenceLibrary() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(firstSourceId ? [firstSourceId] : []),
  );
  const allExpanded = expandedIds.size === allSourceIds.length;

  const toggleSource = (sourceId: string) => {
    setExpandedIds((current) => {
      const next = new Set(current);
      if (next.has(sourceId)) {
        next.delete(sourceId);
      } else {
        next.add(sourceId);
      }
      return next;
    });
  };

  const toggleAll = () => {
    setExpandedIds(allExpanded ? new Set() : new Set(allSourceIds));
  };

  return (
    <section
      aria-labelledby="definition-source-library-title"
      className="definition-source-library"
    >
      <header className="definition-source-library-heading">
        <div>
          <span>
            <LibraryBig size={16} /> EVIDENCE LIBRARY
          </span>
          <h3 id="definition-source-library-title">权威依据资料库</h3>
          <p>
            外部依据负责提供原则、理论和表达方法；企业内部规范负责完成最终取舍。
          </p>
        </div>
        <button onClick={toggleAll} type="button">
          {allExpanded ? '收起全部依据' : '展开全部依据'}
        </button>
      </header>

      <div className="definition-source-groups">
        {definitionSourceGroups.map((group, groupIndex) => (
          <section className="definition-source-group" key={group.id}>
            <header>
              <span>{String(groupIndex + 1).padStart(2, '0')}</span>
              <div>
                <h4>{group.title}</h4>
                <p>{group.question}</p>
              </div>
            </header>
            <div className="definition-source-list">
              {group.sources.map((source) => {
                const expanded = expandedIds.has(source.id);
                const panelId = `definition-source-${source.id}`;

                return (
                  <article className="definition-source-item" key={source.id}>
                    <button
                      aria-controls={panelId}
                      aria-expanded={expanded}
                      className="definition-source-trigger"
                      onClick={() => toggleSource(source.id)}
                      type="button"
                    >
                      <span>
                        <strong>{source.name}</strong>
                        <small>
                          {source.publisher} · {source.publication}
                        </small>
                      </span>
                      <span
                        className={`definition-source-kind ${kindClassNames[source.kind]}`}
                      >
                        {source.kind}
                      </span>
                      <ChevronDown size={18} />
                    </button>

                    {expanded ? (
                      <div
                        aria-label={`${source.name} 依据详情`}
                        className="definition-source-detail"
                        id={panelId}
                        role="region"
                      >
                        <p className="definition-source-status">
                          <strong>当前状态</strong>
                          {source.status}
                        </p>
                        <blockquote>
                          <strong>公开原文</strong>
                          <span lang="en">{source.originalWording}</span>
                        </blockquote>
                        <div className="definition-source-meaning">
                          <p>
                            <strong>中文解释</strong>
                            {source.interpretation}
                          </p>
                          <p>
                            <strong>对定义的指导</strong>
                            {source.guidance}
                          </p>
                          <p className="supports">
                            <strong>支持什么</strong>
                            {source.supports}
                          </p>
                          <p className="limitation">
                            <strong>不能证明什么</strong>
                            {source.limitation}
                          </p>
                        </div>
                        {source.caution ? (
                          <p className="definition-source-caution">
                            {source.caution}
                          </p>
                        ) : null}
                        <a
                          aria-label={`${source.linkLabel} ${source.name}`}
                          href={source.url}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {source.linkLabel}
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
