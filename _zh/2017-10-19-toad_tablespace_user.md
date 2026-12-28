---
layout: post
title: "在 Toad 中创建表空间"
section: database
tags:
- toad
- tablespace
- user
- role
---
### 在 Toad 中创建表空间

Database > Create > Tablespace

[![](/assets/img/toad_dump1.jpg)](/assets/img/toad_dump1.jpg)
点击 Data Files 选项卡

[![](/assets/img/toad_dump2.jpg)](/assets/img/toad_dump2.jpg)
点击 Find/Copy，选择 USERS  
-> 将名称末尾的 USERS 改为要创建的名称后保存。  
Datafile size: 改为 1GB  
Auto Extend: 勾选后设为 1GB
[![](/assets/img/toad_dump3.jpg)](/assets/img/toad_dump3.jpg)

***

### 创建用于 IMPORT 的账号并设置权限
[![](/assets/img/toad_dump3.jpg)](/assets/img/toad_dump3.jpg)

Database > Create > USER  
输入用户名和密码  
转到 Tablespace -> 设置表空间

**授予权限**  
Roles -> Grant All  
System Privileges -> Grant All

#### import

Import users

点击 Add 后 Next >

[![](/assets/img/toad_dump5.jpg)](/assets/img/toad_dump5.jpg)
