# Knowledge Asset Standard Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在现有 Knowledge OS Demo 中增加“治理方法 / 知识资产标准”独立页面，通过可参与的判断题、挑战题、文献证据、RB案例和五层评测论证“什么有资格成为知识资产”。

**Architecture:** 新页面以 `KnowledgeStandardsPage` 为容器，每个论证区块使用独立组件，静态内容由严格类型的 `knowledgeStandardData.ts` 统一维护。互动状态只存在于页面组件内，不进入 `DemoContext`，离开页面后自动重置；新增独立CSS文件，避免扩大通用组件样式。

**Tech Stack:** Vite、React、TypeScript、Vitest、Testing Library、Biome、自写CSS、lucide-react、pnpm。

## Global Constraints

- 新页面位于左侧独立“治理方法”分组，不计入平台六大能力。
- 本期只实现“定义与论证”；“粒度与分类准入”显示“下一阶段”，不可点击。
- 不接后端、不持久化选择、不展示虚构投票数据、不改变RB演示状态。
- 问题、案例、文献和结论必须由严格类型的数据文件维护，不在页面容器重复硬编码。
- 页面正文14至15px、解释和案例不小于14px、主要问题16至18px、模块标题18至22px、英文标签不小于11px。
- 不调整左侧导航现有字号；1280px和1440px不允许横向溢出。
- 所有互动使用原生按钮，折叠项提供 `aria-expanded`，键盘焦点清晰。
- 包管理器使用pnpm；TypeScript严格模式；不使用 `any`、`interface` 或 `React.FC`；不新增依赖。
- 正式内容以 `docs/superpowers/specs/2026-07-20-knowledge-asset-standard-page-design.md` 为唯一文案依据。

---

## File Structure

### Create

- `src/features/standards/KnowledgeStandardsPage.tsx`：页面容器和本页重置状态。
- `src/features/standards/StandardHero.tsx`：标题、定位、阶段标签和开场问题。
- `src/features/standards/CaseJudgmentLab.tsx`：六个案例的选择与建议揭示。
- `src/features/standards/DefinitionLayers.tsx`：两层定义和拆分原因。
- `src/features/standards/ChallengeAccordion.tsx`：十个挑战问题折叠区。
- `src/features/standards/EvidenceMatrix.tsx`：直接依据、组合依据、企业决策矩阵。
- `src/features/standards/RelationalKnowledgeCase.tsx`：RB知识逐步补全案例。
- `src/features/standards/ValidityLayers.tsx`：五层有效性说明。
- `src/features/standards/ConsensusBoard.tsx`：本轮共识项和下阶段边界。
- `src/features/standards/knowledgeStandardData.ts`：全部类型和页面静态数据。
- `src/features/standards/KnowledgeStandardsPage.test.tsx`：页面内容与交互测试。
- `src/styles/knowledge-standards.css`：本页面专属视觉与响应式样式。

### Modify

- `src/types/navigation.ts`：加入 `standards` 页面ID。
- `src/App.tsx`：接入 `KnowledgeStandardsPage`。
- `src/components/AppShell.tsx`：增加“治理方法”分组和导航入口。
- `src/components/AppShell.test.tsx`：验证导航分组与入口。
- `src/main.tsx`：引入页面专属CSS。

---

### Task 1: 导航入口与页面首屏

**Files:**
- Modify: `src/types/navigation.ts`
- Modify: `src/App.tsx`
- Modify: `src/components/AppShell.tsx`
- Modify: `src/components/AppShell.test.tsx`
- Modify: `src/main.tsx`
- Create: `src/features/standards/KnowledgeStandardsPage.tsx`
- Create: `src/features/standards/StandardHero.tsx`
- Create: `src/features/standards/KnowledgeStandardsPage.test.tsx`
- Create: `src/styles/knowledge-standards.css`

**Interfaces:**
- Produces: `PageId = 'overview' | 'assets' | 'sources' | 'lifecycle' | 'relations' | 'freshness' | 'consumption' | 'standards'`
- Produces: `KnowledgeStandardsPage(): JSX.Element`
- Produces: `StandardHero(): JSX.Element`

- [ ] **Step 1: 写导航和首屏失败测试**

在 `AppShell.test.tsx` 增加：

