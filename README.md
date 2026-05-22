# 云贵高原科学数据中心 (YGDC)

## Yunnan-Guizhou Plateau Scientific Data Center

一个面向云贵高原地区科学数据管理与展示的全栈 Web 门户，支持中英文双语切换，包含三维地球可视化首页、数据产品检索、新闻发布、数据汇交、可视化大屏和后台管理系统。

---

## 功能概览

### 前台页面（5 个）

| 页面 | 路径 | 功能 |
|------|------|------|
| **首页** | `/` | Cesium 三维地球展示云贵高原地形地貌，覆盖层含标题、搜索框 |
| **数据产品** | `/data-products` | 数据集检索、筛选（关键词/分类/排序）、详情抽屉、分页 |
| **相关新闻** | `/news` | 新闻列表（4 分类 Tab）、详情抽屉、分页 |
| **数据大屏** | `/dashboard` | ECharts 可视化：6 站点气候趋势（温度+降水）、分类占比、下载排行、用户增长 |
| **数据汇交** | `/data-submission` | 三步表单提交数据集元数据 + 文件上传 |

### 后台管理（6 页面，仅管理员）

| 页面 | 路径 | 功能 |
|------|------|------|
| 管理首页 | `/admin` | 产品数/新闻数/待审核/用户数概览卡片 |
| 产品管理 | `/admin/data-products` | Table 列表 + Modal 新增/编辑/删除 |
| 新闻管理 | `/admin/news` | Table 列表 + Modal 新增/编辑/删除 |
| 分类管理 | `/admin/categories` | Table 列表 + Modal 新增/编辑/删除 |
| 提交审核 | `/admin/submissions` | 列表 + 通过/驳回按钮 |
| 用户管理 | `/admin/users` | 列表 + 编辑角色/启用状态 |

### 全局功能

- 中/英文双语切换（i18next + Ant Design ConfigProvider 联动）
- 用户注册/登录（JWT 无状态认证）
- 全局搜索（Header + Hero 双重入口）
- 前台数据全适配器模式，`VITE_USE_MOCK=true/false` 一键切换真实/模拟 API

---

## 技术架构

```
┌─────────────────────────────────────────────────┐
│  前端 (React 18 + TypeScript + Vite)             │
│  Ant Design 5 + ECharts + Cesium.js             │
│  Zustand 状态管理 / react-i18next 国际化        │
├─────────────────────────────────────────────────┤
│  REST API (Axios → Spring Boot)                 │
├─────────────────────────────────────────────────┤
│  后端 (Java 17 + Spring Boot 3.4)               │
│  Spring Security + JWT / MyBatis-Plus          │
├─────────────────────────────────────────────────┤
│  PostgreSQL 16 + PostGIS / Redis 7              │
│  Docker Compose 管理基础设施                     │
└─────────────────────────────────────────────────┘
```

### 前端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19 | UI 框架 |
| TypeScript | 5.4 | 类型安全 |
| Vite | 6 | 构建工具 |
| Ant Design | 6 | 组件库 |
| React Router | 7 | 路由 |
| Zustand | 5 | 状态管理 |
| react-i18next | 17 | 国际化 |
| ECharts | 5 | 数据可视化 |
| Cesium | 1.128 | 三维地球引擎 |
| Axios | 1 | HTTP 客户端 |

### 后端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Java | 17 | 编程语言 |
| Spring Boot | 3.4.1 | 应用框架 |
| Spring Security | 6.x | 认证授权 |
| MyBatis-Plus | 3.5.9 | ORM |
| PostgreSQL | 16 | 数据库 |
| Redis | 7 | 缓存 |
| JWT (jjwt) | 0.12.6 | 令牌认证 |
| SpringDoc | 2.7 | API 文档 |

---

## 项目结构

