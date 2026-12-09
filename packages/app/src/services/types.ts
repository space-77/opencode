/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA DOC2TS                        ##
 * ##                                                           ##
 * ## AUTHOR: space-77                                          ##
 * ## SOURCE: https://github.com/space-77/doc2ts                ##
 * ---------------------------------------------------------------
 */

export namespace EnumLists {
  export enum Status {
    "pending" = "pending",
    "running" = "running",
    "stopped" = "stopped",
    "error" = "error",
    "destroyed" = "destroyed",
  }
  export enum AgentType {
    "cloud" = "cloud",
    "local" = "local",
  }
  export enum AccessMode {
    "container_name" = "container_name",
    "ip_port" = "ip_port",
  }
  export enum Status1 {
    "pending" = "pending",
    "active" = "active",
    "completed" = "completed",
    "skipped" = "skipped",
  }
  export enum Status2 {
    "pending" = "pending",
    "active" = "active",
    "completed" = "completed",
    "skipped" = "skipped",
  }
  export enum RuleType {
    "whitelist" = "whitelist",
    "percentage" = "percentage",
  }
  export enum OperationType {
    "create" = "create",
    "start" = "start",
    "stop" = "stop",
    "delete" = "delete",
    "restart" = "restart",
    "config_write" = "config_write",
    "config_delete" = "config_delete",
    "template_write" = "template_write",
    "tmpl_skill_write" = "tmpl_skill_write",
    "tmpl_tool_write" = "tmpl_tool_write",
    "model_sync" = "model_sync",
    "cfg_batch_sync" = "cfg_batch_sync",
    "ct_batch_restart" = "ct_batch_restart",
    "offline_write" = "offline_write",
  }
  export enum OperationResult {
    "success" = "success",
    "failed" = "failed",
  }
  export enum CheckType {
    "container_status" = "container_status",
    "service_health" = "service_health",
  }
  export enum CheckResult {
    "success" = "success",
    "failed" = "failed",
  }
  export enum Type {
    "workspace" = "workspace",
    "skill" = "skill",
  }
  export enum Type1 {
    "positive" = "positive",
    "negative" = "negative",
  }
  export enum Type2 {
    "positive" = "positive",
    "negative" = "negative",
  }
  export enum Type3 {
    "positive" = "positive",
    "negative" = "negative",
  }
  export enum Type4 {
    "positive" = "positive",
    "negative" = "negative",
  }
  export enum Type5 {
    "positive" = "positive",
    "negative" = "negative",
  }
  export enum Type6 {
    "npm" = "npm",
    "pip" = "pip",
    "linux" = "linux",
  }
  export enum Source {
    "human" = "human",
    "agent" = "agent",
  }
  export enum Type7 {
    "npm" = "npm",
    "pip" = "pip",
    "linux" = "linux",
  }
  export enum Type8 {
    "npm" = "npm",
    "pip" = "pip",
    "linux" = "linux",
  }
  export enum SortBy {
    "hitCount" = "hitCount",
    "createdAt" = "createdAt",
  }
  export enum SortOrder {
    "asc" = "asc",
    "desc" = "desc",
  }
  export enum Type9 {
    "npm" = "npm",
    "pip" = "pip",
    "linux" = "linux",
  }
  export enum Type10 {
    "npm" = "npm",
    "pip" = "pip",
    "linux" = "linux",
  }
  export enum Strategy {
    "index" = "index",
    "native" = "native",
  }
  export enum Mirror {
    "apt" = "apt",
    "pip" = "pip",
    "npm" = "npm",
    "cdn" = "cdn",
  }
  export enum Name {
    "apt" = "apt",
    "pip" = "pip",
    "npm" = "npm",
    "cdn" = "cdn",
  }
  export enum TaskTypes {
    "collect" = "collect",
    "export" = "export",
    "import" = "import",
  }
  export enum TaskStatuses {
    "queued" = "queued",
    "running" = "running",
    "succeeded" = "succeeded",
    "failed" = "failed",
    "canceled" = "canceled",
  }
  export enum TaskStages {
    "preparing" = "preparing",
    "resolving" = "resolving",
    "downloading" = "downloading",
    "packing" = "packing",
    "installing" = "installing",
    "finishing" = "finishing",
  }
  export enum Type11 {
    "collect" = "collect",
    "export" = "export",
    "import" = "import",
  }
  export enum Status3 {
    "queued" = "queued",
    "running" = "running",
    "succeeded" = "succeeded",
    "failed" = "failed",
    "canceled" = "canceled",
  }
  export enum Stage {
    "preparing" = "preparing",
    "resolving" = "resolving",
    "downloading" = "downloading",
    "packing" = "packing",
    "installing" = "installing",
    "finishing" = "finishing",
  }
  export enum ResultKind {
    "json" = "json",
    "stream" = "stream",
  }
  export enum SchemaVersion {
    "v1" = "v1",
  }
  export enum SchemaVersion1 {
    "v2" = "v2",
  }
  export enum SchemaVersion2 {
    "v2" = "v2",
  }
  export enum FileName {
    "AGENTS.md" = "AGENTS.md",
    "opencode.jsonc" = "opencode.jsonc",
    "userinfo.jsonc" = "userinfo.jsonc",
  }
  export enum ResultMode {
    "json" = "json",
    "file" = "file",
  }
  export enum Result {
    "success" = "success",
    "failed" = "failed",
  }
  export enum Status4 {
    "running" = "running",
    "success" = "success",
    "failed" = "failed",
  }
  export enum Type12 {
    "positive" = "positive",
    "negative" = "negative",
  }
  export enum Type13 {
    "npm" = "npm",
    "pip" = "pip",
    "linux" = "linux",
  }
  export enum Type14 {
    "collect" = "collect",
    "export" = "export",
    "import" = "import",
  }
  export enum Status5 {
    "queued" = "queued",
    "running" = "running",
    "succeeded" = "succeeded",
    "failed" = "failed",
    "canceled" = "canceled",
  }
}

export namespace __common__ {
  export interface ApiEnvelopeDto {
    /**
     * @example 200
     * @description 业务状态码，200 表示成功，非 200 表示异常
     */
    code: number
    /**
     * @description 响应数据
     */
    data: object | null
    /**
     * @example success
     * @description 提示信息
     */
    message: string
  }

  export interface ContainerEntity {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 容器唯一标识符 (UUID)
     */
    id: string
    /**
     * @example user123
     * @description 用户 ID
     */
    userId: string
    /**
     * @example 张三
     * @description 用户名称
     */
    userName: string
    /**
     * @example nick
     * @description 用户昵称
     */
    nickName: string
    /**
     * @example abc123def456
     * @description Docker 容器 ID
     */
    dockerContainerId: string | null
    /**
     * @example user123-agent
     * @description 容器名称
     */
    containerName: string
    /**
     * @example running
     * @description 容器状态
     */
    status: EnumLists.Status
    /**
     * @example opencode
     * @description Agent 名称
     */
    agentName: string
    /**
     * @example cloud
     * @description Agent 类型
     */
    agentType: EnumLists.AgentType
    /**
     * @example 1.0.0
     * @description Agent 版本号
     */
    agentVersion: string | null
    /**
     * @example /workspace/default
     * @description 工作目录路径
     */
    workDirectory: string
    /**
     * @example 5354
     * @description 容器内部端口
     */
    containerPort: number | null
    /**
     * @example 60001
     * @description 宿主机端口
     */
    hostPort: number | null
    /**
     * @example /agent-proxy/123e4567-e89b-12d3-a456-426614174000
     * @description 转发路径
     */
    forwardPath: string | null
    /**
     * @example container_name
     * @description 访问模式
     */
    accessMode: EnumLists.AccessMode
    /**
     * @example http://localhost:3000/agent-proxy/123e4567-e89b-12d3-a456-426614174000
     * @description 连接 URL
     */
    connectionUrl: string | null
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 最后心跳时间
     */
    heartbeatAt: string | null
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 最近一次启动尝试时间（心跳自愈冷却判定用）
     */
    lastStartAttemptAt: string | null
    /**
     * @example 1.0
     * @description CPU 限制
     */
    cpuLimit: string | null
    /**
     * @example 512M
     * @description 内存限制
     */
    memoryLimit: string | null
    /**
     * @example 60
     * @description 容器级空闲超时（分钟）；null 时回退全局 HEARTBEAT_TIMEOUT
     */
    idleTimeoutMinutes: number | null
    /**
     * @example Container failed to start
     * @description 错误消息
     */
    errorMessage: string | null
    /**
     * @description 健康检查失败次数
     */
    healthFailCount: number
    /**
     * @example 2024-01-15T10:00:00.000Z
     * @description 创建时间
     */
    createdAt: string
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 更新时间
     */
    updatedAt: string
  }

  export interface CreateContainerDto {
    /**
     * @example cloud
     * @description Agent 类型 (Agent Type)
     */
    agentType?: EnumLists.AgentType
    /**
     * @example opencode
     * @description Agent 名称
     */
    agentName?: string
  }

  export interface CreateWorkspaceFolderDto {
    /**
     * @example my-project
     * @description 工作区子文件夹名称；不传则使用 UUID 自动生成
     */
    folderName?: string
  }

  export interface WorkspaceFolderResponseDto {
    /**
     * @example 550e8400-e29b-41d4-a716-446655440000
     * @description 创建的文件夹名称
     */
    folderName: string
    /**
     * @example /workspace/550e8400-e29b-41d4-a716-446655440000
     * @description 容器内完整路径
     */
    path: string
  }

  export interface ContainerStatsDto {
    /**
     * @example 0.50%
     * @description CPU 使用率
     */
    cpuPercent: string
    /**
     * @example 0.50%
     * @description CPU 总量
     */
    cpuTotal: string
    /**
     * @example 1.0
     * @description CPU 核心数限制
     */
    cpuCores: string
    /**
     * @example 128MiB
     * @description 内存使用量
     */
    memoryUsage: string
    /**
     * @example 0B
     * @description 内存缓存
     */
    memoryCache: string
    /**
     * @example 512MiB
     * @description 内存限制
     */
    memoryLimit: string
    /**
     * @example 0B
     * @description 容器大小
     */
    containerSize: string
    /**
     * @example 0B
     * @description 虚拟大小
     */
    virtualSize: string
  }

  export interface ContainerDetailResponseDto {
    /**
     * @description 容器信息
     */
    container: {
      /**
       * @example 123e4567-e89b-12d3-a456-426614174000
       * @description 容器唯一标识符 (UUID)
       */
      id: string
      /**
       * @example user123
       * @description 用户 ID
       */
      userId: string
      /**
       * @example 张三
       * @description 用户名称
       */
      userName: string
      /**
       * @example nick
       * @description 用户昵称
       */
      nickName: string
      /**
       * @example abc123def456
       * @description Docker 容器 ID
       */
      dockerContainerId: string | null
      /**
       * @example user123-agent
       * @description 容器名称
       */
      containerName: string
      /**
       * @example running
       * @description 容器状态
       */
      status: Status
      /**
       * @example opencode
       * @description Agent 名称
       */
      agentName: string
      /**
       * @example cloud
       * @description Agent 类型
       */
      agentType: AgentType
      /**
       * @example 1.0.0
       * @description Agent 版本号
       */
      agentVersion: string | null
      /**
       * @example /workspace/default
       * @description 工作目录路径
       */
      workDirectory: string
      /**
       * @example 5354
       * @description 容器内部端口
       */
      containerPort: number | null
      /**
       * @example 60001
       * @description 宿主机端口
       */
      hostPort: number | null
      /**
       * @example /agent-proxy/123e4567-e89b-12d3-a456-426614174000
       * @description 转发路径
       */
      forwardPath: string | null
      /**
       * @example container_name
       * @description 访问模式
       */
      accessMode: AccessMode
      /**
       * @example http://localhost:3000/agent-proxy/123e4567-e89b-12d3-a456-426614174000
       * @description 连接 URL
       */
      connectionUrl: string | null
      /**
       * @example 2024-01-15T10:30:00.000Z
       * @description 最后心跳时间
       */
      heartbeatAt: string | null
      /**
       * @example 2024-01-15T10:30:00.000Z
       * @description 最近一次启动尝试时间（心跳自愈冷却判定用）
       */
      lastStartAttemptAt: string | null
      /**
       * @example 1.0
       * @description CPU 限制
       */
      cpuLimit: string | null
      /**
       * @example 512M
       * @description 内存限制
       */
      memoryLimit: string | null
      /**
       * @example 60
       * @description 容器级空闲超时（分钟）；null 时回退全局 HEARTBEAT_TIMEOUT
       */
      idleTimeoutMinutes: number | null
      /**
       * @example Container failed to start
       * @description 错误消息
       */
      errorMessage: string | null
      /**
       * @description 健康检查失败次数
       */
      healthFailCount: number
      /**
       * @example 2024-01-15T10:00:00.000Z
       * @description 创建时间
       */
      createdAt: string
      /**
       * @example 2024-01-15T10:30:00.000Z
       * @description 更新时间
       */
      updatedAt: string
    }
    /**
     * @description 容器运行时统计（仅 running 状态时有值）
     */
    stats: {
      /**
       * @example 0.50%
       * @description CPU 使用率
       */
      cpuPercent: string
      /**
       * @example 0.50%
       * @description CPU 总量
       */
      cpuTotal: string
      /**
       * @example 1.0
       * @description CPU 核心数限制
       */
      cpuCores: string
      /**
       * @example 128MiB
       * @description 内存使用量
       */
      memoryUsage: string
      /**
       * @example 0B
       * @description 内存缓存
       */
      memoryCache: string
      /**
       * @example 512MiB
       * @description 内存限制
       */
      memoryLimit: string
      /**
       * @example 0B
       * @description 容器大小
       */
      containerSize: string
      /**
       * @example 0B
       * @description 虚拟大小
       */
      virtualSize: string
    } | null
  }

  export interface QueryContainersDto {
    /**
     * @example 1
     * @description 页码（从 1 开始）
     */
    page?: number
    /**
     * @example 20
     * @description 每页条数（最大 100）
     */
    pageSize?: number
    /**
     * @description 按容器状态过滤
     */
    status?: EnumLists.Status
    /**
     * @example dev
     * @description 按 agentName 模糊匹配（大小写不敏感）
     */
    keyword?: string
  }

  export interface PaginatedContainersResponseDto {
    /**
     * @description 容器列表
     */
    items: Array<__common__.ContainerEntity>
    /**
     * @example 42
     * @description 符合条件的总数
     */
    total: number
    /**
     * @example 1
     * @description 当前页码
     */
    page: number
    /**
     * @example 20
     * @description 每页条数
     */
    pageSize: number
  }

  export interface UpdateContainerDto {
    /**
     * @example my-dev-agent
     * @description Agent 名称（同一 userId + agentType 下唯一）
     */
    agentName?: string
    /**
     * @example 4
     * @description CPU 限制：数字字符串（核数，如 "2"、"0.5"）
     */
    cpuLimit?: string
    /**
     * @example 4g
     * @description 内存限制：数字 + 单位（如 "2g"、"512m"、"1t"）
     */
    memoryLimit?: string
    /**
     * @example /workspace/project-x
     * @description 工作目录路径（容器内绝对路径）
     */
    workDirectory?: string
    /**
     * @example 60
     * @description 容器级空闲超时（分钟）：设置后该容器空闲停止按此值判定；传 null 清空回退全局 HEARTBEAT_TIMEOUT（默认 20 分钟）；不传（undefined）不修改。上限 525600（一年）
     */
    idleTimeoutMinutes?: number | null
    /**
     * @description docker update 热更新资源限制失败时，是否允许 stop + start 回退重启使其生效（默认 false 直接返回错误；回退重启会中断容器内正在进行的会话）。命名遗留：字段名取自旧行为「RUNNING 时重启生效」，现语义为「update 失败回退开关」，下次 SDK 版本迭代时计划改名 restartOnUpdateFailure
     */
    restartIfRunning?: boolean
  }

  export interface ContainerIdResponseDto {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 被操作的容器 ID
     */
    id: string
  }

  export interface SaveTourStateDto {
    /**
     * @example active
     * @description 用户指引状态
     */
    status: EnumLists.Status1
    /**
     * @example save-reply
     * @description 当前停留的步骤 id；非 active 状态传空串
     */
    step: string
    /**
     * @example 1
     * @description 指引步骤表版本，需与服务端 TOUR_VERSION 一致
     */
    version: number
    /**
     * @example 2026-10-28T10:30:00.000Z
     * @description 指引完成/跳过的 ISO 时间；active 状态可省略
     */
    finishedAt?: string
  }

  export interface TourStateResponseDto {
    /**
     * @example pending
     * @description 用户指引状态；NULL/未上报时返回 pending
     */
    status: EnumLists.Status2
    /**
     * @description 当前停留的步骤 id
     */
    step: string
    /**
     * @example 1
     * @description 指引步骤表版本；未上报时为 0
     */
    version: number
    /**
     * @example 2026-10-28T10:30:00.000Z
     * @description 指引完成/跳过时间；未完成时为 null
     */
    finishedAt: string | null
  }

  export interface ProjectResponseDto {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 项目唯一标识符 (UUID)
     */
    id: string
    /**
     * @example user123
     * @description 用户 ID
     */
    userId: string
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 关联容器 ID
     */
    containerId: string
    /**
     * @example /workspace/default/my-project
     * @description 项目工作树路径
     */
    worktree: string
    /**
     * @example git
     * @description 版本控制类型
     */
    vcs: string | null
    /**
     * @example my-project
     * @description 项目名称
     */
    name: string | null
    /**
     * @description 项目图标 (JSON 对象)
     */
    icon: object | null
    /**
     * @description 项目命令 (JSON 对象)
     */
    commands: object | null
    /**
     * @description 项目时间信息 (JSON 对象: { created, updated, initialized? })
     */
    time: object
    /**
     * @description 沙箱列表
     */
    sandboxes: Array<string>
    /**
     * @description 关联的会话 ID 列表
     */
    sessionIds: Array<string>
    /**
     * @example 2024-01-15T10:00:00.000Z
     * @description 创建时间
     */
    createdAt: string
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 更新时间
     */
    updatedAt: string
  }

  export interface ProjectDetailResponseDto {
    /**
     * @description 项目元数据
     */
    project: {
      /**
       * @example 123e4567-e89b-12d3-a456-426614174000
       * @description 项目唯一标识符 (UUID)
       */
      id: string
      /**
       * @example user123
       * @description 用户 ID
       */
      userId: string
      /**
       * @example 123e4567-e89b-12d3-a456-426614174000
       * @description 关联容器 ID
       */
      containerId: string
      /**
       * @example /workspace/default/my-project
       * @description 项目工作树路径
       */
      worktree: string
      /**
       * @example git
       * @description 版本控制类型
       */
      vcs: string | null
      /**
       * @example my-project
       * @description 项目名称
       */
      name: string | null
      /**
       * @description 项目图标 (JSON 对象)
       */
      icon: object | null
      /**
       * @description 项目命令 (JSON 对象)
       */
      commands: object | null
      /**
       * @description 项目时间信息 (JSON 对象: { created, updated, initialized? })
       */
      time: object
      /**
       * @description 沙箱列表
       */
      sandboxes: Array<string>
      /**
       * @description 关联的会话 ID 列表
       */
      sessionIds: Array<string>
      /**
       * @example 2024-01-15T10:00:00.000Z
       * @description 创建时间
       */
      createdAt: string
      /**
       * @example 2024-01-15T10:30:00.000Z
       * @description 更新时间
       */
      updatedAt: string
    }
    /**
     * @description 容器会话历史数据 ({ data: Session.Info[], cursor: { next?, previous? } })
     */
    sessions: object
    /**
     * @description 容器会话调用错误说明（null 表示成功）
     */
    sessionError: string | null
  }

  export interface ProjectTimeDto {
    /**
     * @example 1700000000000
     * @description 创建时间戳（毫秒）
     */
    created: number
    /**
     * @example 1700000000000
     * @description 更新时间戳（毫秒）
     */
    updated: number
    /**
     * @example 1700000000000
     * @description 初始化时间戳（毫秒）
     */
    initialized?: number
  }

  export interface CreateProjectDto {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 关联容器 ID
     */
    containerId: string
    /**
     * @example /workspace/default/my-project
     * @description 项目工作树路径
     */
    worktree: string
    /**
     * @example git
     * @description 版本控制类型
     */
    vcs?: string
    /**
     * @example my-project
     * @description 项目名称
     */
    name?: string
    /**
     * @description 项目图标 ({ url?, override?, color? })
     */
    icon?: object
    /**
     * @description 项目命令 ({ start? })
     */
    commands?: object
    /**
     * @description 项目时间信息
     */
    time: {
      /**
       * @example 1700000000000
       * @description 创建时间戳（毫秒）
       */
      created: number
      /**
       * @example 1700000000000
       * @description 更新时间戳（毫秒）
       */
      updated: number
      /**
       * @example 1700000000000
       * @description 初始化时间戳（毫秒）
       */
      initialized?: number
    }
    /**
     * @description 沙箱列表
     */
    sandboxes?: Array<string>
    /**
     * @description 关联的会话 ID 列表
     */
    sessionIds?: Array<string>
  }

  export interface UpdateProjectDto {
    /**
     * @example git
     * @description 版本控制类型
     */
    vcs?: string
    /**
     * @example my-project
     * @description 项目名称
     */
    name?: string
    /**
     * @description 项目图标 ({ url?, override?, color? })
     */
    icon?: object
    /**
     * @description 项目命令 ({ start? })
     */
    commands?: object
    /**
     * @description 项目时间信息
     */
    time?: {
      /**
       * @example 1700000000000
       * @description 创建时间戳（毫秒）
       */
      created: number
      /**
       * @example 1700000000000
       * @description 更新时间戳（毫秒）
       */
      updated: number
      /**
       * @example 1700000000000
       * @description 初始化时间戳（毫秒）
       */
      initialized?: number
    }
    /**
     * @description 沙箱列表
     */
    sandboxes?: Array<string>
    /**
     * @description 关联的会话 ID 列表
     */
    sessionIds?: Array<string>
  }

  export interface QueryProjectsDto {
    /**
     * @example 1
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @example 20
     * @description 每页数量，最大 500
     */
    pageSize?: number
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 已废弃：项目身份已与容器解耦，该参数不再影响返回结果集（保留仅为兼容旧客户端）
     */
    containerId?: string
    /**
     * @example my-app
     * @description 按项目名称模糊匹配（大小写不敏感）
     */
    keyword?: string
  }

  export interface PaginatedProjectResponseDto {
    /**
     * @description 数据列表
     */
    items: Array<__common__.ProjectResponseDto>
    /**
     * @example 100
     * @description 总记录数
     */
    total: number
    /**
     * @example 1
     * @description 当前页码
     */
    page: number
    /**
     * @example 20
     * @description 每页数量
     */
    pageSize: number
  }

  export interface GrayRuleSummaryDto {
    /**
     * @example percentage
     * @description 规则类型
     */
    ruleType: EnumLists.RuleType
    /**
     * @example 20
     * @description 灰度比例（0-100）
     */
    percentage?: number
    /**
     * @example user1
     * @description 白名单用户 ID 列表
     */
    userIds?: Array<string>
    /**
     * @example true
     * @description 是否启用
     */
    enabled: boolean
  }

  export interface OpencodeVersionDto {
    /**
     * @example 1.18.26
     * @description 版本号
     */
    version: string
    /**
     * @example latest
     * @description 发布通道
     */
    channel?: string
    /**
     * @example true
     * @description 是否为镜像提取的基线版本
     */
    isBaseline: boolean
    /**
     * @description 是否为全局默认版本
     */
    isDefault: boolean
    /**
     * @example true
     * @description 是否为 current 软链指向的激活版本
     */
    isActive: boolean
    /**
     * @example true
     * @description 二进制是否可用于挂载（文件存在且通过校验）
     */
    available: boolean
    /**
     * @example 146843792
     * @description 二进制文件大小（字节）
     */
    size?: number
    /**
     * @description 二进制 sha256 校验和
     */
    sha256?: string
    /**
     * @example linux
     * @description 目标操作系统
     */
    os?: string
    /**
     * @example arm64
     * @description 目标 CPU 架构
     */
    arch?: string
    /**
     * @description 版本备注
     */
    note?: string
    /**
     * @description 灰度规则摘要
     */
    grayRule?: {
      /**
       * @example percentage
       * @description 规则类型
       */
      ruleType: RuleType
      /**
       * @example 20
       * @description 灰度比例（0-100）
       */
      percentage?: number
      /**
       * @example user1
       * @description 白名单用户 ID 列表
       */
      userIds?: Array<string>
      /**
       * @example true
       * @description 是否启用
       */
      enabled: boolean
    }
    /**
     * @description 导入时间
     */
    createdAt: string
    /**
     * @description 更新时间
     */
    updatedAt: string
  }

