---
layout: post
title: "Symbolic Links on Windows"
description: "How to create a directory symbolic link on Windows with mklink /d, using upload folders shared between a project and a JEUS deployment."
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

mklink "link" "target"
