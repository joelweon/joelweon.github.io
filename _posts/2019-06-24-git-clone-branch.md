---
layout:  post
title: git branch clone 하기
description: "git clone의 -b와 --single-branch 옵션으로 저장소에서 원하는 브랜치 하나만 내려받는 방법입니다."
section: tools
tags:
- git
- command
---

```
git clone -b 브랜치명 --single-branch 저장소URL
-> git clone -b branch1 --single-branch https://github.io/joelweon/project
```