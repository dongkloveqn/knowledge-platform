# Definition Evidence Library Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在“定义依据与推导边界”中增加可核验、可展开的权威依据资料库，说明每项来源对企业知识资产定义的支撑范围和证明边界。

**Architecture:** 保留现有 `DefinitionEvidence` 三张摘要卡，将详细来源数据放在 `knowledgeStandardData.ts`，新增独立的 `DefinitionEvidenceLibrary` 负责分组、展开状态和安全外链。页面只使用本地 mock 数据，不在运行时请求外部服务；详细资料库嵌入现有定义证据 region，以保持叙事连续。

**Tech Stack:** React、TypeScript、Vitest、Testing Library、lucide-react、项目现有 CSS tokens。

## Global Constraints

- 当前不存在跨行业统一的“企业知识资产”定义；页面必须将本定义标注为有外部依据的企业综合定义。
- 资料库分为“知识、情境与行动”“资产化与管理体系”“概念与机器表达”“追溯、校验与复用”四组。
- 每条依据必须展示名称、机构、年份/状态、公开原文短句、中文解释、定义指导、支持范围、不能证明的范围、依据性质和原文链接。
- ISO 30401:2018 是当前 Published 版本但正在修订；ISO 55000 使用 2024 第二版；ISO 1087:2019 于 2025 年复审确认继续有效。
- ISO 9001 Auditing Practices Group 材料必须注明不是 ISO 9001 正文且未经 ISO、ISO/TC 176 或 IAF 正式背书。
- FAIR 必须注明是指导原则，不是企业知识资产标准。
- SHACL 使用稳定的 2017 W3C Recommendation，不把 SHACL 1.2 草案表述为现行正式标准。
- 默认仅展开第一条依据；支持逐条展开、“展开全部”和“收起全部”。
- 外链使用 `target="_blank"` 和 `rel="noreferrer"`；交互按钮提供 `aria-expanded` 与 `aria-controls`。
- 不增加新依赖，不修改左侧导航字号和宽度。

---

### Task 1: 权威依据结构化数据

**Files:**
- Modify: `src/features/standards/knowledgeStandardData.ts`
- Test: `src/features/standards/KnowledgeStandardsPage.test.tsx`

**Interfaces:**
- Produces: `DefinitionSourceKind`, `DefinitionSource`, `DefinitionSourceGroup`, `definitionSourceGroups: DefinitionSourceGroup[]`。
- `DefinitionEvidenceLibrary` 将直接消费 `definitionSourceGroups`，不自行维护文案。

- [ ] **Step 1: Write the failing source inventory test**

在 `KnowledgeStandardsPage.test.tsx` 中导入 `definitionSourceGroups` 并增加：

```tsx
import { definitionSourceGroups } from './knowledgeStandardData';

it('keeps a complete and versioned definition source inventory', () => {
  expect(definitionSourceGroups).toHaveLength(4);
  expect(definitionSourceGroups.flatMap((group) => group.sources)).toHaveLength(14);
  expect(
    definitionSourceGroups.flatMap((group) => group.sources).map((source) => source.name),
  ).toEqual(
    expect.arrayContaining([
      'ISO/TC 260 知识管理工作组公开说明',
      'ISO 30401:2018',
      'ISO 55000:2024',
      'ISO 1087:2019',
      'SKOS Reference',
      'RDF 1.1 Concepts',
      'OWL 2 Overview',
      'PROV-DM / PROV-O',
      'SHACL',
      'FAIR Guiding Principles',
    ]),
  );
});
```

- [ ] **Step 2: Run the focused test and verify failure**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: FAIL because `definitionSourceGroups` is not exported.

- [ ] **Step 3: Add the exact data contracts and source inventory**

在 `knowledgeStandardData.ts` 中增加：

