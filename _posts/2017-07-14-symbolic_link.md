---
layout:  post
title: 윈도우 심볼릭 링크
description: "윈도우 mklink /d 명령으로 폴더 심볼릭 링크를 만드는 방법. JEUS 배포 폴더와 프로젝트의 업로드 폴더를 연결한 예시입니다."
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

