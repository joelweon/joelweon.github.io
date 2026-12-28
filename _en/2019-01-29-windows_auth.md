---
layout: post
title: "Granting permissions from the command line on Windows (icacls)"
section: tools
tags:
- windows
- command
---

`icacls "<folder name>" /grant <username>:F`

`icacls "C:\Users\<username>\Desktop" /grant Administrator:F`

Permission names to append at the end
F: full access
M: modify access
RX: read and execute access
R: read access
W: write access
D: delete access
N: no access

/deny removes the permission