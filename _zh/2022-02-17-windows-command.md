---
layout: post
title: "Windows 命令（tasklist）"
section: tools
tags:
- cmd
- command
- java
- windows
---

### 创建 zip（-force 表示覆盖）
`powershell Compress-Archive <源> <目标位置> -force`

### 解压 zip
`powershell expand-archive **.zip D:\deployments\FileName`

### 移动
`move 源名称 目标名称`

### 创建目录
`mkdir 文件夹名`

### 删除
`rmdir /S /Q 文件名` 或 `rmdir /S /Q 文件夹名`

### 在后台运行 Java
`javaw -jar 名称`

### 查看正在运行的 javaw
`tasklist /svc | findstr javaw`

### 结束 javaw
/IM -> 映像名称  
/F -> 强制结束  
`taskkill /f /im javaw.exe`

### 用一行执行多条命令 (&)
`cd a & cd b`
