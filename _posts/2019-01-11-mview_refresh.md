---
layout:  post
title: MVIEW 수동실행
section: database
tags:
- oracle
- mview
---

```
BEGIN
DBMS_MVIEW.REFRESH('MV_JAMSINSI');
END;
```