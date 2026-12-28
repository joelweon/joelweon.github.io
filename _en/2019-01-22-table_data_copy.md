---
layout: post
title: "Copying data from one column to another within a table"
section: database
tags:
- oracle
- data
- table
- column
---

#### Copy data from the SECR_UPD_DT column to the REG_DT column

```sql
UPDATE
(
SELECT REG_DT, SECR_UPD_DT FROM table_name B
WHERE INSI_ID = B.INSI_ID
AND MEMB_ID = B.MEMB_ID
)
SET SECR_UPD_DT = REG_DT

```