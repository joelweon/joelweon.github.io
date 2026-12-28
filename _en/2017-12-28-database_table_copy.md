---
layout:  post
title: "Copying a table"
section: database
tags:
- database
- table
---

### Copy the table schema and data

```sql
CREATE TABLE new_table_name
AS SELECT * FROM source_table_name
[WHERE]
```

### Copy only the table schema
```sql
CREATE TABLE new_table_name
AS SELECT * FROM source_table_name WHERE 1=2
-> Just make the WHERE condition false.
```

### Copy only the table data
```sql
INSERT INTO existing_table
SELECT * FROM source_table_name
[WHERE]
```

