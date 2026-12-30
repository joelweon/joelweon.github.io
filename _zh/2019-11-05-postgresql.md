---
layout: post
title: "PostgreSQL 命令与查询"
description: "PostgreSQL 常用操作：psql 连接、查看表、检查数据库锁、重置序列，以及添加和删除 enum 值。"
section: database
tags:
- postgresql
---

su - postgres

psql --port port -d db_name

或者 

sudo -u postgres -i psql -p port -d db_name

#### 查看表
\d

#### 执行查询
\g

### 查看 DB Lock
```sql
select *
from pg_catalog.pg_stat_activity
where wait_event_type = 'Lock'
order by query

select locktype, relation, "mode", transactionid, pid, "granted" from pg_locks

select * from pg_locks l
join pg_stat_activity s
on l.pid = s.pid
```

### 重置 Sequence
ALTER SEQUENCE sequence_name RESTART WITH 1

### 添加 DB_enum_type
ALTER type en_sub_type ADD value IF NOT EXISTS 'UPLOAD_FILE';

### 删除 DB_enum_type
delete from pg_enum
where enumlabel = 'UPLOAD_FILE'

DELETE FROM pg_enum
WHERE enumlabel = 'UPLOAD_FILE'
  AND enumtypid = (SELECT oid FROM pg_type WHERE typname = 'en_task_type');


### json_array
SELECT json_array_elements(i_filter::json)
