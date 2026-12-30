---
layout:  post
title: MVIEW 수동실행
description: "오라클에서 DBMS_MVIEW.REFRESH로 MVIEW(구체화된 뷰)를 직접 새로 고치는 방법입니다."
section: database
tags:
- oracle
---

```
BEGIN
DBMS_MVIEW.REFRESH('MV_SAMPLE');
END;
```