/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA DOC2TS                        ##
 * ##                                                           ##
 * ## AUTHOR: space-77                                          ##
 * ## SOURCE: https://github.com/space-77/doc2ts                ##
 * ---------------------------------------------------------------
 */

import type { DocReqConfig } from "doc2ts"
import ApiClient from "./client"
import type { OfflineDependencies as types, __common__ } from "./types"
/**
 * @name offline-dependencies
 * @description offline-dependencies
 */
export default class OfflineDependencies extends ApiClient {
  /**
   * @summary 删除已收集依赖
   * @description 删除镜像数据目录内的文件或整个 name@version 目录，并同步清理 offline-shipped.json 对应条目、更新 cdn/manifest.json、失效资源查询缓存。支持 dryRun 预览；路径必须相对该平台数据目录且不得越界。
   */
  offlineDependencyControllerRemove(body: __common__.DeletePackagesDto) {
    const url = "/dependency-resources/packages"
    const config: DocReqConfig = { url, body, method: "delete" }
    return this.request<types.ROfflineDependencyControllerRemove>(config)
  }

  /**
   * @summary 离线依赖一致性校验
   * @description 按 offline-pack/scan.go 的文件谓词扫描各平台数据目录，检查二进制可用性、目录可读性、发货状态中的失效条目与未发货新增条目，返回可操作的问题列表。同步执行，不产生任务。
   */
  offlineDependencyControllerVerify(body: __common__.VerifyDependencyDto) {
    const url = "/dependency-resources/verify"
    const config: DocReqConfig = { url, body, method: "post" }
    return this.request<types.ROfflineDependencyControllerVerify>(config)
  }

  /**
   * @summary 获取平台与包类型枚举
   * @description 返回 apt / pip / npm / cdn 四个平台的能力（包类型、输入模式、支持选项、默认值、镜像数据目录、二进制可用性）、任务类型/状态/阶段枚举与五个 Go 工具的探测结果。二进制缺失只体现在布尔字段，不使本接口失败。
   */
  offlineDependencyControllerMirrors() {
    const url = "/dependency-resources/mirrors"
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.ROfflineDependencyControllerMirrors>(config)
  }

  /**
   * @summary 触发指定平台指定依赖的收集
   * @description 按平台拼装对应 Go 收集器的 CLI 参数并异步执行，产物固定落到 docker/ 下该平台镜像数据目录。apt/pip/cdn 用 packages 清单（写任务级临时清单文件，不覆盖 packages.txt）；npm 在服务端专用临时项目中每次重建干净 package.json、删除历史 node_modules，再用指定镜像安装 packages（容器内无 npm 时自动用 bun）：verdaccio 通过 uplink 缓存缺失依赖（含传递依赖），安装即完成收集，不再调用 Go 收集器发布。返回任务对象，进度/结果见任务接口。
   */
  offlineDependencyControllerCollect(body: __common__.CollectDependencyDto) {
    const url = "/dependency-resources/collections"
    const config: DocReqConfig = { url, body, method: "post" }
    return this.request<types.ROfflineDependencyControllerCollect>(config)
  }

  /**
   * @param { String } id 任务 ID (UUID)
   * @summary 查询任务状态与进度
   * @description 返回 status/progress/stage/counts/result/error。进度从现有 Go 脚本 stdout 解析；脚本失败时 error 提供 errorCode、message、detail、exitCode 与 failedLines。
   */
  offlineDependencyControllerGetTask(id: string) {
    const url = `/dependency-resources/tasks/${id}`
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.ROfflineDependencyControllerGetTask>(config)
  }

  /**
   * @summary 分页查询已收集离线依赖（含版本号）
   * @description 复用既有镜像索引查询，把 apt / pip / npm / cdn 分组结果扁平化为分页条目；支持平台过滤、包名/版本关键字、分页。单一镜像不可达不影响其它分组，失败原因写入 groups[mirror].error。
   */
  offlineDependencyControllerPackages(query: types.OfflineDependencyControllerPackagesParams) {
    const url = `/dependency-resources/packages?${this.serialize(query)}`
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.ROfflineDependencyControllerPackages>(config)
  }

  /**
   * @param { String } name zip 文件名
   * @summary 下载增量包
   * @description 唯一不套 {code,data,message} 信封的端点，直接返回 application/zip 文件流。文件名按 offline-pack 时间戳白名单校验。
   */
  offlineDependencyControllerDownload(name: string) {
    const url = `/dependency-resources/shipments/packages/${name}/download`
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.ROfflineDependencyControllerDownload>(config)
  }