```tsx
it('separates governance methods from platform capabilities', () => {
  render(
    <DemoProvider>
      <AppShell activePage="overview" onNavigate={vi.fn()}>
        <div>页面内容</div>
      </AppShell>
    </DemoProvider>,
  );

  expect(screen.getByText('治理方法')).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: '知识资产标准' }),
  ).toBeInTheDocument();
});
```

创建 `KnowledgeStandardsPage.test.tsx`：

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { KnowledgeStandardsPage } from './KnowledgeStandardsPage';

describe('KnowledgeStandardsPage', () => {
  it('introduces the definition topic and marks granularity as the next stage', () => {
    render(<KnowledgeStandardsPage />);

    expect(
      screen.getByRole('heading', {
        name: '什么有资格成为知识资产？',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('定义与论证')).toBeInTheDocument();
    expect(screen.getByText('粒度与分类准入')).toBeInTheDocument();
    expect(screen.getByText('下一阶段')).toBeInTheDocument();
    expect(
      screen.getByText('被记录下来的内容就是知识吗？'),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `pnpm test -- src/components/AppShell.test.tsx src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: FAIL，原因包含缺少 `KnowledgeStandardsPage` 模块或页面文字不存在。

- [ ] **Step 3: 实现最小页面骨架**

在 `navigation.ts` 的联合类型末尾加入：

```ts
| 'standards';
```

在 `AppShell.tsx` 的 `lucide-react` 导入中加入 `Scale`，保留现有 `navItems`，新增：

```tsx
const governanceNavItems: {
  id: PageId;
  label: string;
  icon: typeof Boxes;
}[] = [{ id: 'standards', label: '知识资产标准', icon: Scale }];
```

在现有平台导航后增加独立分组：

```tsx
<span className="nav-section-label governance-nav-label">治理方法</span>
{governanceNavItems.map((item) => {
  const Icon = item.icon;
  return (
    <button
      className={activePage === item.id ? 'nav-item active' : 'nav-item'}
      key={item.id}
      onClick={() => onNavigate(item.id)}
      type="button"
    >
      <Icon size={18} strokeWidth={1.8} />
      <span>{item.label}</span>
    </button>
  );
})}
```

`StandardHero.tsx`：

```tsx
import { CircleHelp, Scale } from 'lucide-react';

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

      <div className="standard-topic-tabs" aria-label="知识资产标准主题">
        <span className="active">定义与论证</span>
        <span>
          粒度与分类准入 <em>下一阶段</em>
        </span>
      </div>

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
```

`KnowledgeStandardsPage.tsx` 首版：

```tsx
import { StandardHero } from './StandardHero';

export function KnowledgeStandardsPage() {
  return (
    <div className="knowledge-standards-page">
      <StandardHero />
    </div>
  );
}
```

在 `App.tsx` 导入页面，并在 `PageContent` 中加入：

```tsx
if (page === 'standards') return <KnowledgeStandardsPage />;
```

在 `main.tsx` 加入：

```ts
import './styles/knowledge-standards.css';
```

`knowledge-standards.css` 首版：

```css
.knowledge-standards-page {
  display: grid;
  gap: 18px;
  min-width: 0;
  color: var(--ink-950);
}

.standard-page-heading {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: flex-start;
}

.standard-page-heading small,
.standard-section-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.standard-page-heading h1 {
  margin: 6px 0 8px;
  font-size: 26px;
}

.standard-page-heading p,
.standard-opening p,
.standard-opening blockquote {
  font-size: 15px;
  line-height: 1.7;
}

.standard-version,
.standard-topic-tabs em {
  white-space: nowrap;
  border-radius: 999px;
  background: #eef3ff;
  color: #3153b8;
  padding: 7px 11px;
  font-size: 12px;
  font-style: normal;
}

.standard-topic-tabs {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid var(--line);
  font-size: 14px;
}

.standard-topic-tabs > span {
  padding: 0 0 10px;
}

.standard-topic-tabs .active {
  color: var(--blue-600);
  border-bottom: 2px solid var(--blue-600);
  font-weight: 700;
}

.standard-opening {
  border-radius: 14px;
  background: #17233b;
  color: #fff;
  padding: 22px;
}

.standard-opening h2 {
  margin: 8px 0 16px;
  font-size: 22px;
}

.standard-opening-questions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.standard-opening-questions p {
  margin: 0;
  padding: 12px;
  border-radius: 9px;
  background: #25334d;
}

.standard-opening blockquote {
  margin: 16px 0 0;
  color: #cdd7e8;
}

.governance-nav-label {
  margin-top: 12px;
}
```

- [ ] **Step 4: 运行目标测试**

Run: `pnpm test -- src/components/AppShell.test.tsx src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: 目标测试全部PASS。

- [ ] **Step 5: 运行静态检查并提交**

Run: `pnpm typecheck && pnpm lint`

Expected: 两条命令退出码均为0。

```bash
git add src/types/navigation.ts src/App.tsx src/components/AppShell.tsx src/components/AppShell.test.tsx src/main.tsx src/features/standards/KnowledgeStandardsPage.tsx src/features/standards/StandardHero.tsx src/features/standards/KnowledgeStandardsPage.test.tsx src/styles/knowledge-standards.css
git commit -m "feat: add knowledge standard page shell"
```

- [ ] **Checkpoint 1: 用户检查导航、标题、阶段标签和开场问题**

启动本地页面，进入“治理方法 / 知识资产标准”，等待用户确认首屏后再执行Task 2。

---

### Task 2: 六个知识资产判断案例

**Files:**
- Create: `src/features/standards/knowledgeStandardData.ts`
- Create: `src/features/standards/CaseJudgmentLab.tsx`
- Modify: `src/features/standards/KnowledgeStandardsPage.tsx`
- Modify: `src/features/standards/KnowledgeStandardsPage.test.tsx`
- Modify: `src/styles/knowledge-standards.css`

**Interfaces:**
- Produces: `JudgmentCategory`
- Produces: `JudgmentCase`
- Produces: `judgmentCategories` and `judgmentCases`
- Produces: `CaseJudgmentLab({ resetKey }: { resetKey: number }): JSX.Element`

- [ ] **Step 1: 写判断交互失败测试**

增加测试：

```tsx
import userEvent from '@testing-library/user-event';
import { within } from '@testing-library/react';

it('keeps the participant choice and reveals the platform recommendation', async () => {
  const user = userEvent.setup();
  render(<KnowledgeStandardsPage />);

  const card = screen.getByRole('article', {
    name: '“门店达成率权重为40%”',
  });
  const reveal = within(card).getByRole('button', {
    name: '查看平台判断',
  });
  expect(reveal).toBeDisabled();

  await user.click(within(card).getByRole('button', { name: '正式知识资产' }));
  await user.click(reveal);

  expect(
    within(card).getByRole('button', { name: '正式知识资产' }),
  ).toHaveAttribute('aria-pressed', 'true');
  expect(within(card).getByText('平台建议：候选知识')).toBeInTheDocument();
  expect(within(card).getByText(/缺少所属模型、岗位、时间/)).toBeInTheDocument();
});

it('resets all workshop choices', async () => {
  const user = userEvent.setup();
  render(<KnowledgeStandardsPage />);

  const firstCard = screen.getAllByRole('article')[0];
  await user.click(within(firstCard).getByRole('button', { name: '来源材料' }));
  await user.click(screen.getByRole('button', { name: '重新开始讨论' }));

  expect(
    within(firstCard).getByRole('button', { name: '来源材料' }),
  ).toHaveAttribute('aria-pressed', 'false');
});
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: FAIL，原因是判断卡片和按钮不存在。

- [ ] **Step 3: 创建类型和六个案例数据**

在 `knowledgeStandardData.ts` 定义：

```ts
export type JudgmentCategory =
  | '正式知识资产'
  | '候选知识'
  | '来源材料'
  | '信息不足';

export type JudgmentCase = {
  id: string;
  title: string;
  description: string;
  recommendation: JudgmentCategory;
  reason: string;
};

export const judgmentCategories: JudgmentCategory[] = [
  '正式知识资产',
  '候选知识',
  '来源材料',
  '信息不足',
];

export const judgmentCases: JudgmentCase[] = [
  {
    id: 'approved-policy',
    title: '一份已经审批的绩效制度文档',
    description: '审批完成，正文包含多项绩效规则和说明。',
    recommendation: '来源材料',
    reason: '审批提升了来源权威性，但整份文档尚未拆解为可复用、可验证的知识单元。',
  },
  {
    id: 'database-field',
    title: '数据库字段 region_score',
    description: '生产表中的区域绩效得分字段。',
    recommendation: '来源材料',
    reason: '字段是技术对象及语义映射来源，缺少业务含义、情境和使用目标时不能独立发布。',
  },
  {
    id: 'weight-claim',
    title: '“门店达成率权重为40%”',
    description: '一句看起来明确的绩效规则陈述。',
    recommendation: '候选知识',
    reason: '已形成业务主张，但缺少所属模型、岗位、时间、来源和发布状态。',
  },
  {
    id: 'expert-experience',
    title: '区域经理总结的绩效异常判断经验',
    description: '来自一线管理实践，但尚未形成正式规则。',
    recommendation: '候选知识',
    reason: '可能具有业务价值，但仍需外显、确认适用边界并通过案例验证。',
  },
  {
    id: 'ai-extraction',
    title: 'AI从会议纪要中提取的绩效规则',
    description: '模型自动识别出条件、权重和处理建议。',
    recommendation: '候选知识',
    reason: 'AI抽取是识别过程，不具备自动确认业务真实性和发布权限的资格。',
  },
  {
    id: 'governed-score',
    title: '完整治理并通过任务验证的“区域绩效分”',
    description: '具有定义、范围、证据、Owner、已审核版本和RB任务验证结果。',
    recommendation: '正式知识资产',
    reason: '同时满足知识价值条件、治理准入条件和本期规定的任务验证条件。',
  },
];
```

- [ ] **Step 4: 实现案例组件和重置**

`CaseJudgmentLab` 使用 `Record<string, JudgmentCategory>` 保存选择，使用 `Set<string>` 保存已经揭示的案例，并在 `resetKey` 变化时清空两者。每张卡片必须使用：

```tsx
<article aria-label={item.title} className="judgment-card">
  <h3>{item.title}</h3>
  <p>{item.description}</p>
  <div className="judgment-choices" aria-label={`${item.title}分类选择`}>
    {judgmentCategories.map((category) => (
      <button
        aria-pressed={choices[item.id] === category}
        key={category}
        onClick={() => choose(item.id, category)}
        type="button"
      >
        {category}
      </button>
    ))}
  </div>
  <button
    disabled={!choices[item.id]}
    onClick={() => reveal(item.id)}
    type="button"
  >
    查看平台判断
  </button>
  {revealed.has(item.id) ? (
    <div className="judgment-recommendation">
      <strong>平台建议：{item.recommendation}</strong>
      <p>{item.reason}</p>
    </div>
  ) : null}
</article>
```

分类按钮必须使用：

```tsx
<button
  aria-pressed={choices[item.id] === category}
  onClick={() => choose(item.id, category)}
  type="button"
>
  {category}
</button>
```

揭示按钮必须使用：

```tsx
<button
  disabled={!choices[item.id]}
  onClick={() => reveal(item.id)}
  type="button"
>
  查看平台判断
</button>
```

页面容器增加：

```tsx
const [resetKey, setResetKey] = useState(0);

<CaseJudgmentLab resetKey={resetKey} />
<button onClick={() => setResetKey((value) => value + 1)} type="button">
  重新开始讨论
</button>
```

- [ ] **Step 5: 增加判断区样式并运行测试**

CSS要求：判断区卡片在1440px三列、1280px两列；按钮最小高度36px；建议揭示区使用蓝灰背景；所有正文不小于14px。

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx && pnpm typecheck && pnpm lint`

Expected: 全部PASS。

- [ ] **Step 6: 提交并进行第二次页面检查**

```bash
git add src/features/standards src/styles/knowledge-standards.css
git commit -m "feat: add knowledge asset judgment workshop"
```

**Checkpoint 2:** 用户逐个检查六个案例的选择、平台建议和文字大小，确认后再执行Task 3。

---

### Task 3: 两层定义与挑战问题

**Files:**
- Create: `src/features/standards/DefinitionLayers.tsx`
- Create: `src/features/standards/ChallengeAccordion.tsx`
- Modify: `src/features/standards/knowledgeStandardData.ts`
- Modify: `src/features/standards/KnowledgeStandardsPage.tsx`
- Modify: `src/features/standards/KnowledgeStandardsPage.test.tsx`
- Modify: `src/styles/knowledge-standards.css`

**Interfaces:**
- Produces: `ChallengeItem`
- Produces: `challengeItems`
- Produces: `DefinitionLayers(): JSX.Element`
- Produces: `ChallengeAccordion(): JSX.Element`

- [ ] **Step 1: 写定义和折叠交互失败测试**

```tsx
it('separates the core definition from formal governance admission', () => {
  render(<KnowledgeStandardsPage />);
  expect(screen.getByText('知识资产是什么？')).toBeInTheDocument();
  expect(screen.getByText('凭什么正式发布？')).toBeInTheDocument();
  expect(screen.getByText(/潜在或实际业务价值/)).toBeInTheDocument();
  expect(screen.getByText(/可说明、可追溯的依据/)).toBeInTheDocument();
});

it('expands one challenge into position, evidence, example, and open boundary', async () => {
  const user = userEvent.setup();
  render(<KnowledgeStandardsPage />);

  const trigger = screen.getByRole('button', {
    name: '没有Owner，知识就不存在了吗？',
  });
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await user.click(trigger);
  expect(trigger).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('我们的当前判断')).toBeInTheDocument();
  expect(screen.getByText('理论或标准依据')).toBeInTheDocument();
  expect(screen.getByText('RB具体案例')).toBeInTheDocument();
  expect(screen.getByText('尚待企业决定的边界')).toBeInTheDocument();
});
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: FAIL，原因是定义卡片和挑战按钮不存在。

- [ ] **Step 3: 实现两层定义**

`DefinitionLayers.tsx` 必须使用以下两段原文：

```ts
const coreDefinition =
  '企业知识资产，是组织在特定业务情境中形成、获得或认可，能够支持可共享、可协调的理解、判断、决策或行动，并因具有潜在或实际业务价值而被识别、复用和治理的组织知识单元。';

const admissionDefinition =
  '一项组织知识要成为可正式发布和消费的知识资产，应具有可说明、可追溯的依据，明确的适用边界与责任主体，并纳入关系、版本和生命周期治理，能够通过实际任务持续检验其清晰性、正确性和可用性。';
```

组件以两个并列 `article` 展示，标题分别为“知识资产是什么？”和“凭什么正式发布？”，下方必须展示：

```text
知识可能客观存在，但只有满足治理准入条件，才可以作为正式知识资产发布和消费。
```

- [ ] **Step 4: 创建挑战数据和折叠组件**

定义：

```ts
export type ChallengeItem = {
  id: string;
  question: string;
  position: string;
  evidence: string;
  rbExample: string;
  openBoundary: string;
};
```

`challengeItems` 必须逐项使用设计规格6.4节“挑战题的首版回答边界”中的十行完整内容，不删减问题，不合并开放边界。`ChallengeAccordion` 使用单一 `openId: string | null`，同一时间只展开一个问题；按钮的 `aria-expanded` 与 `openId === item.id` 保持一致。

展开内容使用四个有标题的区块，不使用未标注含义的纯段落：

```tsx
<div className="challenge-detail-grid">
  <section><h4>我们的当前判断</h4><p>{item.position}</p></section>
  <section><h4>理论或标准依据</h4><p>{item.evidence}</p></section>
  <section><h4>RB具体案例</h4><p>{item.rbExample}</p></section>
  <section><h4>尚待企业决定的边界</h4><p>{item.openBoundary}</p></section>
</div>
```

- [ ] **Step 5: 运行测试、静态检查并提交**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx && pnpm typecheck && pnpm lint`

Expected: 全部PASS。

```bash
git add src/features/standards src/styles/knowledge-standards.css
git commit -m "feat: explain knowledge definitions and challenges"
```

**Checkpoint 3:** 用户检查两层定义、十个挑战问题的展开顺序和字体，确认后再执行Task 4。

---

### Task 4: 行业证据矩阵与RB关系性案例

**Files:**
- Create: `src/features/standards/EvidenceMatrix.tsx`
- Create: `src/features/standards/RelationalKnowledgeCase.tsx`
- Modify: `src/features/standards/knowledgeStandardData.ts`
- Modify: `src/features/standards/KnowledgeStandardsPage.tsx`
- Modify: `src/features/standards/KnowledgeStandardsPage.test.tsx`
- Modify: `src/styles/knowledge-standards.css`

**Interfaces:**
- Produces: `EvidenceGroup`, `EvidenceItem`, `evidenceGroups`
- Produces: `ContextStep`, `contextSteps`
- Produces: `EvidenceMatrix(): JSX.Element`
- Produces: `RelationalKnowledgeCase({ resetKey }: { resetKey: number }): JSX.Element`

- [ ] **Step 1: 写证据和逐步补全失败测试**

```tsx
it('distinguishes direct support, combined support, and enterprise decisions', () => {
  render(<KnowledgeStandardsPage />);
  expect(screen.getByText('直接行业依据')).toBeInTheDocument();
  expect(screen.getByText('组合性依据')).toBeInTheDocument();
  expect(screen.getByText('企业必须自行规定')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'ISO 30401' })).toHaveAttribute(
    'href',
    'https://www.iso.org/standard/68683.html?browse=tc',
  );
});

it('builds the RB claim into a contextual knowledge unit', async () => {
  const user = userEvent.setup();
  render(<KnowledgeStandardsPage />);
  expect(screen.getByText('门店达成率权重为40%')).toBeInTheDocument();
  expect(screen.queryByText('属于RB区域绩效模型')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: '补充下一项上下文' }));
  expect(screen.getByText('属于RB区域绩效模型')).toBeInTheDocument();
});
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: FAIL，原因是证据矩阵和补全按钮不存在。

- [ ] **Step 3: 实现三层证据矩阵**

数据必须包含：

```ts
export type EvidenceItem = {
  claim: string;
  sourceName?: string;
  url?: string;
};

export type EvidenceGroup = {
  id: 'direct' | 'combined' | 'enterprise';
  title: string;
  description: string;
  items: EvidenceItem[];
};
```

直接依据至少包含ISO 30401、ISO/TC 260和ISO 55000；组合依据至少包含Nonaka、情境认知、PROV-O和SHACL；企业决策包含类型、Owner、证据等级、状态版本、发布门槛和评测阈值。全部URL使用设计规格第7节列出的正式链接。

`EvidenceMatrix` 对带URL的来源渲染描述性链接，并显示固定声明：

```text
这不是行业颁布的唯一知识资产定义，而是企业基于行业原则建立的可执行定义。
```

- [ ] **Step 4: 实现RB逐步补全组件**

数据顺序固定为：

```ts
export const contextSteps = [
  { text: '门店达成率权重为40%', riskSolved: '尚未说明它属于哪个模型。' },
  { text: '属于RB区域绩效模型', riskSolved: '消除跨模型误用。' },
  { text: '适用于区域经理', riskSolved: '消除跨岗位误用。' },
  { text: '2026年上半年有效', riskSolved: '消除跨时间误用。' },
  { text: '来源于已审批制度和指标配置', riskSolved: '补充可追溯依据并允许发现冲突。' },
  { text: '当前发布版本为v1.0', riskSolved: '避免把草案或历史版本当作当前事实。' },
  { text: '用于绩效解释，不允许Agent直接修改配置', riskSolved: '明确消费和行动边界。' },
] as const;
```

组件初始显示第一项，每次点击“补充下一项上下文”增加一步；全部显示后展示：

```text
知识在意义上是关系性的，在治理上需要对象化。
```

`resetKey` 变化时恢复为第一步。

- [ ] **Step 5: 运行测试、静态检查并提交**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx && pnpm typecheck && pnpm lint`

Expected: 全部PASS。

```bash
git add src/features/standards src/styles/knowledge-standards.css
git commit -m "feat: add standards evidence and context case"
```

**Checkpoint 4:** 用户检查三种证据边界、外部引用和RB逐步补全案例，确认后再执行Task 5。

---

### Task 5: 五层评测、共识区与整体验收

**Files:**
- Create: `src/features/standards/ValidityLayers.tsx`
- Create: `src/features/standards/ConsensusBoard.tsx`
- Modify: `src/features/standards/knowledgeStandardData.ts`
- Modify: `src/features/standards/KnowledgeStandardsPage.tsx`
- Modify: `src/features/standards/KnowledgeStandardsPage.test.tsx`
- Modify: `src/styles/knowledge-standards.css`

**Interfaces:**
- Produces: `ValidityLayer`, `validityLayers`
- Produces: `consensusNow`, `nextStageTopics`
- Produces: `ValidityLayers(): JSX.Element`
- Produces: `ConsensusBoard(): JSX.Element`

- [ ] **Step 1: 写评测与共识区失败测试**

```tsx
it('shows five independent validity layers and their proof boundaries', () => {
  render(<KnowledgeStandardsPage />);
  const list = screen.getByRole('list', { name: '知识资产五层有效性' });
  expect(within(list).getAllByRole('listitem')).toHaveLength(5);
  expect(within(list).getByText('结构合规')).toBeInTheDocument();
  expect(within(list).getByText('语义清晰')).toBeInTheDocument();
  expect(within(list).getByText('事实正确')).toBeInTheDocument();
  expect(within(list).getByText('任务可用')).toBeInTheDocument();
  expect(within(list).getByText('时间有效')).toBeInTheDocument();
  expect(screen.getByText(/有效不是永久标签/)).toBeInTheDocument();
});

it('separates current consensus from the next granularity topic', () => {
  render(<KnowledgeStandardsPage />);
  expect(screen.getByText('建议本轮形成共识')).toBeInTheDocument();
  expect(screen.getByText('明确留到下一阶段')).toBeInTheDocument();
  expect(screen.getByText('知识资产的最小合理粒度')).toBeInTheDocument();
  expect(
    screen.getByText('术语、事实、规则、模型、经验和文档的分类准入'),
  ).toBeInTheDocument();
});
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `pnpm test -- src/features/standards/KnowledgeStandardsPage.test.tsx`

Expected: FAIL，原因是五层列表与共识内容不存在。

- [ ] **Step 3: 实现五层有效性数据与组件**

```ts
export type ValidityLayer = {
  title: string;
  proves: string;
  doesNotProve: string;
};

export const validityLayers: ValidityLayer[] = [
  { title: '结构合规', proves: '对象符合企业 Knowledge Profile', doesNotProve: '业务事实正确' },
  { title: '语义清晰', proves: '不同角色理解相对稳定', doesNotProve: '团队没有共同理解错误' },
  { title: '事实正确', proves: '与制度、系统和现实相符', doesNotProve: '在目标任务中一定好用' },
  { title: '任务可用', proves: '可以支持指定问题或决策', doesNotProve: '适用于全部其他场景' },
  { title: '时间有效', proves: '当前版本在当前时间仍然适用', doesNotProve: '永久有效' },
];
```

`ValidityLayers` 先展示设计规格6.7节中的五个反问，再渲染带 `aria-label="知识资产五层有效性"` 的列表，结尾展示：

```text
有效不是永久标签，而是在规定情境、版本、证据和时间范围内，通过约定评测得到的暂时结论。
```

- [ ] **Step 4: 实现共识区**

`consensusNow` 使用设计规格6.8节的五项本轮共识；`nextStageTopics` 使用同一节的五项下一阶段内容。`ConsensusBoard` 使用并列卡片展示，不提供投票按钮，并在下一阶段卡片底部显示：

```text
下一议题：知识资产的合理粒度与分类准入
```

- [ ] **Step 5: 完成响应式、焦点和阅读密度样式**

在 `knowledge-standards.css` 增加：

```css
.knowledge-standards-page button:focus-visible,
.knowledge-standards-page a:focus-visible {
  outline: 3px solid rgba(49, 83, 184, 0.35);
  outline-offset: 2px;
}

@media (max-width: 1180px) {
  .judgment-grid,
  .evidence-grid,
  .challenge-detail-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .standard-page-heading,
  .definition-grid,
  .consensus-grid {
    grid-template-columns: 1fr;
    flex-direction: column;
  }

  .judgment-grid,
  .evidence-grid,
  .challenge-detail-grid,
  .standard-opening-questions {
    grid-template-columns: 1fr;
  }
}
```

检查页面所有解释、案例和列表正文计算字号不小于14px，并确认没有固定宽度导致主区域横向溢出。

- [ ] **Step 6: 运行完整自动化验证**

Run: `pnpm test`

Expected: 全部测试PASS。

Run: `pnpm typecheck`

Expected: 退出码0，无TypeScript错误。

Run: `pnpm lint`

Expected: 退出码0，无Biome错误。

Run: `pnpm build`

Expected: 退出码0，生成 `dist/`。

- [ ] **Step 7: 进行1280px和1440px视觉检查**

启动 `pnpm dev`，分别检查1280px和1440px：

- 左侧导航宽度和字号不变；
- 页面主区无横向滚动；
- 首屏问题、六个案例、十个挑战题和五层评测正文清晰；
- 展开挑战和揭示案例不会遮挡其他内容；
- “粒度与分类准入”没有假按钮行为。

- [ ] **Step 8: 提交最终页面并进行第五次检查**

```bash
git add src/features/standards src/styles/knowledge-standards.css
git commit -m "feat: complete knowledge asset standard workshop"
```

**Checkpoint 5:** 用户完整走查页面并决定是否进入第二阶段“知识资产的合理粒度与分类准入”。
