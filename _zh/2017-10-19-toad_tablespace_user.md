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

[![Toad 创建表空间的 Basic Info 选项卡](/assets/img/toad_dump1.jpg)](/assets/img/toad_dump1.jpg)
点击 Data Files 选项卡

[![设置数据文件名称和大小](/assets/img/toad_dump2.jpg)](/assets/img/toad_dump2.jpg)
点击 Find/Copy，选择 USERS  
-> 将名称末尾的 USERS 改为要创建的名称后保存。  
Datafile size: 改为 1GB  
Auto Extend: 勾选后设为 1GB
[![已添加数据文件的创建表空间界面](/assets/img/toad_dump3.jpg)](/assets/img/toad_dump3.jpg)

***

### 创建用于 IMPORT 的账号并设置权限
[![Toad 的创建用户窗口](/assets/img/toad_dump4.jpg)](/assets/img/toad_dump4.jpg)

Database > Create > USER  
输入用户名和密码  
转到 Tablespace -> 设置表空间

**授予权限**  
Roles -> Grant All  
System Privileges -> Grant All

#### import

Import users

点击 Add 后 Next >

[![选择要导入用户的 Import Utility Wizard](/assets/img/toad_dump5.jpg)](/assets/img/toad_dump5.jpg)
