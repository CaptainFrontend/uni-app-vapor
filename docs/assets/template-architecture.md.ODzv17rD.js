import{_ as a,o as n,c as p,a0 as e}from"./chunks/framework.BOuI0DFL.js";const m=JSON.parse('{"title":"uni-app-vapor Vapor + TypeScript 模板架构说明（Template Architecture）","description":"","frontmatter":{},"headers":[],"relativePath":"template-architecture.md","filePath":"template-architecture.md"}'),t={name:"template-architecture.md"};function i(l,s,o,c,r,u){return n(),p("div",null,[...s[0]||(s[0]=[e(`<h1 id="uni-app-vapor-vapor-typescript-模板架构说明-template-architecture" tabindex="-1">uni-app-vapor Vapor + TypeScript 模板架构说明（Template Architecture） <a class="header-anchor" href="#uni-app-vapor-vapor-typescript-模板架构说明-template-architecture" aria-label="Permalink to &quot;uni-app-vapor Vapor + TypeScript 模板架构说明（Template Architecture）&quot;">​</a></h1><blockquote><p>技术基线：uni-app X · Vue 3 · Vapor Only · TypeScript · Wot UI X</p></blockquote><hr><h2 id="_1-核心架构原则" tabindex="-1">1. 核心架构原则 <a class="header-anchor" href="#_1-核心架构原则" aria-label="Permalink to &quot;1. 核心架构原则&quot;">​</a></h2><ol><li><strong>单一 Vapor 运行模式（Vapor Only）</strong>： <ul><li><code>manifest.config.ts</code> 中 <code>uni-app-x.vapor</code> 固定为 <code>true</code>，<code>vapor-default-script-lang</code> 设为 <code>ts</code>。</li><li>已彻底移除 <code>src/store/vdom/</code>、<code>x-pinia-s</code> 及 <code>!VUE3-VAPOR</code> 条件编译分支，所有平台统一运行在官方 Pinia + Vapor 模式。</li></ul></li><li><strong>TypeScript 优先，UTS 边界清晰</strong>： <ul><li>业务层（API、Models、Types、Services、Stores、Composables、Utils、路由、请求、UI 适配层）与 <code>.uvue</code> 页面/组件脚本（<code>&lt;script setup lang=&quot;ts&quot;&gt;</code>）统一使用 TypeScript，接受 <code>tsc --strict</code> 端到端类型校验。</li><li>UTS 仅保留于 <code>uni_modules/</code> 原生插件边界；应用入口 <code>main.ts</code> 与编译期平台常量 <code>src/config/env/platform.ts</code> 均已统一使用 TypeScript。</li></ul></li></ol><hr><h2 id="_2-目录结构总览" tabindex="-1">2. 目录结构总览 <a class="header-anchor" href="#_2-目录结构总览" aria-label="Permalink to &quot;2. 目录结构总览&quot;">​</a></h2><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>uni-app-vapor/</span></span>
<span class="line"><span>├── App.uvue                   # 应用根组件（&lt;script setup lang=&quot;ts&quot;&gt;）</span></span>
<span class="line"><span>├── main.ts                    # uni-app X 应用入口（TypeScript）</span></span>
<span class="line"><span>├── manifest.config.ts         # manifest.json 唯一真源</span></span>
<span class="line"><span>├── pages.config.json          # pages.json 静态配置基准</span></span>
<span class="line"><span>├── theme.json                 # 亮/暗模式原生导航栏与 TabBar 色板</span></span>
<span class="line"><span>├── vite.config.ts             # Vite + uni-app X + Tailwind + 自研插件流水线</span></span>
<span class="line"><span>├── src/</span></span>
<span class="line"><span>│   ├── api/                   # 接口定义与强类型模型（.ts）</span></span>
<span class="line"><span>│   ├── components/            # 公共组件（base / display / feedback / AppText / AppToast / NavBar）</span></span>
<span class="line"><span>│   ├── config/                # 环境变量、字体、隐私配置与平台常量（.ts）</span></span>
<span class="line"><span>│   ├── hooks/                 # 组合式 Hooks（useAppRoot.ts / useBackPressExit.ts）</span></span>
<span class="line"><span>│   ├── http/                  # 请求实例、拦截器、Token 刷新与错误处理（.ts）</span></span>
<span class="line"><span>│   ├── i18n/                  # 国际化配置与语言包（.ts + .json）</span></span>
<span class="line"><span>│   ├── layouts/               # 页面布局容器（default / empty / navbar）</span></span>
<span class="line"><span>│   ├── pages/                 # 主包 Tab 页面（index / basic / function / ai / me）</span></span>
<span class="line"><span>│   ├── router/                # 路由实例与全局守卫（.ts）</span></span>
<span class="line"><span>│   ├── store/                 # 单一 Vapor Pinia Store（index.ts / pinia.ts / types.ts / modules/*.ts）</span></span>
<span class="line"><span>│   ├── style/                 # 全局样式入口</span></span>
<span class="line"><span>│   ├── sub/                   # 分包页面（auth / privacy / webview / examples）</span></span>
<span class="line"><span>│   ├── tabbar/                # TabBar 状态机、策略与 UI</span></span>
<span class="line"><span>│   ├── theme/                 # 主题计算、状态管理与 Wot UI X 映射（.ts）</span></span>
<span class="line"><span>│   ├── types/                 # 全局 TypeScript 声明（uni.d.ts / uni-modules.d.ts 等）</span></span>
<span class="line"><span>│   ├── ui/                    # UI 适配层与 Design Tokens（含 generated 产物）</span></span>
<span class="line"><span>│   └── utils/                 # 系统信息、权限、跳转登录、日志上报与 Toast 工具（.ts）</span></span>
<span class="line"><span>├── plugins/                   # 自研 Vite 插件（自动路由、分包、布局、TabBar、HBuilderX 兼容）</span></span>
<span class="line"><span>├── scripts/                   # 工程化脚本（含 generate-tokens.mjs、api-generate.mjs 等）</span></span>
<span class="line"><span>├── uni_modules/               # 跨端原生/JS 插件（含 wot-ui-x）</span></span>
<span class="line"><span>└── tests/                     # Vitest 单元测试</span></span></code></pre></div>`,8)])])}const h=a(t,[["render",i]]);export{m as __pageData,h as default};
