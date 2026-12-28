---
layout:  post
title: "Finding Oracle tables by column name"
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

