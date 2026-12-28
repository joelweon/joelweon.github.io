---
layout: post
title: "Error Caused by a Wrong Code Value"
section: backend
tags:
- ibatis
- sql
- error

---

```xml
<!-- Look up the serial number (member type) when adding -->
<select id="aseCoDAO.aseCoSeq" resultClass="String" parameterClass="aseCoVO">
	SELECT CASE WHEN #orderSeq# = '0'
				THEN SUBSTR (NVL (MAX (CD_VAL), '0000'), 0, 2) || SUBSTR (LPAD (NVL (MAX (CD_VAL) + 1, '0000'), 4, 0), 3, 2)
				WHEN #orderSeq# = '1'
				THEN SUBSTR (NVL (MAX (CD_VAL), '0100'), 0, 2) || SUBSTR (LPAD (NVL (MAX (CD_VAL) + 1, '0100'), 4, 0), 3, 2)
			END AS cdValue
	  FROM CODE_TABLE
	 WHERE INSI_ID = #insiId#
	   AND CD_DIV_CD = #divCode#
	   AND ORDER_SEQ = #orderSeq#
	   AND CD_VAL != '9999'
</select>
```

Member type serial numbers
Individual member -> 00 + 01~99
Group member -> 01 + 01~99

Some places use order_seq for sorting.
0 -> individual member
1 -> group member

issue)
For individual members the full range of codes is 0001 ~ 0099, but
an invalid value, 0100, is in there.
(I don't know why)
order_seq is 1
So an error occurs when inserting a group member.
The initial value for group members is 0100 from nvl, but when it tries to insert that value an individual member already has it.

Solution)
First, find the data that starts from 0100~ and has order_seq 0, and change it



```sql
SELECT * FROM (
SELECT '0001' AS A FROM DUAL
UNION ALL
SELECT '0002' FROM DUAL
UNION ALL
SELECT '0101' FROM DUAL
UNION ALL
SELECT '0102' FROM DUAL
)
--WHERE SUBSTR(A, 1, 2) = '00'
WHERE SUBSTR(A, 1, 2) = '01'
```
