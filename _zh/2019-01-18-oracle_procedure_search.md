---
layout: post
title: "在 PROCEDURE、FUNCTION 中搜索字符串"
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
