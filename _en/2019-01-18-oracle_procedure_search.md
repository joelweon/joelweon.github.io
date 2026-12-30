---
layout: post
title: "Searching for a string in procedures and functions"
description: "Search the source of Oracle procedures and functions for a string by querying USER_SOURCE."
section: database
tags:
- oracle
- sql
---

```sql
SELECT *
FROM USER_SOURCE
WHERE TEXT LIKE  '%REG_DT%'
-- AND TYPE = 'PROCEDURE'
-- AND TYPE = 'FUNCTION'
ORDER BY NAME, LINE
```