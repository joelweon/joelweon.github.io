---
layout: post
title: "Windows Commands (tasklist)"
section: tools
tags:
- cmd
- command
- java
- windows
---

### Create a zip (-force overwrites)
`powershell Compress-Archive <source> <destination> -force`

### unzip
`powershell expand-archive **.zip D:\deployments\FileName`

### Move
`move sourceName destinationName`

### Create a directory
`mkdir folderName`

### Delete
`rmdir /S /Q fileName` or `rmdir /S /Q folderName`

### Run Java in the background
`javaw -jar name`

### Check running javaw processes
`tasklist /svc | findstr javaw`

### Kill javaw
/IM -> image name  
/F -> force kill  
`taskkill /f /im javaw.exe`

### Run commands on one line (&)
`cd a & cd b`
