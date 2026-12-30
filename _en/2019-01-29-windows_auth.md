---
layout: post
title: "Granting permissions from the command line on Windows (icacls)"
description: "Grant folder permissions on Windows with the icacls command, and what the permission letters F, M, RX, R, W and D mean."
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