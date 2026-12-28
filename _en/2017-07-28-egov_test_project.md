---
layout: post
title: "Creating a Test Project with the eGovFrame"
section: backend
tags:
- egov
- project
---

**1. Create the project - New eGovFrame Web Project**

[![New eGovFrame Web Project dialog](/assets/img/test_project1.jpg)](/assets/img/test_project1.jpg)

Next->

[![Generate Example selected](/assets/img/test_project2.jpg)](/assets/img/test_project2.jpg)
Check (v) Generate, then Finish

**2. Change the existing db to Oracle (datasource)** (C:\workspace\test\src\main\resources\egovframework\spring\context-datasource.xml)

```xml
<bean id="dataSource" class="org.apache.commons.dbcp.BasicDataSource" destroy-method="close">
  <property name="driverClassName" value="oracle.jdbc.driver.OracleDriver"/>
  <property name="url" value="jdbc:oracle:thin:@192.0.2.10:1521:orcl"/>
  <property name="username" value="system"/>
  <property name="password" value="your-password"/>
</bean>
```

**3. Add ojdbc to pom.xml for the db connection.**

&nbsp; 1) Add the repository

```xml
<repository>
  <id>mesir-repo</id>
  <url>http://mesir.googlecode.com/svn/trunk/mavenrepo</url>
</repository>
```

&nbsp; 2) Add the dependency
```xml
<dependency>
  <groupId>com.oracle</groupId>
  <artifactId>ojdbc14</artifactId>
  <version>10.2.0.4.0</version>
</dependency>
```
