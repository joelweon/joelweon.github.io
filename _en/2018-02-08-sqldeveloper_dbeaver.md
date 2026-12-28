---
layout:  post
title: "DBMS_OUTPUT.PUT_LINE: SQL Developer vs. DBeaver"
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
Put the SET setting before the query call and run them together
The output appears in the Script Output tab.



### DBEAVER

In the procedure, just add  
`DBMS_OUTPUT.ENABLE;`  
and 

the output appears in the Output menu.

Running the procedure : CALL PROCEDURENAME();
