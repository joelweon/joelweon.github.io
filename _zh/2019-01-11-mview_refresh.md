---
layout: post
title: "手动刷新 MVIEW"
description: "在 Oracle 中使用 DBMS_MVIEW.REFRESH 手动刷新物化视图（MVIEW）的方法。"
section: database
tags:
- oracle
---

```
BEGIN
DBMS_MVIEW.REFRESH('MV_SAMPLE');
END;
```
