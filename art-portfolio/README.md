# KEee 的画集

用画笔记录想象与光影 · 深色科技风个人绘画作品集（纯静态 HTML / CSS / JS）

线上地址：https://KEee5215.github.io/art-portfolio/

## 本地预览

直接用浏览器打开 `index.html` 即可，无需安装依赖或构建。

## 新增 / 修改画作

1. 把图片放进 `images/` 目录（支持 JPG / PNG / WebP / GIF）
2. 在 `artworks.js` 的 `window.ARTWORKS` 数组中加一行：

```js
{ src: "images/market-2026-12-25.jpg" }
```

**命名规则**：`<作品名称>-YYYY-MM-DD.jpg`，例如 `market-2026-12-25.jpg`。
页面会自动提取作品名称与日期；若文件名不符合该格式，则显示默认名称「未命名作品 NN」，日期留空。
例如 `seaSide-2026-12-25..jpg` 因扩展名前多了一个点，会显示「未命名作品 02」；把文件名改成 `seaSide-2026-12-25.jpg` 后即可自动显示名称与日期。

**可选字段**（填了会覆盖文件名解析结果）：

```js
{
  src: "images/seaSide-2026-12-25..jpg",
  title: "海边",
  date: "2026-12-25",
  category: "风景",
  note: "傍晚的海边",
  width: 847,
  height: 345
}
```

- `category` 可省略：不填时 `app.js` 会按**文件名前缀**（第一个 `-` 之前的部分）自动归类，规则在 `app.js` 的 `CATEGORY_RULES` 中：
  - 风景：`sea / ocean / beach / sky / sunset / mountain / river / nature / landscape / cloud` 等
  - 人物：`portrait / face / person / people / character / girl / boy` 等
  - 场景：`market / subway / street / city / building / room / entry / shop / station` 等
  - 速写：`sketch / line / doodle / study / draft`
  - 概念：`abstract / dream / concept / imagine / fantasy`
  - 未命中任何关键词时归入「未分类」；显式填写 `category` 的优先级高于自动规则
- 顶部筛选按钮会根据实际出现的分类自动生成并统计数量
- `note` 会显示在「创作日志」中
- `width` / `height` 可选，用于避免图片加载时页面抖动；留空也会在加载后按真实比例自适应

**页面文字**：网站名、简介、关于我、联系邮箱在 `index.html` 中修改；配色在 `style.css` 顶部的 `:root` 变量中调整。

## 更新线上网站

```bash
git add .
git commit -m "更新画作"
git push
```

推送后 1–2 分钟刷新 GitHub Pages 地址即可看到更新（如未生效可强制刷新浏览器缓存）。

## 部署说明

本仓库 `KEee5215/art-portfolio` 通过 GitHub Pages 的 `main` 分支根目录发布，所有资源均使用相对路径，可直接在项目子路径 `/art-portfolio/` 下访问；原有的 `KEee5215.github.io` 主站不受影响。
