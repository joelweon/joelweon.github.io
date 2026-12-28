---
layout:  post
title: "JEUS 无法注册为服务时，设置电脑重启后自动运行 JEUS"
section: server
tags:
- jeus
- windows
---

#### 在启动文件夹中放入可执行文件。
C:\ProgramData\Microsoft\Windows\Start Menu\Programs\StartUp

创建 `jeusStart.vbs` 文件。
写入下面的源码。

```vbs
Set WinScriptHost = CreateObject( "WScript.shell" )
WinScriptHost.Run Chr(34) & "C:\TmaxSoft\JEUS6.0\bin\jeus.cmd" & Chr(34), 0
Set WinScriptHost = Nothing
```
