---
layout:  post
title: "Oracle 合并列"
description: "Oracle SQL 示例：用 LISTAGG 将多行的列值合并为一行，并用 RPAD 补足位数。"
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
