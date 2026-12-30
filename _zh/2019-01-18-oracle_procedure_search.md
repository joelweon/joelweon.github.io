---
layout: post
title: "在 PROCEDURE、FUNCTION 中搜索字符串"
description: "通过查询 USER_SOURCE，在 Oracle 存储过程和函数的源码中查找指定字符串的 SQL。"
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
