---
layout: post
title: "将同一张表中的数据复制到另一列"
section: database
tags:
- oracle
- data
- table
- column
---

#### 将 SECR_UPD_DT 列的数据复制到 REG_DT 列

```sql
UPDATE
(
SELECT REG_DT, SECR_UPD_DT FROM table_name B
WHERE INSI_ID = B.INSI_ID
AND MEMB_ID = B.MEMB_ID
)
SET SECR_UPD_DT = REG_DT

```
