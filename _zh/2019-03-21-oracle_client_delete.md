---
layout: post
title: "卸载 Oracle 客户端"
section: database
tags:
- oracle
- client
- delete
---

### 通过表查询索引

https://www.oracle.com/technetwork/database/enterprise-edition/downloads/112010-win64soft-094461.html

1. 下载对应的 De-install 文件
Oracle De-install Utility (11.2.0.1.0) for Microsoft Windows (x64)

2.  以管理员身份运行 CMD，进入 deinstall.bat 所在的文件夹。

3.  声明 Oracle 路径
set ORACLE_HOME = C:\app\account_name\product\11.2.0\client_1

4.  执行卸载命令
deinstall -home C:\app\account_name\product\11.2.0\client_1

5.  选择 Y，继续 deinstall 流程

6.  删除 Oracle 文件夹

7.  在注册表中删除所有与 oracle 相关的配置值
