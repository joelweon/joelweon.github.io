---
layout: post
title: "Windows 定时自动关机（shutdown）"
section: tools
tags:
- windows
- shutdown
- command
---

### 1 小时后关机
`shutdown -s -t 3600`


### 取消预约
`shutdown -a`

---
如果像 Windows 更新那样反复重启，并且之后需要 shutdown，请按以下步骤操作

### 1. 创建用来执行 bat 文件的文件（startCmd.vbs）
```shell
Set WinScriptHost = CreateObject( "WScript.shell" )
WinScriptHost.Run Chr(34) & "c:\USERS\%USERNAME%\Desktop\shutdown.cmd" & Chr(34), 0
Set WinScriptHost = Nothing
```

### 2. 将执行文件放入下面的启动文件夹。
`C:\ProgramData\Microsoft\Windows\Start Menu\Programs\StartUp`

### 3. 在桌面上创建 shutdown.cmd
`shutdown -s -t 3600`
