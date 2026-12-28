---
layout: post
title: "Installing and Uninstalling Oracle 10g"
section: database
tags:
- oracle
- install
- uninstall
---

## Installing Oracle 10g

Global database name -> orcl (the SID)  
ID: system  
Password: `<your-password>`

After installation completes
[![Oracle database creation complete, showing the SID](/assets/img/oracle1.jpg)](/assets/img/oracle1.jpg)


#### Uninstall steps

1. Right-click My Computer -> Manage -> Services -> stop every service whose name starts with oracle
[![Oracle services in the Windows services list](/assets/img/oracle2.png)](/assets/img/oracle2.png)

2. From the menu: Oracle - Oracle Installation Products – Universal Installer - Deinstall Products
[![Uninstall confirmation in Oracle Universal Installer](/assets/img/oracle3.png)](/assets/img/oracle3.png)

3. Clean up the registry
Start – Run – regedit
[![List of Oracle registry keys to delete](/assets/img/oracle4.png)](/assets/img/oracle4.png)

4. Delete the oracle folder on the D or C drive

5. C:\Program Files (x86) -> delete the oracle folder

6. Delete the empty oracle folder from the Start menu.

7. Check that everything was removed => go back to Services, refresh, and confirm that the 5 Oracle-related entries are gone.
