---
layout: post
title: "Windows 符号链接"
description: "用 Windows 的 mklink /d 命令创建文件夹符号链接，示例为连接项目的上传目录与 JEUS 部署目录。"
section: tools
tags:
- windows
- command
---

```
> mklink /d C:\project\workspace\***\src\main\webapp\***\upload C:\TmaxSoft\JEUS6.0\webhome\***_container1\***\***_war___\***\upload
```
```
> mklink /d C:\project\workspace\***\src\main\webapp\***\upload_img C:\TmaxSoft\JEUS6.0\webhome\***_container1\***\***_war___\***\upload_img
```

```
> mklink /d "C:\TmaxSoft\JEUS6.0\webhome\<hostname>_container1\***\***_war___\***\upload"  "C:/project/workspace/***/src/main/webapp/***/upload/"
```

mklink "链接" "源"
