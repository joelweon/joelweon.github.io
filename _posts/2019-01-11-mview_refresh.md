---
layout:  post
title: MVIEW 수동실행
section: database
tags:
- oracle
---

```
BEGIN
DBMS_MVIEW.REFRESH('MV_SAMPLE');
END;
```