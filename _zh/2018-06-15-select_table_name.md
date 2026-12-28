---
layout:  post
title: "Oracle 查询表名、列名"
section: database
tags:
- oracle
- sql
---

#### 查看表名
```SQL
SELECT *
FROM ALL_TAB_COMMENTS
WHERE TABLE_NAME = 'table_name';
```


#### 查看列名
```SQL
SELECT *
FROM ALL_COL_COMMENTS
WHERE TABLE_NAME = 'table_name';
```

#### 查看表的列信息
```SQL
SELECT *
FROM ALL_TAB_COLUMNS
WHERE TABLE_NAME = 'table_name';
```
