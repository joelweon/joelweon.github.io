---
layout: post
title: "在 Excel 中计算合计并比较值"
section: etc
tags:
- excel
- non-dev
---


### 比较某一列（B3）的值与合计值（SUM(C3:E3)）
`=IF(B3=SUM(C3:E3), TRUE, FALSE)`


### 与其他工作表中的数据个数进行比较
`=IF(COUNTA(进行中!B:B)-1=C3, TRUE, FALSE)`

-> 加 -1 是因为第一行是表头，所以减去
