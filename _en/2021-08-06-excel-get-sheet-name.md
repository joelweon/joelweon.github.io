---
layout: post
title: "Getting the Sheet Name in Excel"
section: etc
tags:
- excel
---

Uses the current sheet's name even if you duplicate the sheet

`=MID(CELL("filename", A1), FIND("]", CELL("filename", A1)) +1, 10)`
