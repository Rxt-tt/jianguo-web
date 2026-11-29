---
version: 1.0
name: Jiangguo-Zhichuang-Design-System
description: >-
  疆果智创 AI 电商内容创作平台专属融合设计系统：
  以 Claude（70%）的暖米白纸感画布、陶土红主色与克制 AI 编辑排版为主骨架；
  融合 Starbucks（20%）的绿洲深绿（产区溯源/合规认证）与仪式感哑光金（20 积分与会员商业化）；
  局部融入 Runway（10%）的影院级深炭黑画布（专用于 AI 三语宣传片关键帧与成片预览区）。
---

# 疆果智创 · 专属融合设计规范（DESIGN.md）

## 1. 视觉主题与融合原则
- **唯一主骨架（Claude 70%）**：全站字体层级、间距、圆角、卡片线条与表单交互严格统一，杜绝多风格拼接感。以暖米白（`#faf9f5`）为默认画布，陶土红（`#cc785c`）为主行动色，呼应新疆红枣、戈壁暖阳与农特产风土温度。
- **农产与商业识别（Starbucks 20%）**：深绿洲绿（`#1E3932`）仅用于产区溯源与合规认证标识；哑光仪式金（`#cba258`）**仅用于**积分余额、20 积分新手礼遇与会员主推卡，绝不泛滥作为普通装饰色。
- **视频创作暗箱（Runway 10%）**：仅在「AI 三语宣传视频工作台」切换为深炭黑影院画布（`#181715` / `#0c0c0b`），零多余装饰边框，突出竖屏宣传片与关键帧镜头质感。

## 2. 色彩系统（Color Tokens）
| 语义名称 | Token | Hex | 使用场景 |
| :--- | :--- | :--- | :--- |
| 陶土主色 | `--color-primary` | `#cc785c` | 主按钮（确认生成、领取积分）、核心交互高亮 |
| 陶土按压 | `--color-primary-hover` | `#b56247` | 主按钮悬停与按压态 |
| 暖米白画布 | `--color-canvas` | `#faf9f5` | 全站主背景 |
| 浅暖沙表面 | `--color-surface-soft` | `#f5f0e8` | 卡片底、分区底、页脚底 |
| 暖纸卡片底 | `--color-surface-card` | `#efe9de` | 次级面板、模板选中底 |
| 深墨主字 | `--color-ink` | `#141413` | 标题与核心信息 |
| 暖灰正文 | `--color-body` | `#3d3d3a` | 正文段落、说明文案 |
| 弱化辅助字 | `--color-muted` | `#6c6a64` | 提示文字、元数据 |
| 暖细线边框 | `--color-hairline` | `#e6dfd8` | 1px 卡片边界与分割线 |
| 绿洲深绿 | `--color-oasis` | `#1E3932` | 产区溯源徽章、标准月卡主推底、合规印章 |
| 绿洲浅底 | `--color-oasis-soft` | `#e6f0ec` | 绿色微底标签 |
| 会员仪式金 | `--color-gold` | `#cba258` | 积分徽章、VIP 边框、20 积分礼遇角标 |
| 会员淡金底 | `--color-gold-soft` | `#faf4e6` | 积分提示条底色 |
| 影院暗箱底 | `--color-cinema` | `#181715` | 视频工作台主画布（Runway 基因） |
| 影院暗卡片 | `--color-cinema-card` | `#23211e` | 视频分镜卡与播放器面板 |
| 合规通过绿 | `--color-success` | `#2f8f5b` | 《广告法》合规审核通过 |
| 合规警示黄 | `--color-warning` | `#c48b10` | 极限词/敏感词提醒 |
| 合规拦截红 | `--color-error` | `#c64545` | 违规词拦截提示 |

## 3. 排版与汉/维/哈三语 RTL 规范
- **标题字体**：衬线展示体 `"Songti SC", "Noto Serif SC", Georgia, serif`（传递人文与风土高级感）
- **界面正文**：无衬线 `"PingFang SC", "Inter", "Microsoft YaHei", system-ui, sans-serif`
- **维吾尔语 / 哈萨克语（阿拉伯字母连写）**：优先加载 `"Noto Naskh Arabic", "Scheherazade New", "Tahoma", serif`，严格启用 `dir="rtl"` 与 `text-align: right`，行高放宽至 `1.75` 以防止上下连写符号裁切。
- **数字排版**：积分余额、单价、任务进度统一启用 `font-variant-numeric: tabular-nums`。

## 4. 圆角与阴影
- 按钮：`9999px`（主行动胶囊）与 `10px`（工作台工具按钮）
- 卡片：`16px`（统一工作台卡片与定价卡片），默认使用 `1px solid #e6dfd8` 细线界定，仅成品海报/预览图使用柔和真实投影 `0 16px 40px rgba(20, 20, 19, 0.12)`。
- 禁用大面积刺眼霓虹渐变与杂乱多色光晕。