```
ygdc-demo/
├── README.md
├── frontend/
│   └── yun-gui-plateau-data-center/
│       ├── package.json
│       ├── vite.config.ts
│       ├── .env.development
│       ├── index.html
│       └── src/
│           ├── api/          # API 抽象层（适配器模式：mock/real切换）
│           ├── components/   # 40+ 组件
│           │   ├── layout/   # AppLayout, AppHeader, AppFooter
│           │   ├── auth/     # LoginModal, RegisterModal
│           │   ├── home/     # CesiumHero, StatisticsBar, DataCategoryGrid...
│           │   ├── dashboard/# ClimateChart, CategoryChart, DownloadsChart...
│           │   ├── data-products/  # DataProductCard, FilterPanel, Detail
│           │   ├── news/     # NewsCard, NewsDetailDrawer
│           │   └── common/   # GlobalSearch, LanguageSwitch, ErrorBoundary
│           ├── pages/        # 12 页面组件（含 /admin/* 6 个管理页）
│           ├── store/        # Zustand stores (auth, app)
│           ├── i18n/         # 中英文词条
│           ├── router/       # 路由配置
│           ├── types/        # TypeScript 类型
│           └── utils/        # 工具函数
│
└── backend/
    └── ygdc-backend/
        ├── pom.xml           # 父 POM（阿里云镜像 + -parameters 编译）
        ├── docker-compose.yml # PostgreSQL + Redis
        ├── ygdc-common/      # 公共模块：ApiResponse, PageResult, 异常处理
        ├── ygdc-security/    # 安全模块：JWT, SecurityConfig
        ├── ygdc-modules/     # 业务模块
        │   └── src/main/java/com/ygdc/modules/
        │       ├── system/   # 用户认证 (AuthController)
        │       ├── dataproduct/  # 数据产品 CRUD
        │       ├── news/     # 新闻 CRUD
        │       ├── statistics/   # 统计概览 + 气候数据
        │       ├── submission/   # 数据汇交
        │       ├── file/     # MinIO 文件存储（可选）
        │       └── admin/    # 管理端 Controller（5 个）
        └── ygdc-admin/       # 启动模块
            └── src/main/resources/
                ├── application.yml
                └── db/schema.sql   # 数据库初始化
```

---

## 数据库表结构

| 表 | 说明 | 关键字段 |
|----|------|---------|
| `users` | 用户 | username, password(BCrypt), email, role(USER/ADMIN), enabled |
| `categories` | 数据分类 | name, icon, description, sort_order |
| `data_products` | 数据产品 | title, abstract_text, category_id, tags, author, doi, download, geometry(PostGIS) |
| `news` | 新闻 | title, summary, content, category(news/academic/notice), publish_date |
| `submissions` | 数据汇交 | user_id, title, abstract_text, keywords, contact_name, status(PENDING/APPROVED/REJECTED) |
| `data_files` | 数据文件 | product_id, file_name, file_size, minio_path |
| `download_logs` | 下载日志 | product_id, user_id, downloaded_at |
| `climate_data` | 气候数据 | station_name, year, avg_temp, total_precip, lat, lon, elevation |

---

## 快速启动

### 前置条件

- **Node.js** >= 18
- **Java** >= 17
- ** Docker Desktop** (Windows/Mac) 或 Docker Engine (Linux)
- **Maven** >= 3.9（或使用 IntelliJ IDEA 内置 Maven）
- **pnpm** / **npm** / **yarn**（任选其一）

### 1. 启动基础设施

```bash
cd backend/ygdc-backend
docker compose up -d
```

启动 PostgreSQL 16 (端口 5432) 和 Redis 7 (端口 6379)。

### 2. 启动后端

```bash
# 方式 A：IDEA 打开 backend/ygdc-backend，右键 Run YgdcApplication

# 方式 B：命令行
cd backend/ygdc-backend
mvn clean install -DskipTests
mvn -pl ygdc-admin spring-boot:run
```

后端运行在 `http://localhost:8080`。

首次启动会自动建表。然后需要导入种子数据：

```bash
curl -X POST http://localhost:8080/api/auth/setup  # 创建 admin/admin123
```

### 3. 启动前端

```bash
cd frontend/yun-gui-plateau-data-center
npm install
npm run dev
```

前端运行在 `http://localhost:3000`。

### 4. Cesium ION 令牌（三维地球）

首页的三维地球需要 Cesium ION 免费令牌：

1. 注册 https://ion.cesium.com/signup
2. 复制 Access Token
3. 编辑 `frontend/yun-gui-plateau-data-center/.env.development`，替换 `VITE_CESIUM_ION_TOKEN`

