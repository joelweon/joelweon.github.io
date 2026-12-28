---
layout:  post
title: 윈도우 심볼릭 링크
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
> mklink /d "C:\TmaxSoft\JEUS6.0\webhome\DESKTOP-EXAMPLE_container1\***\***_war___\***\upload"  "C:/project/workspace/***/src/main/webapp/***/upload/"
```

mklink "링크" "원본"

