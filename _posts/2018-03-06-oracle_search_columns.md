---
layout:  post
title: 오라클 컬럼명으로 테이블 조회
description: "오라클에서 컬럼 이름만 알 때 ALL_TAB_COLUMNS를 조회해 그 컬럼이 있는 테이블을 찾는 SQL입니다."
section: database
tags:
- oracle
- sql
---

### 

``` sql
SELECT TABLE_NAME, COLUMN_NAME
FROM ALL_TAB_COLUMNS
WHERE COLUMN_NAME LIKE ' 컬럼명'
```

