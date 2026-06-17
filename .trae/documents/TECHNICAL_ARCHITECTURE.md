# 多语种在线学习平台 — 技术架构文档

## 1. 架构设计

```mermaid
flowchart LR
    subgraph Client[浏览器前端]
        A[React 18 SPA]
        A1[React Router 6]
        A2[Zustand 状态]
        A3[Tailwind CSS 3]
        A4[Framer Motion]
    end

    subgraph Assets[静态资源]
        B1[Google Fonts]
        B2[本地 SVG 图标]
        B3[Mock JSON 数据]
    end

    A --> A1
    A --> A2
    A --> A3
    A --> A4
    A --> B1
    A --> B2
    A --> B3
```

无后端服务；所有数据通过内置 mock JSON 模拟，登录态通过 localStorage 持久化。

## 2. 技术栈说明

- **构建工具**：Vite 5（`create-vite` 模板 `react-swc`）
- **框架**：React 18 + React Router DOM 6
- **样式**：Tailwind CSS 3 + 自定义 CSS 变量层（用于衬线/语种色板/纸张纹理）
- **状态管理**：Zustand 4（轻量、零样板）
- **动效**：Framer Motion 11（页面切换、字符浮现、能力雷达悬停）
- **图标**：自定义内联 SVG（不引入图标库，保持编辑室风格）
- **字体**：Google Fonts 远程加载（Fraunces / Inter Tight / Noto Serif JP / Noto Serif KR）
- **数据**：本地 mock JSON（课程、章节、单词、语法题、帖子、成就）
- **后端**：无（前端完整自洽）
- **数据库**：无

## 3. 路由定义

| 路由 | 用途 | 鉴权 |
|------|------|------|
| `/` | 首页（英雄区、语种入口、热门课程、社区精选、成就预览） | 公开 |
| `/catalog` | 课程目录（语种 + 等级 + 类型筛选） | 公开 |
| `/course/:id` | 课程详情（章节大纲、讲师、配套资源） | 公开 |
| `/lesson/:courseId/:chapterId/:moduleType` | 学习训练室（4 大模块） | 公开（试学） |
| `/dashboard` | 个人学习台（雷达图、日历、打卡） | 需登录 |
| `/community` | 社区话题流 | 公开（仅阅读） |
| `/achievements` | 成就勋章墙 | 公开（仅查看自己） |
| `/auth` | 登录 / 注册（Tab 切换） | 公开 |
| `*` | 404 编辑室工坊主题页 | 公开 |

## 4. API 定义（前端 Mock 层）

本项目无后端，但通过统一 service 层封装数据访问，便于未来接入真实接口。

```ts
// src/services/course.ts
export interface Course {
  id: string;
  language: 'en' | 'jp' | 'kr';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1' | 'TOPIK1' | 'TOPIK2' | 'TOPIK3' | 'TOPIK4' | 'TOPIK5' | 'TOPIK6';
  title: string;
  subtitle: string;
  description: string;
  coverColor: string;
  duration: number;        // 分钟
  learners: number;
  rating: number;
  modules: ('vocab' | 'grammar' | 'speaking' | 'listening')[];
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  title: string;
  duration: number;
  status: 'completed' | 'current' | 'locked';
  wordCount: number;
}

export interface VocabCard {
  id: string;
  word: string;
  reading?: string;        // 日文振り仮名
  romaji?: string;         // 罗马音
  pinyin?: string;
  translation: string;
  example: string;
  exampleTranslation: string;
  audio: string;           // mock url
}

export interface GrammarQuestion {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface CommunityPost {
  id: string;
  author: { name: string; avatar: string };
  language: 'en' | 'jp' | 'kr' | 'all';
  title: string;
  excerpt: string;
  tags: string[];
  likes: number;
  replies: number;
  createdAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;            // svg 标识
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
  progress: number;        // 0-100
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedAt: string;
  streak: number;
  totalMinutes: number;
  vocabMastered: number;
  abilities: { listening: number; speaking: number; reading: number; writing: number; grammar: number; vocab: number };
}
```

## 5. 服务端架构图

无后端，本节不适用。

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    USER ||--o{ PROGRESS : has
    USER ||--o{ POST : creates
    USER ||--o{ ACHIEVEMENT_UNLOCK : earns
    COURSE ||--o{ CHAPTER : contains
    CHAPTER ||--o{ VOCAB_CARD : has
    CHAPTER ||--o{ GRAMMAR_QUESTION : has
    COURSE ||--o{ PROGRESS : tracks
    POST ||--o{ REPLY : has
    ACHIEVEMENT ||--o{ ACHIEVEMENT_UNLOCK : unlocks

    USER {
      string id
      string name
      string email
      string avatar
      date joinedAt
    }
    COURSE {
      string id
      string language
      string level
      string title
      int duration
    }
    CHAPTER {
      string id
      string courseId
      string title
      int wordCount
    }
    PROGRESS {
      string userId
      string courseId
      string chapterId
      int percent
    }
    ACHIEVEMENT {
      string id
      string title
      string rarity
    }
    ACHIEVEMENT_UNLOCK {
      string userId
      string achievementId
      date unlockedAt
    }
    POST {
      string id
      string authorId
      string language
      string title
    }
```

### 6.2 数据定义（Mock JSON 初始化）

```json
// src/data/courses.json
[
  {
    "id": "en-a2-travel",
    "language": "en",
    "level": "A2",
    "title": "Travel English Essentials",
    "subtitle": "From airport check-in to local cafes",
    "duration": 720,
    "learners": 18420,
    "rating": 4.8,
    "modules": ["vocab", "listening", "speaking", "grammar"],
    "chapters": [
      { "id": "ch1", "title": "At the Airport", "wordCount": 28, "status": "completed" },
      { "id": "ch2", "title": "Hotel Conversations", "wordCount": 32, "status": "current" },
      { "id": "ch3", "title": "Ordering Food", "wordCount": 36, "status": "locked" }
    ]
  }
]
```

> 全部 mock 数据存放于 `src/data/*.json`，包含 `courses.json` `vocab-en.json` `vocab-jp.json` `vocab-kr.json` `grammar.json` `posts.json` `achievements.json` `users.json`。
