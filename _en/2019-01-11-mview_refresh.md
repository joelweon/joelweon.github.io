---
layout: post
title: "Refreshing an MVIEW manually"
description: "How to refresh an Oracle materialized view (MVIEW) by hand with DBMS_MVIEW.REFRESH."
section: database
tags:
- oracle
---

```
BEGIN
DBMS_MVIEW.REFRESH('MV_SAMPLE');
END;
```