  export interface OpencodeVersionListDto {
    /**
     * @description 版本列表（按版本号倒序）
     */
    items: Array<__common__.OpencodeVersionDto>
    /**
     * @example 1.18.26
     * @description 当前激活版本（current 软链指向）
     */
    activeVersion: string
    /**
     * @example 1.18.26
     * @description 全局默认版本
     */
    defaultVersion: string
    /**
     * @example /opt/opencode-versions
     * @description 版本仓库目录
     */
    versionsDir: string
  }

  export interface InitChunkedUploadResponseDto {
    /**
     * @example 550e8400-e29b-41d4-a716-446655440000
     * @description 上传会话 ID，后续上传分块与合并时使用
     */
    uploadId: string
    /**
     * @example 2026-09-09T12:00:00.000Z
     * @description 会话过期时间（ISO 8601）
     */
    expiresAt: string
    /**
     * @example 30
     * @description 总分块数
     */
    totalChunks: number
  }

  export interface InitChunkedUploadDto {
    /**
     * @example 1.18.26
     * @description 目标版本号（须与二进制实际输出的版本号一致）
     */
    version: string
    /**
     * @example 146843792
     * @description 文件总大小（字节）
     */
    totalSize: number
    /**
     * @example 30
     * @description 总分块数（1~1000）
     */
    totalChunks: number
    /**
     * @example latest
     * @description 发布通道
     */
    channel?: string
    /**
     * @description 版本备注
     */
    note?: string
  }

  export interface UploadVersionChunkResponseDto {
    /**
     * @example 5
     * @description 已接收的分块数
     */
    receivedChunks: number
    /**
     * @example 30
     * @description 总分块数
     */
    totalChunks: number
  }

  export interface CancelChunkedUploadResponseDto {
    /**
     * @example true
     * @description 是否取消成功
     */
    success: boolean
  }

  export interface UpdateVersionDto {
    /**
     * @description 版本备注
     */
    note?: string
    /**
     * @example true
     * @description 是否设为全局默认版本（设为 true 时其他版本的默认值会被清除）
     */
    isDefault?: boolean
  }

  export interface ContainerRebuildItemDto {
    /**
     * @description 容器 ID
     */
    containerId: string
    /**
     * @description 容器名称
     */
    containerName: string
    /**
     * @description 所属用户 ID
     */
    userId: string
    /**
     * @example 1.18.26
     * @description 重建前的版本
     */
    fromVersion: string | null
    /**
     * @example true
     * @description 是否重建成功
     */
    success: boolean
    /**
     * @description 失败原因
     */
    error?: string
  }

  export interface CancelReleasePreviewDto {
    /**
     * @example true
     * @description 当前接管状态；false 时取消接管会被拒绝（无需预览重建范围）
     */
    takingOver: boolean
    /**
     * @example 8
     * @description 将被重建的容器数（rebuildContainers=true 时的影响范围）
     */
    total: number
    /**
     * @description 将被重建的容器清单
     */
    items: Array<__common__.ContainerRebuildItemDto>
  }

  export interface CancelReleaseResultDto {
    /**
     * @description 取消后的接管状态（恒为 false）
     */
    takingOver: boolean
    /**
     * @description 是否执行了容器重建（对应请求的 rebuildContainers）
     */
    rebuiltContainers: boolean
    /**
     * @description 重建容器总数
     */
    total: number
    /**
     * @description 重建成功数
     */
    succeeded: number
    /**
     * @description 重建失败数
     */
    failed: number
    /**
     * @description 逐容器重建结果
     */
    items: Array<__common__.ContainerRebuildItemDto>
  }

  export interface CancelReleaseDto {
    /**
     * @description 是否同时把当前运行中的容器批量重建为镜像内置版本。Docker bind mount 在容器创建时锁定且无法摘除，只有重建才能让已有容器回到镜像版本。默认 false：只改变后续新建/重建容器的行为，不触碰正在运行的容器
     */
    rebuildContainers?: boolean
  }

  export interface ActivateResultDto {
    /**
     * @example 1.18.25
     * @description 切换前的激活版本
     */
    previousVersion: string
    /**
     * @example 1.18.26
     * @description 切换后的激活版本
     */
    currentVersion: string
  }

  export interface SetGrayRuleDto {
    /**
     * @example 1.18.26
     * @description 目标版本号
     */
    version: string
    /**
     * @example percentage
     * @description 规则类型
     */
    ruleType: EnumLists.RuleType
    /**
     * @example user1,user2
     * @description 白名单用户 ID 列表（whitelist 类型必填）
     */
    userIds?: Array<string>
    /**
     * @example 20
     * @description 灰度比例 0-100（percentage 类型必填）
     */
    percentage?: number
    /**
     * @example true
     * @description 是否启用
     */
    enabled?: boolean
  }

  export interface ContainerVersionUpdateDto {
    /**
     * @example 1.18.26
     * @description 目标版本号；省略时使用当前激活版本
     */
    version?: string
  }

  export interface ContainerUpdateItemDto {
    /**
     * @description 容器 ID
     */
    containerId: string
    /**
     * @description 容器名称
     */
    containerName: string
    /**
     * @description 所属用户 ID
     */
    userId: string
    /**
     * @example 1.18.25
     * @description 更新前的版本
     */
    fromVersion: string
    /**
     * @example 1.18.26
     * @description 目标版本
     */
    toVersion: string
    /**
     * @example true
     * @description 是否成功
     */
    success: boolean
    /**
     * @description 失败原因
     */
    error?: string
  }

  export interface BatchUpdateResultDto {
    /**
     * @example 1.18.26
     * @description 目标版本
     */
    targetVersion: string
    /**
     * @example 10
     * @description 总容器数
     */
    total: number
    /**
     * @example 9
     * @description 成功数
     */
    succeeded: number
    /**
     * @example 1
     * @description 失败数
     */
    failed: number
    /**
     * @description 逐容器结果
     */
    items: Array<__common__.ContainerUpdateItemDto>
  }

  export interface UpdatePreviewDto {
    /**
     * @example 1.18.26
     * @description 目标版本
     */
    targetVersion: string
    /**
     * @example 8
     * @description 将被影响的容器数
     */
    total: number
    /**
     * @description 容器清单
     */
    items: Array<__common__.ContainerUpdateItemDto>
  }

  export interface HeartbeatDto {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
    /**
     * @example 5
     * @description 等待时间（秒），用于长轮询
     */
    waitTime?: number
  }

  export interface HeartbeatResponseDto {
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 更新后的心跳时间
     */
    heartbeatAt: string
  }

  export interface ContainerLogsQueryDto {
    /**
     * @example 2024-01-15T00:00:00Z
     * @description 开始时间 (ISO 8601 格式)
     */
    since?: string
    /**
     * @example 2024-01-15T23:59:59Z
     * @description 结束时间 (ISO 8601 格式)
     */
    until?: string
    /**
     * @example 100
     * @description 返回最后 N 行日志，最大 1000
     */
    tail?: number
    /**
     * @example error
     * @description 日志内容关键字搜索
     */
    keyword?: string
  }

  export interface ContainerStatusMetricsDto {
    /**
     * @example 10
     * @description 容器总数
     */
    total: number
    /**
     * @example 5
     * @description 运行中容器数
     */
    running: number
    /**
     * @example 3
     * @description 已停止容器数
     */
    stopped: number
    /**
     * @example 1
     * @description 错误状态容器数
     */
    error: number
    /**
     * @example 1
     * @description 创建中容器数
     */
    pending: number
  }

  export interface ResourceMetricsDto {
    /**
     * @example 1073741824
     * @description 用户数据目录占用字节数
     */
    userDataBytes: number
  }

  export interface UserMetricsDto {
    /**
     * @example 3
     * @description 活跃用户数
     */
    active: number
    /**
     * @example 8
     * @description 总用户数
     */
    total: number
  }

  export interface SystemMetricsResponseDto {
    /**
     * @description 容器状态统计
     */
    containers: {
      /**
       * @example 10
       * @description 容器总数
       */
      total: number
      /**
       * @example 5
       * @description 运行中容器数
       */
      running: number
      /**
       * @example 3
       * @description 已停止容器数
       */
      stopped: number
      /**
       * @example 1
       * @description 错误状态容器数
       */
      error: number
      /**
       * @example 1
       * @description 创建中容器数
       */
      pending: number
    }
    /**
     * @description 资源占用统计
     */
    resources: {
      /**
       * @example 1073741824
       * @description 用户数据目录占用字节数
       */
      userDataBytes: number
    }
    /**
     * @description 用户统计
     */
    users: {
      /**
       * @example 3
       * @description 活跃用户数
       */
      active: number
      /**
       * @example 8
       * @description 总用户数
       */
      total: number
    }
  }

  export interface AuditQueryDto {
    /**
     * @example 1
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @example 20
     * @description 每页数量，最大 500
     */
    pageSize?: number
    /**
     * @example user123
     * @description 用户 ID 筛选
     */
    userId?: string
    /**
     * @example create
     * @description 操作类型筛选
     */
    operationType?: EnumLists.OperationType
    /**
     * @example 2024-01-15T00:00:00Z
     * @description 开始时间 (ISO 8601 格式)
     */
    since?: string
    /**
     * @example 2024-01-15T23:59:59Z
     * @description 结束时间 (ISO 8601 格式)
     */
    until?: string
  }

  export interface HealthLogQueryDto {
    /**
     * @example 1
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @example 20
     * @description 每页数量，最大 500
     */
    pageSize?: number
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 容器 ID 筛选 (UUID)
     */
    containerId?: string
    /**
     * @example 2024-01-15T00:00:00Z
     * @description 开始时间 (ISO 8601 格式)
     */
    since?: string
    /**
     * @example 2024-01-15T23:59:59Z
     * @description 结束时间 (ISO 8601 格式)
     */
    until?: string
  }

  export interface OperationLogsExportDto {
    /**
* @example id,userId,operationType,operationResult,createdAt
...
* @description CSV 文件内容
*/
    csv: string
    /**
     * @example operation-logs.csv
     * @description 建议的文件名
     */
    filename: string
  }

  export interface OperationLogEntity {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 日志唯一标识符 (UUID)
     */
    id: string
    /**
     * @example user123
     * @description 用户 ID
     */
    userId: string
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 关联容器 ID
     */
    containerId: string | null
    /**
     * @example create
     * @description 操作类型
     */
    operationType: EnumLists.OperationType
    /**
     * @example success
     * @description 操作结果
     */
    operationResult: EnumLists.OperationResult
    /**
     * @example 192.168.1.1
     * @description 客户端 IP 地址
     */
    ipAddress: string | null
    /**
     * @description 错误消息
     */
    errorMessage: string | null
    /**
     * @example version=1.18.26
     * @description 操作补充说明（如版本管理操作的目标版本号）
     */
    detail: string | null
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 创建时间
     */
    createdAt: string
  }

  export interface PaginatedOperationLogEntity {
    /**
     * @description 数据列表
     */
    items: Array<__common__.OperationLogEntity>
    /**
     * @example 100
     * @description 总记录数
     */
    total: number
    /**
     * @example 1
     * @description 当前页码
     */
    page: number
    /**
     * @example 20
     * @description 每页数量
     */
    pageSize: number
  }

  export interface HealthCheckLogEntity {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 日志唯一标识符 (UUID)
     */
    id: string
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 容器 ID
     */
    containerId: string
    /**
     * @example container_status
     * @description 检查类型
     */
    checkType: EnumLists.CheckType
    /**
     * @example success
     * @description 检查结果
     */
    checkResult: EnumLists.CheckResult
    /**
     * @example 150
     * @description 响应时间（毫秒）
     */
    responseTime: number | null
    /**
     * @description 错误消息
     */
    errorMessage: string | null
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 创建时间
     */
    createdAt: string
  }

  export interface PaginatedHealthCheckLogEntity {
    /**
     * @description 数据列表
     */
    items: Array<__common__.HealthCheckLogEntity>
    /**
     * @example 100
     * @description 总记录数
     */
    total: number
    /**
     * @example 1
     * @description 当前页码
     */
    page: number
    /**
     * @example 20
     * @description 每页数量
     */
    pageSize: number
  }

  export interface UploadFileDto {
    /**
     * @example subdir/nested
     * @description 目标子目录路径。type=workspace（默认）时相对于 /workspace，支持传入 /workspace 或其子路径；type=skill 时相对于 skills 目录（userData/{userId}/config/skills）。不指定则上传到目标根目录。
     */
    targetDir?: string
    /**
     * @example workspace
     * @description 上传目标类型。workspace=容器工作区 /workspace（默认，省略时行为与历史一致）；skill=用户自己的 skills 目录，此时 targetDir 按 skills 相对路径解析。
     */
    type?: EnumLists.Type
  }

  export interface UploadFileResponseDto {
    /**
     * @example document.pdf
     * @description 文件名
     */
    filename: string
    /**
     * @example /workspace/uploads/document.pdf
     * @description 文件在工作区内的完整路径
     */
    path: string
  }

  export interface InitMultipartUploadDto {
    /**
     * @example large-file.zip
     * @description 文件名
     */
    filename: string
    /**
     * @example 104857600
     * @description 文件总大小（字节）
     */
    totalSize: number
    /**
     * @example 10
     * @description 总分块数
     */
    totalChunks: number
    /**
     * @example uploads
     * @description 目标子目录路径。type=workspace（默认）时相对于 /workspace；type=skill 时相对于 skills 目录。
     */
    targetDir?: string
    /**
     * @example workspace
     * @description 上传目标类型。workspace=容器工作区 /workspace（默认）；skill=用户自己的 skills 目录。会话创建后类型即固定，后续分块与合并沿用该类型。
     */
    type?: EnumLists.Type
  }

  export interface InitUploadResponseDto {
    /**
     * @example 550e8400-e29b-41d4-a716-446655440000
     * @description 上传会话 ID
     */
    uploadId: string
    /**
     * @example 2026-06-15T10:00:00.000Z
     * @description 会话过期时间（ISO 8601 格式）
     */
    expiresAt: string
  }

  export interface UploadChunkDto {
    /**
     * @description 分块索引（从 0 开始）
     */
    chunkIndex: number
  }

  export interface UploadChunkResponseDto {
    /**
     * @example 3
     * @description 已接收的分块数
     */
    receivedChunks: number
    /**
     * @example 10
     * @description 总分块数
     */
    totalChunks: number
  }

  export interface CompleteUploadResponseDto {
    /**
     * @example large-file.zip
     * @description 文件名
     */
    filename: string
    /**
     * @example /workspace/uploads/large-file.zip
     * @description 文件在工作区内的完整路径
     */
    path: string
  }

  export interface DownloadTokenDto {
    /**
     * @example /workspace/uploads/document.pdf
     * @description 要下载的文件路径，必须以 /workspace 开头
     */
    filePath: string
    /**
     * @example true
     * @description 是否为在线编辑申请（附带保存回调 token），默认 false 仅预览
     */
    mode?: string
  }

  export interface DownloadTokenResponseDto {
    /**
     * @example /containers/:id/workspace/upload/download?filePath=/workspace/a.docx&token=xxx
     * @description 带短时 token 的下载 URL（相对路径，前端需拼接 BASE_URL）
     */
    downloadUrl: string
    /**
     * @example /containers/:id/workspace/upload/callback?filePath=/workspace/a.docx&token=xxx
     * @description 带短时 token 的保存回调 URL（仅编辑模式返回，相对路径，前端需拼接 BASE_URL）
     */
    callbackUrl?: string
  }

  export interface OnlyOfficeCallbackDto {
    /**
     * @example 2
     * @description ONLYOFFICE 回调状态：1 就绪/2 保存中/3 出错/4 无变化/6 编辑中/7 强制保存
     */
    status: number
    /**
     * @description 文档服务器上最新文档的临时下载地址（保存时提供）
     */
    url?: string
    /**
     * @description 文档唯一 key
     */
    key?: string
    /**
     * @description 编辑用户列表
     */
    users?: Array<string>
  }

  export interface ConvertMarkdownToWordDto {
    /**
     * @example /workspace/default/docs/text.md
     * @description 要转换的 Markdown 文件路径，必须以 /workspace/ 开头且以 .md 结尾
     */
    filePath: string
  }

  export interface ConvertMarkdownToWordResponseDto {
    /**
     * @example /workspace/default/temp/a1b2c3d4e5f6.docx
     * @description 转换后的 Word 文件路径（/workspace 开头，可直接用于下载接口）
     */
    path: string
  }

  export interface CreateFolderDto {
    /**
     * @example default/a/b/c
     * @description 要创建的文件夹路径。type=workspace（默认）时相对于 /workspace，路径中不存在的层级会自动递归创建；已存在时幂等成功。type=skill 时相对于 skills 目录（userData/{userId}/config/skills）。
     */
    folderPath: string
    /**
     * @example workspace
     * @description 上传目标类型。workspace=容器工作区 /workspace（默认）；skill=用户自己的 skills 目录。
     */
    type?: EnumLists.Type
  }

  export interface CreateFolderResponseDto {
    /**
     * @example /workspace/default/a/b/c
     * @description 创建后的文件夹在工作区内的完整路径（以 /workspace 开头）
     */
    path: string
  }

  export interface CreateFileDto {
    /**
     * @example /workspace/default/project/note.md
     * @description 要创建的文件路径，必须以 /workspace/ 开头（容器工作区路径，映射到宿主机 userData/{userId}/workspace）
     */
    filePath: string
    /**
* @example # 标题
正文
* @description 文件初始内容，缺省为空字符串
*/
    content?: string
    /**
     * @description 文件已存在时是否覆盖，默认 false（不覆盖，返回 409）
     */
    overwrite?: boolean
    /**
     * @description 为 true 时在 filePath 处创建目录（父目录不存在时递归创建，忽略 content/overwrite，目标已存在返回 409）；缺省 false 保持新建文件语义
     */
    directory?: boolean
  }

  export interface UpdateFileDto {
    /**
     * @example /workspace/default/project/note.md
     * @description 要修改的文件路径，必须以 /workspace/ 开头（容器工作区路径，映射到宿主机 userData/{userId}/workspace）
     */
    filePath: string
    /**
     * @example 全新内容
     * @description 目标内容。不传 startLine/endLine 时为全文覆盖；传行号时替换闭区间 [startLine, endLine] 内的行，空串表示删除该行范围
     */
    content: string
    /**
     * @example 2
     * @description 起始行号（从 1 开始），与 endLine 组成闭区间替换范围
     */
    startLine?: number
    /**
     * @example 3
     * @description 结束行号（从 1 开始，含），最大允许 总行数 + 1（末尾追加）
     */
    endLine?: number
    /**
     * @example e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
     * @description 基线版本令牌（取自 GET 返回的 version）。提供时执行乐观并发校验：与服务器当前内容版本不一致则拒绝写入并返回 409（回带最新 content/version）；缺省时保持既有直接写入语义
     */
    baseVersion?: string
  }

  export interface RenameFileDto {
    /**
     * @example /workspace/default/project/note.md
     * @description 要重命名的文件或目录路径，必须以 /workspace/ 开头
     */
    filePath: string
    /**
     * @example readme.md
     * @description 新文件名（纯文件名，不含路径分隔符 / \ .. 及空字节）
     */
    newFilename: string
    /**
     * @description 目标已存在时是否覆盖，默认 false（返回 409）
     */
    overwrite?: boolean
  }

  export interface MoveFileDto {
    /**
     * @example /workspace/default/project/note.md
     * @description 要移动的文件或目录路径，必须以 /workspace/ 开头
     */
    filePath: string
    /**
     * @example /workspace/default/archive
     * @description 目标目录路径，必须以 /workspace/ 开头；不存在时递归创建，文件/目录保留原名移入
     */
    targetDir: string
    /**
     * @description 目标位置已存在同名时是否覆盖，默认 false（返回 409）
     */
    overwrite?: boolean
  }

  export interface WorkspaceFilePathResponseDto {
    /**
     * @example /workspace/default/project/note.md
     * @description 文件在工作区内的完整路径
     */
    path: string
  }

  export interface WorkspaceFileContentResponseDto {
    /**
     * @example /workspace/default/project/note.md
     * @description 文件在工作区内的完整路径
     */
    path: string
    /**
* @example # 标题
正文
* @description 文件内容（UTF-8 文本）
*/
    content: string
    /**
     * @example e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
     * @description 文件内容的版本令牌（SHA-256 校验和），供后续 PATCH 的 baseVersion 乐观并发校验使用
     */
    version: string
  }

  export interface WorkspaceFileUpdateResponseDto {
    /**
     * @example /workspace/default/project/note.md
     * @description 文件在工作区内的完整路径
     */
    path: string
    /**
     * @example e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
     * @description 写入后文件内容的版本令牌（SHA-256 校验和），供后续乐观并发校验（baseVersion）使用
     */
    version: string
  }

  export interface CreateFeedbackDto {
    /**
     * @example positive
     * @description 反馈类型：positive（功能很赞）/ negative（功能有问题）
     */
    type: EnumLists.Type1
    /**
     * @example <p>功能很赞</p>
     * @description 富文本内容，入库前会将 MinIO 签名 URL 归一化为标记存储
     */
    content: string
    /**
     * @example [{"question":"q","answer":"a"}]
     * @description 消息列表 JSON 字符串，格式 { question: string; answer: string }[]
     */
    messages?: string
  }

  export interface UpdateFeedbackDto {
    /**
     * @example negative
     * @description 反馈类型：positive（功能很赞）/ negative（功能有问题）
     */
    type?: EnumLists.Type2
    /**
     * @example <p>功能有问题</p>
     * @description 富文本内容，入库前会将 MinIO 签名 URL 归一化为标记存储
     */
    content?: string
    /**
     * @example [{"question":"q","answer":"a"}]
     * @description 消息列表 JSON 字符串，格式 { question: string; answer: string }[]
     */
    messages?: string
  }

  export interface QueryFeedbackDto {
    /**
     * @example 1
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @example 10
     * @description 每页数量，最大 100
     */
    pageSize?: number
    /**
     * @example positive
     * @description 反馈类型过滤：positive / negative
     */
    type?: EnumLists.Type3
  }

  export interface FeedbackResponseDto {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 反馈唯一标识符 (UUID)
     */
    id: string
    /**
     * @example user123
     * @description 用户 ID
     */
    userId: string
    /**
     * @example 张三
     * @description 用户名称
     */
    userName: string
    /**
     * @example nick
     * @description 用户昵称
     */
    nickName: string
    /**
     * @example positive
     * @description 反馈类型
     */
    type: EnumLists.Type4
    /**
     * @description 富文本内容（详情接口已将 MinIO 标记还原为签名 URL；列表接口为归一化存储内容）
     */
    content: string
    /**
     * @description 消息列表 JSON 字符串，格式 { question: string; answer: string }[]
     */
    messages: string | null
    /**
     * @example 2024-01-15T10:00:00.000Z
     * @description 创建时间
     */
    createdAt: string
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 更新时间
     */
    updatedAt: string
  }

  export interface FeedbackListItemDto {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 反馈唯一标识符 (UUID)
     */
    id: string
    /**
     * @example user123
     * @description 用户 ID
     */
    userId: string
    /**
     * @example 张三
     * @description 用户名称
     */
    userName: string
    /**
     * @example nick
     * @description 用户昵称
     */
    nickName: string
    /**
     * @example positive
     * @description 反馈类型
     */
    type: EnumLists.Type5
    /**
     * @description 富文本内容（归一化存储内容）
     */
    content: string
    /**
     * @example 2024-01-15T10:00:00.000Z
     * @description 创建时间
     */
    createdAt: string
    /**
     * @example 2024-01-15T10:30:00.000Z
     * @description 更新时间
     */
    updatedAt: string
  }

  export interface FeedbackUploadFileResponseDto {
    /**
     * @example https://testai.maxrocky.com/filedown/maximum-ai/feedback/user123/1-x.png?X-Amz-...
     * @description 上传后的 MinIO 签名访问 URL（默认 1 小时有效）
     */
    url: string
    /**
     * @example feedback/user123/1786437212589-x.png
     * @description MinIO 对象 key
     */
    objectKey: string
  }

  export interface PaginatedFeedbackListItemDto {
    /**
     * @description 数据列表
     */
    items: Array<__common__.FeedbackListItemDto>
    /**
     * @example 100
     * @description 总记录数
     */
    total: number
    /**
     * @example 1
     * @description 当前页码
     */
    page: number
    /**
     * @example 20
     * @description 每页数量
     */
    pageSize: number
  }

  export interface WriteAgentsMdDto {
    /**
* @example # System Prompt
You are an opencode agent...
* @description AGENTS.md 文件内容（全量覆盖写入）
*/
    content: string
  }

