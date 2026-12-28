---
layout: post
title: "Uninstalling the Oracle client"
section: database
tags:
- oracle
- client
- delete
---

### Look up indexes by table

https://www.oracle.com/technetwork/database/enterprise-edition/downloads/112010-win64soft-094461.html

1. Download the matching De-install file
Oracle De-install Utility (11.2.0.1.0) for Microsoft Windows (x64)

2.  Run CMD as administrator and go to the folder where deinstall.bat is located.

3.  Declare the Oracle path
set ORACLE_HOME = C:\app\account_name\product\11.2.0\client_1

4.  Run the uninstall command
deinstall -home C:\app\account_name\product\11.2.0\client_1

5.  Select Y to proceed with the deinstall process

6.  Delete the Oracle folder

7.  Delete all oracle-related settings from the registry

