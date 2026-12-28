---
layout: post
title: "在 Windows 中使用 tail 命令"
section: tools
tags:
- windows
- tail
- command
---

在 PowerShell 中：`Get-Content <path> -Wait -Tail 10`

加上 Wait 选项后会保持等待状态，每次更新时输出日志。
tail 命令后面的值表示从最后一行输出到倒数第 n 行。