  /**
   * @param { Mirror } mirror 不支持按平台建立基线（offline-pack --mark-shipped 只能全量），传值会返回 400
   * @summary 建立发货基线
   * @description 执行 offline-pack --mark-shipped，把当前全部产物标记为已发货（不打包）。用于存量包已通过其它方式发过的场景。
   */
  offlineDependencyControllerBaseline(mirror?: Mirror) {
    const body = { mirror }
    const url = "/dependency-resources/shipments/baseline"
    const config: DocReqConfig = { url, body, method: "post" }
    return this.request<types.ROfflineDependencyControllerBaseline>(config)
  }

  /**
   * @summary 查询任务日志
   * @description 按 offset/limit 分页读取合并后的 stdout/stderr 日志，凭据已脱敏，只保留最近 OFFLINE_TASK_LOG_LINES 行。
   */
  offlineDependencyControllerTaskLogs(params: types.OfflineDependencyControllerTaskLogsParams) {
    const { id, ...query } = params
    const url = `/dependency-resources/tasks/${id}/logs?${this.serialize(query)}`
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.ROfflineDependencyControllerTaskLogs>(config)
  }

  /**
   * @summary 查询离线任务列表
   * @description 按类型/状态/平台过滤，按创建时间倒序；任务状态为进程内内存态，服务重启后清空。
   */
  offlineDependencyControllerListTasks(query: types.OfflineDependencyControllerListTasksParams) {
    const url = `/dependency-resources/tasks?${this.serialize(query)}`
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.ROfflineDependencyControllerListTasks>(config)
  }

  /**
   * @param { String } id 任务 ID (UUID)
   * @summary 取消离线任务
   * @description 向运行中的子进程发送 SIGTERM。已落盘的产物保留，收集器幂等可重跑。
   */
  offlineDependencyControllerCancelTask(id: string) {
    const url = `/dependency-resources/tasks/${id}/cancel`
    const config: DocReqConfig = { url, method: "post" }
    return this.request<types.ROfflineDependencyControllerCancelTask>(config)
  }

  /**
   * @summary 导入增量包
   * @description 接收 multipart 上传的 offline-packages-*.zip，或指定 importDir 内已有 zip，转交 offline-pack --install。apt/pypi/cdn 静态落盘，npm 走 verdaccio publish；支持 dryRun 与凭据透传。凭据不写日志、不回显。
   */
  offlineDependencyControllerImportPackage(body: types.OfflineDependencyControllerImportPackageBody) {
    const contentType = "multipart/form-data"
    const formData = this.formData(body, contentType)
    const url = "/dependency-resources/imports"
    const config: DocReqConfig = {
      url,
      formData,
      headers: { "Content-Type": contentType },
      method: "post",
    }
    return this.request<types.ROfflineDependencyControllerImportPackage>(config)
  }

  /**
   * @summary 查询增量发货状态
   * @description Node 侧按 offline-pack/scan.go 的文件谓词重算各平台增量（current - shipped），不启动脚本、不解析 stdout，二进制缺失不影响本接口；用于导出前预览。pypi 分组在响应中统一为 pip。
   */
  offlineDependencyControllerShipmentStatus() {
    const url = "/dependency-resources/shipments/status"
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.ROfflineDependencyControllerShipmentStatus>(config)
  }

  /**
   * @summary 增量导出已收集依赖
   * @description 调用 offline-pack 只打包「当前产物 - 已发货集合」的新增文件，成功后写回发货状态。无新增时返回 started=false / reason=no-changes；markShipped=false 时任务结束后对发货状态做差量裁剪（pruneTo），只打包不推进基线，且不复活并发删除。
   */
  offlineDependencyControllerExportShipment(body: __common__.ExportShipmentDto) {
    const url = "/dependency-resources/shipments"
    const config: DocReqConfig = { url, body, method: "post" }
    return this.request<types.ROfflineDependencyControllerExportShipment>(config)
  }

  /**
   * @summary 查询已导出的增量包列表
   * @description 按时间倒序列出 offline-exports 下的 offline-packages-*.zip。
   */
  offlineDependencyControllerShipmentPackages(query: types.OfflineDependencyControllerShipmentPackagesParams) {
    const url = `/dependency-resources/shipments/packages?${this.serialize(query)}`
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.ROfflineDependencyControllerShipmentPackages>(config)
  }
}
export const offlineDependencies = new OfflineDependencies()
