# 旭网导航站（163 导航模板二次开发）

纯静态网址导航站，62 个页面，无后端依赖，直接部署到任意静态托管（Nginx / Apache / GitHub Pages / OSS）。

## 目录

- `*.html` —— 62 个栏目页，首页 `index.html`
- `css/` —— `nav.css` 布局样式、`s_form.css` 搜索框、`suggest.css` 联想下拉
- `js/` —— jQuery 1.4.4、导航交互、热搜、日志、搜索联想（yd / adapter / suggest-new）
- `images/` `feedback/` `include/` `se/` —— 图片与页面片段

## 站点能力

- 天气：浏览器直连 Open-Meteo（无 CORS 限制），泰安 36.19/117.08，5 天预报
- 热搜：`api.codelife.cc` 榜单接口，渲染「热门新闻」
- 搜索联想：360 建议接口（JSONP），下拉支持键盘上下选择
- 站内检索：全站分类目录 + 关键词过滤

## 版本

静态资源统一携带 `?20261219zs` 版本尾缀，改样式/脚本后把尾缀递增即可破缓存。

## 部署

上传全部文件到站点根目录即可，无需构建。