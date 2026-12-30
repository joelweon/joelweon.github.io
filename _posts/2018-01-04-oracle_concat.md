---
layout:  post
title: 오라클 컬럽합치기
description: "오라클에서 여러 행의 컬럼 값을 LISTAGG로 한 줄에 합치고, RPAD로 빈자리를 채우는 SQL 예시입니다."
section: database
tags:
- oracle
- sql
---

```sql
SELECT
	RPAD(SUBSTR(column),1,4),7,'0')
FROM DUAL;
```

```sql
SELECT
	LISTAGG(여러열컬럼명,' &amp; ') WITHIN GROUP(ORDER BY 여러열컬럼명)
FROM DUAL;
```

```sql
(SELECT LISTAGG(CODE_NM,'/ ') WITHIN GROUP(ORDER BY CODE_NM)
FROM (SELECT CODE_NM
    FROM vo vo
    INNER JOIN LETTCCMMNDETAILCODE DCODE
        ON vo.INSTT_ID = #insttId#
        AND DCODE.CODE_ID = '001'
        AND vo.PCKAGE_CODE = DCODE.CODE
    GROUP BY
        CODE_NM))                                                             AS pckageCodeAll
```