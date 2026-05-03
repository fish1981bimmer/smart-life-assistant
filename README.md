# 智能生活助手

一个聚合多个免费API的智能生活助手Web应用，提供天气、汇率、名言、笑话、萌宠图片等信息。

## 功能特性

- 🌤️ **天气预报** - 基于Open-Meteo API的实时天气信息
- 💱 **汇率查询** - 基于Frankfurter API的实时汇率数据
- 💭 **每日一句** - 每日励志名言（含备用名言库）
- 😄 **今日一笑** - 每日笑话，轻松一下
- 🐱 **今日萌宠** - 随机猫咪图片，治愈心情
- 📍 **位置信息** - 基于IP的自动定位
- ⏰ **实时时钟** - 显示当前时间和日期
- 🔄 **一键刷新** - 手动刷新所有内容

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS
- **UI**: React 18

## 使用的免费API

| API | 用途 | 是否需要认证 |
|-----|------|-------------|
| [Open-Meteo](https://open-meteo.com/) | 天气预报 | ❌ 不需要 |
| [Frankfurter](https://api.frankfurter.app/) | 汇率查询 | ❌ 不需要 |
| [GeoJS](https://get.geojs.io/) | IP定位 | ❌ 不需要 |
| [Quotable](https://api.quotable.io/) | 名言获取 | ❌ 不需要 |
| [JokeAPI](https://sv443.net/jokeapi/v2/) | 笑话获取 | ❌ 不需要 |
| [The Cat API](https://thecatapi.com/) | 猫咪图片 | ❌ 不需要 |

## 快速开始

### 前置要求

- Node.js 18+ 
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
smart-life-assistant/
├── app/
│   ├── globals.css       # 全局样式
│   ├── layout.tsx        # 根布局
│   └── page.tsx          # 主页面
├── public/               # 静态资源
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript配置
├── tailwind.config.js   # TailwindCSS配置
├── next.config.js       # Next.js配置
└── README.md            # 项目文档
```

## 功能说明

### 天气预报

- 自动根据IP定位获取当前位置天气
- 显示当前温度、天气描述
- 显示当日最高/最低温度
- 支持多种天气状况显示

### 汇率查询

- 基准货币：EUR（欧元）
- 显示主要货币汇率：CNY、EUR、JPY
- 实时汇率数据

### 每日一句

- 随机获取励志名言
- 显示名言内容和作者
- API失败时使用备用名言库

### 今日一笑

- 随机获取笑话
- 支持单段笑话和问答式笑话
- 安全模式，过滤不当内容

### 今日萌宠

- 随机获取猫咪图片
- 高质量图片展示
- API失败时使用备用图片

### 位置信息

- 基于IP自动定位
- 显示城市、国家信息
- 显示经纬度坐标

## 错误处理

应用内置了完善的错误处理机制：

- API调用失败时使用备用数据
- 网络错误时显示友好提示
- 加载状态显示
- 刷新按钮禁用状态管理

## 响应式设计

- 移动端优先设计
- 支持多种屏幕尺寸
- 卡片式布局，自适应网格

## 部署

### Vercel部署

1. 将代码推送到GitHub
2. 在Vercel中导入项目
3. 自动部署完成

### 其他平台

支持部署到任何支持Next.js的平台：
- Netlify
- Railway
- Render
- 自建服务器

## 开发说明

### 添加新的API

1. 在`app/page.tsx`中添加新的状态
2. 创建fetch函数
3. 在useEffect中调用
4. 在UI中显示数据

### 修改样式

使用TailwindCSS类名修改样式，主要样式文件：
- `app/globals.css` - 全局样式
- `app/page.tsx` - 组件样式

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request！

## 联系方式

如有问题或建议，请通过以下方式联系：
- GitHub Issues
- Email: your-email@example.com

---

由 Hermes Agent 构建 🤖
