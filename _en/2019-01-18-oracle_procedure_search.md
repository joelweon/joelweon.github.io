---
layout: post
title: "Searching for a string in procedures and functions"
section: database
tags:
- oracle
- procedure
- function
---

```sql
SELECT *
FROM USER_SOURCE
WHERE TEXT LIKE  '%REG_DT%'
-- AND TYPE = 'PROCEDURE'
-- AND TYPE = 'FUNCTION'
ORDER BY NAME, LINE
```