  export interface AgentsMdResponseDto {
    /**
     * @example AGENTS.md
     * @description 文件名（固定 AGENTS.md）
     */
    path: string
    /**
* @example # System Prompt
...
* @description 文件内容（UTF-8 文本）
*/
    content: string
    /**
     * @example 2026-08-18T10:30:00.000Z
     * @description 最后修改时间（ISO 8601），文件不存在时为 null
     */
    lastModified: string | null
    /**
     * @example 1024
     * @description 文件字节数
     */
    size: number
  }

  export interface ConfigFileMetaDto {
    /**
     * @example opencode.jsonc
     * @description 文件名（纯文件名，不含路径）
     */
    name: string
    /**
     * @example 1024
     * @description 文件大小（字节数）
     */
    size: number
    /**
     * @example 2026-08-18T10:30:00.000Z
     * @description 最后修改时间（ISO 8601）
     */
    lastModified: string | null
  }

  export interface ConfigFileContentDto {
    /**
     * @example opencode.jsonc
     * @description 文件名（纯文件名，不含路径）
     */
    name: string
    /**
* @example {
  "theme": "dark"
}
* @description 文件内容（UTF-8 文本；userinfo.jsonc 中 access_token 字段会被脱敏为 ***）
*/
    content: string
    /**
     * @example 2026-08-18T10:30:00.000Z
     * @description 最后修改时间（ISO 8601）
     */
    lastModified: string | null
    /**
     * @example 1024
     * @description 文件大小（字节数）
     */
    size: number
  }

  export interface WriteConfigFileDto {
    /**
     * @example opencode.jsonc
     * @description 文件名（纯文件名，不含路径分隔符）
     */
    fileName: string
    /**
* @example {
  "theme": "dark"
}
* @description 文件内容（UTF-8 文本）
*/
    content: string
    /**
     * @description 文件已存在时是否覆盖，默认 false（返回 409）
     */
    overwrite?: boolean
    /**
     * @example true
     * @description 是否校验 JSON/JSONC 合法性（仅对 .json / .jsonc 文件生效），默认 true
     */
    validateJsonc?: boolean
  }

  export interface CreateDependencyRequestDto {
    /**
     * @example pip
     * @description 依赖类型：npm / pip / linux
     */
    type: EnumLists.Type6
    /**
     * @example pandas
     * @description 依赖包名称
     */
    name: string
    /**
     * @example 2.2.0
     * @description 依赖版本；留空表示不限版本
     */
    version?: string
    /**
     * @example human
     * @description 来源类型：human（人工登记，默认）/ agent（容器内 opencode 上报）
     */
    source?: EnumLists.Source
    /**
     * @example pip install 失败：内网镜像源无此包
     * @description 提交说明
     */
    remark?: string
  }

  export interface UpdateDependencyRequestDto {
    /**
     * @example pip
     * @description 依赖类型：npm / pip / linux
     */
    type?: EnumLists.Type7
    /**
     * @example pandas
     * @description 依赖包名称
     */
    name?: string
    /**
     * @example 2.2.0
     * @description 依赖版本；传空串表示清除版本约束
     */
    version?: string | null
    /**
     * @example 更新说明
     * @description 提交说明；传 null 表示清除说明
     */
    remark?: string | null
  }

  export interface CollectDependencyRequestDto {
    /**
     * @example true
     * @description 是否已收集：true 写入 collected_at 为当前时间，false 清空 collected_at
     */
    collected: boolean
  }

  export interface QueryDependencyRequestsDto {
    /**
     * @example 1
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @example 10
     * @description 每页数量，上限 100
     */
    pageSize?: number
    /**
     * @example pip
     * @description 依赖类型过滤：npm / pip / linux
     */
    type?: EnumLists.Type8
    /**
     * @example agent
     * @description 来源类型过滤：human / agent
     */
    source?: EnumLists.Source
    /**
     * @description 收集状态过滤：true / false
     */
    collected?: boolean
    /**
     * @example pan
     * @description 包名称关键词模糊匹配
     */
    keyword?: string
    /**
     * @example hitCount
     * @description 排序字段：hitCount（命中次数）/ createdAt（提交时间）
     */
    sortBy?: EnumLists.SortBy
    /**
     * @example desc
     * @description 排序方向：asc / desc，默认 desc
     */
    sortOrder?: EnumLists.SortOrder
  }

  export interface DependencyRequestResponseDto {
    /**
     * @description 依赖需求唯一标识符 (UUID)
     */
    id: string
    /**
     * @example pip
     * @description 依赖类型
     */
    type: EnumLists.Type9
    /**
     * @example pandas
     * @description 依赖包名称
     */
    name: string
    /**
     * @example 2.2.0
     * @description 依赖版本
     */
    version: string | null
    /**
     * @example agent
     * @description 来源类型
     */
    source: EnumLists.Source
    /**
     * @example user123
     * @description 提交人用户 ID
     */
    userId: string
    /**
     * @example 张三
     * @description 提交人名称
     */
    userName: string
    /**
     * @example nick
     * @description 提交人昵称
     */
    nickName: string
    /**
     * @description 提交说明
     */
    remark: string | null
    /**
     * @example 3
     * @description 上报命中次数
     */
    hitCount: number
    /**
     * @description 是否已收集
     */
    collected: boolean
    /**
     * @description 收集时间
     */
    collectedAt: string | null
    /**
     * @description 创建时间
     */
    createdAt: string
    /**
     * @description 更新时间
     */
    updatedAt: string
  }

  export interface DependencyRequestListItemDto {
    /**
     * @description 依赖需求唯一标识符 (UUID)
     */
    id: string
    /**
     * @example pip
     * @description 依赖类型
     */
    type: EnumLists.Type10
    /**
     * @example pandas
     * @description 依赖包名称
     */
    name: string
    /**
     * @example 2.2.0
     * @description 依赖版本
     */
    version: string | null
    /**
     * @example agent
     * @description 来源类型
     */
    source: EnumLists.Source
    /**
     * @example user123
     * @description 提交人用户 ID
     */
    userId: string
    /**
     * @example 张三
     * @description 提交人名称
     */
    userName: string
    /**
     * @example nick
     * @description 提交人昵称
     */
    nickName: string
    /**
     * @description 提交说明
     */
    remark: string | null
    /**
     * @example 3
     * @description 上报命中次数
     */
    hitCount: number
    /**
     * @description 是否已收集
     */
    collected: boolean
    /**
     * @description 收集时间
     */
    collectedAt: string | null
    /**
     * @description 创建时间
     */
    createdAt: string
    /**
     * @description 更新时间
     */
    updatedAt: string
  }

  export interface PaginatedDependencyRequestListItemDto {
    /**
     * @description 数据列表
     */
    items: Array<__common__.DependencyRequestListItemDto>
    /**
     * @example 100
     * @description 总记录数
     */
    total: number
    /**
     * @example 1
     * @description 当前页码
     */
    page: number
    /**
     * @example 20
     * @description 每页数量
     */
    pageSize: number
  }

  export interface MirrorPackageEntryDto {
    /**
     * @example dayjs
     * @description 包名 / 项目名 / 资源名
     */
    name: string
    /**
     * @example 1.11.19
     * @description 精确版本（apt / cdn 条目）
     */
    version?: string
    /**
     * @example 1.11.19,1.11.23
     * @description 全部可用版本（npm 条目）
     */
    versions?: Array<string>
    /**
     * @example 451
     * @description 文件数（cdn 条目）
     */
    files?: number
    /**
     * @example 681693
     * @description 总体积（字节，cdn 条目）
     */
    size?: number
    /**
     * @description 来源套件（apt 条目，如 resolute-updates）
     */
    suite?: string
    /**
     * @example /simple/dayjs/
     * @description 进一步查询该条目详情的相对地址
     */
    detailUrl?: string
  }

  export interface MirrorCatalogResultDto {
    /**
     * @description 查询是否成功
     */
    ok: boolean
    /**
     * @description 失败原因（ok=false 时）
     */
    error?: string
    /**
     * @description 该镜像的全部可用资源
     */
    packages: Array<__common__.MirrorPackageEntryDto>
  }

  export interface DependencyResourcesResponseDto {
    /**
     * @description apt 镜像（deb 仓库）
     */
    apt?: {
      /**
       * @description 查询是否成功
       */
      ok: boolean
      /**
       * @description 失败原因（ok=false 时）
       */
      error?: string
      /**
       * @description 该镜像的全部可用资源
       */
      packages: Array<__common__.MirrorPackageEntryDto>
    }
    /**
     * @description pip 镜像（pypiserver）
     */
    pip?: {
      /**
       * @description 查询是否成功
       */
      ok: boolean
      /**
       * @description 失败原因（ok=false 时）
       */
      error?: string
      /**
       * @description 该镜像的全部可用资源
       */
      packages: Array<__common__.MirrorPackageEntryDto>
    }
    /**
     * @description npm 镜像（verdaccio）
     */
    npm?: {
      /**
       * @description 查询是否成功
       */
      ok: boolean
      /**
       * @description 失败原因（ok=false 时）
       */
      error?: string
      /**
       * @description 该镜像的全部可用资源
       */
      packages: Array<__common__.MirrorPackageEntryDto>
    }
    /**
     * @description cdn 镜像（静态资源）
     */
    cdn?: {
      /**
       * @description 查询是否成功
       */
      ok: boolean
      /**
       * @description 失败原因（ok=false 时）
       */
      error?: string
      /**
       * @description 该镜像的全部可用资源
       */
      packages: Array<__common__.MirrorPackageEntryDto>
    }
  }

  export interface CollectOptionsDto {
    /**
     * @description 仅预览，不下载/不写产物
     */
    dryRun?: boolean
    /**
     * @description 输出详细日志（cdn 收集器不支持）
     */
    verbose?: boolean
    /**
     * @description 跳过 TLS 证书校验
     */
    insecure?: boolean
    /**
     * @example amd64
     * @description apt：目标架构
     */
    arch?: string
    /**
     * @example resolute,resolute-security,resolute-updates
     * @description apt：发行版 pocket，逗号分隔
     */
    suites?: string
    /**
     * @example main,universe,multiverse
     * @description apt：组件，逗号分隔
     */
    components?: string
    /**
     * @example index
     * @description apt：闭包求解策略
     */
    strategy?: EnumLists.Strategy
    /**
     * @description apt：是否纳入 Recommends（须与目标容器 apt 配置一致）
     */
    installRecommends?: boolean
    /**
     * @example https://mirrors.aliyun.com/ubuntu
     * @description apt：上游 Ubuntu 镜像源
     */
    mirrorUrl?: string
    /**
     * @description apt：pool 中出现上游索引未命中的 deb 时仅告警跳过
     */
    allowUnindexed?: boolean
    /**
     * @example https://mirrors.aliyun.com/pypi/simple/
     * @description pip：上游 PyPI simple 索引
     */
    index?: string
    /**
     * @example 3.14
     * @description pip：目标 Python 版本
     */
    pythonVersion?: string
    /**
     * @example manylinux2014_x86_64
     * @description pip：目标 wheel 平台
     */
    platform?: string
    /**
     * @example http://verdaccio:4873
     * @description npm/cdn：registry 地址（npm 默认取 NPM_MIRROR_URL）
     */
    registry?: string
    /**
     * @description npm/导入：verdaccio 用户名
     */
    username?: string
    /**
     * @description npm/导入：verdaccio 密码（npm 收集走 NPM_PASSWORD 环境变量，不出现在进程参数）
     */
    password?: string
    /**
     * @description npm/导入：verdaccio JWT token，优先于用户名密码
     */
    token?: string
    /**
     * @description 【已废弃】npm 收集不再调用 Go 收集器，安装即完成收集；传入任何平台都会返回 400
     */
    collectOnly?: boolean
    /**
     * @description cdn：已存在时强制重新收集
     */
    force?: boolean
  }

  export interface CollectDependencyDto {
    /**
     * @example apt
     * @description 目标平台
     */
    mirror: EnumLists.Mirror
    /**
     * @example curl,sl
     * @description 依赖清单，apt/pip/cdn 必填（1–200 项）；cdn 支持 name@version，pip 支持版本规格与 extras
     */
    packages?: Array<string>
    /**
     * @example /srv/project
     * @description 【已废弃】npm 收集改用服务端专用临时项目（每次重建干净 package.json 后安装依赖），此字段被忽略；保留仅为兼容旧客户端
     */
    projectDir?: string
    /**
     * @description 平台专属选项；传入该平台不支持的选项会返回 400
     */
    options?: {
      /**
       * @description 仅预览，不下载/不写产物
       */
      dryRun?: boolean
      /**
       * @description 输出详细日志（cdn 收集器不支持）
       */
      verbose?: boolean
      /**
       * @description 跳过 TLS 证书校验
       */
      insecure?: boolean
      /**
       * @example amd64
       * @description apt：目标架构
       */
      arch?: string
      /**
       * @example resolute,resolute-security,resolute-updates
       * @description apt：发行版 pocket，逗号分隔
       */
      suites?: string
      /**
       * @example main,universe,multiverse
       * @description apt：组件，逗号分隔
       */
      components?: string
      /**
       * @example index
       * @description apt：闭包求解策略
       */
      strategy?: Strategy
      /**
       * @description apt：是否纳入 Recommends（须与目标容器 apt 配置一致）
       */
      installRecommends?: boolean
      /**
       * @example https://mirrors.aliyun.com/ubuntu
       * @description apt：上游 Ubuntu 镜像源
       */
      mirrorUrl?: string
      /**
       * @description apt：pool 中出现上游索引未命中的 deb 时仅告警跳过
       */
      allowUnindexed?: boolean
      /**
       * @example https://mirrors.aliyun.com/pypi/simple/
       * @description pip：上游 PyPI simple 索引
       */
      index?: string
      /**
       * @example 3.14
       * @description pip：目标 Python 版本
       */
      pythonVersion?: string
      /**
       * @example manylinux2014_x86_64
       * @description pip：目标 wheel 平台
       */
      platform?: string
      /**
       * @example http://verdaccio:4873
       * @description npm/cdn：registry 地址（npm 默认取 NPM_MIRROR_URL）
       */
      registry?: string
      /**
       * @description npm/导入：verdaccio 用户名
       */
      username?: string
      /**
       * @description npm/导入：verdaccio 密码（npm 收集走 NPM_PASSWORD 环境变量，不出现在进程参数）
       */
      password?: string
      /**
       * @description npm/导入：verdaccio JWT token，优先于用户名密码
       */
      token?: string
      /**
       * @description 【已废弃】npm 收集不再调用 Go 收集器，安装即完成收集；传入任何平台都会返回 400
       */
      collectOnly?: boolean
      /**
       * @description cdn：已存在时强制重新收集
       */
      force?: boolean
    }
  }

  export interface ExportShipmentDto {
    /**
     * @description 仅预览（打包脚本无此参数，用于只返回增量预估）
     */
    dryRun?: boolean
    /**
     * @description 打包成功后是否推进发货基线；false 时以任务前的内存快照做差量裁剪，只打包不推进（不备份/恢复状态文件，避免覆盖并发删除）
     */
    markShipped?: boolean
  }

  export interface ImportDependencyDto {
    /**
     * @example offline-packages-20261116-104200.zip
     * @description 服务端 importDir 内已有的 zip 文件名或相对路径；与 multipart file 二选一
     */
    packagePath?: string
    /**
     * @description dry-run：不写文件、不发起 verdaccio 请求
     */
    dryRun?: boolean
    /**
     * @description verdaccio 地址，默认取 NPM_MIRROR_URL
     */
    registry?: string
    /**
     * @description verdaccio 用户名
     */
    username?: string
    /**
     * @description verdaccio 密码
     */
    password?: string
    /**
     * @description verdaccio JWT token，优先于用户名密码
     */
    token?: string
    /**
     * @description 跳过 TLS 证书校验
     */
    insecure?: boolean
  }

  export interface DeletePackagesDto {
    /**
     * @example cdn
     * @description 目标平台
     */
    mirror: EnumLists.Mirror
    /**
     * @example npm/dayjs@1.11.23
     * @description 相对该平台数据目录的路径（文件或整个 name@version 目录），1–50 项
     */
    paths: Array<string>
    /**
     * @description 只返回将删除的清单，不落盘
     */
    dryRun?: boolean
  }

  export interface VerifyDependencyDto {
    /**
     * @description 只校验单一平台；缺省校验全部
     */
    mirror?: EnumLists.Mirror
    /**
     * @description 是否解析发货状态文件并做一致性比对
     */
    checkState?: boolean
  }

  export interface MirrorCapabilityDto {
    /**
     * @example apt
     * @description 平台名
     */
    name: EnumLists.Name
    /**
     * @example Linux 软件（apt / deb）
     * @description 展示名
     */
    label: string
    /**
     * @example deb
     * @description 该平台的包类型
     */
    packageTypes: Array<string>
    /**
     * @example apt-deps-collector
     * @description 对应的 Go 工具
     */
    tool: string
    /**
     * @description 二进制是否可用
     */
    binaryAvailable: boolean
    /**
     * @example docker/apt-repo/repo
     * @description 镜像数据目录（相对 baseDir）
     */
    dataDir: string
    /**
     * @example packages
     * @description 输入模式：packages / project / manifest
     */
    inputMode: string
    /**
     * @description 该平台接受的选项名
     */
    supports: Array<string>
    /**
     * @description 依赖条目语法说明
     */
    packageSyntax: string
    /**
     * @description CLI 默认值
     */
    defaults: object
  }

  export interface ToolBinaryDto {
    /**
     * @example offline-pack
     * @description 工具名
     */
    tool: string
    /**
     * @description 是否找到可执行的二进制
     */
    available: boolean
    /**
     * @description 解析出的二进制路径
     */
    path: string
    /**
     * @description 不可用原因
     */
    reason?: string
  }

  export interface PackageItemDto {
    /**
     * @example cdn
     * @description 平台
     */
    mirror: EnumLists.Mirror
    /**
     * @description 包名
     */
    name: string
    /**
     * @description 精确版本（npm 条目取最高版本作为展示版本）
     */
    version?: string
    /**
     * @description 全部可用版本（npm 条目）
     */
    versions?: Array<string>
    /**
     * @description 文件数（cdn 条目）
     */
    files?: number
    /**
     * @description 体积（字节）
     */
    size?: number
    /**
     * @description 来源套件（apt 条目）
     */
    suite?: string
    /**
     * @description 详情相对地址
     */
    detailUrl?: string
  }

  export interface PackageGroupDto {
    /**
     * @description 该平台查询是否成功
     */
    ok: boolean
    /**
     * @description 该平台条目数（过滤前）
     */
    count: number
    /**
     * @description 查询失败原因
     */
    error?: string
  }

  export interface MirrorShipmentStatusDto {
    /**
     * @description 平台
     */
    mirror: EnumLists.Mirror
    /**
     * @description 已发货条目数
     */
    shipped: number
    /**
     * @description 本次待导出的新增条目数
     */
    newItems: number
    /**
     * @description 当前磁盘上的总条目数
     */
    total: number
  }

  export interface ShipmentPackageDto {
    /**
     * @example offline-packages-20261116-104200.zip
     * @description zip 文件名
     */
    name: string
    /**
     * @description 字节数
     */
    size: number
    /**
     * @description 创建时间（ISO 8601）
     */
    createdAt: string
    /**
     * @description 下载相对地址
     */
    downloadUrl: string
  }

  export interface TaskCountsDto {
    /**
     * @description 预计/已知总条目数；不可知时为 0
     */
    total: number
    /**
     * @description 已完成条目数
     */
    completed: number
    /**
     * @description 失败条目数
     */
    failed: number
  }

  export interface TaskErrorDto {
    /**
     * @description 细分错误码
     */
    errorCode: string
    /**
     * @description 可读错误信息
     */
    message: string
    /**
     * @description 脚本输出摘要
     */
    detail: string
    /**
     * @description 子进程退出码
     */
    exitCode?: number
    /**
     * @description 失败行
     */
    failedLines: Array<string>
  }

  export interface TaskCommandDto {
    /**
     * @description 工具名
     */
    tool: string
    /**
     * @description 命令参数（凭据已脱敏）
     */
    args: Array<string>
    /**
     * @description 工作目录
     */
    cwd: string
  }

  export interface VerifyMirrorDto {
    /**
     * @description 平台
     */
    mirror: EnumLists.Mirror
    /**
     * @description 数据目录绝对路径
     */
    dataDir: string
    /**
     * @description 目录是否可访问
     */
    exists: boolean
    /**
     * @description 按 offline-pack 谓词扫到的文件数
     */
    files: number
    /**
     * @description 文件总字节数
     */
    bytes: number
    /**
     * @description 状态文件中有、磁盘上已不存在的条目
     */
    staleShipped: Array<string>
    /**
     * @description 磁盘上有但尚未标记发货的条目数
     */
    pending: number
  }

  export interface VerifyStateDto {
    /**
     * @description 状态文件路径（相对 baseDir）
     */
    path: string
    /**
     * @description 是否可解析
     */
    ok: boolean
    /**
     * @description 状态文件条目总数
     */
    entries: number
  }

  export interface MirrorsResponseDto {
    /**
     * @description 四个平台的能力
     */
    mirrors: Array<__common__.MirrorCapabilityDto>
    /**
     * @description 任务类型枚举
     */
    taskTypes: EnumLists.TaskTypes
    /**
     * @description 任务状态枚举
     */
    taskStatuses: EnumLists.TaskStatuses
    /**
     * @description 任务阶段枚举
     */
    taskStages: EnumLists.TaskStages
    /**
     * @description 五个工具的二进制探测结果
     */
    binaries: Array<__common__.ToolBinaryDto>
    /**
     * @description 是否所有工具都可用
     */
    allBinariesAvailable: boolean
    /**
     * @description 发货状态文件（相对 baseDir）
     */
    shippedStateFile: string
    /**
     * @description 增量包导出目录（相对 baseDir）
     */
    exportDir: string
  }

  export interface PackageListDto {
    /**
     * @description 当前页条目
     */
    items: Array<__common__.PackageItemDto>
    /**
     * @description 过滤后总数
     */
    total: number
    /**
     * @description 当前页码
     */
    page: number
    /**
     * @description 每页数量
     */
    pageSize: number
    /**
     * @description 各平台查询状态
     */
    groups: object
  }

  export interface ShipmentStatusDto {
    /**
     * @description 发货状态文件（相对 baseDir）
     */
    stateFile: string
    /**
     * @description 各平台增量状态
     */
    mirrors: Array<__common__.MirrorShipmentStatusDto>
    /**
     * @description 待导出新增条目总数
     */
    totalNew: number
    /**
     * @description 是否存在可导出的新增内容
     */
    canExport: boolean
  }

  export interface ShipmentPackageListDto {
    /**
     * @description 导出包列表（按时间倒序）
     */
    items: Array<__common__.ShipmentPackageDto>
    /**
     * @description 总数
     */
    total: number
    /**
     * @description 当前页码
     */
    page: number
    /**
     * @description 每页数量
     */
    pageSize: number
  }

  export interface TaskDto {
    /**
     * @description 任务 ID（UUID）
     */
    id: string
    /**
     * @description 任务类型
     */
    type: EnumLists.Type11
    /**
     * @description 互斥范围：平台名或 shipment
     */
    scope: string
    /**
     * @description 目标平台
     */
    mirror?: EnumLists.Mirror
    /**
     * @description 任务状态
     */
    status: EnumLists.Status3
    /**
     * @description 进度 0–100
     */
    progress: number
    /**
     * @description 当前阶段
     */
    stage: EnumLists.Stage
    counts: __common__.TaskCountsDto
    /**
     * @description 创建时间（ISO 8601）
     */
    createdAt: string
    /**
     * @description 开始时间
     */
    startedAt?: string
    /**
     * @description 结束时间
     */
    finishedAt?: string
    /**
     * @description 耗时毫秒
     */
    durationMs?: number
    /**
     * @description 执行的命令（已脱敏）
     */
    command: {
      /**
       * @description 工具名
       */
      tool: string
      /**
       * @description 命令参数（凭据已脱敏）
       */
      args: Array<string>
      /**
       * @description 工作目录
       */
      cwd: string
    }
    /**
     * @description 任务结构化结果
     */
    result?: object
    /**
     * @description 任务结构化错误
     */
    error?: {
      /**
       * @description 细分错误码
       */
      errorCode: string
      /**
       * @description 可读错误信息
       */
      message: string
      /**
       * @description 脚本输出摘要
       */
      detail: string
      /**
       * @description 子进程退出码
       */
      exitCode?: number
      /**
       * @description 失败行
       */
      failedLines: Array<string>
    }
  }