---

## API 端点清单

### 公开接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/data-products` | 数据产品列表（分页+筛选） |
| GET | `/api/data-products/detail/{id}` | 产品详情 |
| GET | `/api/data-products/search` | 全文搜索 |
| GET | `/api/categories` | 分类列表 |
| GET | `/api/news` | 新闻列表 |
| GET | `/api/news/detail/{id}` | 新闻详情 |
| GET | `/api/statistics/overview` | 统计概览 |
| GET | `/api/statistics/climate` | 气候数据（?station=昆明） |
| GET | `/api/statistics/climate/stations` | 气候站点列表 |
| POST | `/api/auth/login` | 登录 → JWT |
| POST | `/api/auth/register` | 注册 |
| POST | `/api/auth/setup` | 初始化管理员 |

### 认证接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/submissions` | 数据汇交（multipart） |

### 管理接口（需 ADMIN 角色）

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/admin/data-products` | 新增产品 |
| PUT | `/api/admin/data-products/{id}` | 编辑产品 |
| DELETE | `/api/admin/data-products/{id}` | 删除产品 |
| POST | `/api/admin/news` | 新增新闻 |
| PUT | `/api/admin/news/{id}` | 编辑新闻 |
| DELETE | `/api/admin/news/{id}` | 删除新闻 |
| POST | `/api/admin/categories` | 新增分类 |
| PUT | `/api/admin/categories/{id}` | 编辑分类 |
| DELETE | `/api/admin/categories/{id}` | 删除分类 |
| GET | `/api/admin/users` | 用户列表 |
| PUT | `/api/admin/users/{id}` | 编辑用户 |
| GET | `/api/admin/submissions` | 提交列表（?status=PENDING） |
| PUT | `/api/admin/submissions/{id}/status` | 审核通过/驳回 |

### API 文档

后端启动后访问 `http://localhost:8080/swagger/index.html`

---

## 测试账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin | admin123 | 管理员（全部功能） |
| demo | demo123 | 普通用户 |

`admin` 需先执行 `POST /api/auth/setup` 创建。`demo` 通过 `/api/auth/register` 注册。

---

## 环境变量

### 后端 (`application.yml`)

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `spring.datasource.url` | `jdbc:postgresql://localhost:5432/ygdc` | 数据库连接 |
| `spring.data.redis.host` | `localhost` | Redis 地址 |
| `ygdc.jwt.secret` | (内置) | JWT 签名密钥（生产环境需更换） |
| `ygdc.jwt.expiration` | `86400000` | Token 有效期（24h） |
| `minio.enabled` | `false` | 是否启用 MinIO 文件存储 |

### 前端 (`.env.development`)

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `VITE_USE_MOCK` | `false` | 是否使用模拟 API |
| `VITE_API_BASE_URL` | `http://localhost:8080/api` | 后端地址 |
| `VITE_CESIUM_ION_TOKEN` | (需自行注册) | Cesium ION 令牌 |

---

## 已知限制

1. **Elasticsearch**：搜索当前基于 PostgreSQL ILIKE，大数据量下应切换到 ES
2. **MinIO**：文件存储默认使用本地磁盘，生产环境应启用 MinIO
3. **Cesium**：5MB gzip 体积较大，首页首次加载约 3-5 秒
4. **地形瓦片**：Cesium ION 免费层 100 万次/月，适合中低流量
5. **响应式**：管理后台未针对移动端优化，建议桌面使用

---

## 后续可扩展

- [ ] 动态时空图谱（Leaflet 交互地图 + 时间轴）
- [ ] 三维地形模拟增强（数据图层着色）
- [ ] 数据产品下载计数（真实日志统计）
- [ ] Elasticsearch 全文检索
- [ ] Docker 化全栈部署（含 Spring Boot）
- [ ] 数据引用导出（RIS/BibTeX/CSV）
- [ ] 合作机构管理
- [ ] CI/CD Pipeline

---

## 许可证

本项目为演示项目 (Demo)，仅供展示和技术交流使用。

---

*最后更新：2026-05-21*
