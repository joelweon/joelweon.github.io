---
layout:  post
title: PROCEDURE, FUNCTION 문자열 검색
description: "오라클 프로시저와 함수 소스에서 특정 문자열이 쓰인 곳을 USER_SOURCE로 찾는 SQL입니다."
section: database
tags:
- oracle
- sql
---

```sql
SELECT *
FROM USER_SOURCE
WHERE TEXT LIKE  '%REG_DT%'
-- AND TYPE = 'PROCEDURE'
-- AND TYPE = 'FUNCTION'
ORDER BY NAME, LINE
```