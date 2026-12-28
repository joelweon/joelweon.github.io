---
layout: post
title: "Uninstalling Oracle 11g"
section: database
tags:
- oracle
- delete
- 11g
---

### 1. Uninstall using the batch file

`C:\app_new\product\11.2.0\dbhome_1\deinstall`  
Run deinstall.bat.  
Press Enter through everything, and when ASM | FS appears, type FS in upper case.

### 2. Delete the services

Run `rededit` from the command prompt.
-> Delete everything that starts with oracle

### 3. Check that the services were deleted

Run [Windows Search - Services].  
Check that the services starting with oracle were deleted properly.  
If they were not, delete them from the console.

Run cmd as administrator.  
`sc delete <service name>`

#### Deletion error
```cmd
C:\WINDOWS\system32>sc delete "oracle orcl vss writer service"
[SC] OpenService FAILED 1060:

The specified service does not exist as an installed service.
```

-> If you get this error, the name is different, so check the name first and then delete it.

```cmd
C:\WINDOWS\system32>sc getkeyname "oracle orcl vss writer service"
[SC] GetServiceKeyName SUCCESS
Name = OracleVssWriterORCL

C:\WINDOWS\system32>sc delete OracleVssWriterORCL
[SC] DeleteService SUCCESS
```