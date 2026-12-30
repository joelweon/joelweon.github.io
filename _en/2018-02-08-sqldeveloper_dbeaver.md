---
layout:  post
title: "DBMS_OUTPUT.PUT_LINE: SQL Developer vs. DBeaver"
description: "How to see DBMS_OUTPUT.PUT_LINE output in SQL Developer and in DBeaver: the setting each tool needs and where the result appears."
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
Put the SET setting before the query call and run them together
The output appears in the Script Output tab.



### DBEAVER

In the procedure, just add  
`DBMS_OUTPUT.ENABLE;`  
and 

the output appears in the Output menu.

Running the procedure : CALL PROCEDURENAME();
