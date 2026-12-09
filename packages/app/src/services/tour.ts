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
import type { Tour as types, __common__ } from "./types"
/**
 * @name tour
 * @description tour
 */
export default class Tour extends ApiClient {
  /**
   * @summary 查询用户指引状态
   * @description 返回当前登录用户的新手引导状态。从未上报过的用户返回 pending，前端据此判断是否需要自动启动引导。
   */
  tourControllerGetState() {
    const config: DocReqConfig = { url: "/tour", method: "get" }
    return this.request<types.RTourControllerGetState>(config)
  }

  /**
   * @summary 保存用户指引状态
   * @description 上报新手引导的当前状态与停留步骤。前端 localStorage 为权威，此处仅做服务端留痕；version 需与前端步骤表版本一致。
   */
  tourControllerSaveState(body: __common__.SaveTourStateDto) {
    const config: DocReqConfig = { url: "/tour", body, method: "put" }
    return this.request<types.RTourControllerSaveState>(config)
  }

  /**
   * @summary 重置用户指引
   * @description 清空指引状态回到 pending，下次进入页面将重新开始引导。供用户主动重看或运营/客服手动触发。
   */
  tourControllerResetState() {
    const config: DocReqConfig = { url: "/tour/reset", method: "post" }
    return this.request<types.RTourControllerResetState>(config)
  }
}
export const tour = new Tour()
