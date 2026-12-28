---
layout:  post
title: "解除 Oracle USER 锁定"
section: database
tags:
- oracle
- imp
---

```
account is locked
```

### 确认 USER 状态
```
SELECT * FROM DBA_USERS;
```

### DBA_DATA_FILES 表空间文件列表
```
ALTER USER username ACCOUNT UNLOCK;
```

### 如果账号已 EXPIRED，重新设置密码
```
ALTER USER scott IDENTIFIED BY <your-password>;
```
