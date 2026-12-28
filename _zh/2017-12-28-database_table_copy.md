---
layout:  post
title: "复制表"
section: database
tags:
- database
- table
---

### 复制表结构和数据

```sql
CREATE TABLE new_table_name
AS SELECT * FROM source_table_name
[WHERE]
```

### 只复制表结构
```sql
CREATE TABLE new_table_name
AS SELECT * FROM source_table_name WHERE 1=2
-> 让 WHERE 条件为假即可。
```

### 只复制表数据
```sql
INSERT INTO existing_table
SELECT * FROM source_table_name
[WHERE]
```

