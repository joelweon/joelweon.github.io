---
layout:  post
title: "Unique constraint error in a trigger"
section: database
tags:
- database
- oracle
- unique
---

### SQL_DEVELOPER

``` JAVA
Error
SQL Error [1] [23000]: ORA-00001: unique constraint (USER.TABLE_HISTORY_PK) violated
ORA-06512: at "USER.TRG_TABLE_HISTORY", line 66
ORA-04088: error during execution of trigger 'USER.TRG_TABLE_HISTORY'
```

Error 1) Null cannot be inserted.
`SELECT MAX(D612_SUBM_VERSION) + 1`
->
`SELECT NVL(MAX(D612_SUBM_VERSION),0)  + 1`
An error occurs if the MAX value is null. (handle with NVL)

Error 2) Constraint

- Use dbms output to check the error.
```
DBMS_OUTPUT.ENABLE;
DBMS_OUTPUT.PUT_LINE(:OLD.M549_INSI_ID);
```

```sql
-- Insert information that is not in the history table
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

If the value about to be inserted is not in the HISTORY table, INSERT that first (the original data), then INSERT the changed data.  
The reason is that this is a history table: if you INSERT straight away, you can't tell what changed from the existing data, so the existing data is inserted once first.
The error occurred because I was moving member A's data to B, and in the condition CNT for B (NEW_ID) is naturally 0, so it does the INSERT.
But when it tried to put the OLD value (member A's data) into HISTORY, the data was already there, so the constraint error was raised.

=> Solution

Add one more condition, so that this branch is taken only when the count is 0 for the NEW value and also 0 for the OLD value.


