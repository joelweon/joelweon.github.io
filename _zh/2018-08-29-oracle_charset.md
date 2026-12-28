---
layout: post
title: "Oracle 字符集（characterset）"
section: database
tags:
- oracle
- characterset
---

### 查看字符集

```sql
[ 查看字符集 ]
   SELECT name, value$
   FROM sys.props$
   WHERE name = 'NLS_CHARACTERSET';

   SELECT name, value$
   FROM sys.props$
   WHERE name = 'NLS_NCHAR_CHARACTERSET';

[ 查看语言集 ]
   SELECT name, value$
   FROM sys.props$
   WHERE name = 'NLS_LANGUAGE';
```

### 修改字符集

```sql
[ 修改字符集 ]
   UPDATE sys.props$
   SET value$ = '[ 想要改成的字符集（KO16KSC5601、AL32UTF8 等）]'
   WHERE name = 'NLS_CHARACTERSET';

   UPDATE sys.props$
   SET value$ = '[ 想要改成的字符集（KO16KSC5601、AL32UTF8 等）]'
   WHERE name = 'NLS_NCHAR_CHARACTERSET';

[ 修改语言集 ]
   UPDATE sys.props$
   SET value$ = '[ 想要改成的字符集（AMERICAN_AMERICA.KO16KSC5601、AMERICAN_AMERICA.AL32UTF8 等）]'
   WHERE name = 'NLS_LANGUAGE'';
```


> http://blog.naver.com/PostView.nhn?blogId=idtong&logNo=130062721498&redirect=Dlog&widgetTypeCall=true
