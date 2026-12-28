---
layout: post
title: "Getting the Sheet Name in Excel"
section: etc
tags:
- excel
- non-dev
---

Uses the current sheet's name even if you duplicate the sheet

`=MID(CELL("filename", A1), FIND("]", CELL("filename", A1)) +1, 10)`
