---
layout:  post
title: "触发器约束条件错误"
section: database
tags:
- database
- oracle
- unique
---

### SQL_DEVELOPER

``` JAVA
错误
SQL Error [1] [23000]: ORA-00001: unique constraint (USER.TABLE_HISTORY_PK) violated
ORA-06512: at "USER.TRG_TABLE_HISTORY", line 66
ORA-04088: error during execution of trigger 'USER.TRG_TABLE_HISTORY'
```

错误 1) 不能插入 null。
`SELECT MAX(D612_SUBM_VERSION) + 1`
->
`SELECT NVL(MAX(D612_SUBM_VERSION),0)  + 1`
MAX 值为 null 时会发生错误。（用 NVL 处理）

错误 2) 约束条件

- 使用 dbms output 来确认错误。
```
DBMS_OUTPUT.ENABLE;
DBMS_OUTPUT.PUT_LINE(:OLD.M549_INSI_ID);
```

```sql
-- 插入历史表中没有的信息
 ...
 SELECT COUNT(*) INTO CNT
 FROM TABLE_HISTORY
 WHERE ID = :NEW.ID;
 IF CNT < 1
 INSERT INTO TABLE_HISTORY
VALUES(
:OLD.ID                  ,
 ...
 
```

如果要新插入的值在 HISTORY 表中不存在，就先 INSERT 它（原始数据），再 INSERT 修改后的数据。  
原因是这是历史表，如果直接 INSERT，就无法知道相对于原有数据有哪些变更，所以先把原有数据插入一次。
发生错误的原因是：我想把会员 A 的数据转移到 B，而在条件中用 B（NEW_ID）查到的 CNT 当然是 0，所以会执行 INSERT。
但是要把 OLD（会员 A 的数据）值放入 HISTORY 时，数据已经存在，因此报了约束条件错误。

=> 解决方案

再加一个条件，改成只有 NEW 值为 0 且 OLD 值也为 0 时才走那个条件分支。


