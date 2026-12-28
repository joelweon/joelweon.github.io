---
layout: post
title: "创建 eGovFrame 测试项目"
section: backend
tags:
- egov
- project
---

**1. 创建项目 - New eGovFrame Web Project**

[![新建 eGovFrame Web 项目窗口](/assets/img/test_project1.jpg)](/assets/img/test_project1.jpg)

Next->

[![勾选生成示例源码](/assets/img/test_project2.jpg)](/assets/img/test_project2.jpg)
勾选（v）Generate 后点击 Finish

**2. 将原有的 db 改为 Oracle（datasource）** (C:\workspace\test\src\main\resources\egovframework\spring\context-datasource.xml)

```xml
<bean id="dataSource" class="org.apache.commons.dbcp.BasicDataSource" destroy-method="close">
  <property name="driverClassName" value="oracle.jdbc.driver.OracleDriver"/>
  <property name="url" value="jdbc:oracle:thin:@192.0.2.10:1521:orcl"/>
  <property name="username" value="system"/>
  <property name="password" value="your-password"/>
</bean>
```

**3. 为了连接 db，在 pom.xml 中加入 ojdbc。**

&nbsp; 1) 添加 repository

```xml
<repository>
  <id>mesir-repo</id>
  <url>http://mesir.googlecode.com/svn/trunk/mavenrepo</url>
</repository>
```

&nbsp; 2) 添加 dependency
```xml
<dependency>
  <groupId>com.oracle</groupId>
  <artifactId>ojdbc14</artifactId>
  <version>10.2.0.4.0</version>
</dependency>
```