  export interface ShipmentTriggerDto {
    /**
     * @description 是否创建了导出任务
     */
    started: boolean
    /**
     * @description 未启动原因（如 no-changes）
     */
    reason?: string
    /**
     * @description 创建的任务
     */
    task?: {
      /**
       * @description 任务 ID（UUID）
       */
      id: string
      /**
       * @description 任务类型
       */
      type: Type11
      /**
       * @description 互斥范围：平台名或 shipment
       */
      scope: string
      /**
       * @description 目标平台
       */
      mirror?: Mirror
      /**
       * @description 任务状态
       */
      status: Status3
      /**
       * @description 进度 0–100
       */
      progress: number
      /**
       * @description 当前阶段
       */
      stage: Stage
      counts: __common__.TaskCountsDto
      /**
       * @description 创建时间（ISO 8601）
       */
      createdAt: string
      /**
       * @description 开始时间
       */
      startedAt?: string
      /**
       * @description 结束时间
       */
      finishedAt?: string
      /**
       * @description 耗时毫秒
       */
      durationMs?: number
      /**
       * @description 执行的命令（已脱敏）
       */
      command: {
        /**
         * @description 工具名
         */
        tool: string
        /**
         * @description 命令参数（凭据已脱敏）
         */
        args: Array<string>
        /**
         * @description 工作目录
         */
        cwd: string
        /**
         * @description 工具名
         */
        tool: string
        /**
         * @description 命令参数（凭据已脱敏）
         */
        args: Array<string>
        /**
         * @description 工作目录
         */
        cwd: string
      }
      /**
       * @description 任务结构化结果
       */
      result?: object
      /**
       * @description 任务结构化错误
       */
      error?: {
        /**
         * @description 细分错误码
         */
        errorCode: string
        /**
         * @description 可读错误信息
         */
        message: string
        /**
         * @description 脚本输出摘要
         */
        detail: string
        /**
         * @description 子进程退出码
         */
        exitCode?: number
        /**
         * @description 失败行
         */
        failedLines: Array<string>
        /**
         * @description 细分错误码
         */
        errorCode: string
        /**
         * @description 可读错误信息
         */
        message: string
        /**
         * @description 脚本输出摘要
         */
        detail: string
        /**
         * @description 子进程退出码
         */
        exitCode?: number
        /**
         * @description 失败行
         */
        failedLines: Array<string>
      }
    }
  }

  export interface TaskListDto {
    /**
     * @description 任务列表（创建时间倒序）
     */
    items: Array<__common__.TaskDto>
    /**
     * @description 过滤后总数
     */
    total: number
  }

  export interface TaskLogsDto {
    /**
     * @description 日志总行数
     */
    total: number
    /**
     * @description 本次起始行号
     */
    offset: number
    /**
     * @description 本次读取行数
     */
    limit: number
    /**
     * @description 日志行（凭据已脱敏）
     */
    lines: Array<string>
    /**
     * @description 是否因日志上限丢弃过早期行
     */
    truncated: boolean
  }

  export interface VerifyReportDto {
    /**
     * @description 是否没有阻断性问题
     */
    ok: boolean
    /**
     * @description 工具二进制可用性
     */
    binaries: object
    /**
     * @description 各平台磁盘/状态一致性
     */
    mirrors: Array<__common__.VerifyMirrorDto>
    /**
     * @description 发货状态文件
     */
    stateFile: {
      /**
       * @description 状态文件路径（相对 baseDir）
       */
      path: string
      /**
       * @description 是否可解析
       */
      ok: boolean
      /**
       * @description 状态文件条目总数
       */
      entries: number
    }
    /**
     * @description 可操作的问题说明
     */
    problems: Array<string>
  }

  export interface DeleteResultDto {
    /**
     * @description 平台
     */
    mirror: string
    /**
     * @description 已删除（或 dry-run 将删除）的路径
     */
    deleted: Array<string>
    /**
     * @description 不存在而跳过的路径
     */
    skipped: Array<string>
    /**
     * @description 从发货状态文件移除的条目数
     */
    removedShipped: number
    /**
     * @description 是否更新了 cdn manifest.json
     */
    manifestUpdated: boolean
    /**
     * @description 是否只预览未落盘
     */
    dryRun: boolean
  }

  export interface BaselineResultDto {
    /**
     * @description 本次标记为已发货的条目数
     */
    marked: number
    /**
     * @description 参与的平台数
     */
    mirrors: number
  }

  export interface CancelResultDto {
    /**
     * @description 任务 ID
     */
    id: string
    /**
     * @description 取消后的状态
     */
    status: string
    /**
     * @description 发送的信号
     */
    signal: string
  }

  export interface BaselineDto {
    /**
     * @description 不支持按平台建立基线（offline-pack --mark-shipped 只能全量），传值会返回 400
     */
    mirror?: EnumLists.Mirror
  }

  export interface RagflowKbEntryDto {
    /**
     * @example fabc6d0a871f11f1a0af5edfe649c567
     * @description 知识库 id
     */
    id: string
    /**
     * @example GJB知识库
     * @description 知识库名称
     */
    name: string
    /**
     * @example 11
     * @description 文档数（> 0，空库已过滤）
     */
    doc_num: number
    /**
     * @example bge-large-zh___LocalAI@LocalAI
     * @description embedding 模型标识（不同模型的库不能混合检索）
     */
    embd_id: string
  }

  export interface RagflowKbListResponseDto {
    /**
     * @description 知识库列表
     */
    kbs: Array<__common__.RagflowKbEntryDto>
  }

  export interface SkillItemDto {
    /**
     * @example my-skill
     * @description skill 目录名（skills 目录下的直接子目录名）
     */
    dirName: string
    /**
     * @example my-skill
     * @description SKILL.md frontmatter 中的 name；条目不合规时为目录名
     */
    name: string
    /**
     * @example 做某件事的技能
     * @description SKILL.md frontmatter 中的 description
     */
    description?: string
    /**
     * @example true
     * @description 是否启用（按 OpenCode v2 policy 决策语义判定：policies 中最后一条匹配的 skill.use 语句生效，含 v1 遗留 deny 兼容）
     */
    enabled: boolean
    /**
     * @example my-skill
     * @description skill 在 skills 目录下的相对路径
     */
    path: string
    /**
     * @example Missing SKILL.md
     * @description 条目不合规或与其他条目冲突的原因；合规且无冲突时为 null
     */
    issue?: string
  }

  export interface SkillListDto {
    /**
     * @description skill 列表（按名称排序）
     */
    items: Array<__common__.SkillItemDto>
    /**
     * @example /app/userData/u1/config/skills
     * @description skills 根目录在宿主机上的绝对路径
     */
    root: string
  }

  export interface SkillValidateResponseDto {
    /**
     * @example my-skill
     * @description skill 目录名
     */
    dirName: string
    /**
     * @example my-skill
     * @description SKILL.md frontmatter 中的 name
     */
    name: string
    /**
     * @example 做某件事的技能
     * @description SKILL.md frontmatter 中的 description
     */
    description: string
    /**
     * @example my-skill
     * @description skill 在 skills 目录下的相对路径
     */
    path: string
  }

  export interface SkillActionResponseDto {
    /**
     * @example my-skill
     * @description skill 目录名
     */
    dirName: string
    /**
     * @description 操作后的启用状态，按 v2 policy 决策语义求值（被用户手写的通配符 deny 覆盖的 skill，启用后仍为 false）。删除接口恒为 true，表示无禁用记录残留
     */
    enabled: boolean
  }

  export interface ImportSkillArchiveDto {
    /**
     * @example true
     * @description 是否覆盖已存在的同名 skill 目录。默认 true（幂等更新）；false 且同名目录已存在时返回 409。
     */
    overwrite?: boolean
  }

  export interface TaskQueryLogItemDto {
    /**
     * @description 日志 ID
     */
    id: string
    /**
     * @description 被查询的任务 ID
     */
    taskId: string
    /**
     * @description 操作人员用户 ID
     */
    userId: string
    /**
     * @description 操作人员用户名（上下文缺失时为空）
     */
    userName?: string | null
    /**
     * @description 操作来源 IP
     */
    clientIp: string
    /**
     * @description 加密工作目录凭证（ws_ 前缀密文）
     */
    workspacePath: string
    /**
     * @description 真实工作目录绝对路径（敏感，仅超管可见）
     */
    realPath: string
    /**
     * @description 返回形态：json（信封）/ stream（文件流）
     */
    resultKind: EnumLists.ResultKind
    /**
     * @description 返回状态：信封 status；文件流恒为 success
     */
    resultStatus: string
    /**
     * @description 文件流结果的文件名（JSON 结果为空）；列表不返回文件内容
     */
    resultFileName?: string | null
    /**
     * @description 返回数据摘要长度（列表不返回全文，全文见详情接口）
     */
    resultDataLength: number
    /**
     * @description 查询时间
     */
    timeCreated: string
  }

  export interface PaginatedTaskQueryLogDto {
    /**
     * @description 数据列表
     */
    items: Array<__common__.TaskQueryLogItemDto>
    /**
     * @example 100
     * @description 总记录数
     */
    total: number
    /**
     * @example 1
     * @description 当前页码
     */
    page: number
    /**
     * @example 20
     * @description 每页数量
     */
    pageSize: number
  }

  export interface TaskQueryLogDetailDto {
    /**
     * @description 日志 ID
     */
    id: string
    /**
     * @description 被查询的任务 ID
     */
    taskId: string
    /**
     * @description 操作人员用户 ID
     */
    userId: string
    /**
     * @description 操作人员用户名（上下文缺失时为空）
     */
    userName?: string | null
    /**
     * @description 操作来源 IP
     */
    clientIp: string
    /**
     * @description 加密工作目录凭证（ws_ 前缀密文）
     */
    workspacePath: string
    /**
     * @description 真实工作目录绝对路径（敏感，仅超管可见）
     */
    realPath: string
    /**
     * @description 返回形态：json（信封）/ stream（文件流）
     */
    resultKind: EnumLists.ResultKind
    /**
     * @description 返回状态：信封 status；文件流恒为 success
     */
    resultStatus: string
    /**
     * @description 文件流结果的文件名（JSON 结果为空）；列表不返回文件内容
     */
    resultFileName?: string | null
    /**
     * @description 返回数据摘要长度（列表不返回全文，全文见详情接口）
     */
    resultDataLength: number
    /**
     * @description 查询时间
     */
    timeCreated: string
    /**
     * @description 对调用方返回的完整响应体序列化（code/status/message/data/callback/task_id 全字段，不只是 agent 结果 data；截断 65535）；文件流为空、不保存文件内容
     */
    resultData?: string | null
    /**
     * @description resultData 是否达到写入上限（65535）而被截断，截断后不是合法 JSON
     */
    resultDataTruncated: boolean
  }

  export interface PaginatedSessionHistoryDto {
    /**
     * @description 会话列表（v1/v2 结构按实际库代际返回，元素字段见对应 DTO）
     */
    items: Array<any>
    /**
     * @description 总记录数
     */
    total: number
    /**
     * @description 当前页码
     */
    page: number
    /**
     * @description 每页数量
     */
    pageSize: number
  }

  export interface SessionV1ListItemDto {
    /**
     * @description 会话 ID（v1 session 表主键列）
     */
    id: string
    /**
     * @description 会话标题（若 v1 版本含该列）
     */
    title?: string | null
    /**
     * @description 会话工作目录（v1 session.directory 列，已有代码证据）
     */
    directory: string
    /**
     * @description 创建时间（Unix 毫秒，若该列存在）
     */
    timeCreated?: number | null
    /**
     * @description 更新时间（Unix 毫秒，若该列存在）
     */
    timeUpdated?: number | null
    /**
     * @description 数据代际（v1 表结构）
     */
    schemaVersion: EnumLists.SchemaVersion
  }

  export interface SessionV1DetailDto {
    /**
     * @description 会话 ID（v1 session 表主键列）
     */
    id: string
    /**
     * @description 会话标题（若 v1 版本含该列）
     */
    title?: string | null
    /**
     * @description 会话工作目录（v1 session.directory 列，已有代码证据）
     */
    directory: string
    /**
     * @description 创建时间（Unix 毫秒，若该列存在）
     */
    timeCreated?: number | null
    /**
     * @description 更新时间（Unix 毫秒，若该列存在）
     */
    timeUpdated?: number | null
    /**
     * @description 数据代际（v1 表结构）
     */
    schemaVersion: EnumLists.SchemaVersion
    /**
     * @description 会话原始行全字段（键名为 v1 二进制实测列名，随版本变化）
     */
    metadata: object
    /**
     * @description 消息是否因达到单次上限（500 条）被截断
     */
    messagesTruncated: boolean
    /**
     * @description 部件是否因达到单次上限（500 条）被截断
     */
    partsTruncated: boolean
    /**
     * @description 消息列表（v1 message 表原始行，键名随版本变化）
     */
    messages: Array<string>
    /**
     * @description 部件列表（v1 part 表原始行，键名随版本变化）
     */
    parts: Array<string>
  }

  export interface SessionV2ListItemDto {
    /**
     * @description 会话 ID（v2 表列 id）
     */
    id: string | null
    /**
     * @description 会话工作目录（v2 表列 directory）
     */
    directory: string | null
    /**
     * @description 会话标题（v2 表列 title）
     */
    title: string | null
    /**
     * @description 创建时间（Unix 毫秒）（v2 表列 time_created）
     */
    timeCreated: number | null
    /**
     * @description 更新时间（Unix 毫秒）（v2 表列 time_updated）
     */
    timeUpdated: number | null
    /**
     * @description 数据代际（v2 表结构）
     */
    schemaVersion: EnumLists.SchemaVersion1
  }

  export interface SessionV2MessageDto {
    /**
     * @description 消息 ID（v2 表列 id）
     */
    id: string | null
    /**
     * @description 所属会话 ID（v2 表列 session_id）
     */
    sessionId: string | null
    /**
     * @description 消息类型（v2 表列 type）
     */
    type: string | null
    /**
     * @description 消息序号（v2 表列 seq）
     */
    seq: number | null
    /**
     * @description 创建时间（Unix 毫秒）（v2 表列 time_created）
     */
    timeCreated: number | null
    /**
     * @description 更新时间（Unix 毫秒）（v2 表列 time_updated）
     */
    timeUpdated: number | null
    /**
     * @description 消息内容（JSON 文本）（v2 表列 data）
     */
    data: string | null
  }

  export interface SessionV2PartDto {
    /**
     * @description 所属消息 ID（v2 表列 message_id）
     */
    messageId: string | null
    /**
     * @description 所属会话 ID（v2 表列 session_id）
     */
    sessionId: string | null
    /**
     * @description 部件序号（v2 表列 ordinal）
     */
    ordinal: number | null
    /**
     * @description 部件类型（v2 表列 type）
     */
    type: string | null
    /**
     * @description 工具调用 ID（v2 表列 call_id）
     */
    callId: string | null
    /**
     * @description 创建时间（Unix 毫秒）（v2 表列 time_created）
     */
    timeCreated: number | null
    /**
     * @description 更新时间（Unix 毫秒）（v2 表列 time_updated）
     */
    timeUpdated: number | null
    /**
     * @description 部件内容（JSON 文本）（v2 表列 data）
     */
    data: string | null
  }

  export interface SessionV2DetailDto {
    /**
     * @description 会话 ID（v2 表列 id）
     */
    id: string | null
    /**
     * @description 会话工作目录（v2 表列 directory）
     */
    directory: string | null
    /**
     * @description 会话标题（v2 表列 title）
     */
    title: string | null
    /**
     * @description 创建时间（Unix 毫秒）（v2 表列 time_created）
     */
    timeCreated: number | null
    /**
     * @description 更新时间（Unix 毫秒）（v2 表列 time_updated）
     */
    timeUpdated: number | null
    /**
     * @description 数据代际（v2 表结构）
     */
    schemaVersion: EnumLists.SchemaVersion2
    /**
     * @description 所属项目 ID（v2 表列 project_id）
     */
    projectId: string | null
    /**
     * @description 所属工作区 ID（v2 表列 workspace_id）
     */
    workspaceId: string | null
    /**
     * @description 父会话 ID（v2 表列 parent_id）
     */
    parentId: string | null
    /**
     * @description 派生来源会话 ID（v2 表列 fork_session_id）
     */
    forkSessionId: string | null
    /**
     * @description 派生边界（v2 表列 fork_boundary）
     */
    forkBoundary: number | null
    /**
     * @description 会话短标识（v2 表列 slug）
     */
    slug: string | null
    /**
     * @description 会话路径（v2 表列 path）
     */
    path: string | null
    /**
     * @description opencode 版本（v2 表列 version）
     */
    version: string | null
    /**
     * @description 分享链接（v2 表列 share_url）
     */
    shareUrl: string | null
    /**
     * @description 摘要新增行数（v2 表列 summary_additions）
     */
    summaryAdditions: number | null
    /**
     * @description 摘要删除行数（v2 表列 summary_deletions）
     */
    summaryDeletions: number | null
    /**
     * @description 摘要文件列表（JSON 文本）（v2 表列 summary_files）
     */
    summaryFiles: string | null
    /**
     * @description 摘要差异（JSON 文本）（v2 表列 summary_diffs）
     */
    summaryDiffs: string | null
    /**
     * @description 会话元数据（JSON 文本）（v2 表列 metadata）
     */
    metadata: string | null
    /**
     * @description 累计花费（v2 表列 cost）
     */
    cost: number | null
    /**
     * @description 输入 token 数（v2 表列 tokens_input）
     */
    tokensInput: number | null
    /**
     * @description 输出 token 数（v2 表列 tokens_output）
     */
    tokensOutput: number | null
    /**
     * @description 推理 token 数（v2 表列 tokens_reasoning）
     */
    tokensReasoning: number | null
    /**
     * @description 缓存读取 token 数（v2 表列 tokens_cache_read）
     */
    tokensCacheRead: number | null
    /**
     * @description 缓存写入 token 数（v2 表列 tokens_cache_write）
     */
    tokensCacheWrite: number | null
    /**
     * @description 回滚状态（JSON 文本）（v2 表列 revert）
     */
    revert: string | null
    /**
     * @description 权限配置（JSON 文本）（v2 表列 permission）
     */
    permission: string | null
    /**
     * @description 使用的 agent（v2 表列 agent）
     */
    agent: string | null
    /**
     * @description 使用的模型（v2 表列 model）
     */
    model: string | null
    /**
     * @description 繁忙开始时间（Unix 毫秒）（v2 表列 time_busy）
     */
    timeBusy: number | null
    /**
     * @description 空闲开始时间（Unix 毫秒）（v2 表列 time_idle）
     */
    timeIdle: number | null
    /**
     * @description 最近查看时间（Unix 毫秒）（v2 表列 time_viewed）
     */
    timeViewed: number | null
    /**
     * @description 置顶时间（Unix 毫秒）（v2 表列 time_pinned）
     */
    timePinned: number | null
    /**
     * @description 空闲结果（v2 表列 idle_outcome）
     */
    idleOutcome: string | null
    /**
     * @description 压缩时间（Unix 毫秒）（v2 表列 time_compacting）
     */
    timeCompacting: number | null
    /**
     * @description 归档时间（Unix 毫秒）（v2 表列 time_archived）
     */
    timeArchived: number | null
    /**
     * @description 挂起时间（Unix 毫秒）（v2 表列 time_suspended）
     */
    timeSuspended: number | null
    /**
     * @description 恢复尝试次数（v2 表列 resume_attempts）
     */
    resumeAttempts: number | null
    /**
     * @description 排序位置（v2 表列 position）
     */
    position: number | null
    /**
     * @description 消息是否因达到单次上限（500 条）被截断
     */
    messagesTruncated: boolean
    /**
     * @description 部件是否因达到单次上限（500 条）被截断
     */
    partsTruncated: boolean
    /**
     * @description 会话消息列表（session_message，按 seq 升序）
     */
    messages: Array<__common__.SessionV2MessageDto>
    /**
     * @description 消息部件列表（session_part，按 ordinal 升序）
     */
    parts: Array<__common__.SessionV2PartDto>
  }

  export interface ReadTemplateFileResponseDto {
    /**
     * @example opencode.jsonc
     * @description 文件名
     */
    name: string
    /**
* @example {
  "theme": "dark"
}
* @description 文件内容（UTF-8 原文；userinfo.jsonc 的 access_token 会被掩码为 ***）
*/
    content: string
    /**
     * @example true
     * @description 文件是否存在
     */
    exists: boolean
    /**
     * @example 1024
     * @description 文件大小（字节）
     */
    size: number
    /**
     * @example 2026-08-18T10:30:00.000Z
     * @description 最后修改时间（ISO 8601）
     */
    lastModified: string | null
  }

  export interface WriteTemplateFileDto {
    /**
     * @example opencode.jsonc
     * @description 模板配置文件名，只能是 AGENTS.md / opencode.jsonc / userinfo.jsonc
     */
    fileName: EnumLists.FileName
    /**
* @example {
  "theme": "dark"
}
* @description 文件内容（UTF-8 文本，全量覆盖）
*/
    content: string
    /**
     * @example true
     * @description 是否校验 JSON/JSONC 合法性（仅对 .jsonc 文件生效），默认 true
     */
    validateJsonc?: boolean
  }

  export interface TemplateSkillListDto {
    /**
     * @description 模板 skills 目录绝对路径
     */
    root: string
    /**
     * @description skill 列表
     */
    items: Array<Array<any>>
  }

  export interface TemplateSkillItemDto {
    /**
     * @example my-skill
     * @description skill 目录名
     */
    dirName: string
    /**
     * @example my-skill
     * @description SKILL.md frontmatter 中的 name（校验失败时为目录名）
     */
    name: string
    /**
     * @description SKILL.md frontmatter 中的 description（校验失败时为 null）
     */
    description: string | null
    /**
     * @example true
     * @description 是否启用（未被 permission.skill deny）
     */
    enabled: boolean
    /**
     * @description 不合规原因；合规时为 null
     */
    issue: string | null
  }

  export interface TemplateSkillFileListDto {
    /**
     * @example my-skill
     * @description skill 目录名
     */
    dirName: string
    /**
     * @description 文件清单
     */
    files: Array<Array<any>>
  }

  export interface TemplateSkillFileContentDto {
    /**
     * @example my-skill
     * @description skill 目录名
     */
    dirName: string
    /**
     * @example SKILL.md
     * @description 相对 skill 目录的路径
     */
    path: string
    /**
     * @description 文件内容（UTF-8 原文）
     */
    content: string
    /**
     * @example 1024
     * @description 文件大小（字节）
     */
    size: number
    /**
     * @example 2026-08-18T10:30:00.000Z
     * @description 最后修改时间（ISO 8601）
     */
    lastModified: string
  }

  export interface TemplateSkillActionDto {
    /**
     * @example my-skill
     * @description skill 目录名
     */
    dirName: string
    /**
     * @description 操作后的启用状态
     */
    enabled?: boolean
  }

  export interface CreateTemplateSkillDto {
    /**
     * @example my-skill
     * @description skill 目录名，仅允许字母数字与 . _ -
     */
    name: string
    /**
     * @description SKILL.md frontmatter 的 description；省略时用占位文案
     */
    description?: string
  }

  export interface WriteTemplateSkillFileDto {
    /**
     * @example SKILL.md
     * @description 相对 skill 目录的文件路径
     */
    path: string
    /**
     * @description 文件内容（UTF-8 文本，全量覆盖）
     */
    content: string
  }

  export interface RenameTemplateSkillDto {
    /**
     * @example renamed-skill
     * @description 新的 skill 目录名
     */
    newName: string
  }

  export interface TemplateToolListDto {
    /**
     * @description 模板 tools 目录绝对路径
     */
    root: string
    /**
     * @description 工具文件列表
     */
    items: Array<Array<any>>
  }

  export interface TemplateToolItemDto {
    /**
     * @example user-info.ts
     * @description 工具文件名
     */
    name: string
    /**
     * @example 1024
     * @description 文件大小（字节）
     */
    size: number
    /**
     * @example 2026-08-18T10:30:00.000Z
     * @description 最后修改时间（ISO 8601）
     */
    lastModified: string
  }

  export interface TemplateToolContentDto {
    /**
     * @example user-info.ts
     * @description 工具文件名
     */
    name: string
    /**
     * @description 文件内容（UTF-8 源码）
     */
    content: string
    /**
     * @example 1024
     * @description 文件大小（字节）
     */
    size: number
    /**
     * @example 2026-08-18T10:30:00.000Z
     * @description 最后修改时间（ISO 8601）
     */
    lastModified: string
  }

  export interface CreateTemplateToolDto {
    /**
* @example export const x = 1

* @description 文件内容（UTF-8 源码）
*/
    content: string
    /**
     * @example user-info.ts
     * @description 工具文件名，必须以 .ts 结尾
     */
    name: string
    /**
     * @description 同名文件已存在时是否覆盖，默认 false（返回 409）
     */
    overwrite?: boolean
  }

