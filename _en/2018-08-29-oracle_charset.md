---
layout: post
title: "Oracle character set"
section: database
tags:
- oracle
- characterset
---

### Check the character set

```sql
[ Check the character set ]
   SELECT name, value$
   FROM sys.props$
   WHERE name = 'NLS_CHARACTERSET';

   SELECT name, value$
   FROM sys.props$
   WHERE name = 'NLS_NCHAR_CHARACTERSET';

[ Check the language set ]
   SELECT name, value$
   FROM sys.props$
   WHERE name = 'NLS_LANGUAGE';
```

### Change the character set

```sql
[ Change the character set ]
   UPDATE sys.props$
   SET value$ = '[ character set you want (KO16KSC5601, AL32UTF8, etc.)]'
   WHERE name = 'NLS_CHARACTERSET';

   UPDATE sys.props$
   SET value$ = '[ character set you want (KO16KSC5601, AL32UTF8, etc.)]'
   WHERE name = 'NLS_NCHAR_CHARACTERSET';

[ Change the language set ]
   UPDATE sys.props$
   SET value$ = '[ character set you want (AMERICAN_AMERICA.KO16KSC5601, AMERICAN_AMERICA.AL32UTF8, etc.)]'
   WHERE name = 'NLS_LANGUAGE'';
```


> http://blog.naver.com/PostView.nhn?blogId=idtong&logNo=130062721498&redirect=Dlog&widgetTypeCall=true