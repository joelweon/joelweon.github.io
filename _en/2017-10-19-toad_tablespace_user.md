---
layout: post
title: "Creating a Tablespace in Toad"
section: database
tags:
- toad
- tablespace
- user
- role
---
### Creating a tablespace in Toad

Database > Create > Tablespace

[![Basic Info tab when creating a tablespace in Toad](/assets/img/toad_dump1.jpg)](/assets/img/toad_dump1.jpg)
Click the Data Files tab

[![Setting the data file name and size](/assets/img/toad_dump2.jpg)](/assets/img/toad_dump2.jpg)
Click Find/Copy and select USERS  
-> In the name, change the trailing USERS to the name you want to create, and save.  
Datafile size: change to 1GB  
Auto Extend: select it, then 1GB
[![Create Tablespace screen with the data file added](/assets/img/toad_dump3.jpg)](/assets/img/toad_dump3.jpg)

***

### Creating an account and granting privileges for IMPORT
[![Create User dialog in Toad](/assets/img/toad_dump4.jpg)](/assets/img/toad_dump4.jpg)

Database > Create > USER  
Enter a user name and password  
Go to Tablespace -> set the tablespace

**Granting privileges**  
Roles -> Grant All  
System Privileges -> Grant All

#### import

Import users

Click Add, then Next >

[![Import Utility Wizard selecting the users to import](/assets/img/toad_dump5.jpg)](/assets/img/toad_dump5.jpg)
