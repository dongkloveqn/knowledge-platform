# Knowledge Definition Evidence Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在两层知识资产定义之后增加可追溯的定义证据链，并明确标准、研究与企业治理决策的证明边界。

**Architecture:** 使用结构化本地数据描述三类依据，由独立 `DefinitionEvidence` 组件负责展示；`DefinitionLayers` 继续只负责两层定义，`KnowledgeStandardsPage` 负责组合顺序。测试从用户可见文案和语义结构验证证据链存在，样式沿用当前页面变量。

**Tech Stack:** React、TypeScript、Vitest、Testing Library、CSS、lucide-react

## Global Constraints

- 不改变左侧导航字号和宽度。
- 不暗示当前定义是 ISO、W3C 或论文的原文。
- 每类依据必须同时说明“支持什么”和“不能证明什么”。
- ISO、W3C 与论文作者名称应具有明显视觉权重，但不得整段加粗。
- 不增加外部请求、悬停弹层或新依赖。

---

### Task 1: Definition Evidence Chain

**Files:**
- Create: `src/features/standards/DefinitionEvidence.tsx`
- Modify: `src/features/standards/knowledgeStandardData.ts`
- Modify: `src/features/standards/KnowledgeStandardsPage.tsx`
- Modify: `src/features/standards/KnowledgeStandardsPage.test.tsx`
- Modify: `src/styles/knowledge-standards.css`

**Interfaces:**
- Consumes: `definitionEvidenceGroups: DefinitionEvidenceGroup[]`
- Produces: `DefinitionEvidence(): JSX.Element`

- [ ] **Step 1: Write the failing page test**

Add a test that renders `KnowledgeStandardsPage` and asserts the presence of `定义依据与推导边界`, `知识本质依据`, `知识表达依据`, `企业治理依据`, `ISO 30401`, `SKOS`, `PROV-O`, `支持什么`, `不能证明什么`, and the boundary statement containing `不是行业统一定义`.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: FAIL because `DefinitionEvidence` has not been rendered.

- [ ] **Step 3: Add structured evidence data**

Define:

```ts
export type DefinitionEvidenceGroup = {
  id: string;
  title: string;
  category: string;
  sources: string[];
  supports: string;
  limitation: string;
};
```

Add three entries:

- `knowledge-nature`: ISO 30401、Tsoukas、Nonaka、Cook & Brown；支持情境、组织知识、理解、判断、决策和行动；不能证明具体字段与发布门槛。
- `knowledge-expression`: RDF、OWL、SKOS；支持对象标识、定义、范围和关系表达；不能证明业务事实正确。
- `enterprise-governance`: PROV-O、ISO 30401 管理体系原则、企业内部规范；支持来源、责任、版本、审核和生命周期；不能把企业规则表述成国际统一要求。

- [ ] **Step 4: Implement the evidence component and page composition**

Create `DefinitionEvidence` with:

```tsx
<section className="definition-evidence">
  <header className="standard-section-heading">
    <span>定义证据链</span>
    <h2>定义依据与推导边界</h2>
  </header>
  <div className="definition-evidence-grid">
    {definitionEvidenceGroups.map((group) => (
      <article key={group.id}>{group.title}</article>
    ))}
  </div>
  <p className="definition-evidence-boundary">
    这是基于标准形成的企业可执行定义，不是行业统一定义。
  </p>
</section>
```

Each card renders source names as individual `<strong>` tags and two labeled blocks named `支持什么` and `不能证明什么`. Insert `<DefinitionEvidence />` between `<DefinitionLayers />` and `<ChallengeAccordion />`.

- [ ] **Step 5: Add responsive visual hierarchy**

Add a three-column evidence grid, stronger source tags, green support blocks, amber limitation blocks and a dark boundary statement. Collapse to one column at `820px`. Do not modify application shell or navigation selectors.

- [ ] **Step 6: Run focused and full verification**

Run:

```bash
pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx
pnpm test
pnpm lint
pnpm typecheck
pnpm build
git diff --check
```

Expected: all commands exit 0; all test files pass.

- [ ] **Step 7: Commit**

```bash
git add src/features/standards/DefinitionEvidence.tsx src/features/standards/knowledgeStandardData.ts src/features/standards/KnowledgeStandardsPage.tsx src/features/standards/KnowledgeStandardsPage.test.tsx src/styles/knowledge-standards.css
git commit -m "feat: add knowledge definition evidence chain"
```