```ts
export type DefinitionSourceKind =
  | '直接行业依据'
  | '组合性依据'
  | '治理参考';

export type DefinitionSource = {
  id: string;
  name: string;
  publisher: string;
  publication: string;
  status: string;
  kind: DefinitionSourceKind;
  originalWording: string;
  interpretation: string;
  guidance: string;
  supports: string;
  limitation: string;
  url: string;
  linkLabel: '查看官方原文' | '查看论文 DOI';
  caution?: string;
};

export type DefinitionSourceGroup = {
  id: string;
  title: string;
  question: string;
  sources: DefinitionSource[];
};
```

`definitionSourceGroups` 按以下清单写入完整本地数据；每条均填写上述所有字段：

| 分组 | 来源 | 发布/状态 | 依据性质 | URL |
| --- | --- | --- | --- | --- |
| 知识、情境与行动 | ISO/TC 260 知识管理工作组公开说明 | Revision project public note / 修订中公开说明 | 直接行业依据 | `https://committee.iso.org/sites/tc260/home/projects.html` |
| 知识、情境与行动 | Tsoukas & Vladimirou — What is Organizational Knowledge? | 2001 / peer-reviewed | 组合性依据 | `https://doi.org/10.1111/1467-6486.00268` |
| 知识、情境与行动 | Nonaka — A Dynamic Theory of Organizational Knowledge Creation | 1994 / peer-reviewed | 组合性依据 | `https://doi.org/10.1287/orsc.5.1.14` |
| 知识、情境与行动 | Cook & Brown — Bridging Epistemologies | 1999 / peer-reviewed | 组合性依据 | `https://doi.org/10.1287/orsc.10.4.381` |
| 资产化与管理体系 | ISO 30401:2018 | Edition 1 / Published，修订项目进行中 | 直接行业依据 | `https://www.iso.org/standard/68683.html` |
| 资产化与管理体系 | ISO 55000:2024 | Edition 2 / Published | 直接行业依据 | `https://www.iso.org/standard/83053.html` |
| 资产化与管理体系 | ISO 9001 APG — Guidance on Organizational Knowledge | Edition 1, 2016 / educational guidance | 治理参考 | `https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-OrganizationalKnowledge2015.pdf` |
| 概念与机器表达 | ISO 1087:2019 | Edition 2 / 2025 confirmed current | 直接行业依据 | `https://www.iso.org/standard/62330.html` |
| 概念与机器表达 | SKOS Reference | W3C Recommendation / 2009 | 直接行业依据 | `https://www.w3.org/TR/skos-reference/` |
| 概念与机器表达 | RDF 1.1 Concepts | W3C Recommendation / 2014 | 直接行业依据 | `https://www.w3.org/TR/rdf11-concepts/` |
| 概念与机器表达 | OWL 2 Overview | W3C Recommendation / 2012 | 直接行业依据 | `https://www.w3.org/TR/owl2-overview/` |
| 追溯、校验与复用 | PROV-DM / PROV-O | W3C Recommendations / 2013 | 直接行业依据 | `https://www.w3.org/TR/prov-dm/` |
| 追溯、校验与复用 | SHACL | W3C Recommendation / 2017 | 直接行业依据 | `https://www.w3.org/TR/shacl/` |
| 追溯、校验与复用 | FAIR Guiding Principles | 2016 / peer-reviewed principles | 治理参考 | `https://doi.org/10.1038/sdata.2016.18` |

原文短句只使用官方页面或论文摘要中的一条短句，并控制为短引用。中文字段使用设计规格中的已核验结论。`ISO 9001 APG` 的 `caution` 必须写明“教育与沟通材料，不是 ISO 9001 正文，且未经 ISO、ISO/TC 176 或 IAF 正式背书”；`FAIR` 的 `caution` 必须写明“指导原则，不是企业知识资产标准”；`SHACL` 的 `caution` 必须写明“采用 2017 Recommendation，未将 SHACL 1.2 草案作为正式标准”。

- [ ] **Step 4: Run the focused test and verify pass**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: PASS for the inventory test and all existing page tests.

- [ ] **Step 5: Commit the source inventory**

```bash
git add src/features/standards/knowledgeStandardData.ts src/features/standards/KnowledgeStandardsPage.test.tsx
git commit -m "feat: add definition source inventory"
```