  export interface WriteTemplateToolDto {
    /**
* @example export const x = 1

* @description 文件内容（UTF-8 源码）
*/
    content: string
  }

  export interface RenameTemplateToolDto {
    /**
     * @example renamed.ts
     * @description 新的工具文件名，必须以 .ts 结尾
     */
    newName: string
  }

  export interface UpstreamProviderSettingsDto {
    /**
     * @example http://192.168.1.24:8020/maximum/v1
     * @description 模型服务 baseURL
     */
    baseURL: string
    /**
     * @example zhiyuan
     * @description provider 归属键（决定 openai-compatible 路由归属）
     */
    provider: string
  }

  export interface UpstreamProviderDto {
    /**
     * @example 智元模型
     * @description provider 展示名
     */
    name: string
    /**
     * @example @ai-sdk/openai-compatible
     * @description opencode v2 侧使用的 provider 包入口
     */
    package: string
    /**
     * @description provider 设置
     */
    settings: {
      /**
       * @example http://192.168.1.24:8020/maximum/v1
       * @description 模型服务 baseURL
       */
      baseURL: string
      /**
       * @example zhiyuan
       * @description provider 归属键（决定 openai-compatible 路由归属）
       */
      provider: string
    }
    /**
     * @description 模型集合（键为上游 id）
     */
    models: object
  }

  export interface UpstreamModelsResponseDto {
    /**
     * @description provider 键名固定为 zhiyuan
     */
    providerKey: string
    /**
     * @description 转换后的 provider 配置（v2 canonical）
     */
    provider: {
      /**
       * @example 智元模型
       * @description provider 展示名
       */
      name: string
      /**
       * @example @ai-sdk/openai-compatible
       * @description opencode v2 侧使用的 provider 包入口
       */
      package: string
      /**
       * @description provider 设置
       */
      settings: {
        /**
         * @example http://192.168.1.24:8020/maximum/v1
         * @description 模型服务 baseURL
         */
        baseURL: string
        /**
         * @example zhiyuan
         * @description provider 归属键（决定 openai-compatible 路由归属）
         */
        provider: string
        /**
         * @example http://192.168.1.24:8020/maximum/v1
         * @description 模型服务 baseURL
         */
        baseURL: string
        /**
         * @example zhiyuan
         * @description provider 归属键（决定 openai-compatible 路由归属）
         */
        provider: string
      }
      /**
       * @description 模型集合（键为上游 id）
       */
      models: object
    }
    /**
     * @example 2
     * @description 上游返回的模型数量
     */
    count: number
    /**
     * @example http://192.168.1.24:8020/maximum/v1/v1/models
     * @description 上游接口地址（脱敏展示用）
     */
    fetchedFrom: string
  }

  export interface BatchSyncDto {
    /**
     * @example u1,u2
     * @description 要下发的目标用户 ID 列表；省略时扫描 userData 下的全部用户目录
     */
    userIds?: Array<Array<any>>
  }

  export interface BatchSyncResultDto {
    /**
     * @example 3
     * @description 目标用户总数
     */
    total: number
    /**
     * @example 2
     * @description 成功用户数
     */
    succeeded: number
    /**
     * @example 1
     * @description 失败用户数
     */
    failed: number
    /**
     * @description 逐用户结果
     */
    users: Array<Array<any>>
  }

  export interface BatchRestartDto {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 目标容器 ID 列表；与 userIds 都不传时重启全部在库容器
     */
    containerIds?: Array<Array<any>>
    /**
     * @example u1,u2
     * @description 目标用户 ID 列表；与 containerIds 都不传时重启全部在库容器
     */
    userIds?: Array<Array<any>>
  }

  export interface BatchRestartResultDto {
    /**
     * @example 3
     * @description 目标容器总数
     */
    total: number
    /**
     * @example 2
     * @description 成功数
     */
    succeeded: number
    /**
     * @description 失败数
     */
    failed: number
    /**
     * @example 1
     * @description 跳过数
     */
    skipped: number
    /**
     * @description 逐容器结果
     */
    items: Array<Array<any>>
  }

  export interface TemplateClearedItem {
    /**
     * @description 被清理的模板 ID
     */
    id: string
    /**
     * @example zhiyuan/old-model
     * @description 清理前模板绑定的模型
     */
    model: string
  }

  export interface TemplateClearFailedItem {
    /**
     * @description 清理失败或被并发修改而跳过的模板 ID
     */
    id: string
    /**
     * @description 失败或跳过原因
     */
    reason: string
  }

  export interface ModelPushSyncResultDto {
    /**
     * @description 模板 opencode.jsonc 是否有变化（false 表示与清单一致、未写入）
     */
    templateChanged: boolean
    /**
     * @example 3
     * @description 本次同步的模型数量
     */
    modelsCount: number
    /**
     * @description 逐用户下发明细（含 unchanged 无变化标记）
     */
    sync: {
      /**
       * @example 3
       * @description 目标用户总数
       */
      total: number
      /**
       * @example 2
       * @description 成功用户数
       */
      succeeded: number
      /**
       * @example 1
       * @description 失败用户数
       */
      failed: number
      /**
       * @description 逐用户结果
       */
      users: Array<Array<any>>
    }
    /**
     * @description 逐容器生效明细（只对配置有变化的用户容器执行；默认原生监听生效，超时升级无重启 reload 兜底）
     */
    hotReload: {
      /**
       * @example 3
       * @description 目标容器总数
       */
      total: number
      /**
       * @example 2
       * @description 成功数
       */
      succeeded: number
      /**
       * @description 失败数
       */
      failed: number
      /**
       * @example 1
       * @description 跳过数
       */
      skipped: number
      /**
       * @description 逐容器结果
       */
      items: Array<Array<any>>
    }
    /**
     * @description 模型下线后被清理的提示词模板明细（模板 id 与清理前的模型）
     */
    templatesCleared: Array<__common__.TemplateClearedItem>
    /**
     * @description 模板清理失败明细（不阻断同步主流程）
     */
    templatesClearFailed: Array<__common__.TemplateClearFailedItem>
  }

  export interface ModelPushSyncDto {
    /**
     * @example [object Object]
     * @description 模型清单（api_management /v1/models 原生结构）
     */
    models: object
    /**
     * @example u1,u2
     * @description 目标用户 ID 列表；省略时下发到 userData 下的全部用户
     */
    userIds?: Array<Array<any>>
    /**
     * @example http://192.168.1.24:8020/maximum/v1
     * @description opencode 容器访问模型网关的 baseURL；非空则写入 opencode.jsonc 的 providers.zhiyuan.settings.baseURL
     */
    providerBaseUrl?: string
  }

  export interface CreateWorkspaceData {
    /**
     * @example ws_yaCwlbmofYUZQdWIxvUjBhl0BMwma5oKCIWs...
     * @description 加密工作目录凭证，后续上传/任务/查询接口的凭据
     */
    workspace_path: string
  }

  export interface CreateWorkspaceResponse {
    /**
     * @example 200
     * @description 200 成功；非 200 为业务错误码
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.CreateWorkspaceData
  }

  export interface UploadFileData {
    /**
     * @example report.pdf
     * @description 实际落盘文件名
     */
    fileName: string
    /**
     * @example 123456
     * @description 文件字节数
     */
    size: number
  }

  export interface UploadFileResponse {
    /**
     * @example 200
     * @description 200 成功；非 200 为业务错误码
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.UploadFileData
  }

  export interface CreateTaskDto {
    /**
     * @example 统计当前目录下的文件数量
     * @description 用户提示词
     */
    prompt: string
    /**
     * @example file
     * @description 结果约束模式：json（默认）要求将结果写入 {task_id}.json（结果载体，也是插件定位锚点）；file 不要求结果 JSON 文件（结果由任务自行产出，文件名按用户指令），必须通过回调上报 resultFilePath 与 resultFileType。两种模式的任务完成判定都只认 agent 回调，结果文件写入本身不触发完成；未按时回调按失败收尾
     */
    resultMode?: EnumLists.ResultMode
    /**
     * @example 20
     * @description 会话保留时长（分钟），自会话结束起算；默认 20，范围 1～43200（30 天）；-1 表示永久保留（不设置销毁截止时间）；0 不再允许
     */
    retentionMinutes?: number
    /**
     * @description 加密工作目录凭证；缺省时自动创建新工作目录
     */
    workspacePath?: string
    /**
     * @example zhiyuan/deepseek-v4-flash
     * @description 指定模型，格式 providerID/modelID（如 zhiyuan/deepseek-v4-flash）；缺省读取默认用户 opencode.jsonc 的第一个 provider 的第一个 model（避免容器内置免费低质量模型）；配置读取失败才回退容器内部选择
     */
    model?: string
    /**
     * @example high
     * @description 思考深度档位（模型 variants 中定义的名称，如 none/low/medium/high/xhigh/max/thinking）；缺省取最终模型在 opencode.jsonc 中的 defaultVariant
     */
    reasoningEffort?: string
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 提示词模板 ID（UUID）；携带时将模板内容拼接到 prompt 之前
     */
    templateId?: string
    /**
     * @example [object Object]
     * @description 模板占位符参数映射，键为 $1 等占位符名；仅配合 templateId 使用
     */
    templateParams?: object
  }

  export interface CreateTaskData {
    /**
     * @example 9de30f2e-4a5b-4468-a852-b7f8e9a3d564
     * @description 本次任务 id（uuid 格式），用于结果查询；结果文件名 {task_id}.json
     */
    task_id: string
    /**
     * @example ws_yaCwlbmofYUZQdWIxvUjBhl0BMwma5oKCIWs...
     * @description 本次任务使用的加密工作目录凭证
     */
    workspace_path: string
  }

  export interface CreateTaskResponse {
    /**
     * @example 200
     * @description 200 成功；非 200 为业务错误码
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.CreateTaskData
  }

  export interface TaskCallbackDto {
    /**
     * @example success
     * @description 处理结果
     */
    result: EnumLists.Result
    /**
     * @example json
     * @description 结果文件类型（供查询接口分流：json 走现有解析，其余以文件流返回）
     */
    resultFileType?: string
    /**
     * @example 已完成发票识别
     * @description 简短处理信息（失败时作为失败原因）
     */
    message?: string
    /**
     * @example 2026-11-09T10:00:00.000Z
     * @description 任务完成时间（ISO 8601）
     */
    finishedAt: string
    /**
     * @example result.pdf
     * @description 结果文件相对当前工作目录的地址（禁止绝对路径与越界）
     */
    resultFilePath?: string
  }

  export interface TaskCallbackInfoResponse {
    /**
     * @example 已完成发票识别
     * @description agent 上报的简短处理信息（失败回调时即失败原因）
     */
    message: string | null
    /**
     * @example 2026-11-10T08:00:00.000Z
     * @description agent 上报的任务完成时间（ISO 8601）
     */
    finishedAt: string | null
    /**
     * @example json
     * @description 结果文件类型（json/pdf/docx 等）
     */
    resultFileType: string | null
    /**
     * @example 947c17ce-7dea-4735-baaa-9860b6aecb47.json
     * @description 结果文件相对工作目录的路径
     */
    resultFilePath: string | null
  }

  export interface TaskResultResponse {
    /**
     * @example 200
     * @description 200 成功；非 200 为业务错误码
     */
    code: number
    /**
     * @example success
     * @description agent 执行状态（最外层，与 code/message 同级）：running 执行中、success 已完成且结果可用、failed 失败或无结果可用
     */
    status: EnumLists.Status4
    /**
     * @example success
     * @description 成功为 success；失败为具体失败原因
     */
    message: string
    /**
     * @example [object Object]
     * @description agent 回调上报信息（与 status 同级）：message 简短处理信息（失败回调时即失败原因）、finishedAt 完成时间、resultFileType/resultFilePath 结果文件类型与相对路径；任务未回调过为 null。非 JSON 结果的文件流响应不适用（无 JSON 信封）
     */
    callback: {
      /**
       * @example 已完成发票识别
       * @description agent 上报的简短处理信息（失败回调时即失败原因）
       */
      message: string | null
      /**
       * @example 2026-11-10T08:00:00.000Z
       * @description agent 上报的任务完成时间（ISO 8601）
       */
      finishedAt: string | null
      /**
       * @example json
       * @description 结果文件类型（json/pdf/docx 等）
       */
      resultFileType: string | null
      /**
       * @example 947c17ce-7dea-4735-baaa-9860b6aecb47.json
       * @description 结果文件相对工作目录的路径
       */
      resultFilePath: string | null
    } | null
    /**
     * @example [object Object]
     * @description agent 执行结果：success 时直接是结果文件 {task_id}.json 的 JSON 内容（不包裹外壳）；running/failed 时为 null
     */
    data: object | null
    /**
     * @example 9d8c29f4-56c3-43fa-946a-39c3e93ad3d0
     * @description 本次查询的任务 ID（最外层，与 status 同级；非 JSON 结果的文件流响应以 X-Task-Id 响应头透出）
     */
    task_id: string
  }

  export interface CreateTemplateDto {
    /**
     * @example 发票要素提取
     * @description 模板名称
     */
    name: string
    /**
     * @example 请提取以下票据的要素：$1
     * @description 提示词内容（可含 $1/$2 等占位符）
     */
    content: string
    /**
     * @description 模板描述
     */
    description?: string
    /**
     * @example zhiyuan/auto
     * @description 模板绑定的模型，格式 providerID/modelID；不传或传空串表示未指定
     */
    model?: string | null
    /**
     * @example high
     * @description 模板绑定的思考模式档位名；不传或传空串表示未指定
     */
    reasoningEffort?: string | null
  }

  export interface PromptTemplateData {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 模板 ID（UUID）
     */
    id: string
    /**
     * @example 发票要素提取
     * @description 模板名称
     */
    name: string
    /**
     * @example 请提取以下票据的要素：$1
     * @description 提示词内容（可含 $1/$2 占位符）
     */
    content: string
    /**
     * @example 增值税发票通用规则
     * @description 模板描述
     */
    description?: string | null
    /**
     * @example zhiyuan/auto
     * @description 模板绑定的模型（providerID/modelID）；空串表示未指定
     */
    model?: string
    /**
     * @example high
     * @description 模板绑定的思考模式档位名；空串表示未指定
     */
    reasoningEffort?: string
    /**
     * @example 2026-10-26T08:00:00.000Z
     * @description 创建时间
     */
    createdAt: string
    /**
     * @example 2026-10-26T09:00:00.000Z
     * @description 更新时间
     */
    updatedAt: string
  }

  export interface PromptTemplateResponse {
    /**
     * @example 200
     * @description 200 成功；非 200 为业务错误码
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PromptTemplateData
  }

  export interface PromptTemplateListResponse {
    /**
     * @example 200
     * @description 200 成功；非 200 为业务错误码
     */
    code: number
    /**
     * @example success
     */
    message: string
    /**
     * @description 当前 uid 名下全部模板，按更新时间倒序
     */
    data: Array<__common__.PromptTemplateData>
  }

  export interface UpdateTemplateDto {
    /**
     * @description 模板名称
     */
    name?: string
    /**
     * @description 提示词内容（可含 $1/$2 等占位符）
     */
    content?: string
    /**
     * @description 模板描述
     */
    description?: string
    /**
     * @example zhiyuan/auto
     * @description 模板绑定的模型，格式 providerID/modelID；不传或传空串表示未指定
     */
    model?: string | null
    /**
     * @example high
     * @description 模板绑定的思考模式档位名；不传或传空串表示未指定
     */
    reasoningEffort?: string | null
  }

  export interface DeleteTemplateData {
    /**
     * @example 123e4567-e89b-12d3-a456-426614174000
     * @description 已删除的模板 ID
     */
    id: string
  }

  export interface DeleteTemplateResponse {
    /**
     * @example 200
     * @description 200 成功；非 200 为业务错误码
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.DeleteTemplateData
  }

  export interface ModelCatalogEntryDto {
    /**
     * @example deepseek-flash
     * @description 模型 ID
     */
    id: string
    /**
     * @example deepseek-flash
     * @description 模型展示名（配置缺失时回退 ID）
     */
    name: string
    /**
     * @example low,high
     * @description 思考模式档位（v2 variants 数组 / v1 对象的键）
     */
    variants: Array<string>
    /**
     * @example high
     * @description 默认思考档位；未配置为空串
     */
    defaultVariant: string
  }

  export interface ModelCatalogProviderDto {
    /**
     * @example zhiyuan
     * @description provider 键名
     */
    providerID: string
    /**
     * @description 该 provider 下的可用模型
     */
    models: Array<__common__.ModelCatalogEntryDto>
  }

  export interface ModelCatalogResponse {
    /**
     * @example 200
     * @description 200 成功；非 200 为业务错误码
     */
    code: number
    /**
     * @example success
     */
    message: string
    /**
     * @description 可用模型清单；配置缺失或非法时为空数组
     */
    data: Array<__common__.ModelCatalogProviderDto>
  }

  export interface ApiFailResponse {
    /**
     * @example 400
     * @description 业务错误码（非 200）：400/401/403/404/410
     */
    code: number
    /**
     * @example 无效的 workspace_path
     */
    message: string
    /**
     * @description 恒为 null
     */
    data: null | null
  }

  export interface LogsT {
    /**
     * @example 2024-01-15T10:30:00Z
     * @description 日志时间戳
     */
    timestamp?: string
    /**
     * @example Application started successfully
     * @description 日志内容
     */
    message?: string
    /**
     * @example info
     * @description 日志级别
     */
    level?: string
  }

  export type RSecondaryPathControllerForwardRoot = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardWith = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardRootPut = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardWithPut = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardRootPost = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardRootHead = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardWithPost = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardWithHead = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardRootPatch = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardWithPatch = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardRootDelete = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardWithDelete = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardRootOptions = Promise<[any, unknown]>
  export type RSecondaryPathControllerForwardWithOptions = Promise<[any, unknown]>
  export type RAgentApiControllerTaskCallback = Promise<[any, unknown]>
}

export namespace App {
  export interface AppHelloRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    /**
     * @example Hello World!
     */
    data: string
  }

  export interface AppHelloParams {}

  export type RAppHello = Promise<[any, App.AppHelloRes["data"], App.AppHelloRes]>
}

export namespace Containers {
  export interface ContainersControllerListRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PaginatedContainersResponseDto
  }

  export interface ContainersControllerListParams {
    /**
     * @description 页码（从 1 开始）
     */
    page?: number
    /**
     * @description 每页条数（最大 100）
     */
    pageSize?: number
    /**
     * @description 按容器状态过滤
     */
    status?: EnumLists.Status
    /**
     * @description 按 agentName 模糊匹配（大小写不敏感）
     */
    keyword?: string
  }

  export interface ContainersCreateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ContainerEntity
  }

  export interface ContainersCreateParams {}

  /**
   * @description 容器创建参数
   */
  export interface ContainersCreateBody extends __common__.CreateContainerDto {}

  export interface ContainersGetRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ContainerDetailResponseDto
  }

  export interface ContainersGetParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface ContainersControllerDeleteRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ContainerIdResponseDto
  }

  export interface ContainersControllerDeleteParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface ContainersControllerUpdateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ContainerEntity
  }

  export interface ContainersControllerUpdateParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  /**
   * @description 需要修改的字段（仅非 undefined 字段生效）
   */
  export interface ContainersControllerUpdateBody extends __common__.UpdateContainerDto {}

  export interface ContainersStartRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ContainerEntity
  }

  export interface ContainersStartParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface ContainersStopRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ContainerEntity
  }

  export interface ContainersStopParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface ContainersCreateWorkspaceFolderRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.WorkspaceFolderResponseDto
  }

  export interface ContainersCreateWorkspaceFolderParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  /**
   * @description 可选的文件夹名称
   */
  export interface ContainersCreateWorkspaceFolderBody extends __common__.CreateWorkspaceFolderDto {}

  export interface ContainersGetAvailableWorkspaceRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.WorkspaceFolderResponseDto
  }

  export interface ContainersGetAvailableWorkspaceParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface ContainersControllerGetTourStateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TourStateResponseDto
  }

  export interface ContainersControllerGetTourStateParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface ContainersControllerSaveTourStateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TourStateResponseDto
  }

  export interface ContainersControllerSaveTourStateParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface ContainersControllerSaveTourStateBody extends __common__.SaveTourStateDto {}

  export interface ContainersControllerResetTourStateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TourStateResponseDto
  }

  export interface ContainersControllerResetTourStateParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export type RContainersGet = Promise<[any, Containers.ContainersGetRes["data"], Containers.ContainersGetRes]>
  export type RContainersStop = Promise<[any, Containers.ContainersStopRes["data"], Containers.ContainersStopRes]>
  export type RContainersStart = Promise<[any, Containers.ContainersStartRes["data"], Containers.ContainersStartRes]>
  export type RContainersCreate = Promise<[any, Containers.ContainersCreateRes["data"], Containers.ContainersCreateRes]>
  export type RContainersControllerList = Promise<
    [any, Containers.ContainersControllerListRes["data"], Containers.ContainersControllerListRes]
  >
  export type RContainersControllerDelete = Promise<
    [any, Containers.ContainersControllerDeleteRes["data"], Containers.ContainersControllerDeleteRes]
  >
  export type ContainersControllerUpdateParams1 = ContainersControllerUpdateParams & __common__.UpdateContainerDto

  export type RContainersControllerUpdate = Promise<
    [any, Containers.ContainersControllerUpdateRes["data"], Containers.ContainersControllerUpdateRes]
  >
  export type ContainersCreateWorkspaceFolderParams1 = ContainersCreateWorkspaceFolderParams &
    __common__.CreateWorkspaceFolderDto

  export type RContainersCreateWorkspaceFolder = Promise<
    [any, Containers.ContainersCreateWorkspaceFolderRes["data"], Containers.ContainersCreateWorkspaceFolderRes]
  >
  export type RContainersGetAvailableWorkspace = Promise<
    [any, Containers.ContainersGetAvailableWorkspaceRes["data"], Containers.ContainersGetAvailableWorkspaceRes]
  >
  export type RContainersControllerGetTourState = Promise<
    [any, Containers.ContainersControllerGetTourStateRes["data"], Containers.ContainersControllerGetTourStateRes]
  >
  export type ContainersControllerSaveTourStateParams1 = ContainersControllerSaveTourStateParams &
    __common__.SaveTourStateDto

  export type RContainersControllerSaveTourState = Promise<
    [any, Containers.ContainersControllerSaveTourStateRes["data"], Containers.ContainersControllerSaveTourStateRes]
  >
  export type RContainersControllerResetTourState = Promise<
    [any, Containers.ContainersControllerResetTourStateRes["data"], Containers.ContainersControllerResetTourStateRes]
  >
}

export namespace Projects {
  export interface ProjectsControllerListRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PaginatedProjectResponseDto
  }

  export interface ProjectsControllerListParams {
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页数量，最大 500
     */
    pageSize?: number
    /**
     * @description 已废弃：项目身份已与容器解耦，该参数不再影响返回结果集（保留仅为兼容旧客户端）
     */
    containerId?: string
    /**
     * @description 按项目名称模糊匹配（大小写不敏感）
     */
    keyword?: string
  }

  export interface ProjectsControllerCreateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ProjectResponseDto
  }

  export interface ProjectsControllerCreateParams {}

  /**
   * @description 项目创建参数
   */
  export interface ProjectsControllerCreateBody extends __common__.CreateProjectDto {}

  export interface ProjectsControllerDetailRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ProjectDetailResponseDto
  }

  export interface ProjectsControllerDetailParams {
    /**
     * @description 项目 ID
     */
    id: string
  }

  export interface ProjectsControllerRemoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { id?: string }
  }

  export interface ProjectsControllerRemoveParams {
    /**
     * @description 项目 ID
     */
    id: string
  }

  export interface ProjectsControllerUpdateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ProjectResponseDto
  }

  export interface ProjectsControllerUpdateParams {
    /**
     * @description 项目 ID
     */
    id: string
  }

  /**
   * @description 项目更新参数
   */
  export interface ProjectsControllerUpdateBody extends __common__.UpdateProjectDto {}

  export type RProjectsControllerList = Promise<
    [any, Projects.ProjectsControllerListRes["data"], Projects.ProjectsControllerListRes]
  >
  export type RProjectsControllerCreate = Promise<
    [any, Projects.ProjectsControllerCreateRes["data"], Projects.ProjectsControllerCreateRes]
  >
  export type RProjectsControllerDetail = Promise<
    [any, Projects.ProjectsControllerDetailRes["data"], Projects.ProjectsControllerDetailRes]
  >
  export type RProjectsControllerRemove = Promise<
    [any, Projects.ProjectsControllerRemoveRes["data"], Projects.ProjectsControllerRemoveRes]
  >
  export type ProjectsControllerUpdateParams1 = ProjectsControllerUpdateParams & __common__.UpdateProjectDto

  export type RProjectsControllerUpdate = Promise<
    [any, Projects.ProjectsControllerUpdateRes["data"], Projects.ProjectsControllerUpdateRes]
  >
}

