---
layout: post
title: "Installing WSL"
description: "Turn on WSL 2 on Windows and install Ubuntu, then check or change the WSL version, shut it down, and use netstat inside it."
section: server
tags:
- wsl
- windows
- install
---

# install WSL

### Run PowerShell as administrator
`dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart`  
`dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart`

```
Deployment Image Servicing and Management tool
Version: 10.0.19041.844

Image Version: 10.0.19042.1165

Enabling feature(s)
[==========================100.0%==========================]
The operation completed successfully.
```

### Download the Linux kernel update package
[https://docs.microsoft.com/ko-kr/windows/wsl/install-win10#step-4---download-the-linux-kernel-update-package](https://docs.microsoft.com/ko-kr/windows/wsl/install-win10#step-4---download-the-linux-kernel-update-package)

### After running it, set WSL version 2 as the default
`wsl --set-default-version 2`

### Install Ubuntu from the Microsoft Store

### After installing, reopen the cmd window and check the version. If VERSION is 1, do the following

```
C:\Users\joel>wsl -l -v
  NAME            STATE           VERSION
* Ubuntu-20.04    Running         1

C:\Users\joel>wsl --set-version Ubuntu-20.04 2
Conversion in progress, this may take a few minutes...
For information on key differences with WSL 2 please visit https://aka.ms/wsl2
```

### Check the changed version
```
C:\Users\joel>wsl -l -v
  NAME            STATE           VERSION
* Ubuntu-20.04    Stopped         2
```

### Connect to Linux
```
C:\Users\joel>wsl
To run a command as administrator (user "root"), use "sudo <command>".
See "man sudo_root" for details.

joel@<your-pc>:/mnt/c/Users/joel$
```

### Shut down WSL (from a Windows cmd window)
`wsl --shutdown`

### Use netstat in WSL (run both commands)
`echo "alias netstat='/mnt/c/Windows/System32/NETSTAT.EXE'" >>$HOME/.profile`

`. $HOME/.profile`
