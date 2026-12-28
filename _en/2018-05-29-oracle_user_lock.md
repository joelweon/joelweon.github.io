---
layout:  post
title: "Unlocking an Oracle user"
section: database
tags:
- oracle
- imp
---

```
account is locked
```

### Check the USER status
```
SELECT * FROM DBA_USERS;
```

### DBA_DATA_FILES: list of tablespace files
```
ALTER USER username ACCOUNT UNLOCK;
```

### If the account is EXPIRED, reset the password
```
ALTER USER scott IDENTIFIED BY <your-password>;
```
