---
layout: post
title: "Scheduling an automatic shutdown on Windows"
section: tools
tags:
- windows
- shutdown
- command
---

### Shut down in 1 hour
`shutdown -s -t 3600`


### Cancel the scheduled shutdown
`shutdown -a`

---
If the PC restarts repeatedly, as with Windows updates, and you need it to shut down afterwards, do the following

### 1. Create a file that runs the bat file (startCmd.vbs)
```shell
Set WinScriptHost = CreateObject( "WScript.shell" )
WinScriptHost.Run Chr(34) & "c:\USERS\%USERNAME%\Desktop\shutdown.cmd" & Chr(34), 0
Set WinScriptHost = Nothing
```

### 2. Put the script in the startup folder below.
`C:\ProgramData\Microsoft\Windows\Start Menu\Programs\StartUp`

### 3. Create shutdown.cmd on the desktop
`shutdown -s -t 3600`
