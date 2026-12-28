---
layout: post
title: "代码值错误"
section: backend
tags:
- ibatis
- sql
- error

---

```xml
<!-- 新增时查询序列号（会员类型） -->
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

会员类型序列号
个人会员 -> 00 + 01~99
团体会员 -> 01 + 01~99

部分地方使用 order_seq 进行排序。
0 -> 个人会员
1 -> 团体会员

issue)
个人会员的全部代码是 0001 ~ 0099，
但其中混入了 0100 这个错误的值。
（原因不明）
order_seq 是 1
因此在 insert 团体会员时发生错误。
团体会员通过 nvl 得到的初始值是 0100，要插入该值时，却已经被个人会员占用了。

解决)
先找出从 0100~ 开始且 order_seq 为 0 的数据，进行修改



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
