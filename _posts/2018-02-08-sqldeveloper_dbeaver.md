---
layout:  post
title: DBMS_OUTPUT.PUT_LINE 차이점
description: "DBMS_OUTPUT.PUT_LINE 출력을 SQL Developer와 DBeaver에서 보는 방법의 차이. 도구마다 필요한 설정과 결과가 나오는 위치를 비교했습니다."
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
쿼리호출전 앞에 SET설정을 명시하고 같이 실행
스크립트 출력 탭에 나옴.



### DBEAVER

프로시저 상에서  
`DBMS_OUTPUT.ENABLE;`  
만 넣으면 

메뉴 Output에 나옴.

프로시저 실행 : CALL PROCEDURENAME();