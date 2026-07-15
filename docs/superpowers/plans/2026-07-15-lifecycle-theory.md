# Lifecycle Theory Panel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在生命周期与审核标题下增加核心思想、双链路和区域绩效分案例说明。

**Architecture:** 新建纯展示组件 `LifecycleTheoryPanel`，由 `LifecyclePage` 在标题与状态图之间组合；样式集中在现有组件样式表，业务状态与 reducer 不变。

**Tech Stack:** React、TypeScript、Vitest、Testing Library、CSS

## Global Constraints

- 使用现有本地 mock 数据和视觉语言，不增加依赖。
- 不修改生命周期发布、归档、复核或全局重置状态机。
- 窄屏下链路和案例卡片必须单列展示。

---

### Task 1: 生命周期理论说明组件

**Files:**
- Create: `src/features/lifecycle/LifecycleTheoryPanel.tsx`
- Modify: `src/features/lifecycle/LifecyclePage.tsx`
- Modify: `src/features/lifecycle/LifecyclePage.test.tsx`
- Modify: `src/styles/components.css`

**Interfaces:**
- Consumes: 无业务参数，仅渲染固定演示说明。
- Produces: `LifecycleTheoryPanel(): JSX.Element`。

- [ ] **Step 1: Write the failing test**

测试标题下方存在“生命周期与审核核心思想”区域，包含两条链路、区域绩效分案例，并位于状态图之前。

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm exec vitest run src/features/lifecycle/LifecyclePage.test.tsx`

Expected: FAIL，找不到名为“生命周期与审核核心思想”的 region。

- [ ] **Step 3: Write minimal implementation**

创建 `LifecycleTheoryPanel`，渲染核心判断、两条链路和三阶段案例；在 `LifecyclePage` 标题之后引入；补充两列布局及窄屏单列样式。

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm exec vitest run src/features/lifecycle/LifecyclePage.test.tsx`

Expected: lifecycle 测试全部通过。

- [ ] **Step 5: Run full verification**

Run: `pnpm test && pnpm typecheck && pnpm lint && pnpm build`

Expected: 所有命令退出码为 0。
