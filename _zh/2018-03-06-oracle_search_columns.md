---
layout:  post
title: "Oracle 按列名查询表"
description: "在 Oracle 中只知道列名时，查询 ALL_TAB_COLUMNS 找出包含该列的表的 SQL。"
section: database
tags:
- oracle
- sql
---

### 

``` sql
SELECT TABLE_NAME, COLUMN_NAME
FROM ALL_TAB_COLUMNS
WHERE COLUMN_NAME LIKE ' column_name'
```

