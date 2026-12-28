---
layout:  post
title: "DBMS_OUTPUT.PUT_LINE：SQL Developer 与 DBeaver 的区别"
section: database
tags:
- database
- dao
- oracle
- ibatis
---

### SQL_DEVELOPER

```
set serveroutput on format wrapped
EXEC PROCEDURENAME();
```
在调用查询之前写上 SET 设置，并一起执行
结果显示在脚本输出（Script Output）选项卡中。



### DBEAVER

在存储过程中只要加入  
`DBMS_OUTPUT.ENABLE;`  
就会 

显示在 Output 菜单中。

执行存储过程 : CALL PROCEDURENAME();
