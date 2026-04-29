# 调研发现

## 简道云 API

### 基本信息
- 开放平台地址：https://open.jiandaoyun.com
- API 基础 URL：`https://api.jiandaoyun.com`
- 认证方式：API Key（在请求头中传递 `Authorization: Bearer <api_key>`）

### 核心 API 端点（待验证）
1. **获取应用列表**: `GET /api/v1/apps`
2. **获取表单列表**: `GET /api/v1/apps/{app_id}/forms`
3. **获取表单字段**: `GET /api/v1/forms/{form_id}/fields`
4. **获取表单数据**: `GET /api/v1/forms/{form_id}/entries`
5. **获取单条数据**: `GET /api/v1/entries/{entry_id}`

### 需要用户提供
- 简道云 API Key（在简道云后台 → 设置 → API 密钥 中获取）
- 或者在 open.jiandaoyun.com 注册开发者获取

## 模块结构
（待通过 API 获取）

## 数据映射
（待设计）
