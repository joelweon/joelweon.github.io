---
layout:  post
title: "DBMS_OUTPUT.PUT_LINE：SQL Developer 与 DBeaver 的区别"
description: "对比在 SQL Developer 与 DBeaver 中查看 DBMS_OUTPUT.PUT_LINE 输出的方法：各自所需的设置和结果显示位置。"
section: database
tags:
- oracle
- sqldeveloper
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
