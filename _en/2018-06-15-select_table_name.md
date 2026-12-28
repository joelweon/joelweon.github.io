---
layout:  post
title: "Looking up table and column names in Oracle"
section: database
tags:
- oracle
- sql
---

#### View table names
```SQL
SELECT *
FROM ALL_TAB_COMMENTS
WHERE TABLE_NAME = 'table_name';
```


#### View column names
```SQL
SELECT *
FROM ALL_COL_COMMENTS
WHERE TABLE_NAME = 'table_name';
```

#### View a table's column information
```SQL
SELECT *
FROM ALL_TAB_COLUMNS
WHERE TABLE_NAME = 'table_name';
```
