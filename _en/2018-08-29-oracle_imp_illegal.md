---
layout: post
title: "Oracle IMP error (illegal lob length marker 65535)"
section: database
tags:
- oracle
- dump
- error
---

### IMP error
I got an error when running the `imp` command.

```cmd
. . importing table                      "TABLE01"
 illegal lob length marker 65535
 bytesread = 00000000000
 TABLE = TABLE01
``

`imp userid=<username>/<your-password> file='D:\dmpfile.dmp' fromuser=<username> touser=<username> tablespaces ='<tablespace name>' tables=<table> commit=y `