### Task 2: 可展开依据资料库组件

**Files:**
- Create: `src/features/standards/DefinitionEvidenceLibrary.tsx`
- Modify: `src/features/standards/DefinitionEvidence.tsx`
- Test: `src/features/standards/KnowledgeStandardsPage.test.tsx`

**Interfaces:**
- Consumes: `definitionSourceGroups: DefinitionSourceGroup[]` from Task 1。
- Produces: `DefinitionEvidenceLibrary(): JSX.Element`；由 `DefinitionEvidence` 在摘要卡和证据边界之间渲染。

- [ ] **Step 1: Write failing rendering and interaction tests**

增加两个测试：

```tsx
it('presents four groups of detailed definition evidence with source links', () => {
  render(<KnowledgeStandardsPage />);
  const library = screen.getByRole('region', { name: '权威依据资料库' });

  expect(within(library).getByText('知识、情境与行动')).toBeInTheDocument();
  expect(within(library).getByText('资产化与管理体系')).toBeInTheDocument();
  expect(within(library).getByText('概念与机器表达')).toBeInTheDocument();
  expect(within(library).getByText('追溯、校验与复用')).toBeInTheDocument();

  const iso30401 = within(library).getByRole('button', { name: /ISO 30401:2018/ });
  expect(iso30401).toHaveAttribute('aria-expanded', 'false');
  expect(
    within(library).getByRole('link', { name: '查看官方原文 ISO/TC 260 知识管理工作组公开说明' }),
  ).toHaveAttribute('target', '_blank');
});

it('expands individual sources and supports expand all and collapse all', async () => {
  const user = userEvent.setup();
  render(<KnowledgeStandardsPage />);
  const library = screen.getByRole('region', { name: '权威依据资料库' });
  const iso30401 = within(library).getByRole('button', { name: /ISO 30401:2018/ });

  await user.click(iso30401);
  expect(iso30401).toHaveAttribute('aria-expanded', 'true');
  expect(within(library).getByText(/建立、实施、维护、评审和改进/)).toBeInTheDocument();

  await user.click(within(library).getByRole('button', { name: '展开全部依据' }));
  expect(within(library).getAllByRole('button', { expanded: true })).toHaveLength(14);

  await user.click(within(library).getByRole('button', { name: '收起全部依据' }));
  expect(within(library).getAllByRole('button', { expanded: false })).toHaveLength(14);
});
```

- [ ] **Step 2: Run tests and verify failure**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: FAIL because the “权威依据资料库” region does not exist.

- [ ] **Step 3: Implement the accessible evidence library**

创建 `DefinitionEvidenceLibrary.tsx`，实现以下完整行为：

