---
layout:  post
title: "Finding Oracle tables by column name"
description: "When you only know a column name in Oracle, query ALL_TAB_COLUMNS to find every table that contains that column."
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

