---
layout: post
title: "在 IntelliJ 中使用 Jira"
section: tools
tags:
- jira
- intellij
---


## 在 IntelliJ 中关联 Jira 问题的快捷键
- Open Task : `Alt + Shift + N`
- Close Task: `Alt + Shift + W`

## 1. 在 Jira 中获取 API 令牌
https://id.atlassian.com/manage-profile/security/api-tokens

## 2. 连接 Jira 服务器 (configure servers)
![intellij_configure_servers.png](/assets/img/intellij_configure_servers.png)

## 3. 添加 Jira 服务器
![set_configure_servers.png](/assets/img/set_configure_servers.png)

## 4. 绑定提交信息（也可以在设置标签页中应用）
![set_commit_msg.png](/assets/img/set_commit_msg.png)
- {summary} : 摘要（问题标题）
- {id} : 令牌 ID（问题编号）
