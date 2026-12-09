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
import type { AgentApi as types, __common__ } from "./types"
/**
 * @name agent-api
 * @description agent-api
 */
export default class AgentApi extends ApiClient {
  /**
   * @summary 查询任务执行结果
   * @description 轮询任务执行状态与结果：status 为 running 表示执行中，终态（success/failed）即结束；典型轮询间隔 2–5 秒。响应最外层含 callback（agent 回调上报信息：处理信息/完成时间/结果文件类型与路径，未回调为 null）。
   */
  agentApiControllerGetTask(params: types.AgentApiControllerGetTaskParams) {
    const { taskId, ...query } = params
    const url = `/agent-api/tasks/${taskId}/result?${this.serialize(query)}`
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.RAgentApiControllerGetTask>(config)
  }

  /**
   * @summary 获取可用模型清单
   * @description 读取默认用户 opencode.jsonc 的 providers 树，返回模型 ID、名称、思考档位与默认档位；配置缺失时返回空数组
   */
  modelCatalogControllerList() {
    const config: DocReqConfig = { url: "/agent-api/models", method: "get" }
    return this.request<types.RModelCatalogControllerList>(config)
  }

  /**
   * @param { String } id
   * @summary 模板详情
   * @description 模板须属于当前 uid；跨用户返回 403 业务错误
   */
  promptTemplateControllerGet(id: string) {
    const url = `/agent-api/prompt-templates/${id}`
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.RPromptTemplateControllerGet>(config)
  }

  /**
   * @summary 上传文件到工作目录
   * @description **按需使用**：仅文件处理/大数据量任务需要——先「创建工作目录」再上传输入文件（可多次），随后以同一 workspace_path 发起任务；简单任务无需上传，直接「发起 agent 任务」即可。
   */
  agentApiControllerUploadFile(body: types.AgentApiControllerUploadFileBody) {
    const contentType = "multipart/form-data"
    const formData = this.formData(body, contentType)
    const url = "/agent-api/workspace/upload"
    const config: DocReqConfig = {
      url,
      formData,
      headers: { "Content-Type": contentType },
      method: "post",
    }
    return this.request<types.RAgentApiControllerUploadFile>(config)
  }

  /**
* @summary 发起 agent 任务
* @description 注入规范性提示词后异步调用 opencode 执行，立即返回 task_id，用「查询执行结果」接口轮询。

**最常用入口——workspace 与 upload 接口不是必需的**：
- 简单任务（无需上传输入文件，提示词即可描述，如问答/数据查询/文本生成）：直接调用本接口，**不传 workspacePath**（系统自动创建工作目录）→ 轮询结果接口即可，两个接口完成一次调用。
- 文件处理/大数据量任务（agent 需读取输入文件）：先「创建工作目录」→「上传文件到工作目录」（可多次）→ 本接口携带 workspacePath 指向该目录 → 轮询结果接口。

查询接口的 status 为 running 表示执行中，终态（success/failed）即结束；典型轮询间隔 2–5 秒。
*/
  agentApiControllerCreateTask(body: __common__.CreateTaskDto) {
    const config: DocReqConfig = {
      url: "/agent-api/tasks",
      body,
      method: "post",
    }
    return this.request<types.RAgentApiControllerCreateTask>(config)
  }

  /**
   * @summary 模板列表
   * @description 仅返回当前 uid 名下模板，按更新时间倒序（不分页）
   */
  promptTemplateControllerList() {
    const url = "/agent-api/prompt-templates"
    const config: DocReqConfig = { url, method: "get" }
    return this.request<types.RPromptTemplateControllerList>(config)
  }

  /**
   * @summary agent 结果回调
   * @description 容器内回调插件在任务结束后主动上报结果（无需 indicatorUserId）。主通道：?credential=cb_<插件自签密文>，由服务端用 AGENTKIT_AES_KEY 解密校验；迁移期开关打开时额外兼容 ?token= 旧 HMAC 凭证。回调幂等；任务已非运行中时忽略并返回成功。
   */
  agentApiControllerTaskCallback(params: types.AgentApiControllerTaskCallbackParams1) {
    const { token, credential, ...body } = params
    const url = `/agent-api/tasks/callback?${this.serialize({
      token,
      credential,
    })}`
    const config: DocReqConfig = { url, body, method: "post" }
    return this.request<__common__.RAgentApiControllerTaskCallback>(config)
  }

  /**
   * @summary 创建提示词模板
   * @description 按上下文 uid 创建模板；content 可含 $1/$2 等占位符
   */
  promptTemplateControllerCreate(body: __common__.CreateTemplateDto) {
    const url = "/agent-api/prompt-templates"
    const config: DocReqConfig = { url, body, method: "post" }
    return this.request<types.RPromptTemplateControllerCreate>(config)
  }

  /**
   * @param { String } id
   * @summary 删除模板
   * @description 物理删除；只影响后续新任务，进行中任务不受影响
   */
  promptTemplateControllerRemove(id: string) {
    const url = `/agent-api/prompt-templates/${id}`
    const config: DocReqConfig = { url, method: "delete" }
    return this.request<types.RPromptTemplateControllerRemove>(config)
  }

  /**
   * @summary 更新模板
   * @description 部分更新：仅覆盖请求携带的字段
   */
  promptTemplateControllerUpdate(params: types.PromptTemplateControllerUpdateParams1) {
    const { id, ...body } = params
    const url = `/agent-api/prompt-templates/${id}`
    const config: DocReqConfig = { url, body, method: "patch" }
    return this.request<types.RPromptTemplateControllerUpdate>(config)
  }

  /**
   * @summary 创建工作目录
   * @description 按上下文 uid 创建专属工作目录，返回加密 workspace_path。**按需使用**：仅文件处理/大数据量任务需要（先建目录再上传输入文件）；简单任务由「发起 agent 任务」自动创建工作目录，无需调用本接口。
   */
  agentApiControllerCreateWorkspace() {
    const config: DocReqConfig = {
      url: "/agent-api/workspace",
      method: "post",
    }
    return this.request<types.RAgentApiControllerCreateWorkspace>(config)
  }
}
export const agentApi = new AgentApi()
