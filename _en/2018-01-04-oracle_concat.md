---
layout:  post
title: "Combining columns in Oracle"
description: "Oracle SQL examples for joining column values from several rows into one line with LISTAGG, and padding a value with RPAD."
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
	LISTAGG(multi_row_column,' &amp; ') WITHIN GROUP(ORDER BY multi_row_column)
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