```tsx
import { ChevronDown, ExternalLink, LibraryBig } from 'lucide-react';
import { useState } from 'react';
import { definitionSourceGroups } from './knowledgeStandardData';

const firstSourceId = definitionSourceGroups[0]?.sources[0]?.id;

export function DefinitionEvidenceLibrary() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(firstSourceId ? [firstSourceId] : []),
  );
  const sourceCount = definitionSourceGroups.reduce(
    (count, group) => count + group.sources.length,
    0,
  );
  const allExpanded = expandedIds.size === sourceCount;

  const toggleSource = (sourceId: string) => {
    setExpandedIds((current) => {
      const next = new Set(current);
      if (next.has(sourceId)) next.delete(sourceId);
      else next.add(sourceId);
      return next;
    });
  };

  const toggleAll = () => {
    setExpandedIds(
      allExpanded
        ? new Set()
        : new Set(
            definitionSourceGroups.flatMap((group) =>
              group.sources.map((source) => source.id),
            ),
          ),
    );
  };

  return (
    <section aria-labelledby="definition-source-library-title" className="definition-source-library">
      <header className="definition-source-library-heading">
        <div>
          <span><LibraryBig size={16} /> EVIDENCE LIBRARY</span>
          <h3 id="definition-source-library-title">权威依据资料库</h3>
          <p>外部依据负责提供原则、理论和表达方法；企业内部规范负责完成最终取舍。</p>
        </div>
        <button type="button" onClick={toggleAll}>
          {allExpanded ? '收起全部依据' : '展开全部依据'}
        </button>
      </header>

      <div className="definition-source-groups">
        {definitionSourceGroups.map((group, groupIndex) => (
          <section className="definition-source-group" key={group.id}>
            <header>
              <span>{String(groupIndex + 1).padStart(2, '0')}</span>
              <div><h4>{group.title}</h4><p>{group.question}</p></div>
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
                      <span><strong>{source.name}</strong><small>{source.publisher} · {source.publication}</small></span>
                      <span className={`definition-source-kind kind-${source.kind === '直接行业依据' ? 'direct' : source.kind === '组合性依据' ? 'combined' : 'guidance'}`}>{source.kind}</span>
                      <ChevronDown size={18} />
                    </button>
                    {expanded ? (
                      <div aria-label={`${source.name} 依据详情`} className="definition-source-detail" id={panelId} role="region">
                        <p className="definition-source-status"><strong>当前状态</strong>{source.status}</p>
                        <blockquote><strong>公开原文</strong><span lang="en">{source.originalWording}</span></blockquote>
                        <div className="definition-source-meaning">
                          <p><strong>中文解释</strong>{source.interpretation}</p>
                          <p><strong>对定义的指导</strong>{source.guidance}</p>
                          <p className="supports"><strong>支持什么</strong>{source.supports}</p>
                          <p className="limitation"><strong>不能证明什么</strong>{source.limitation}</p>
                        </div>
                        {source.caution ? <p className="definition-source-caution">{source.caution}</p> : null}
                        <a aria-label={`${source.linkLabel} ${source.name}`} href={source.url} rel="noreferrer" target="_blank">
                          {source.linkLabel}<ExternalLink size={14} />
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
```

在 `DefinitionEvidence.tsx` 中导入 `DefinitionEvidenceLibrary`，并在 `.definition-evidence-grid` 之后、`.definition-evidence-boundary` 之前渲染 `<DefinitionEvidenceLibrary />`。

- [ ] **Step 4: Run focused tests and verify pass**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: all page tests PASS, including default-first-open, individual toggle, expand-all and collapse-all behavior.

- [ ] **Step 5: Commit the component**

```bash
git add src/features/standards/DefinitionEvidenceLibrary.tsx src/features/standards/DefinitionEvidence.tsx src/features/standards/KnowledgeStandardsPage.test.tsx
git commit -m "feat: add expandable definition evidence library"
```

### Task 3: 阅读层级、响应式布局与完整验证

**Files:**
- Modify: `src/styles/knowledge-standards.css`
- Modify: `src/features/standards/KnowledgeStandardsPage.test.tsx` only if an accessibility assertion reveals a real markup defect

**Interfaces:**
- Consumes: Task 2 class names exactly as written。
- Produces: desktop two-column source groups, readable detail blocks, and single-column layout on narrow screens。

- [ ] **Step 1: Add style hooks required by the approved hierarchy**

在 `knowledge-standards.css` 的 definition evidence 样式之后增加：

