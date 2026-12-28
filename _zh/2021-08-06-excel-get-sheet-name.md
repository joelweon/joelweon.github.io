---
layout: post
title: "在 Excel 中获取工作表名称"
section: etc
tags:
- excel
- non-dev
---

即使复制工作表，也会应用当前工作表的名称

`=MID(CELL("filename", A1), FIND("]", CELL("filename", A1)) +1, 10)`
