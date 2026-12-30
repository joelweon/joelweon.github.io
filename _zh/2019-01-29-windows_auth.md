---
layout: post
title: "在 Windows 中用命令授予权限（icacls）"
description: "用 Windows 的 icacls 命令授予文件夹权限，并整理 F、M、RX、R、W、D 等权限字母的含义。"
section: tools
tags:
- windows
- command
---

`icacls "<folder name>" /grant <username>:F`

`icacls "C:\Users\<username>\Desktop" /grant Administrator:F`

末尾添加的权限名
F: 完全权限
M: 修改权限
RX: 读取和执行权限
R: 读取权限
W: 写入权限
D: 删除权限
N: 无权限

/deny 解除权限
