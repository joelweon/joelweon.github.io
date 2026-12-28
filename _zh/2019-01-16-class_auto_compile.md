---
layout: post
title: "无需重启服务器自动编译 class 文件"
section: server
tags:
- sql
- sqldeveloper
---

### 下载 springloaded jar
`https://mvnrepository.com/artifact/org.springframework/springloaded`
我是从 Maven 官网下载的。


### 在服务器设置中配置 VM arguments

`-javaagent:C:\project\workspace\**\src\main\webapp\WEB-INF\lib\springloaded-1.2.6.RELEASE.jar -noverify`

把下载的 lib 路径配置到服务器设置中。
