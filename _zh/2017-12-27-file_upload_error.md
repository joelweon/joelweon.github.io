---
layout:  post
title: "Chrome 添加附件时浏览器窗口关闭的错误"
section: web
tags:
- file-upload
- chrome
- error
---



这种现象可能是受 Hancom（Hangul and Computer）公司的文字处理软件 Hangul 影响而产生的。



如果安装了该程序，请尝试以下方法。

1. 打开 Windows 资源管理器，进入 C:\Program Files (x86)\Hnc 下的 Hwp80 文件夹。（或 HOffice9 文件夹）

2. 在右上角的搜索框中找到 HncShellExt64.dll 文件，将其重命名为 HncShellExt64.dll.old。

3. 重启 Chrome

> http://citynetc.tistory.com/173
