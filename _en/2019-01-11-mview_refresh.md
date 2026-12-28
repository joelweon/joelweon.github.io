---
layout: post
title: "Refreshing an MVIEW manually"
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