```css
.definition-source-library {
  display: grid;
  gap: 14px;
  border-top: 1px solid var(--ink-200);
  padding-top: 18px;
}

.definition-source-library-heading {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: flex-start;
}

.definition-source-library-heading span,
.definition-source-group > header > span {
  color: var(--violet-500);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.definition-source-library-heading h3 {
  margin: 5px 0;
  color: var(--ink-950);
  font-size: 20px;
}

.definition-source-library-heading p,
.definition-source-group > header p {
  margin: 0;
  color: var(--ink-600);
  font-size: 14px;
  line-height: 1.6;
}

.definition-source-library-heading button {
  min-height: 38px;
  white-space: nowrap;
  border: 1px solid var(--blue-300);
  border-radius: 9px;
  background: var(--blue-100);
  color: var(--blue-700);
  padding: 0 13px;
  font: inherit;
  font-size: 14px;
  font-weight: 750;
  cursor: pointer;
}

.definition-source-groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
}

.definition-source-group {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--ink-200);
  border-radius: 13px;
  background: var(--ink-50);
}

.definition-source-group > header {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  border-bottom: 1px solid var(--ink-200);
  background: var(--surface);
  padding: 15px;
}

.definition-source-group h4 {
  margin: 0 0 4px;
  color: var(--ink-950);
  font-size: 17px;
}

.definition-source-item + .definition-source-item {
  border-top: 1px solid var(--ink-200);
}

.definition-source-trigger {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 10px;
  align-items: center;
  width: 100%;
  border: 0;
  background: transparent;
  padding: 13px 15px;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.definition-source-trigger > span:first-child {
  display: grid;
  gap: 4px;
}

.definition-source-trigger strong {
  color: var(--ink-950);
  font-size: 15px;
}

.definition-source-trigger small {
  color: var(--ink-500);
  font-size: 12px;
  line-height: 1.45;
}

.definition-source-trigger[aria-expanded='true'] > svg {
  transform: rotate(180deg);
}

.definition-source-kind {
  border-radius: 999px;
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 800;
}

.kind-direct { background: #e2f5ed; color: #17684f; }
.kind-combined { background: var(--blue-100); color: var(--blue-700); }
.kind-guidance { background: var(--amber-100); color: #8b5514; }

.definition-source-detail {
  display: grid;
  gap: 11px;
  border-top: 1px solid var(--ink-200);
  background: var(--surface);
  padding: 15px;
}

.definition-source-detail p,
.definition-source-detail blockquote {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
}

.definition-source-detail strong {
  display: block;
  margin-bottom: 4px;
  color: var(--ink-950);
  font-size: 13px;
}

.definition-source-status,
.definition-source-detail blockquote,
.definition-source-meaning p,
.definition-source-caution {
  border-radius: 9px;
  padding: 11px 12px;
}

.definition-source-status { background: var(--ink-50); color: var(--ink-700); }
.definition-source-detail blockquote { border-left: 3px solid var(--blue-400); background: var(--blue-100); color: var(--ink-700); }
.definition-source-meaning { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
.definition-source-meaning p { background: var(--ink-50); color: var(--ink-600); }
.definition-source-meaning .supports { background: #edf8f3; }
.definition-source-meaning .limitation,
.definition-source-caution { background: var(--amber-100); }

.definition-source-detail a {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 5px;
  color: var(--blue-700);
  font-size: 14px;
  font-weight: 800;
  text-decoration: none;
}
```

在现有窄屏媒体查询中增加：

```css
.definition-source-groups,
.definition-source-meaning {
  grid-template-columns: 1fr;
}

.definition-source-library-heading {
  align-items: stretch;
  flex-direction: column;
}

.definition-source-library-heading button {
  width: fit-content;
}

.definition-source-trigger {
  grid-template-columns: minmax(0, 1fr) auto;
}

.definition-source-trigger .definition-source-kind {
  grid-column: 1;
  width: fit-content;
}
```

- [ ] **Step 2: Run formatter/linter and fix only reported issues**

Run: `pnpm lint`

Expected: PASS. If Biome reports formatting differences, run `pnpm exec biome check --write src/features/standards/DefinitionEvidenceLibrary.tsx src/features/standards/DefinitionEvidence.tsx src/features/standards/knowledgeStandardData.ts src/features/standards/KnowledgeStandardsPage.test.tsx src/styles/knowledge-standards.css`, then rerun `pnpm lint`.

- [ ] **Step 3: Run the full verification suite**

Run:

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

Expected: all tests pass; TypeScript and Biome exit 0; Vite production build completes successfully.

- [ ] **Step 4: Review the production diff**

Run: `git diff --check && git status -sb && git diff --stat`

Expected: no whitespace errors; only planned source, test, and CSS files are modified.

- [ ] **Step 5: Commit styles and verified integration**

```bash
git add src/styles/knowledge-standards.css
git commit -m "style: clarify definition evidence hierarchy"
```
