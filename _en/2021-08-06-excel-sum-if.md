---
layout: post
title: "Calculating a Sum and Comparing Values in Excel"
section: etc
tags:
- excel
- non-dev
---


### Compare the value in one column (B3) with a sum (SUM(C3:E3))
`=IF(B3=SUM(C3:E3), TRUE, FALSE)`


### Compare with the number of data rows in another sheet
`=IF(COUNTA(InProgress!B:B)-1=C3, TRUE, FALSE)`

-> The -1 is there to exclude the first row, which is a header
