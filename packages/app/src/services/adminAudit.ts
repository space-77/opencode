/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA DOC2TS                        ##
 * ##                                                           ##
 * ## AUTHOR: space-77                                          ##
 * ## SOURCE: https://github.com/space-77/doc2ts                ##
 * ---------------------------------------------------------------
 */

import type { DocReqConfig } from "doc2ts";
import ApiClient from './client'
import type {AdminAudit as types } from './types'
/**
* @name admin-audit
* @description admin-audit
*/
 export default class AdminAudit extends ApiClient {/**
* @summary 查询任务结果访问日志列表
* @description 分页列出 GET /agent-api/tasks/:taskId/result 的访问日志。仅超级管理员可查询（请求头 isAdmin: 1；配置 ADMIN_AUDIT_ACCESS_KEY 时还需 X-Admin-Audit-Key）；身份缺失 401、非管理员 403，被拒时不返回任何数据。业务失败时 HTTP 仍为 200，以 code 区分：400 参数非法 / 401 未认证 / 403 非超管 / 404 不存在。支持任务 ID、操作人员用户 ID、查询时间范围（ISO 8601 闭区间）、结果形态任意组合筛选；按查询时间倒序；列表不返回返回数据全文（只给长度），全文见详情接口。日志含真实工作目录路径，属敏感数据。
*/
 adminAuditControllerListTask  (params:types.AdminAuditControllerListTaskParams)  {const {X-Admin-Audit-Key , ...query} = params
const headers = { X-Admin-Audit-Key }
const url = `/admin/task-query-logs?${this.serialize(query)}`
const config: DocReqConfig = { url ,headers, method: 'get' }
return this.request<types.RAdminAuditControllerListTask>(config)}

/**
* @summary 查询任务结果访问日志详情
* @description 按日志 ID（UUID）返回完整字段，含 JSON 结果的返回数据摘要；文件流结果只含文件名、不含文件内容。仅超级管理员可查询（请求头 isAdmin: 1；配置 ADMIN_AUDIT_ACCESS_KEY 时还需 X-Admin-Audit-Key）；身份缺失 401、非管理员 403，被拒时不返回任何数据。业务失败时 HTTP 仍为 200，以 code 区分：400 参数非法 / 401 未认证 / 403 非超管 / 404 不存在。
*/
 adminAuditControllerDetailTask  (params:types.AdminAuditControllerDetailTaskParams)  {const {id , ...headers} = params
const url = `/admin/task-query-logs/${id}`
const config: DocReqConfig = { url ,headers, method: 'get' }
return this.request<types.RAdminAuditControllerDetailTask>(config)}

/**
* @summary 查询默认容器会话历史列表
* @description 分页列出 DEFAULT_USER_ID 对应默认容器 opencode 库的会话历史（宿主侧只读 SQLite，不启动容器 CLI）。仅超级管理员可查询（请求头 isAdmin: 1；配置 ADMIN_AUDIT_ACCESS_KEY 时还需 X-Admin-Audit-Key）；身份缺失 401、非管理员 403，被拒时不返回任何数据。业务失败时 HTTP 仍为 200，以 code 区分：400 参数非法 / 401 未认证 / 403 非超管 / 404 不存在。支持按工作目录与创建时间范围筛选，按创建时间倒序；每项带 schemaVersion 标识 v1/v2 表结构。
*/
 adminAuditControllerListSession  (params:types.AdminAuditControllerListSessionParams)  {const {X-Admin-Audit-Key , ...query} = params
const headers = { X-Admin-Audit-Key }
const url = `/admin/session-history?${this.serialize(query)}`
const config: DocReqConfig = { url ,headers, method: 'get' }
return this.request<types.RAdminAuditControllerListSession>(config)}

/**
* @summary 查询默认容器会话历史详情（v1/v2 分治）
* @description 按会话 ID 返回会话元数据、消息与部件。仅超级管理员可查询（请求头 isAdmin: 1；配置 ADMIN_AUDIT_ACCESS_KEY 时还需 X-Admin-Audit-Key）；身份缺失 401、非管理员 403，被拒时不返回任何数据。业务失败时 HTTP 仍为 200，以 code 区分：400 参数非法 / 401 未认证 / 403 非超管 / 404 不存在。响应按实际库代际返回 v1 或 v2 结构：v2 为 session_v2/session_message/session_part 全列字段；v1 为已知最小字段 + metadata 原始行（列名以运行时 PRAGMA 实测为准，不虚构）。schemaVersion 显式标识。
*/
 adminAuditControllerDetailSession  (params:types.AdminAuditControllerDetailSessionParams)  {const {sessionId , ...headers} = params
const url = `/admin/session-history/${sessionId}`
const config: DocReqConfig = { url ,headers, method: 'get' }
return this.request<types.RAdminAuditControllerDetailSession>(config)}

}
export const adminAudit = new AdminAudit()