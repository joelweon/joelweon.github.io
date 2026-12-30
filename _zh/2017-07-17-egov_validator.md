---
layout: post
title: "eGov Validator"
description: "整理 eGovFrame validator 的配置：context-validator.xml 与 validator-rules.xml 的作用、表单名称以及 beanValidator 的用法。"
section: backend
tags:
- egov
---

resources/egovframework/spring/context-validator.xml  
-> 设置 xml 的位置
resources/egovframework/validator/com-rules.xml & validator-rules.xml  
-> 对 valid 校验 xml 做好自定义后，就可以很方便地使用。  
name 和消息
```sql
<formset>
  <form name = "">
```
表单名称。

在 jsp 中使用 Spring 表单标签，在服务器端使用 beanvalidator 注解（只包含类和错误消息）

限制条件 => 一个 jsp 中只能识别一个表单。
