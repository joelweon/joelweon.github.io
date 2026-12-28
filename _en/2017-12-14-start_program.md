---
layout:  post
title: "Auto-starting JEUS on reboot when it won't register as a service"
section: server
tags:
- jeus
- windows
---

#### Put an executable file in the Startup folder.
C:\ProgramData\Microsoft\Windows\Start Menu\Programs\StartUp

Create a `jeusStart.vbs` file.
Put the source below in it.

```vbs
Set WinScriptHost = CreateObject( "WScript.shell" )
WinScriptHost.Run Chr(34) & "C:\TmaxSoft\JEUS6.0\bin\jeus.cmd" & Chr(34), 0
Set WinScriptHost = Nothing
```
