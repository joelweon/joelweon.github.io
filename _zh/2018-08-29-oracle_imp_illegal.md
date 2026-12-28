---
layout: post
title: "Oracle IMP 错误（illegal lob length marker 65535）"
section: database
tags:
- oracle
- dump
- error
---

### IMP 错误
使用 `imp` 命令时出现了错误。

```cmd
. . 正在导入表                      "TABLE01"
 illegal lob length marker 65535
 bytesread = 00000000000
 TABLE = TABLE01
``

`imp userid=<username>/<your-password> file='D:\dmpfile.dmp' fromuser=<username> touser=<username> tablespaces ='<tablespace name>' tables=<table> commit=y `
