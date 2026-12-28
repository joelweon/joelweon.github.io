---
layout:  post
title: "Oracle ASCII CHR"
section: database
tags:
- database
- oracle
---

- 双引号
```sql
SELECT CHR(34)
FROM DUAL;
```

- 单引号
```sql
SELECT CHR(39)
FROM DUAL;
```

SELECT CHR(34) FROM DUAL; --  '||CHR(34)||'   -> "
SELECT CHR(39) FROM DUAL; --  '||CHR(39)||'   -> '

‘ 
-> grave（与撇号不同）
’  “  ”