export namespace OpencodeVersions {
  export interface OpencodeVersionControllerListRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.OpencodeVersionListDto
  }

  export interface OpencodeVersionControllerListParams {}

  export interface OpencodeVersionControllerUploadRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.OpencodeVersionDto
  }

  export interface OpencodeVersionControllerUploadParams {}

  export interface OpencodeVersionControllerUploadBody {
    /**
     * @description opencode 二进制文件
     */
    file: File
    /**
     * @example 1.18.26
     * @description 目标版本号
     */
    version: string
    /**
     * @example latest
     * @description 发布通道
     */
    channel?: string
    /**
     * @description 版本备注
     */
    note?: string
  }

  export interface OpencodeVersionControllerInitChunkedRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.InitChunkedUploadResponseDto
  }

  export interface OpencodeVersionControllerInitChunkedParams {}

  export interface OpencodeVersionControllerInitChunkedBody extends __common__.InitChunkedUploadDto {}

  export interface OpencodeVersionControllerUploadChunkRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.UploadVersionChunkResponseDto
  }

  export interface OpencodeVersionControllerUploadChunkParams {
    /**
     * @description 上传会话 ID
     */
    uploadId: string
  }

  export interface OpencodeVersionControllerUploadChunkBody {
    /**
     * @description 分块数据
     */
    chunk: File
    /**
     * @description 分块索引（从 0 开始）
     */
    chunkIndex: number
  }

  export interface OpencodeVersionControllerCompleteChunkedRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.OpencodeVersionDto
  }

  export interface OpencodeVersionControllerCompleteChunkedParams {
    /**
     * @description 上传会话 ID
     */
    uploadId: string
  }

  export interface OpencodeVersionControllerCancelChunkedRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.CancelChunkedUploadResponseDto
  }

  export interface OpencodeVersionControllerCancelChunkedParams {
    /**
     * @description 上传会话 ID
     */
    uploadId: string
  }

  export interface OpencodeVersionControllerRemoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { success?: boolean }
  }

  export interface OpencodeVersionControllerRemoveParams {
    /**
     * @description 版本号
     */
    version: string
  }

  export interface OpencodeVersionControllerUpdateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.OpencodeVersionDto
  }

  export interface OpencodeVersionControllerUpdateParams {
    /**
     * @description 版本号
     */
    version: string
  }

  export interface OpencodeVersionControllerUpdateBody extends __common__.UpdateVersionDto {}

  export interface OpencodeVersionControllerDiagnoseRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: {
      enabled?: boolean
      /**
       * @description 受管二进制是否接管容器版本来源；false 时新建/重建容器使用镜像内置版本
       */
      takingOver?: boolean
      versionsDir?: string
      hostDir?: string
      mountSource?: string | null
      mountable?: boolean
      activeVersion?: string | null
      defaultVersion?: string | null
      availableVersions?: Array<string>
      diagnosis?: { ok?: boolean; reason?: string }
    }
  }

  export interface OpencodeVersionControllerDiagnoseParams {}

  export interface OpencodeVersionControllerRepairCurrentRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { version?: string; repaired?: boolean; reason?: string } | null
  }

  export interface OpencodeVersionControllerRepairCurrentParams {}

  export interface OpencodeVersionControllerPreviewCancelRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.CancelReleasePreviewDto
  }

  export interface OpencodeVersionControllerPreviewCancelParams {}

  export interface OpencodeVersionControllerCancelReleaseRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.CancelReleaseResultDto
  }

  export interface OpencodeVersionControllerCancelReleaseParams {}

  export interface OpencodeVersionControllerCancelReleaseBody extends __common__.CancelReleaseDto {}

  export interface OpencodeVersionControllerActivateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ActivateResultDto
  }

  export interface OpencodeVersionControllerActivateParams {
    /**
     * @description 目标版本号
     */
    version: string
  }

  export interface OpencodeVersionControllerRollbackRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ActivateResultDto
  }

  export interface OpencodeVersionControllerRollbackParams {}

  export interface OpencodeVersionControllerSetGrayRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: {
      version?: string
      ruleType?: string
      percentage?: number | null
      userIds?: Array<string> | null
      enabled?: boolean
    }
  }

  export interface OpencodeVersionControllerSetGrayParams {}

  export interface OpencodeVersionControllerSetGrayBody extends __common__.SetGrayRuleDto {}

  export interface OpencodeVersionControllerGetGrayRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: {
      version?: string
      ruleType?: string
      percentage?: number | null
      userIds?: Array<string> | null
      enabled?: boolean
    } | null
  }

  export interface OpencodeVersionControllerGetGrayParams {
    /**
     * @description 版本号
     */
    version: string
  }

  export interface OpencodeVersionControllerClearGrayRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { success?: boolean }
  }

  export interface OpencodeVersionControllerClearGrayParams {
    /**
     * @description 版本号
     */
    version: string
  }

  export interface OpencodeVersionControllerUpdateContainerRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ActivateResultDto
  }

  export interface OpencodeVersionControllerUpdateContainerParams {
    /**
     * @description 容器 ID
     */
    containerId: string
  }

  export interface OpencodeVersionControllerUpdateContainerBody extends __common__.ContainerVersionUpdateDto {}

  export interface OpencodeVersionControllerBatchUpdateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.BatchUpdateResultDto
  }

  export interface OpencodeVersionControllerBatchUpdateParams {}

  export interface OpencodeVersionControllerBatchUpdateBody extends __common__.ContainerVersionUpdateDto {}

  export interface OpencodeVersionControllerPreviewBatchRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.UpdatePreviewDto
  }

  export interface OpencodeVersionControllerPreviewBatchParams {}

  export interface OpencodeVersionControllerPreviewBatchBody extends __common__.ContainerVersionUpdateDto {}

  export type ROpencodeVersionControllerList = Promise<
    [any, OpencodeVersions.OpencodeVersionControllerListRes["data"], OpencodeVersions.OpencodeVersionControllerListRes]
  >
  export type ROpencodeVersionControllerUpload = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerUploadRes["data"],
      OpencodeVersions.OpencodeVersionControllerUploadRes,
    ]
  >
  export type ROpencodeVersionControllerRemove = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerRemoveRes["data"],
      OpencodeVersions.OpencodeVersionControllerRemoveRes,
    ]
  >
  export type OpencodeVersionControllerUpdateParams1 = OpencodeVersionControllerUpdateParams &
    __common__.UpdateVersionDto

  export type ROpencodeVersionControllerUpdate = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerUpdateRes["data"],
      OpencodeVersions.OpencodeVersionControllerUpdateRes,
    ]
  >
  export type ROpencodeVersionControllerSetGray = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerSetGrayRes["data"],
      OpencodeVersions.OpencodeVersionControllerSetGrayRes,
    ]
  >
  export type ROpencodeVersionControllerGetGray = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerGetGrayRes["data"],
      OpencodeVersions.OpencodeVersionControllerGetGrayRes,
    ]
  >
  export type ROpencodeVersionControllerDiagnose = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerDiagnoseRes["data"],
      OpencodeVersions.OpencodeVersionControllerDiagnoseRes,
    ]
  >
  export type ROpencodeVersionControllerActivate = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerActivateRes["data"],
      OpencodeVersions.OpencodeVersionControllerActivateRes,
    ]
  >
  export type ROpencodeVersionControllerRollback = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerRollbackRes["data"],
      OpencodeVersions.OpencodeVersionControllerRollbackRes,
    ]
  >
  export type ROpencodeVersionControllerClearGray = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerClearGrayRes["data"],
      OpencodeVersions.OpencodeVersionControllerClearGrayRes,
    ]
  >
  export type ROpencodeVersionControllerInitChunked = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerInitChunkedRes["data"],
      OpencodeVersions.OpencodeVersionControllerInitChunkedRes,
    ]
  >
  export type OpencodeVersionControllerUploadChunkParams1 = OpencodeVersionControllerUploadChunkParams &
    OpencodeVersionControllerUploadChunkBody

  export type ROpencodeVersionControllerUploadChunk = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerUploadChunkRes["data"],
      OpencodeVersions.OpencodeVersionControllerUploadChunkRes,
    ]
  >
  export type ROpencodeVersionControllerBatchUpdate = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerBatchUpdateRes["data"],
      OpencodeVersions.OpencodeVersionControllerBatchUpdateRes,
    ]
  >
  export type ROpencodeVersionControllerPreviewBatch = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerPreviewBatchRes["data"],
      OpencodeVersions.OpencodeVersionControllerPreviewBatchRes,
    ]
  >
  export type ROpencodeVersionControllerCancelChunked = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerCancelChunkedRes["data"],
      OpencodeVersions.OpencodeVersionControllerCancelChunkedRes,
    ]
  >
  export type ROpencodeVersionControllerRepairCurrent = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerRepairCurrentRes["data"],
      OpencodeVersions.OpencodeVersionControllerRepairCurrentRes,
    ]
  >
  export type ROpencodeVersionControllerPreviewCancel = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerPreviewCancelRes["data"],
      OpencodeVersions.OpencodeVersionControllerPreviewCancelRes,
    ]
  >
  export type ROpencodeVersionControllerCancelRelease = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerCancelReleaseRes["data"],
      OpencodeVersions.OpencodeVersionControllerCancelReleaseRes,
    ]
  >
  export type ROpencodeVersionControllerCompleteChunked = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerCompleteChunkedRes["data"],
      OpencodeVersions.OpencodeVersionControllerCompleteChunkedRes,
    ]
  >
  export type OpencodeVersionControllerUpdateContainerParams1 = OpencodeVersionControllerUpdateContainerParams &
    __common__.ContainerVersionUpdateDto

  export type ROpencodeVersionControllerUpdateContainer = Promise<
    [
      any,
      OpencodeVersions.OpencodeVersionControllerUpdateContainerRes["data"],
      OpencodeVersions.OpencodeVersionControllerUpdateContainerRes,
    ]
  >
}

export namespace Agents {
  export interface AgentsListRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: Array<__common__.ContainerEntity>
  }

  export interface AgentsListParams {
    /**
     * @description Agent 类型筛选（cloud 或 local）
     */
    agentType?: EnumLists.AgentType
    /**
     * @description 当无可用 Agent 时自动创建容器，或唤醒已休眠/异常容器（0 或 1，默认 0）
     */
    autoCreate?: string
  }

  export interface AgentsGetRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ContainerDetailResponseDto
  }

  export interface AgentsGetParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    id: string
  }

  export type RAgentsGet = Promise<[any, Agents.AgentsGetRes["data"], Agents.AgentsGetRes]>
  export type RAgentsList = Promise<[any, Agents.AgentsListRes["data"], Agents.AgentsListRes]>
}

export namespace AgentProxy {
  export interface ProxyWithPathGetRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyWithPathGetParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
    /**
     * @description 容器内的目标路径
     */
    path: any
  }

  export interface ProxyWithPathPutRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyWithPathPutParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
    /**
     * @description 容器内的目标路径
     */
    path: any
  }

  export interface ProxyWithPathPostRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyWithPathPostParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
    /**
     * @description 容器内的目标路径
     */
    path: any
  }

  export interface ProxyWithPathDeleteRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyWithPathDeleteParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
    /**
     * @description 容器内的目标路径
     */
    path: any
  }

  export interface ProxyWithPathOptionsRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyWithPathOptionsParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
    /**
     * @description 容器内的目标路径
     */
    path: any
  }

  export interface ProxyWithPathHeadRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyWithPathHeadParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
    /**
     * @description 容器内的目标路径
     */
    path: any
  }

  export interface ProxyWithPathPatchRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyWithPathPatchParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
    /**
     * @description 容器内的目标路径
     */
    path: any
  }

  export interface ProxyRootGetRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyRootGetParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
  }

  export interface ProxyRootPutRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyRootPutParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
  }

  export interface ProxyRootPostRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyRootPostParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
  }

  export interface ProxyRootDeleteRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyRootDeleteParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
  }

  export interface ProxyRootOptionsRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyRootOptionsParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
  }

  export interface ProxyRootHeadRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyRootHeadParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
  }

  export interface ProxyRootPatchRes {
    /**
     * @example 404
     */
    code: number
    /**
     * @example Agent 不存在或容器未运行
     */
    message: string
    data: null | null
  }

  export interface ProxyRootPatchParams {
    /**
     * @description Agent 的唯一标识符 (UUID)
     */
    agentId: string
  }

  export type RProxyRootGet = Promise<[any, AgentProxy.ProxyRootGetRes["data"], AgentProxy.ProxyRootGetRes]>
  export type RProxyRootPut = Promise<[any, AgentProxy.ProxyRootPutRes["data"], AgentProxy.ProxyRootPutRes]>
  export type RProxyRootPost = Promise<[any, AgentProxy.ProxyRootPostRes["data"], AgentProxy.ProxyRootPostRes]>
  export type RProxyRootHead = Promise<[any, AgentProxy.ProxyRootHeadRes["data"], AgentProxy.ProxyRootHeadRes]>
  export type RProxyRootPatch = Promise<[any, AgentProxy.ProxyRootPatchRes["data"], AgentProxy.ProxyRootPatchRes]>
  export type RProxyRootDelete = Promise<[any, AgentProxy.ProxyRootDeleteRes["data"], AgentProxy.ProxyRootDeleteRes]>
  export type RProxyWithPathGet = Promise<[any, AgentProxy.ProxyWithPathGetRes["data"], AgentProxy.ProxyWithPathGetRes]>
  export type RProxyWithPathPut = Promise<[any, AgentProxy.ProxyWithPathPutRes["data"], AgentProxy.ProxyWithPathPutRes]>
  export type RProxyRootOptions = Promise<[any, AgentProxy.ProxyRootOptionsRes["data"], AgentProxy.ProxyRootOptionsRes]>
  export type RProxyWithPathPost = Promise<
    [any, AgentProxy.ProxyWithPathPostRes["data"], AgentProxy.ProxyWithPathPostRes]
  >
  export type RProxyWithPathHead = Promise<
    [any, AgentProxy.ProxyWithPathHeadRes["data"], AgentProxy.ProxyWithPathHeadRes]
  >
  export type RProxyWithPathPatch = Promise<
    [any, AgentProxy.ProxyWithPathPatchRes["data"], AgentProxy.ProxyWithPathPatchRes]
  >
  export type RProxyWithPathDelete = Promise<
    [any, AgentProxy.ProxyWithPathDeleteRes["data"], AgentProxy.ProxyWithPathDeleteRes]
  >
  export type RProxyWithPathOptions = Promise<
    [any, AgentProxy.ProxyWithPathOptionsRes["data"], AgentProxy.ProxyWithPathOptionsRes]
  >
}

export namespace Heartbeat {
  export interface HeartbeatUpdateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.HeartbeatResponseDto
  }

  export interface HeartbeatUpdateParams {}

  /**
   * @description 心跳请求参数
   */
  export interface HeartbeatUpdateBody extends __common__.HeartbeatDto {}

  export type RHeartbeatUpdate = Promise<[any, Heartbeat.HeartbeatUpdateRes["data"], Heartbeat.HeartbeatUpdateRes]>
}

export namespace Logs {
  export interface ContainerLogsGetRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: {
      /**
       * @description 日志条目列表
       */
      logs?: Array<__common__.LogsT>
      /**
       * @example 150
       * @description 日志总数
       */
      total?: number
    }
  }

  export interface ContainerLogsGetParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
    /**
     * @description 开始时间 (ISO 8601 格式)
     */
    since?: string
    /**
     * @description 结束时间 (ISO 8601 格式)
     */
    until?: string
    /**
     * @description 返回最后 N 行日志，最大 1000
     */
    tail?: number
    /**
     * @description 日志内容关键字搜索
     */
    keyword?: string
  }

  export type RContainerLogsGet = Promise<[any, Logs.ContainerLogsGetRes["data"], Logs.ContainerLogsGetRes]>
}

export namespace Monitoring {
  export interface MonitoringMetricsRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.SystemMetricsResponseDto
  }

  export interface MonitoringMetricsParams {}

  export type RMonitoringMetrics = Promise<
    [any, Monitoring.MonitoringMetricsRes["data"], Monitoring.MonitoringMetricsRes]
  >
}

export namespace Audit {
  export interface AuditListOperationsRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PaginatedOperationLogEntity
  }

  export interface AuditListOperationsParams {
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页数量，最大 500
     */
    pageSize?: number
    /**
     * @description 用户 ID 筛选
     */
    userId?: string
    /**
     * @description 操作类型筛选
     */
    operationType?: EnumLists.OperationType
    /**
     * @description 开始时间 (ISO 8601 格式)
     */
    since?: string
    /**
     * @description 结束时间 (ISO 8601 格式)
     */
    until?: string
  }

  export interface AuditExportOperationsRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.OperationLogsExportDto
  }

  export interface AuditExportOperationsParams {
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页数量，最大 500
     */
    pageSize?: number
    /**
     * @description 用户 ID 筛选
     */
    userId?: string
    /**
     * @description 操作类型筛选
     */
    operationType?: EnumLists.OperationType
    /**
     * @description 开始时间 (ISO 8601 格式)
     */
    since?: string
    /**
     * @description 结束时间 (ISO 8601 格式)
     */
    until?: string
  }

  export interface AuditListHealthChecksRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PaginatedHealthCheckLogEntity
  }

  export interface AuditListHealthChecksParams {
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页数量，最大 500
     */
    pageSize?: number
    /**
     * @description 容器 ID 筛选 (UUID)
     */
    containerId?: string
    /**
     * @description 开始时间 (ISO 8601 格式)
     */
    since?: string
    /**
     * @description 结束时间 (ISO 8601 格式)
     */
    until?: string
  }

  export type RAuditListOperations = Promise<[any, Audit.AuditListOperationsRes["data"], Audit.AuditListOperationsRes]>
  export type RAuditExportOperations = Promise<
    [any, Audit.AuditExportOperationsRes["data"], Audit.AuditExportOperationsRes]
  >
  export type RAuditListHealthChecks = Promise<
    [any, Audit.AuditListHealthChecksRes["data"], Audit.AuditListHealthChecksRes]
  >
}

export namespace FileUpload {
  export interface FileUploadRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.UploadFileResponseDto
  }

  export interface FileUploadParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface FileUploadBody {
    /**
     * @description 要上传的文件
     */
    file: File
    /**
     * @example uploads/documents
     * @description 目标子目录。type=workspace（默认）时相对于 /workspace；type=skill 时相对于 skills 目录。可选
     */
    targetDir?: string
    /**
     * @example workspace
     * @description 上传目标类型：workspace=容器工作区（默认，省略时行为与历史一致）；skill=用户自己的 skills 目录。可选
     */
    type?: EnumLists.Type
  }

  export interface FileUploadControllerConvertMarkdownRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ConvertMarkdownToWordResponseDto
  }

  export interface FileUploadControllerConvertMarkdownParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface FileUploadControllerConvertMarkdownBody extends __common__.ConvertMarkdownToWordDto {}

  export interface FileUploadInitMultipartRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.InitUploadResponseDto
  }

  export interface FileUploadInitMultipartParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  /**
   * @description 分块上传初始化参数。type=skill 时 targetDir 按 skills 目录相对路径解析。
   */
  export interface FileUploadInitMultipartBody extends __common__.InitMultipartUploadDto {}

  export interface FileUploadChunkRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.UploadChunkResponseDto
  }

  export interface FileUploadChunkParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
    /**
     * @description 上传会话 ID
     */
    uploadId: string
  }

  export interface FileUploadChunkBody {
    /**
     * @description 分块数据
     */
    chunk: File
    /**
     * @description 分块索引（从 0 开始）
     */
    chunkIndex: number
  }

  export interface FileUploadCompleteRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.CompleteUploadResponseDto
  }

  export interface FileUploadCompleteParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
    /**
     * @description 上传会话 ID
     */
    uploadId: string
  }

  export interface FileUploadDownloadRes {
    /**
     * @example 400
     */
    code: number
    /**
     * @example 请求参数错误或路径非法
     */
    message: string
    data: null | null
  }

  export interface FileUploadDownloadParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
    /**
     * @description 要下载的文件路径，必须以 /workspace 开头
     */
    filePath: string
    /**
     * @description 可选：download-token 接口签发的短时访问 token
     */
    token?: string
  }

  export interface FileUploadControllerIssueDownloadRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.DownloadTokenResponseDto
  }

  export interface FileUploadControllerIssueDownloadParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface FileUploadControllerIssueDownloadBody extends __common__.DownloadTokenDto {}

  export interface FileUploadControllerOnlyOfficeRes {
    /**
     * @example 401
     */
    code: number
    /**
     * @example token 无效或已过期
     */
    message: string
    data: null | null
  }

  export interface FileUploadControllerOnlyOfficeParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
    /**
     * @description 要写回的文件路径，必须以 /workspace 开头
     */
    filePath: string
    /**
     * @description download-token 接口签发的保存回调 token
     */
    token: string
  }

  export interface FileUploadControllerOnlyOfficeBody extends __common__.OnlyOfficeCallbackDto {}

  export interface WorkspaceFolderControllerCreateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.CreateFolderResponseDto
  }

  export interface WorkspaceFolderControllerCreateParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  /**
   * @description 要创建的文件夹路径及目标类型（默认 workspace）
   */
  export interface WorkspaceFolderControllerCreateBody extends __common__.CreateFolderDto {}

  export type FileUploadParams1 = FileUploadParams & FileUploadBody

  export type RFileUpload = Promise<[any, FileUpload.FileUploadRes["data"], FileUpload.FileUploadRes]>
  export type FileUploadChunkParams1 = FileUploadChunkParams & FileUploadChunkBody

  export type RFileUploadChunk = Promise<[any, FileUpload.FileUploadChunkRes["data"], FileUpload.FileUploadChunkRes]>
  export type RFileUploadComplete = Promise<
    [any, FileUpload.FileUploadCompleteRes["data"], FileUpload.FileUploadCompleteRes]
  >
  export type FileUploadInitMultipartParams1 = FileUploadInitMultipartParams & __common__.InitMultipartUploadDto

  export type RFileUploadInitMultipart = Promise<
    [any, FileUpload.FileUploadInitMultipartRes["data"], FileUpload.FileUploadInitMultipartRes]
  >
  export type FileUploadControllerOnlyOfficeParams1 = FileUploadControllerOnlyOfficeParams &
    __common__.OnlyOfficeCallbackDto

  export type RFileUploadControllerOnlyOffice = Promise<
    [any, FileUpload.FileUploadControllerOnlyOfficeRes["data"], FileUpload.FileUploadControllerOnlyOfficeRes]
  >
  export type WorkspaceFolderControllerCreateParams1 = WorkspaceFolderControllerCreateParams &
    __common__.CreateFolderDto

  export type RWorkspaceFolderControllerCreate = Promise<
    [any, FileUpload.WorkspaceFolderControllerCreateRes["data"], FileUpload.WorkspaceFolderControllerCreateRes]
  >
  export type FileUploadControllerIssueDownloadParams1 = FileUploadControllerIssueDownloadParams &
    __common__.DownloadTokenDto

  export type RFileUploadControllerIssueDownload = Promise<
    [any, FileUpload.FileUploadControllerIssueDownloadRes["data"], FileUpload.FileUploadControllerIssueDownloadRes]
  >
  export type FileUploadControllerConvertMarkdownParams1 = FileUploadControllerConvertMarkdownParams &
    __common__.ConvertMarkdownToWordDto

  export type RFileUploadControllerConvertMarkdown = Promise<
    [any, FileUpload.FileUploadControllerConvertMarkdownRes["data"], FileUpload.FileUploadControllerConvertMarkdownRes]
  >
}

