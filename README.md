# 王安安数据中心 · Anan Research

基于 **AlignUI v1.2** 设计体系构建的纯静态个人价值投资博客与研究档案库，专注于**商业模式拆解**、**产品与服务矩阵**、**高管与董事图谱**、**企业文化与组织架构**、**财报与自由现金流估值**以及**投资大师思想档案**。

全站零后端、零打包构建依赖，共收录 **480 份**交互式深度研报，覆盖 **87 家公司与投资大师 / 行业领袖**。

---

## 在线访问

| 通道 | 地址 | 说明 |
| --- | --- | --- |
| **Cloudflare Pages（主站）** | https://anan-1fj.pages.dev | 全球 CDN 加速，含自定义缓存与安全响应头（推荐） |
| **GitHub Pages（镜像）** | https://antuotuo3000.github.io/Anan/ | 与主站同步自动发布，作为备用镜像 |

---

## 核心页面与功能

| 页面入口 | 用途与核心交互 |
| --- | --- |
| `index.html` | **站点首页**：悬浮导航栏、快捷搜索（`⌘K` / `/`）、全站中英双语切换（`中 \| EN`）与跟随系统深浅色自动切换、研究覆盖预览、买入前核查清单、5 栏外链目录页脚（移动端手风琴折叠）与巨型描边字标。 |
| `blocks.html` | **研报与研究模块库**：全量 480 份研报的分类浏览与检索中枢，支持 URL 参数按维度直达（如 `blocks.html?cat=fin`）。 |
| `google-executives.html` | **公司 / 人物档案目录页**：通过 `?company=<id>`（如 `?company=google`、`?company=duan`、`?company=buffett`）动态展示对应公司或大师的全部研报集合。 |
| `reports/*.html` & `steve-jobs.html` | **480 份交互式研报详情页**：统一挂载顶部导航栏（`assets/site-header.js`）、默认静态预渲染的 **5 列编号系列导航网格**（零加载跳动、悬停预览标题、支持多系列页签切换）与左侧章节目录自动高亮（Scroll-spy）。 |

---

## 研究维度与馆藏概览

数据统一维护于 [`assets/reports-catalog.js`](assets/reports-catalog.js)（单篇研报可归属多个维度标签）：

| 维度 ID | 中文分类 | 英文分类 | 研报数量 | 直达入口 |
| --- | --- | --- | ---: | --- |
| `biz` | 商业模式 | Business Model | 168 | `blocks.html?cat=biz` |
| `investor` | 知名投资人 | Famous Investors | 168 | `blocks.html?cat=investor` |
| `prod` | 产品与服务 | Products & Services | 114 | `blocks.html?cat=prod` |
| `culture` | 企业文化 | Corporate Culture | 87 | `blocks.html?cat=culture` |
| `fin` | 财报分析 | Financial Analysis | 105 | `blocks.html?cat=fin` |
| `exec` | 高管与董事 | Executives & Directors | 68 | `blocks.html?cat=exec` |

核心覆盖主体包括：段永平（49）、彼得·林奇（27）、沃伦·巴菲特（26）、查理·芒格（22）、本杰明·格雷厄姆（22）、埃隆·马斯克（17）、史蒂夫·乔布斯（17）、美团（17）、李录（16）、Take-Two（15）、Meta（11）、谷歌（10）、奈飞（10）、拼多多（10）、火箭实验室（10）等共 **87 个公司与人物档案**。

---

## 目录结构

```text
Anan/
├── index.html                                    # 主站首页
├── blocks.html                                   # 全站研报库（支持 ?cat= 筛选）
├── google-executives.html                        # 公司/人物档案目录页（支持 ?company= 筛选）
├── steve-jobs.html                               # 史蒂夫·乔布斯专论根路径入口
├── reports/                                      # 480 份交互式深度研报 HTML
├── assets/                                       # 全站共享脚本、样式、索引与视觉素材
│   ├── reports-catalog.js                        # 全站 480 份研报与 87 个主体的统一数据索引
│   ├── site-header.js                            # 统一顶栏、快捷搜索、中英/主题同步、系列菜单与页脚
│   ├── site-header.css                           # 顶栏、搜索弹窗与统一页脚样式
│   ├── report-sidebar.css                        # 研报详情页左侧 5 列网格菜单与章节目录样式
│   └── *.jpg                                     # 头像与封面视觉素材
├── styles/                                       # AlignUI v1.2 样式源码（tokens / layout / components）
├── js/                                           # 首页数据与交互脚本（data.js / app.js / report-alignui.js）
├── docs/                                         # 【线上发布目录】Cloudflare Pages 与 GitHub Pages 共用
│   ├── _headers                                  # Cloudflare Pages 安全响应头与缓存规则
│   ├── .nojekyll                                 # 禁用 GitHub Pages Jekyll 处理
│   └── (与根目录同步的 HTML / assets / styles / js / reports)
├── wrangler.toml                                 # Cloudflare Pages 项目配置（name = "anan", dir = "docs"）
└── .github/workflows/deploy-cloudflare-pages.yml # Cloudflare Pages 自动部署工作流
```

