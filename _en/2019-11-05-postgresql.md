---
layout: post
title: "PostgreSQL commands and queries"
description: "PostgreSQL notes: connect with psql, list tables, check database locks, reset a sequence, and add or delete enum values."
section: database
tags:
- postgresql
---

su - postgres

psql --port port -d db_name

or 

sudo -u postgres -i psql -p port -d db_name

#### View tables
\d

#### Run a query
\g

### Check DB locks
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

### Reset a sequence
ALTER SEQUENCE sequence_name RESTART WITH 1

### Add to DB_enum_type
ALTER type en_sub_type ADD value IF NOT EXISTS 'UPLOAD_FILE';

### Delete from DB_enum_type
delete from pg_enum
where enumlabel = 'UPLOAD_FILE'

DELETE FROM pg_enum
WHERE enumlabel = 'UPLOAD_FILE'
  AND enumtypid = (SELECT oid FROM pg_type WHERE typname = 'en_task_type');


### json_array
SELECT json_array_elements(i_filter::json)