/**
 * 画作清单配置
 *
 * 新增作品只需两步：
 *   1. 把图片放进 images/ 目录
 *   2. 在下面数组里加一行 { src: "images/你的图片.jpg" }
 *
 * 命名规则：<作品名>-YYYY-MM-DD.jpg（例如 market-2026-12-25.jpg）
 * 程序会自动从文件名提取「作品名称」与「日期」；
 * 若文件名不符合该格式，则显示默认名称「未命名作品 NN」，日期留空。
 *
 * 可选字段（填了会覆盖自动提取的结果）：
 *   title    : 自定义作品名称
 *   date     : 自定义日期，格式 YYYY-MM-DD
 *   category : 分类名称，如「风景」「场景」「速写」，会出现在顶部分类筛选中
 *   note     : 创作日志 / 备注
 *   width, height : 图片像素尺寸（用于避免加载时页面抖动，可省略）
 */
window.ARTWORKS = [
  {
    src: "images/market-2026-12-25.jpg",
    width: 839,
    height: 348
  },
  {
    src: "images/seaSide-2026-12-25.jpg",
    width: 847,
    height: 345
  },
  {
    src: "images/subwayEntry-2026-12-25.jpg",
    width: 476,
    height: 611
  },
  {
    src: "images/sunset-2026-12-25.jpg",
    width: 865,
    height: 361
  },
    {
    src: "images/girl1-2026-12-25.jpg",
  },
      {
    src: "images/头发练习轻微仰视-2026-12-26.jpg",
  }
  
];
