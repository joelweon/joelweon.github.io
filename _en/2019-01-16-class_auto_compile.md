---
layout: post
title: "Auto-compiling class files without restarting the server"
section: server
tags:
- sql
- sqldeveloper
---

### Download the springloaded jar
`https://mvnrepository.com/artifact/org.springframework/springloaded`
I downloaded it from the official Maven site.


### Set VM arguments in the server settings

`-javaagent:C:\project\workspace\**\src\main\webapp\WEB-INF\lib\springloaded-1.2.6.RELEASE.jar -noverify`

Set the path of the downloaded lib on the server.