export namespace WorkspaceFile {
  export interface WorkspaceFileControllerGetContentRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.WorkspaceFileContentResponseDto
  }

  export interface WorkspaceFileControllerGetContentParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
    /**
     * @description 要读取的文件路径，必须以 /workspace 开头
     */
    filePath: string
  }

  export interface WorkspaceFileControllerCreateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.WorkspaceFilePathResponseDto
  }

  export interface WorkspaceFileControllerCreateParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface WorkspaceFileControllerCreateBody extends __common__.CreateFileDto {}

  export interface WorkspaceFileControllerDeleteRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.WorkspaceFilePathResponseDto
  }

  export interface WorkspaceFileControllerDeleteParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
    /**
     * @description 要删除的文件路径，必须以 /workspace 开头
     */
    filePath: string
    /**
     * @description 是否递归删除目录及其全部内容，默认 false（目录返回 400）
     */
    recursive?: boolean
  }

  export interface WorkspaceFileControllerUpdateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.WorkspaceFileUpdateResponseDto
  }

  export interface WorkspaceFileControllerUpdateParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface WorkspaceFileControllerUpdateBody extends __common__.UpdateFileDto {}

  export interface WorkspaceFileControllerRenameRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.WorkspaceFilePathResponseDto
  }

  export interface WorkspaceFileControllerRenameParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface WorkspaceFileControllerRenameBody extends __common__.RenameFileDto {}

  export interface WorkspaceFileControllerMoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.WorkspaceFilePathResponseDto
  }

  export interface WorkspaceFileControllerMoveParams {
    /**
     * @description 容器的唯一标识符 (UUID)
     */
    id: string
  }

  export interface WorkspaceFileControllerMoveBody extends __common__.MoveFileDto {}

  export type WorkspaceFileControllerMoveParams1 = WorkspaceFileControllerMoveParams & __common__.MoveFileDto

  export type RWorkspaceFileControllerMove = Promise<
    [any, WorkspaceFile.WorkspaceFileControllerMoveRes["data"], WorkspaceFile.WorkspaceFileControllerMoveRes]
  >
  export type WorkspaceFileControllerCreateParams1 = WorkspaceFileControllerCreateParams & __common__.CreateFileDto

  export type RWorkspaceFileControllerCreate = Promise<
    [any, WorkspaceFile.WorkspaceFileControllerCreateRes["data"], WorkspaceFile.WorkspaceFileControllerCreateRes]
  >
  export type RWorkspaceFileControllerDelete = Promise<
    [any, WorkspaceFile.WorkspaceFileControllerDeleteRes["data"], WorkspaceFile.WorkspaceFileControllerDeleteRes]
  >
  export type WorkspaceFileControllerUpdateParams1 = WorkspaceFileControllerUpdateParams & __common__.UpdateFileDto

  export type RWorkspaceFileControllerUpdate = Promise<
    [any, WorkspaceFile.WorkspaceFileControllerUpdateRes["data"], WorkspaceFile.WorkspaceFileControllerUpdateRes]
  >
  export type WorkspaceFileControllerRenameParams1 = WorkspaceFileControllerRenameParams & __common__.RenameFileDto

  export type RWorkspaceFileControllerRename = Promise<
    [any, WorkspaceFile.WorkspaceFileControllerRenameRes["data"], WorkspaceFile.WorkspaceFileControllerRenameRes]
  >
  export type RWorkspaceFileControllerGetContent = Promise<
    [
      any,
      WorkspaceFile.WorkspaceFileControllerGetContentRes["data"],
      WorkspaceFile.WorkspaceFileControllerGetContentRes,
    ]
  >
}

export namespace Feedback {
  export interface FeedbackControllerFindManyRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PaginatedFeedbackListItemDto
  }

  export interface FeedbackControllerFindManyParams {
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页数量，最大 100
     */
    pageSize?: number
    /**
     * @description 反馈类型过滤：positive / negative
     */
    type?: EnumLists.Type12
  }

  export interface FeedbackControllerCreateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.FeedbackResponseDto
  }

  export interface FeedbackControllerCreateParams {}

  export interface FeedbackControllerCreateBody extends __common__.CreateFeedbackDto {}

  export interface FeedbackControllerFindOneRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.FeedbackResponseDto
  }

  export interface FeedbackControllerFindOneParams {
    /**
     * @description 反馈 ID (UUID)
     */
    id: string
  }

  export interface FeedbackControllerUpdateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.FeedbackResponseDto
  }

  export interface FeedbackControllerUpdateParams {
    /**
     * @description 反馈 ID (UUID)
     */
    id: string
  }

  export interface FeedbackControllerUpdateBody extends __common__.UpdateFeedbackDto {}

  export interface FeedbackControllerRemoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: any | null
  }

  export interface FeedbackControllerRemoveParams {
    /**
     * @description 反馈 ID (UUID)
     */
    id: string
  }

  export interface FeedbackControllerUploadFileRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.FeedbackUploadFileResponseDto
  }

  export interface FeedbackControllerUploadFileParams {}

  export interface FeedbackControllerUploadFileBody {
    /**
     * @description 要上传的文件
     */
    file: File
  }

  export type RFeedbackControllerCreate = Promise<
    [any, Feedback.FeedbackControllerCreateRes["data"], Feedback.FeedbackControllerCreateRes]
  >
  export type FeedbackControllerUpdateParams1 = FeedbackControllerUpdateParams & __common__.UpdateFeedbackDto

  export type RFeedbackControllerUpdate = Promise<
    [any, Feedback.FeedbackControllerUpdateRes["data"], Feedback.FeedbackControllerUpdateRes]
  >
  export type RFeedbackControllerRemove = Promise<
    [any, Feedback.FeedbackControllerRemoveRes["data"], Feedback.FeedbackControllerRemoveRes]
  >
  export type RFeedbackControllerFindOne = Promise<
    [any, Feedback.FeedbackControllerFindOneRes["data"], Feedback.FeedbackControllerFindOneRes]
  >
  export type RFeedbackControllerFindMany = Promise<
    [any, Feedback.FeedbackControllerFindManyRes["data"], Feedback.FeedbackControllerFindManyRes]
  >
  export type RFeedbackControllerUploadFile = Promise<
    [any, Feedback.FeedbackControllerUploadFileRes["data"], Feedback.FeedbackControllerUploadFileRes]
  >
}

export namespace SecondaryPath {
  export interface SecondaryPathControllerForwardRootParams {}

  export interface SecondaryPathControllerForwardRootPutParams {}

  export interface SecondaryPathControllerForwardRootPostParams {}

  export interface SecondaryPathControllerForwardRootDeleteParams {}

  export interface SecondaryPathControllerForwardRootOptionsParams {}

  export interface SecondaryPathControllerForwardRootHeadParams {}

  export interface SecondaryPathControllerForwardRootPatchParams {}

  export interface SecondaryPathControllerForwardWithParams {}

  export interface SecondaryPathControllerForwardWithPutParams {}

  export interface SecondaryPathControllerForwardWithPostParams {}

  export interface SecondaryPathControllerForwardWithDeleteParams {}

  export interface SecondaryPathControllerForwardWithOptionsParams {}

  export interface SecondaryPathControllerForwardWithHeadParams {}

  export interface SecondaryPathControllerForwardWithPatchParams {}
}

export namespace ContainerConfig {
  export interface ContainerConfigControllerGetAgentsRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.AgentsMdResponseDto
  }

  export interface ContainerConfigControllerGetAgentsParams {
    /**
     * @description 容器 ID (UUID)
     */
    id: string
  }

  export interface ContainerConfigControllerWriteAgentsRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.AgentsMdResponseDto
  }

  export interface ContainerConfigControllerWriteAgentsParams {
    /**
     * @description 容器 ID (UUID)
     */
    id: string
  }

  /**
   * @description AGENTS.md 内容（全量覆盖）
   */
  export interface ContainerConfigControllerWriteAgentsBody extends __common__.WriteAgentsMdDto {}

  export interface ContainerConfigControllerGetFilesRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: Array<__common__.ConfigFileMetaDto>
  }

  export interface ContainerConfigControllerGetFilesParams {
    /**
     * @description 容器 ID (UUID)
     */
    id: string
    /**
     * @description 可选；传入则读取单个文件内容，不传则列出所有文件
     */
    fileName?: string
  }

  export interface ContainerConfigControllerWriteFileRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ConfigFileContentDto
  }

  export interface ContainerConfigControllerWriteFileParams {
    /**
     * @description 容器 ID (UUID)
     */
    id: string
  }

  /**
   * @description 文件写入参数
   */
  export interface ContainerConfigControllerWriteFileBody extends __common__.WriteConfigFileDto {}

  export interface ContainerConfigControllerDeleteFileRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: {
      /**
       * @example custom.jsonc
       */
      name?: string
    }
  }

  export interface ContainerConfigControllerDeleteFileParams {
    /**
     * @description 容器 ID (UUID)
     */
    id: string
    /**
     * @description 要删除的文件名
     */
    fileName: string
  }

  export type RContainerConfigControllerGetFiles = Promise<
    [
      any,
      ContainerConfig.ContainerConfigControllerGetFilesRes["data"],
      ContainerConfig.ContainerConfigControllerGetFilesRes,
    ]
  >
  export type RContainerConfigControllerGetAgents = Promise<
    [
      any,
      ContainerConfig.ContainerConfigControllerGetAgentsRes["data"],
      ContainerConfig.ContainerConfigControllerGetAgentsRes,
    ]
  >
  export type ContainerConfigControllerWriteFileParams1 = ContainerConfigControllerWriteFileParams &
    __common__.WriteConfigFileDto

  export type RContainerConfigControllerWriteFile = Promise<
    [
      any,
      ContainerConfig.ContainerConfigControllerWriteFileRes["data"],
      ContainerConfig.ContainerConfigControllerWriteFileRes,
    ]
  >
  export type RContainerConfigControllerDeleteFile = Promise<
    [
      any,
      ContainerConfig.ContainerConfigControllerDeleteFileRes["data"],
      ContainerConfig.ContainerConfigControllerDeleteFileRes,
    ]
  >
  export type ContainerConfigControllerWriteAgentsParams1 = ContainerConfigControllerWriteAgentsParams &
    __common__.WriteAgentsMdDto

  export type RContainerConfigControllerWriteAgents = Promise<
    [
      any,
      ContainerConfig.ContainerConfigControllerWriteAgentsRes["data"],
      ContainerConfig.ContainerConfigControllerWriteAgentsRes,
    ]
  >
}

export namespace DependencyRequests {
  export interface DependencyRequestControllerFindManyRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PaginatedDependencyRequestListItemDto
  }

  export interface DependencyRequestControllerFindManyParams {
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页数量，上限 100
     */
    pageSize?: number
    /**
     * @description 依赖类型过滤：npm / pip / linux
     */
    type?: EnumLists.Type13
    /**
     * @description 来源类型过滤：human / agent
     */
    source?: EnumLists.Source
    /**
     * @description 收集状态过滤：true / false
     */
    collected?: boolean
    /**
     * @description 包名称关键词模糊匹配
     */
    keyword?: string
    /**
     * @description 排序字段：hitCount（命中次数）/ createdAt（提交时间）
     */
    sortBy?: EnumLists.SortBy
    /**
     * @description 排序方向：asc / desc，默认 desc
     */
    sortOrder?: EnumLists.SortOrder
  }

  export interface DependencyRequestControllerCreateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.DependencyRequestResponseDto
  }

  export interface DependencyRequestControllerCreateParams {
    authorization: string
  }

  export interface DependencyRequestControllerCreateBody extends __common__.CreateDependencyRequestDto {}

  export interface DependencyRequestControllerFindOneRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.DependencyRequestResponseDto
  }

  export interface DependencyRequestControllerFindOneParams {
    /**
     * @description 依赖需求 ID (UUID)
     */
    id: string
  }

  export interface DependencyRequestControllerUpdateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.DependencyRequestResponseDto
  }

  export interface DependencyRequestControllerUpdateParams {
    /**
     * @description 依赖需求 ID (UUID)
     */
    id: string
  }

  export interface DependencyRequestControllerUpdateBody extends __common__.UpdateDependencyRequestDto {}

  export interface DependencyRequestControllerRemoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { id?: string }
  }

  export interface DependencyRequestControllerRemoveParams {
    /**
     * @description 依赖需求 ID (UUID)
     */
    id: string
  }

  export interface DependencyRequestControllerMarkCollectedRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.DependencyRequestResponseDto
  }

  export interface DependencyRequestControllerMarkCollectedParams {
    /**
     * @description 依赖需求 ID (UUID)
     */
    id: string
  }

  export interface DependencyRequestControllerMarkCollectedBody extends __common__.CollectDependencyRequestDto {}

  export type DependencyRequestControllerCreateParams1 = DependencyRequestControllerCreateParams &
    __common__.CreateDependencyRequestDto

  export type RDependencyRequestControllerCreate = Promise<
    [
      any,
      DependencyRequests.DependencyRequestControllerCreateRes["data"],
      DependencyRequests.DependencyRequestControllerCreateRes,
    ]
  >
  export type DependencyRequestControllerUpdateParams1 = DependencyRequestControllerUpdateParams &
    __common__.UpdateDependencyRequestDto

  export type RDependencyRequestControllerUpdate = Promise<
    [
      any,
      DependencyRequests.DependencyRequestControllerUpdateRes["data"],
      DependencyRequests.DependencyRequestControllerUpdateRes,
    ]
  >
  export type RDependencyRequestControllerRemove = Promise<
    [
      any,
      DependencyRequests.DependencyRequestControllerRemoveRes["data"],
      DependencyRequests.DependencyRequestControllerRemoveRes,
    ]
  >
  export type RDependencyRequestControllerFindOne = Promise<
    [
      any,
      DependencyRequests.DependencyRequestControllerFindOneRes["data"],
      DependencyRequests.DependencyRequestControllerFindOneRes,
    ]
  >
  export type RDependencyRequestControllerFindMany = Promise<
    [
      any,
      DependencyRequests.DependencyRequestControllerFindManyRes["data"],
      DependencyRequests.DependencyRequestControllerFindManyRes,
    ]
  >
  export type DependencyRequestControllerMarkCollectedParams1 = DependencyRequestControllerMarkCollectedParams &
    __common__.CollectDependencyRequestDto

  export type RDependencyRequestControllerMarkCollected = Promise<
    [
      any,
      DependencyRequests.DependencyRequestControllerMarkCollectedRes["data"],
      DependencyRequests.DependencyRequestControllerMarkCollectedRes,
    ]
  >
}

export namespace DependencyResources {
  export interface DependencyResourceControllerQueryRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.DependencyResourcesResponseDto
  }

  export interface DependencyResourceControllerQueryParams {
    /**
     * @description 过滤单一镜像；缺省返回四类镜像聚合结果
     */
    mirror?: EnumLists.Mirror
  }

  export type RDependencyResourceControllerQuery = Promise<
    [
      any,
      DependencyResources.DependencyResourceControllerQueryRes["data"],
      DependencyResources.DependencyResourceControllerQueryRes,
    ]
  >
}

export namespace OfflineDependencies {
  export interface OfflineDependencyControllerMirrorsRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.MirrorsResponseDto
  }

  export interface OfflineDependencyControllerMirrorsParams {}

  export interface OfflineDependencyControllerPackagesRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PackageListDto
  }

  export interface OfflineDependencyControllerPackagesParams {
    /**
     * @description 过滤单一平台；缺省返回四平台
     */
    mirror?: EnumLists.Mirror
    /**
     * @description 对包名/版本做不区分大小写的包含匹配
     */
    keyword?: string
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页数量，最大 200
     */
    pageSize?: number
  }

  export interface OfflineDependencyControllerRemoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.DeleteResultDto
  }

  export interface OfflineDependencyControllerRemoveParams {}

  export interface OfflineDependencyControllerRemoveBody extends __common__.DeletePackagesDto {}

  export interface OfflineDependencyControllerVerifyRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.VerifyReportDto
  }

  export interface OfflineDependencyControllerVerifyParams {}

  export interface OfflineDependencyControllerVerifyBody extends __common__.VerifyDependencyDto {}

  export interface OfflineDependencyControllerShipmentStatusRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ShipmentStatusDto
  }

  export interface OfflineDependencyControllerShipmentStatusParams {}

  export interface OfflineDependencyControllerShipmentPackagesRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ShipmentPackageListDto
  }

  export interface OfflineDependencyControllerShipmentPackagesParams {
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页数量，最大 200
     */
    pageSize?: number
  }

  export interface OfflineDependencyControllerDownloadRes {
    /**
     * @example 400
     */
    code: number
    /**
     * @example 文件名非法
     */
    message: string
    data: null | null
  }

  export interface OfflineDependencyControllerDownloadParams {
    /**
     * @description zip 文件名
     */
    name: string
  }

  export interface OfflineDependencyControllerBaselineRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.BaselineResultDto
  }

  export interface OfflineDependencyControllerBaselineParams {}

  export interface OfflineDependencyControllerBaselineBody extends __common__.BaselineDto {}

  export interface OfflineDependencyControllerExportShipmentRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ShipmentTriggerDto
  }

  export interface OfflineDependencyControllerExportShipmentParams {}

  export interface OfflineDependencyControllerExportShipmentBody extends __common__.ExportShipmentDto {}

  export interface OfflineDependencyControllerCollectRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TaskDto
  }

  export interface OfflineDependencyControllerCollectParams {}

  export interface OfflineDependencyControllerCollectBody extends __common__.CollectDependencyDto {}

  export interface OfflineDependencyControllerImportPackageRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TaskDto
  }

  export interface OfflineDependencyControllerImportPackageParams {}

  export interface OfflineDependencyControllerImportPackageBody {
    /**
     * @description 增量包 zip（与 packagePath 二选一）
     */
    file?: File
    /**
     * @description importDir 内已有 zip 的相对路径
     */
    packagePath?: string
    /**
     * @description 只预览不写文件、不发起 HTTP 请求
     */
    dryRun?: boolean
    /**
     * @description verdaccio 地址，默认 NPM_MIRROR_URL
     */
    registry?: string
    /**
     * @description verdaccio 用户名
     */
    username?: string
    /**
     * @description verdaccio 密码
     */
    password?: string
    /**
     * @description verdaccio JWT token，优先于用户名密码
     */
    token?: string
    /**
     * @description 跳过 TLS 证书校验
     */
    insecure?: boolean
  }

  export interface OfflineDependencyControllerListTasksRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TaskListDto
  }

  export interface OfflineDependencyControllerListTasksParams {
    /**
     * @description 任务类型
     */
    type?: EnumLists.Type14
    /**
     * @description 任务状态
     */
    status?: EnumLists.Status5
    /**
     * @description 按平台过滤
     */
    mirror?: EnumLists.Mirror
    /**
     * @description 返回条数上限，1–100
     */
    limit?: number
  }

  export interface OfflineDependencyControllerTaskLogsRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TaskLogsDto
  }

  export interface OfflineDependencyControllerTaskLogsParams {
    /**
     * @description 任务 ID (UUID)
     */
    id: string
    /**
     * @description 起始行号
     */
    offset?: number
    /**
     * @description 读取行数，1–500
     */
    limit?: number
  }

  export interface OfflineDependencyControllerGetTaskRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TaskDto
  }

  export interface OfflineDependencyControllerGetTaskParams {
    /**
     * @description 任务 ID (UUID)
     */
    id: string
  }

  export interface OfflineDependencyControllerCancelTaskRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.CancelResultDto
  }

  export interface OfflineDependencyControllerCancelTaskParams {
    /**
     * @description 任务 ID (UUID)
     */
    id: string
  }

  export type ROfflineDependencyControllerRemove = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerRemoveRes["data"],
      OfflineDependencies.OfflineDependencyControllerRemoveRes,
    ]
  >
  export type ROfflineDependencyControllerVerify = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerVerifyRes["data"],
      OfflineDependencies.OfflineDependencyControllerVerifyRes,
    ]
  >
  export type ROfflineDependencyControllerMirrors = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerMirrorsRes["data"],
      OfflineDependencies.OfflineDependencyControllerMirrorsRes,
    ]
  >
  export type ROfflineDependencyControllerCollect = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerCollectRes["data"],
      OfflineDependencies.OfflineDependencyControllerCollectRes,
    ]
  >
  export type ROfflineDependencyControllerGetTask = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerGetTaskRes["data"],
      OfflineDependencies.OfflineDependencyControllerGetTaskRes,
    ]
  >
  export type ROfflineDependencyControllerPackages = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerPackagesRes["data"],
      OfflineDependencies.OfflineDependencyControllerPackagesRes,
    ]
  >
  export type ROfflineDependencyControllerDownload = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerDownloadRes["data"],
      OfflineDependencies.OfflineDependencyControllerDownloadRes,
    ]
  >
  export type ROfflineDependencyControllerBaseline = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerBaselineRes["data"],
      OfflineDependencies.OfflineDependencyControllerBaselineRes,
    ]
  >
  export type ROfflineDependencyControllerTaskLogs = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerTaskLogsRes["data"],
      OfflineDependencies.OfflineDependencyControllerTaskLogsRes,
    ]
  >
  export type ROfflineDependencyControllerListTasks = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerListTasksRes["data"],
      OfflineDependencies.OfflineDependencyControllerListTasksRes,
    ]
  >
  export type ROfflineDependencyControllerCancelTask = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerCancelTaskRes["data"],
      OfflineDependencies.OfflineDependencyControllerCancelTaskRes,
    ]
  >
  export type ROfflineDependencyControllerImportPackage = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerImportPackageRes["data"],
      OfflineDependencies.OfflineDependencyControllerImportPackageRes,
    ]
  >
  export type ROfflineDependencyControllerShipmentStatus = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerShipmentStatusRes["data"],
      OfflineDependencies.OfflineDependencyControllerShipmentStatusRes,
    ]
  >
  export type ROfflineDependencyControllerExportShipment = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerExportShipmentRes["data"],
      OfflineDependencies.OfflineDependencyControllerExportShipmentRes,
    ]
  >
  export type ROfflineDependencyControllerShipmentPackages = Promise<
    [
      any,
      OfflineDependencies.OfflineDependencyControllerShipmentPackagesRes["data"],
      OfflineDependencies.OfflineDependencyControllerShipmentPackagesRes,
    ]
  >
}

export namespace RagflowKb {
  export interface RagflowKbControllerListRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.RagflowKbListResponseDto
  }

  export interface RagflowKbControllerListParams {
    authorization: string
  }

  export type RRagflowKbControllerList = Promise<
    [any, RagflowKb.RagflowKbControllerListRes["data"], RagflowKb.RagflowKbControllerListRes]
  >
}

export namespace Skills {
  export interface SkillControllerListRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.SkillListDto
  }

  export interface SkillControllerListParams {}

  export interface SkillControllerImportArchiveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.SkillValidateResponseDto
  }

  export interface SkillControllerImportArchiveParams {}

  export interface SkillControllerImportArchiveBody {
    /**
     * @description skill 压缩包
     */
    file: File
    /**
     * @example true
     * @description 是否覆盖已存在的同名 skill 目录，默认 true；false 且已存在时返回 409
     */
    overwrite?: boolean
  }

  export interface SkillControllerValidateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.SkillValidateResponseDto
  }

  export interface SkillControllerValidateParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  export interface SkillControllerDisableRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.SkillActionResponseDto
  }

  export interface SkillControllerDisableParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  export interface SkillControllerEnableRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.SkillActionResponseDto
  }

  export interface SkillControllerEnableParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  export interface SkillControllerRemoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.SkillActionResponseDto
  }

  export interface SkillControllerRemoveParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  export type RSkillControllerList = Promise<
    [any, Skills.SkillControllerListRes["data"], Skills.SkillControllerListRes]
  >
  export type RSkillControllerEnable = Promise<
    [any, Skills.SkillControllerEnableRes["data"], Skills.SkillControllerEnableRes]
  >
  export type RSkillControllerRemove = Promise<
    [any, Skills.SkillControllerRemoveRes["data"], Skills.SkillControllerRemoveRes]
  >
  export type RSkillControllerDisable = Promise<
    [any, Skills.SkillControllerDisableRes["data"], Skills.SkillControllerDisableRes]
  >
  export type RSkillControllerValidate = Promise<
    [any, Skills.SkillControllerValidateRes["data"], Skills.SkillControllerValidateRes]
  >
  export type RSkillControllerImportArchive = Promise<
    [any, Skills.SkillControllerImportArchiveRes["data"], Skills.SkillControllerImportArchiveRes]
  >
}

