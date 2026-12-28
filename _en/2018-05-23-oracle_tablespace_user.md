---
layout:  post
title: "Oracle tablespaces, users, login and language: viewing and creating"
section: database
tags:
- oracle
- tablespace
- user
- lang
---

### Log in as administrator
```sql
sqlplus "/as sysdba"
```


### DBA_TABLESPACES: list of tablespaces
```sql
SELECT TABLESPACE_NAME, STATUS, CONTENTS
FROM DBA_TABLESPACES;
```

### DBA_DATA_FILES: list of tablespace files
```sql
SELECT FILE_NAME, BYTES, STATUS FROM DBA_DATA_FILES;
```



### DBA_FREE_SPACE: free space in tablespaces
```sql
SELECT TABLESPACE_NAME, BYTES, BLOCKS FROM DBA_FREE_SPACE;
```


### Create a tablespace with autoextend
```sql
CREATE TABLESPACE tablespace_name
DATAFILE '/usr/oracle/app/oradata/orcl/data/FILENAME1.DBF'
SIZE 100M
AUTOEXTEND ON NEXT 10M MAXSIZE UNLIMITED;
```

Even with UNLIMITED declared, in my case it holds about 32GB.  
So you need to extend the tablespace further, as below.

> At around 32GB, an error occurs.
ORA-01653: unable to extend table user.table by 8192 in tablespace FILENAME1


### Extend a tablespace further
```sql
ALTER TABLESPACE FILENAME1(existing tablespace name)
ADD DATAFILE '/usr/oracle/app/oradata/orcl/data/FILENAME2.DBF'
SIZE 200M
AUTOEXTEND ON NEXT 10M MAXSIZE UNLIMITED;
```

### Change the tablespace
```sql
ALTER USER username DEFAULT TABLESPACE tablespace_name;
```

### Drop a tablespace
```sql
DROP TABLESPACE tablespace_name
INCLUDING CONTENTS AND DATAFILES
CASCADE CONSTRAINTS;
```

### Create a user
```sql
CREATE USER username
IDENTIFIED BY <your-password>
DEFAULT TABLESPACE tablespace_name;
```

### Change a user's password
```sql
ALTER USER username IDENTIFIED BY <your-password>
```

### Grant all privileges
```sql
GRANT CONNECT, DBA, RESOURCE TO username;
```

### Drop a user
```sql
DROP USER username
```

### View the language
```sql
select * from v$nls_parameters;
```
