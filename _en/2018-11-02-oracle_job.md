---
layout: post
title: "Querying Oracle jobs"
section: database
tags:
- oracle
- job
---

#### Query jobs
`SELECT * FROM USER_JOBS;`

`SELECT * FROM DBA_JOBS;`

#### Change the next run time of a job
`CALL DBMS_JOB.NEXT_DATE(JOB_NO, SYSDATE + 12/24 + 24/1440);`
```
'sysdate + 7'                          : run once a week
'sysdate + 1'                          : run once a day
'next_day(sysdate, ''TUESDAY'')' : run every Tuesday
'null'                                     : run once
'sysdate + 1/24'                      : run once an hour
'sysdate + 1/24/60'                 : run once a minute
'trunc(sysdate+1) + 2/24'     : run once at 2:00 the next day
TRUNC(SYSDATE + 1) + 3/24 + 20/1440 : 3:20 next month
```

#### Change the run interval of a job
`CALL DBMS_JOB.INTERVAL(JOB_NO, 'time');`

Time example: `CALL DBMS_JOB.INTERVAL(930, 'TRUNC(SYSDATE) + 1 + 1/24 + 40/1440');`

#### Clear BROKEN
```
BEGIN
	DBMS_JOB.BROKEN(JOB_NO, FALSE);
END;
```

#### Create a job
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

-> Explanation:
(number of the JOB to be created - not specified
, name of the procedure to run
, NEXT_DATE
, INTERVAL
)
```

#### Delete a job
```
CALL DBMS_JOB.REMOVE(JOB_NO);
```