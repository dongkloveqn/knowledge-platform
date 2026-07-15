# 知识管理平台交互 Demo

这是一个用于评审展示的 Vite + React + TypeScript 前端 Demo。系统围绕知识协议、知识生命周期、来源接入、关系与证据、保鲜与版本、知识消费服务六项平台能力建设，RB 绩效激励仅作为演示样例。

## 本地运行

```bash
pnpm install
pnpm dev
```

浏览器访问 `http://127.0.0.1:5173/knowledge-platform/`。

## 在线访问

GitHub Pages：<https://dongkloveqn.github.io/knowledge-platform/>

仓库每次推送到 `main` 分支后，GitHub Actions 会自动执行测试、构建并更新在线页面。页面中的所有数据均为本地 Mock，团队可以通过左侧导航浏览全部平台模块。

> 本项目部署在 GitHub Pages 的 `/knowledge-platform/` 子路径下，因此本地开发也使用相同路径。

## 推荐演示路径

1. 在总览工作台查看六项平台能力和知识资产状态。
2. 进入知识资产中心，筛选“指标口径”并打开“区域绩效分”。
3. 在关系与证据中查看业务对象到看板/API 的可信链路。
4. 在保鲜与版本中点击“模拟指标口径变更”。
5. 将复核结论设置为“需要更新”，生成并发布 v1.1。
6. 在知识消费服务中查看 Context API 的版本和可信状态变化。
7. 点击顶部“重置演示”恢复初始状态。

## 质量检查

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

所有数据均为本地 Mock，不会连接真实业务系统或后端服务。