> **重要约定**：`docs/` 是 Cloudflare Pages 与 GitHub Pages 实际对外发布的目录。修改根目录的页面、样式、脚本或研报后，**务必同步更新到 `docs/` 对应路径**，并始终使用相对路径（避免写死 `/Anan/` 前缀），以保证在 Cloudflare 根路径与 GitHub Pages 子路径下均可正常加载。

---

## 本地预览

仓库为纯静态站点，无需安装依赖或构建步骤，在项目根目录运行任意静态服务器即可预览：

```bash
# 方式 1：使用 Python 3（推荐）
python3 -m http.server 8080 --directory docs

# 方式 2：使用 Node.js
npx serve docs -l 8080
```

启动后在浏览器打开 `http://localhost:8080` 即可。

---

## 日常维护指南

### 1. 新增或更新研报
1. 将新的独立交互研报 HTML 放入 `reports/`，并同步复制到 `docs/reports/`。
2. 在 `assets/reports-catalog.js` 中补充或更新该研报的元数据条目（`file`、`entity`、`cats`、`zhTitle`、`enTitle`，如需分组可加 `seriesId` / `seriesZh` / `seriesEn`），并同步至 `docs/assets/reports-catalog.js`。
3. 确认研报详情页已引入统一的 `../assets/site-header.css`、`../assets/report-sidebar.css`、`../assets/reports-catalog.js` 与 `../assets/site-header.js`，且 `#companySubfolderHub` 使用 5 列编号网格结构。
4. 推送至 `main` 分支，等待自动部署完成即可。

### 2. 修改全站导航、侧边栏或主题逻辑
- **顶栏 / 搜索 / 中英与深浅色同步 / 系列菜单交互 / 页脚**：编辑 `assets/site-header.js` 与 `assets/site-header.css`。
- **研报详情页左侧菜单布局与样式**：编辑 `assets/report-sidebar.css`。
- 修改完成后同步复制到 `docs/assets/` 并推送 `main`。

---

## 自动化部署说明

向 `main` 分支推送代码后，以下两条发布通道会自动运行：

### 1. Cloudflare Pages（主站）
- **工作流**：[`.github/workflows/deploy-cloudflare-pages.yml`](.github/workflows/deploy-cloudflare-pages.yml)
- **触发条件**：推送 `docs/**`、`wrangler.toml` 或工作流文件改动到 `main`，或在 GitHub Actions 页面手动触发 `workflow_dispatch`。
- **运行流程**：自动检测 Cloudflare Pages 项目 `anan`（不存在时自动创建）→ 通过 `cloudflare/wrangler-action@v3` 上传 `docs/` 与 `docs/_headers` → 发布至 https://anan-1fj.pages.dev 。
- **所需 GitHub Actions Secrets**（位于仓库 `Settings → Secrets and variables → Actions`）：
  - `CLOUDFLARE_API_TOKEN`（需包含 `Account → Cloudflare Pages: Edit` 权限）
  - `CLOUDFLARE_ACCOUNT_ID`（Cloudflare 32 位账户 ID）

### 2. GitHub Pages（同步镜像）
- 仓库 **Settings → Pages** 配置为 `Deploy from a branch`，分支 `main`，目录 `/docs`。
- 根目录下的 `docs/.nojekyll` 会禁用 Jekyll 解析，确保所有静态资源原样输出至 https://antuotuo3000.github.io/Anan/ 。

---

## 免责声明

本站刊载的所有公司分析、高管档案、企业文化研究及估值讨论均为作者个人基于公开资料整理的独立研究与复盘笔记，仅用于学习交流，不构成任何形式的投资建议。