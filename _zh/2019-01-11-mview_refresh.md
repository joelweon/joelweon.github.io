---
layout: post
title: "手动刷新 MVIEW"
section: database
tags:
- oracle
- mview
---

```
BEGIN
DBMS_MVIEW.REFRESH('MV_SAMPLE');
END;
```
