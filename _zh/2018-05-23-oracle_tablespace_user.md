---
layout:  post
title: "Oracle tablespace、user、login、lang 的查询与创建"
section: database
tags:
- oracle
- tablespace
- user
- lang
---

### 管理员登录
```sql
sqlplus "/as sysdba"
```


### DBA_TABLESPACES 表空间列表
```sql
SELECT TABLESPACE_NAME, STATUS, CONTENTS
FROM DBA_TABLESPACES;
```

### DBA_DATA_FILES 表空间文件列表
```sql
SELECT FILE_NAME, BYTES, STATUS FROM DBA_DATA_FILES;
```



### DBA_FREE_SPACE 表空间剩余空间
```sql
SELECT TABLESPACE_NAME, BYTES, BLOCKS FROM DBA_FREE_SPACE;
```


### 创建表空间并自动扩展
```sql
CREATE TABLESPACE tablespace_name
DATAFILE '/usr/oracle/app/oradata/orcl/data/FILENAME1.DBF'
SIZE 100M
AUTOEXTEND ON NEXT 10M MAXSIZE UNLIMITED;
```

即使声明了 UNLIMITED，在我这里也只能存 32GB 左右。  
所以需要像下面这样追加扩展表空间。

> 达到 32GB 左右时会发生错误。
ORA-01653: 表 user.table 无法通过 8192 (在表空间 FILENAME1 中) 扩展


### 追加扩展表空间
```sql
ALTER TABLESPACE FILENAME1(原有表空间名)
ADD DATAFILE '/usr/oracle/app/oradata/orcl/data/FILENAME2.DBF'
SIZE 200M
AUTOEXTEND ON NEXT 10M MAXSIZE UNLIMITED;
```

### 更改表空间
```sql
ALTER USER username DEFAULT TABLESPACE tablespace_name;
```

### 删除表空间
```sql
DROP TABLESPACE tablespace_name
INCLUDING CONTENTS AND DATAFILES
CASCADE CONSTRAINTS;
```

### 创建用户
```sql
CREATE USER username
IDENTIFIED BY <your-password>
DEFAULT TABLESPACE tablespace_name;
```

### 修改用户密码
```sql
ALTER USER username IDENTIFIED BY <your-password>
```

### 授予所有权限
```sql
GRANT CONNECT, DBA, RESOURCE TO username;
```

### 删除用户
```sql
DROP USER username
```

### 查看语言
```sql
select * from v$nls_parameters;
```
