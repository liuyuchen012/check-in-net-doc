---
title: 小程序目录结构
description: AgoraIn 微信小程序工程结构、主题层与发布流程（开发者）
---

# 目录结构（开发者）

小程序源码在**独立仓库** `v4/miniprogram-parent`（原生微信小程序 + TDesign 组件库），
服务端地址固定为 `https://agorain.615mc.cn`。AppID：`wxf33c5b3a9beaf9b8`。

```
v4/miniprogram-parent/
├── app.json / app.wxss / theme.json   # 页面注册、设计令牌与 TDesign 色阶、导航主题
├── components/
│   ├── tabbar/                        # 旧签到页底栏（工作台 / 仪表盘 / 任务 / 二维码 / 我的）
│   └── wb-tabbar/                     # 工作台底栏（首页 / 教学 / 工作 / 我的）
├── utils/
│   ├── api.js                         # 请求封装（JWT、错误提示、?token= 下载）
│   ├── auth.js                        # 登录态、微信登录/多账号、角色判断
│   ├── wechat.js                      # wx.login 取 code
│   ├── image.js                       # 图片下载落盘（绕开 downloadFile 白名单差异）
│   └── perm.js                        # 权限点 / 区域功能开关
├── pages/
│   ├── checkin/                       # 签到打卡、扫码、二维码、历史、用户
│   ├── parent/                        # 家长端（通知 / 成绩 / 值日 / 资源 / 留言）
│   ├── classhours/                    # 课时与课表
│   ├── wb/                            # 教师工作台：home / teach / work / me、阅卷、
│   │                                  #   答题卡拍摄（doc-scan）、AI 助手（ai）…
│   ├── erp/                           # 库存 ERP 分包
│   └── common/webview/                # web-view 容器（需业务域名，AI 页已不再使用）
└── miniprogram_npm/                   # TDesign 等 npm 组件产物（勿手改）
```

## 主题层

- 自定义令牌：`app.wxss` 中的 `--ai-*`（颜色、圆角、间距、阴影）
- TDesign 主题：同一文件里覆盖的 `--td-brand-*` / `--td-success-*` / `--td-gray-*` 色阶，以及按钮等组件变量
- 修改皮肤只改这两处，不要逐页硬编码颜色；页面级布局用 `.m-*` / `.wb-*` 公共类

## 关键实现约定

- **不再使用 web-view 做 AI 助手**：业务域名未配置时 web-view 会被微信直接拦截。AI 助手是原生聊天页，
  调 `/api/v4/dsh/session` 换 DSH 令牌，再走平台模型代理；写操作走审批协议
- 网络图片与 `wx.downloadFile` 有独立白名单：阅卷原图等用 `wx.request(arraybuffer)` 落盘（`utils/image.js`）
- 登录：微信一键登录为主，多账号时先选账号；账号密码登录兜底并引导绑定微信
- 相机 / 扫码能力只能在真机或开发者工具模拟器验证

## 构建与发布

1. 微信开发者工具打开 `v4/miniprogram-parent`，确认服务器地址（固定官方域名）
2. 上传版本（命令行）：

   ```bash
   "C:/Program Files (x86)/Tencent/微信web开发者工具/cli.bat" upload \
     --project "C:/Users/liuyu/Desktop/check-in-net/v4/miniprogram-parent" \
     -v 4.6.5 -d "本次改动说明"
   ```

   上传前需在开发者工具里登录；上传打包的是**当前工作区**，先确认未提交改动都是预期的
3. 到小程序后台把该版本设为体验版 / 提交审核 / 发布

> 业务域名（web-view 白名单）与接口白名单是两套配置；本小程序的 AI 助手不依赖业务域名。

## 相关阅读

- [小程序总览](/miniprogram/) · [功能特性](/miniprogram/features) · [AI 助手](/ai) · [API 文档](/api)
