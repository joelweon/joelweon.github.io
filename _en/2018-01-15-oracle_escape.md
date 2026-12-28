---
layout:  post
title: "Oracle ASCII CHR"
section: database
tags:
- database
- oracle
---

- Double quote
```sql
SELECT CHR(34)
FROM DUAL;
```

- Single quote
```sql
SELECT CHR(39)
FROM DUAL;
```

SELECT CHR(34) FROM DUAL; --  '||CHR(34)||'   -> "
SELECT CHR(39) FROM DUAL; --  '||CHR(39)||'   -> '

‘ 
-> grave (not the same as an apostrophe)
’  “  ”