export namespace AdminAudit {
  export interface AdminAuditControllerListTaskRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PaginatedTaskQueryLogDto
  }

  export interface AdminAuditControllerListTaskParams {
    /**
     * @description 配置了 ADMIN_AUDIT_ACCESS_KEY 时必填的二次校验密钥
     */
    X_Admin_Audit_Key?: string
    /**
     * @description 任务 ID（精确匹配，UUID 格式）
     */
    taskId?: string
    /**
     * @description 操作人员用户 ID（精确匹配）
     */
    userId?: string
    /**
     * @description 查询时间起始（ISO 8601，闭区间包含边界）
     */
    startTime?: string
    /**
     * @description 查询时间结束（ISO 8601，闭区间包含边界）；不得早于 startTime
     */
    endTime?: string
    /**
     * @description 结果形态：json（信封）/ stream（文件流）
     */
    resultKind?: EnumLists.ResultKind
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页条数，范围 1–100
     */
    pageSize?: number
  }

  export interface AdminAuditControllerDetailTaskRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TaskQueryLogDetailDto
  }

  export interface AdminAuditControllerDetailTaskParams {
    /**
     * @description 配置了 ADMIN_AUDIT_ACCESS_KEY 时必填的二次校验密钥
     */
    X_Admin_Audit_Key?: string
    id: string
  }

  export interface AdminAuditControllerListSessionRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.PaginatedSessionHistoryDto
  }

  export interface AdminAuditControllerListSessionParams {
    /**
     * @description 配置了 ADMIN_AUDIT_ACCESS_KEY 时必填的二次校验密钥
     */
    X_Admin_Audit_Key?: string
    /**
     * @description 按会话工作目录精确匹配
     */
    directory?: string
    /**
     * @description 会话创建时间起始（ISO 8601，闭区间）
     */
    startTime?: string
    /**
     * @description 会话创建时间结束（ISO 8601，闭区间）；不得早于 startTime
     */
    endTime?: string
    /**
     * @description 页码，从 1 开始
     */
    page?: number
    /**
     * @description 每页条数，范围 1–100
     */
    pageSize?: number
  }

  export interface AdminAuditControllerDetailSessionRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: {
      /**
       * @description 会话 ID（v1 session 表主键列） (oneOf option 1)
       */
      id?: string
      /**
       * @description 会话标题（若 v1 版本含该列） (oneOf option 1)
       */
      title?: string | null
      /**
       * @description 会话工作目录（v1 session.directory 列，已有代码证据） (oneOf option 1)
       */
      directory?: string
      /**
       * @description 创建时间（Unix 毫秒，若该列存在） (oneOf option 1)
       */
      timeCreated?: number | null
      /**
       * @description 更新时间（Unix 毫秒，若该列存在） (oneOf option 1)
       */
      timeUpdated?: number | null
      /**
       * @description 数据代际（v1 表结构） (oneOf option 1)
       */
      schemaVersion?: SchemaVersion
      /**
       * @description 会话原始行全字段（键名为 v1 二进制实测列名，随版本变化） (oneOf option 1)
       */
      metadata?: object
      /**
       * @description 消息是否因达到单次上限（500 条）被截断 (oneOf option 1)
       */
      messagesTruncated?: boolean
      /**
       * @description 部件是否因达到单次上限（500 条）被截断 (oneOf option 1)
       */
      partsTruncated?: boolean
      /**
       * @description 消息列表（v1 message 表原始行，键名随版本变化） (oneOf option 1)
       */
      messages?: Array<string>
      /**
       * @description 部件列表（v1 part 表原始行，键名随版本变化） (oneOf option 1)
       */
      parts?: Array<string>
      /**
       * @description 会话 ID（v2 表列 id） (oneOf option 2)
       */
      id?: string | null
      /**
       * @description 会话工作目录（v2 表列 directory） (oneOf option 2)
       */
      directory?: string | null
      /**
       * @description 会话标题（v2 表列 title） (oneOf option 2)
       */
      title?: string | null
      /**
       * @description 创建时间（Unix 毫秒）（v2 表列 time_created） (oneOf option 2)
       */
      timeCreated?: number | null
      /**
       * @description 更新时间（Unix 毫秒）（v2 表列 time_updated） (oneOf option 2)
       */
      timeUpdated?: number | null
      /**
       * @description 数据代际（v2 表结构） (oneOf option 2)
       */
      schemaVersion?: SchemaVersion2
      /**
       * @description 所属项目 ID（v2 表列 project_id） (oneOf option 2)
       */
      projectId?: string | null
      /**
       * @description 所属工作区 ID（v2 表列 workspace_id） (oneOf option 2)
       */
      workspaceId?: string | null
      /**
       * @description 父会话 ID（v2 表列 parent_id） (oneOf option 2)
       */
      parentId?: string | null
      /**
       * @description 派生来源会话 ID（v2 表列 fork_session_id） (oneOf option 2)
       */
      forkSessionId?: string | null
      /**
       * @description 派生边界（v2 表列 fork_boundary） (oneOf option 2)
       */
      forkBoundary?: number | null
      /**
       * @description 会话短标识（v2 表列 slug） (oneOf option 2)
       */
      slug?: string | null
      /**
       * @description 会话路径（v2 表列 path） (oneOf option 2)
       */
      path?: string | null
      /**
       * @description opencode 版本（v2 表列 version） (oneOf option 2)
       */
      version?: string | null
      /**
       * @description 分享链接（v2 表列 share_url） (oneOf option 2)
       */
      shareUrl?: string | null
      /**
       * @description 摘要新增行数（v2 表列 summary_additions） (oneOf option 2)
       */
      summaryAdditions?: number | null
      /**
       * @description 摘要删除行数（v2 表列 summary_deletions） (oneOf option 2)
       */
      summaryDeletions?: number | null
      /**
       * @description 摘要文件列表（JSON 文本）（v2 表列 summary_files） (oneOf option 2)
       */
      summaryFiles?: string | null
      /**
       * @description 摘要差异（JSON 文本）（v2 表列 summary_diffs） (oneOf option 2)
       */
      summaryDiffs?: string | null
      /**
       * @description 会话元数据（JSON 文本）（v2 表列 metadata） (oneOf option 2)
       */
      metadata?: string | null
      /**
       * @description 累计花费（v2 表列 cost） (oneOf option 2)
       */
      cost?: number | null
      /**
       * @description 输入 token 数（v2 表列 tokens_input） (oneOf option 2)
       */
      tokensInput?: number | null
      /**
       * @description 输出 token 数（v2 表列 tokens_output） (oneOf option 2)
       */
      tokensOutput?: number | null
      /**
       * @description 推理 token 数（v2 表列 tokens_reasoning） (oneOf option 2)
       */
      tokensReasoning?: number | null
      /**
       * @description 缓存读取 token 数（v2 表列 tokens_cache_read） (oneOf option 2)
       */
      tokensCacheRead?: number | null
      /**
       * @description 缓存写入 token 数（v2 表列 tokens_cache_write） (oneOf option 2)
       */
      tokensCacheWrite?: number | null
      /**
       * @description 回滚状态（JSON 文本）（v2 表列 revert） (oneOf option 2)
       */
      revert?: string | null
      /**
       * @description 权限配置（JSON 文本）（v2 表列 permission） (oneOf option 2)
       */
      permission?: string | null
      /**
       * @description 使用的 agent（v2 表列 agent） (oneOf option 2)
       */
      agent?: string | null
      /**
       * @description 使用的模型（v2 表列 model） (oneOf option 2)
       */
      model?: string | null
      /**
       * @description 繁忙开始时间（Unix 毫秒）（v2 表列 time_busy） (oneOf option 2)
       */
      timeBusy?: number | null
      /**
       * @description 空闲开始时间（Unix 毫秒）（v2 表列 time_idle） (oneOf option 2)
       */
      timeIdle?: number | null
      /**
       * @description 最近查看时间（Unix 毫秒）（v2 表列 time_viewed） (oneOf option 2)
       */
      timeViewed?: number | null
      /**
       * @description 置顶时间（Unix 毫秒）（v2 表列 time_pinned） (oneOf option 2)
       */
      timePinned?: number | null
      /**
       * @description 空闲结果（v2 表列 idle_outcome） (oneOf option 2)
       */
      idleOutcome?: string | null
      /**
       * @description 压缩时间（Unix 毫秒）（v2 表列 time_compacting） (oneOf option 2)
       */
      timeCompacting?: number | null
      /**
       * @description 归档时间（Unix 毫秒）（v2 表列 time_archived） (oneOf option 2)
       */
      timeArchived?: number | null
      /**
       * @description 挂起时间（Unix 毫秒）（v2 表列 time_suspended） (oneOf option 2)
       */
      timeSuspended?: number | null
      /**
       * @description 恢复尝试次数（v2 表列 resume_attempts） (oneOf option 2)
       */
      resumeAttempts?: number | null
      /**
       * @description 排序位置（v2 表列 position） (oneOf option 2)
       */
      position?: number | null
      /**
       * @description 消息是否因达到单次上限（500 条）被截断 (oneOf option 2)
       */
      messagesTruncated?: boolean
      /**
       * @description 部件是否因达到单次上限（500 条）被截断 (oneOf option 2)
       */
      partsTruncated?: boolean
      /**
       * @description 会话消息列表（session_message，按 seq 升序） (oneOf option 2)
       */
      messages?: Array<__common__.SessionV2MessageDto>
      /**
       * @description 消息部件列表（session_part，按 ordinal 升序） (oneOf option 2)
       */
      parts?: Array<__common__.SessionV2PartDto>
    }
  }

  export interface AdminAuditControllerDetailSessionParams {
    /**
     * @description 配置了 ADMIN_AUDIT_ACCESS_KEY 时必填的二次校验密钥
     */
    X_Admin_Audit_Key?: string
    sessionId: string
  }

  export type RAdminAuditControllerListTask = Promise<
    [any, AdminAudit.AdminAuditControllerListTaskRes["data"], AdminAudit.AdminAuditControllerListTaskRes]
  >
  export type RAdminAuditControllerDetailTask = Promise<
    [any, AdminAudit.AdminAuditControllerDetailTaskRes["data"], AdminAudit.AdminAuditControllerDetailTaskRes]
  >
  export type RAdminAuditControllerListSession = Promise<
    [any, AdminAudit.AdminAuditControllerListSessionRes["data"], AdminAudit.AdminAuditControllerListSessionRes]
  >
  export type RAdminAuditControllerDetailSession = Promise<
    [any, AdminAudit.AdminAuditControllerDetailSessionRes["data"], AdminAudit.AdminAuditControllerDetailSessionRes]
  >
}

export namespace AdminTemplate {
  export interface TemplateFilesControllerReadRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ReadTemplateFileResponseDto
  }

  export interface TemplateFilesControllerReadParams {
    fileName: EnumLists.FileName
  }

  export interface TemplateFilesControllerWriteRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ReadTemplateFileResponseDto
  }

  export interface TemplateFilesControllerWriteParams {}

  export interface TemplateFilesControllerWriteBody extends __common__.WriteTemplateFileDto {}

  export interface TemplateSkillControllerListRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillListDto
  }

  export interface TemplateSkillControllerListParams {}

  export interface TemplateSkillControllerCreateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillItemDto
  }

  export interface TemplateSkillControllerCreateParams {}

  export interface TemplateSkillControllerCreateBody extends __common__.CreateTemplateSkillDto {}

  export interface TemplateSkillControllerImportArchiveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillItemDto
  }

  export interface TemplateSkillControllerImportArchiveParams {}

  export interface TemplateSkillControllerImportArchiveBody {
    /**
     * @description skill 压缩包
     */
    file: File
    /**
     * @description 是否覆盖同名 skill，默认 true；false 且已存在时返回 409
     */
    overwrite?: boolean
  }

  export interface TemplateSkillControllerListFilesRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillFileListDto
  }

  export interface TemplateSkillControllerListFilesParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  export interface TemplateSkillControllerUploadFileRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { dirName?: string; path?: string }
  }

  export interface TemplateSkillControllerUploadFileParams {
    /**
     * @description skill 目录名
     */
    name: string
    /**
     * @description 目标相对路径（以 / 结尾时视为目录）
     */
    path: string
  }

  export interface TemplateSkillControllerDeleteFileRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { dirName?: string; path?: string }
  }

  export interface TemplateSkillControllerDeleteFileParams {
    /**
     * @description skill 目录名
     */
    name: string
    /**
     * @description 相对 skill 目录的路径
     */
    path: string
  }

  export interface TemplateSkillControllerReadFileRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillFileContentDto
  }

  export interface TemplateSkillControllerReadFileParams {
    /**
     * @description skill 目录名
     */
    name: string
    /**
     * @description 相对 skill 目录的路径
     */
    path: string
  }

  export interface TemplateSkillControllerWriteFileRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillFileContentDto
  }

  export interface TemplateSkillControllerWriteFileParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  /**
   * @description 含 path 与 content
   */
  export interface TemplateSkillControllerWriteFileBody extends __common__.WriteTemplateSkillFileDto {}

  export interface TemplateSkillControllerRenameRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillActionDto
  }

  export interface TemplateSkillControllerRenameParams {
    /**
     * @description 原 skill 目录名
     */
    name: string
  }

  export interface TemplateSkillControllerRenameBody extends __common__.RenameTemplateSkillDto {}

  export interface TemplateSkillControllerDisableRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillActionDto
  }

  export interface TemplateSkillControllerDisableParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  export interface TemplateSkillControllerEnableRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillActionDto
  }

  export interface TemplateSkillControllerEnableParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  export interface TemplateSkillControllerRemoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateSkillActionDto
  }

  export interface TemplateSkillControllerRemoveParams {
    /**
     * @description skill 目录名
     */
    name: string
  }

  export interface TemplateToolControllerListRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateToolListDto
  }

  export interface TemplateToolControllerListParams {}

  export interface TemplateToolControllerCreateRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateToolContentDto
  }

  export interface TemplateToolControllerCreateParams {}

  export interface TemplateToolControllerCreateBody extends __common__.CreateTemplateToolDto {}

  export interface TemplateToolControllerReadRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateToolContentDto
  }

  export interface TemplateToolControllerReadParams {
    /**
     * @description 工具文件名（.ts）
     */
    name: string
  }

  export interface TemplateToolControllerWriteRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.TemplateToolContentDto
  }

  export interface TemplateToolControllerWriteParams {
    /**
     * @description 工具文件名（.ts）
     */
    name: string
  }

  export interface TemplateToolControllerWriteBody extends __common__.WriteTemplateToolDto {}

  export interface TemplateToolControllerRemoveRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { name?: string }
  }

  export interface TemplateToolControllerRemoveParams {
    /**
     * @description 工具文件名（.ts）
     */
    name: string
  }

  export interface TemplateToolControllerRenameRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: { name?: string }
  }

  export interface TemplateToolControllerRenameParams {
    /**
     * @description 原工具文件名
     */
    name: string
  }

  export interface TemplateToolControllerRenameBody extends __common__.RenameTemplateToolDto {}

  export interface UpstreamModelControllerFetchRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.UpstreamModelsResponseDto
  }

  export interface UpstreamModelControllerFetchParams {
    authorization: string
  }

  export interface AdminBatchControllerSyncConfigRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.BatchSyncResultDto
  }

  export interface AdminBatchControllerSyncConfigParams {}

  export interface AdminBatchControllerSyncConfigBody extends __common__.BatchSyncDto {}

  export interface AdminBatchControllerRestartContainersRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.BatchRestartResultDto
  }

  export interface AdminBatchControllerRestartContainersParams {
    authorization: string
  }

  export interface AdminBatchControllerRestartContainersBody extends __common__.BatchRestartDto {}

  export interface ModelPushSyncControllerRes {
    /**
     * @example 200
     */
    code: number
    /**
     * @example success
     */
    message: string
    data: __common__.ModelPushSyncResultDto
  }

  export interface ModelPushSyncControllerParams {}

  export interface ModelPushSyncControllerBody extends __common__.ModelPushSyncDto {}

  export type RModelPushSyncController = Promise<
    [any, AdminTemplate.ModelPushSyncControllerRes["data"], AdminTemplate.ModelPushSyncControllerRes]
  >
  export type RTemplateToolControllerList = Promise<
    [any, AdminTemplate.TemplateToolControllerListRes["data"], AdminTemplate.TemplateToolControllerListRes]
  >
  export type RTemplateToolControllerRead = Promise<
    [any, AdminTemplate.TemplateToolControllerReadRes["data"], AdminTemplate.TemplateToolControllerReadRes]
  >
  export type RTemplateFilesControllerRead = Promise<
    [any, AdminTemplate.TemplateFilesControllerReadRes["data"], AdminTemplate.TemplateFilesControllerReadRes]
  >
  export type RTemplateSkillControllerList = Promise<
    [any, AdminTemplate.TemplateSkillControllerListRes["data"], AdminTemplate.TemplateSkillControllerListRes]
  >
  export type TemplateToolControllerWriteParams1 = TemplateToolControllerWriteParams & __common__.WriteTemplateToolDto

  export type RTemplateToolControllerWrite = Promise<
    [any, AdminTemplate.TemplateToolControllerWriteRes["data"], AdminTemplate.TemplateToolControllerWriteRes]
  >
  export type RTemplateFilesControllerWrite = Promise<
    [any, AdminTemplate.TemplateFilesControllerWriteRes["data"], AdminTemplate.TemplateFilesControllerWriteRes]
  >
  export type RTemplateToolControllerCreate = Promise<
    [any, AdminTemplate.TemplateToolControllerCreateRes["data"], AdminTemplate.TemplateToolControllerCreateRes]
  >
  export type RTemplateToolControllerRemove = Promise<
    [any, AdminTemplate.TemplateToolControllerRemoveRes["data"], AdminTemplate.TemplateToolControllerRemoveRes]
  >
  export type TemplateToolControllerRenameParams1 = TemplateToolControllerRenameParams &
    __common__.RenameTemplateToolDto

  export type RTemplateToolControllerRename = Promise<
    [any, AdminTemplate.TemplateToolControllerRenameRes["data"], AdminTemplate.TemplateToolControllerRenameRes]
  >
  export type RUpstreamModelControllerFetch = Promise<
    [any, AdminTemplate.UpstreamModelControllerFetchRes["data"], AdminTemplate.UpstreamModelControllerFetchRes]
  >
  export type RTemplateSkillControllerCreate = Promise<
    [any, AdminTemplate.TemplateSkillControllerCreateRes["data"], AdminTemplate.TemplateSkillControllerCreateRes]
  >
  export type TemplateSkillControllerRenameParams1 = TemplateSkillControllerRenameParams &
    __common__.RenameTemplateSkillDto

  export type RTemplateSkillControllerRename = Promise<
    [any, AdminTemplate.TemplateSkillControllerRenameRes["data"], AdminTemplate.TemplateSkillControllerRenameRes]
  >
  export type RTemplateSkillControllerEnable = Promise<
    [any, AdminTemplate.TemplateSkillControllerEnableRes["data"], AdminTemplate.TemplateSkillControllerEnableRes]
  >
  export type RTemplateSkillControllerRemove = Promise<
    [any, AdminTemplate.TemplateSkillControllerRemoveRes["data"], AdminTemplate.TemplateSkillControllerRemoveRes]
  >
  export type RTemplateSkillControllerDisable = Promise<
    [any, AdminTemplate.TemplateSkillControllerDisableRes["data"], AdminTemplate.TemplateSkillControllerDisableRes]
  >
  export type RAdminBatchControllerSyncConfig = Promise<
    [any, AdminTemplate.AdminBatchControllerSyncConfigRes["data"], AdminTemplate.AdminBatchControllerSyncConfigRes]
  >
  export type RTemplateSkillControllerReadFile = Promise<
    [any, AdminTemplate.TemplateSkillControllerReadFileRes["data"], AdminTemplate.TemplateSkillControllerReadFileRes]
  >
  export type RTemplateSkillControllerListFiles = Promise<
    [any, AdminTemplate.TemplateSkillControllerListFilesRes["data"], AdminTemplate.TemplateSkillControllerListFilesRes]
  >
  export type TemplateSkillControllerWriteFileParams1 = TemplateSkillControllerWriteFileParams &
    __common__.WriteTemplateSkillFileDto

  export type RTemplateSkillControllerWriteFile = Promise<
    [any, AdminTemplate.TemplateSkillControllerWriteFileRes["data"], AdminTemplate.TemplateSkillControllerWriteFileRes]
  >
  export type RTemplateSkillControllerUploadFile = Promise<
    [
      any,
      AdminTemplate.TemplateSkillControllerUploadFileRes["data"],
      AdminTemplate.TemplateSkillControllerUploadFileRes,
    ]
  >
  export type RTemplateSkillControllerDeleteFile = Promise<
    [
      any,
      AdminTemplate.TemplateSkillControllerDeleteFileRes["data"],
      AdminTemplate.TemplateSkillControllerDeleteFileRes,
    ]
  >
  export type RTemplateSkillControllerImportArchive = Promise<
    [
      any,
      AdminTemplate.TemplateSkillControllerImportArchiveRes["data"],
      AdminTemplate.TemplateSkillControllerImportArchiveRes,
    ]
  >
  export type AdminBatchControllerRestartContainersParams1 = AdminBatchControllerRestartContainersParams &
    __common__.BatchRestartDto

  export type RAdminBatchControllerRestartContainers = Promise<
    [
      any,
      AdminTemplate.AdminBatchControllerRestartContainersRes["data"],
      AdminTemplate.AdminBatchControllerRestartContainersRes,
    ]
  >
}

export namespace AgentApi {
  export interface AgentApiControllerCreateWorkspaceRes extends __common__.CreateWorkspaceResponse {}

  export interface AgentApiControllerCreateWorkspaceParams {}

  export interface AgentApiControllerUploadFileRes extends __common__.UploadFileResponse {}

  export interface AgentApiControllerUploadFileParams {}

  export interface AgentApiControllerUploadFileBody {
    file: File
    workspace_path: string
    /**
     * @description 可选，工作目录内相对子目录
     */
    targetDir?: string
  }

  export interface AgentApiControllerCreateTaskRes extends __common__.CreateTaskResponse {}

  export interface AgentApiControllerCreateTaskParams {}

  export interface AgentApiControllerCreateTaskBody extends __common__.CreateTaskDto {}

  export interface AgentApiControllerTaskCallbackParams {
    /**
     * @description 插件自签 cb_ 回调凭证（主通道）
     */
    credential?: string
    /**
     * @description 迁移期旧 HMAC token（仅开关打开时有效）
     */
    token?: string
  }

  export interface AgentApiControllerTaskCallbackBody extends __common__.TaskCallbackDto {}

  export interface AgentApiControllerGetTaskRes extends __common__.TaskResultResponse {}

  export interface AgentApiControllerGetTaskParams {
    taskId: string
    workspace_path: string
  }

  export interface PromptTemplateControllerListRes extends __common__.PromptTemplateListResponse {}

  export interface PromptTemplateControllerListParams {}

  export interface PromptTemplateControllerCreateRes extends __common__.PromptTemplateResponse {}

  export interface PromptTemplateControllerCreateParams {}

  export interface PromptTemplateControllerCreateBody extends __common__.CreateTemplateDto {}

  export interface PromptTemplateControllerGetRes extends __common__.PromptTemplateResponse {}

  export interface PromptTemplateControllerGetParams {
    id: string
  }

  export interface PromptTemplateControllerRemoveRes extends __common__.DeleteTemplateResponse {}

  export interface PromptTemplateControllerRemoveParams {
    id: string
  }

  export interface PromptTemplateControllerUpdateRes extends __common__.PromptTemplateResponse {}

  export interface PromptTemplateControllerUpdateParams {
    id: string
  }

  export interface PromptTemplateControllerUpdateBody extends __common__.UpdateTemplateDto {}

  export interface ModelCatalogControllerListRes extends __common__.ModelCatalogResponse {}

  export interface ModelCatalogControllerListParams {}

  export type RAgentApiControllerGetTask = Promise<
    [any, __common__.TaskResultResponse["data"], __common__.TaskResultResponse]
  >
  export type RModelCatalogControllerList = Promise<
    [any, __common__.ModelCatalogResponse["data"], __common__.ModelCatalogResponse]
  >
  export type RPromptTemplateControllerGet = Promise<
    [any, __common__.PromptTemplateResponse["data"], __common__.PromptTemplateResponse]
  >
  export type RAgentApiControllerUploadFile = Promise<
    [any, __common__.UploadFileResponse["data"], __common__.UploadFileResponse]
  >
  export type RAgentApiControllerCreateTask = Promise<
    [any, __common__.CreateTaskResponse["data"], __common__.CreateTaskResponse]
  >
  export type RPromptTemplateControllerList = Promise<
    [any, __common__.PromptTemplateListResponse["data"], __common__.PromptTemplateListResponse]
  >
  export type AgentApiControllerTaskCallbackParams1 = AgentApiControllerTaskCallbackParams & __common__.TaskCallbackDto

  export type RPromptTemplateControllerCreate = Promise<
    [any, __common__.PromptTemplateResponse["data"], __common__.PromptTemplateResponse]
  >
  export type RPromptTemplateControllerRemove = Promise<
    [any, __common__.DeleteTemplateResponse["data"], __common__.DeleteTemplateResponse]
  >
  export type PromptTemplateControllerUpdateParams1 = PromptTemplateControllerUpdateParams &
    __common__.UpdateTemplateDto

  export type RPromptTemplateControllerUpdate = Promise<
    [any, __common__.PromptTemplateResponse["data"], __common__.PromptTemplateResponse]
  >
  export type RAgentApiControllerCreateWorkspace = Promise<
    [any, __common__.CreateWorkspaceResponse["data"], __common__.CreateWorkspaceResponse]
  >
}
