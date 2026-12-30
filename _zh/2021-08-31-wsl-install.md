---
layout: post
title: "安装 WSL"
description: "在 Windows 上启用 WSL 2 并安装 Ubuntu 的步骤，以及查看和更改版本、关闭 WSL、使用 netstat 的方法。"
section: server
tags:
- wsl
- windows
- install
---

# 安装 WSL

### 以管理员身份运行 PowerShell
`dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart`  
`dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart`

```
部署映像服务和管理工具
版本: 10.0.19041.844

映像版本: 10.0.19042.1165

启用一个或多个功能
[==========================100.0%==========================]
操作成功完成。
```

### 下载 Linux 内核更新包
[https://docs.microsoft.com/ko-kr/windows/wsl/install-win10#step-4---download-the-linux-kernel-update-package](https://docs.microsoft.com/ko-kr/windows/wsl/install-win10#step-4---download-the-linux-kernel-update-package)

### 运行后，将 WSL 版本 2 设为默认
`wsl --set-default-version 2`

### 从 Microsoft Store 安装 Ubuntu

### 安装后重新打开 cmd 窗口查看版本，如果 VERSION 为 1，则执行以下操作

```
C:\Users\joel>wsl -l -v
  NAME            STATE           VERSION
* Ubuntu-20.04    Running         1

C:\Users\joel>wsl --set-version Ubuntu-20.04 2
正在进行转换，这可能需要几分钟时间...
有关与 WSL 2 的主要区别的信息，请访问 https://aka.ms/wsl2
```

### 确认更改后的版本
```
C:\Users\joel>wsl -l -v
  NAME            STATE           VERSION
* Ubuntu-20.04    Stopped         2
```

### 连接 Linux
```
C:\Users\joel>wsl
To run a command as administrator (user "root"), use "sudo <command>".
See "man sudo_root" for details.

joel@<your-pc>:/mnt/c/Users/joel$
```

### 关闭 WSL（在 Windows cmd 窗口中）
`wsl --shutdown`

### 在 WSL 中使用 netstat（两条命令都要执行）
`echo "alias netstat='/mnt/c/Windows/System32/NETSTAT.EXE'" >>$HOME/.profile`

`. $HOME/.profile`
