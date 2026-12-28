---
layout: post
title: "查询 Oracle 作业（job）"
section: database
tags:
- oracle
- job
---

#### 查询 JOB
`SELECT * FROM USER_JOBS;`

`SELECT * FROM DBA_JOBS;`

#### 修改 JOB 的下次执行时间
`CALL DBMS_JOB.NEXT_DATE(JOB_NO, SYSDATE + 12/24 + 24/1440);`
```
'sysdate + 7'                          : 每周执行 1 次
'sysdate + 1'                          : 每天执行 1 次
'next_day(sysdate, ''TUESDAY'')' : 每周二执行
'null'                                     : 执行 1 次
'sysdate + 1/24'                      : 每小时执行 1 次
'sysdate + 1/24/60'                 : 每分钟执行 1 次
'trunc(sysdate+1) + 2/24'     : 次日 2 点执行 1 次
TRUNC(SYSDATE + 1) + 3/24 + 20/1440 : 下个月 3 点 20 分
```

#### 修改 JOB 的执行周期
`CALL DBMS_JOB.INTERVAL(JOB_NO, '时间');`

时间示例：`CALL DBMS_JOB.INTERVAL(930, 'TRUNC(SYSDATE) + 1 + 1/24 + 40/1440');`

#### 解除 BROKEN
```
BEGIN
	DBMS_JOB.BROKEN(JOB_NO, FALSE);
END;
```

#### 创建 JOB
```
SELECT * FROM USER_JOBS;

DECLARE
  X NUMBER;
BEGIN
  DBMS_JOB.SUBMIT
    (X
     ,'REFRESH_SAMPLE_PROCEDURE;'
     ,TRUNC(SYSDATE) + 1 + 4/24 + 30/1440
     ,'TRUNC(SYSDATE) + 1 + 4/24 + 30/1440'
     ,TRUE
    );
  SYS.DBMS_OUTPUT.PUT_LINE('Job Number is: ' || to_char(x)); 
END;

-> 说明:
(要创建的 JOB 编号 - 不指定
, 要执行的存储过程名
, NEXT_DATE
, INTERVAL
)
```

#### 删除 JOB
```
CALL DBMS_JOB.REMOVE(JOB_NO);
```
