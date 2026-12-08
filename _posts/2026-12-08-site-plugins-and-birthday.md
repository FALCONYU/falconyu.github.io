---
title: 关于本站：插件清单与建站日期
date: 2026-12-08 11:00:00 +0800
categories: [站点, 建站]
tags: [Jekyll, Chirpy, 插件]
description: 记录这个站点的建站日期、使用的 Jekyll 插件与外部组件，以及如何新增插件。
---

这是本站的第一篇正式文章，先把"这个站是怎么来的"写清楚：建站日期、技术栈、插件清单，以及以后加插件的方法。

## 建站日期

以仓库的第一次提交为准：

- **2025-08-06 15:19:52 +0800**
- 首个提交是 `Create README.md`，之后改成 `index.html`，站点开始运行。

2026-12-08 又做了一轮整理：默认中文、界面中英切换、头像压缩、评论与统计接入。这篇文章记录的是整理后的状态。

## 整体架构

```text
本地写 Markdown
      │
      ▼
git push → GitHub Actions（Build and Deploy）
      │
      ▼
Jekyll 构建 → GitHub Pages
```

站点是静态站，没有数据库和后端；评论、统计都由第三方脚本在浏览器里加载。

## 插件清单

以下版本来自当前构建环境（2026-12-08）。Jekyll 插件通过主题依赖自动加载，不需要在 `_config.yml` 里重复声明。

| 插件 | 版本 | 作用 |
|---|---|---|
| Jekyll | 4.4.1 | 静态站点生成器 |
| jekyll-theme-chirpy | 7.0.1 | 主题，同时带入下列插件 |
| jekyll-paginate | 1.1.0 | 首页分页 |
| jekyll-redirect-from | 0.16.0 | 旧链接重定向 |
| jekyll-seo-tag | 2.8.0 | SEO meta、Open Graph |
| jekyll-archives | 2.3.0 | 分类、标签、归档页 |
| jekyll-sitemap | 1.4.0 | 生成 `sitemap.xml` |
| jekyll-include-cache | 0.2.1 | 缓存 include，加快构建 |
| kramdown | 2.5.1 | Markdown 解析 |
| rouge | 4.6.0 | 代码高亮 |
| html-proofer | 4.4.3 | CI 中的链接检查（不参与运行时） |

说明：

- **Feed** 由 Chirpy 自带的 `assets/feed.xml` 生成，不依赖 `jekyll-feed`；
- **分页**由 `jekyll-paginate` 完成，每页 10 篇（`paginate: 10`）；
- **搜索**是主题内置的 SimpleJekyllSearch，构建时生成 `search.json`，不需要额外插件；
- **PWA** 由主题的 service worker 提供，可在浏览器里"安装"本站。

## 站外组件

| 组件 | 用途 |
|---|---|
| utterances | 基于 GitHub Issues 的评论 |
| GoatCounter | 无 Cookie 的访问统计（`falconyu.goatcounter.com`） |
| `assets/js/lang-toggle.js` | 侧边栏中英文界面切换 |
| GitHub Actions | 构建与部署 |
| GitHub Pages | 静态托管 |

GitHub Actions 使用的官方 action：

- `actions/checkout@v4`
- `actions/configure-pages@v4`
- `ruby/setup-ruby@v1`
- `actions/upload-pages-artifact@v3`
- `actions/deploy-pages@v4`

## 以后怎么加插件

1. 在 `Gemfile` 里加一行 `gem "插件名"`；
2. 在 `_config.yml` 的 `plugins:` 列表里写上插件名（主题已带的插件可省略）；
3. 本地 `bundle install` 后跑 `jekyll serve` 验证；
4. 提交推送，Actions 会用 `bundle exec jekyll build` 自动安装并构建。

注意：GitHub Pages 的**原生构建**只允许白名单插件；本站用的是 GitHub Actions 构建，所以不受这个限制，但依赖要写进 `Gemfile`，否则 CI 里会缺 gem。

## 小结

- 建站：**2025-08-06**
- 生成器：Jekyll 4.4.1
- 主题：Chirpy 7.0.1
- 插件：paginate / redirect-from / seo-tag / archives / sitemap / include-cache / kramdown / rouge
- 评论：utterances
- 统计：GoatCounter
- 部署：GitHub Actions → GitHub Pages

这篇文章本身也算一次验证：如果评论区正常出现、GoatCounter 有访问记录，说明整条链路是通的。
