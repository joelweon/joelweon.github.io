---
layout:  post
title: "Oracle 按列名查询表"
section: database
tags:
- database
- oracle
- columns
---

### 

``` sql
SELECT TABLE_NAME, COLUMN_NAME
FROM ALL_TAB_COLUMNS
WHERE COLUMN_NAME LIKE ' column_name'
```

