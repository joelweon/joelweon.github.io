---
layout: post
title: "eGov Validator"
section: backend
tags:
- egov
- xml
---

resources/egovframework/spring/context-validator.xml  
-> sets the xml location
resources/egovframework/validator/com-rules.xml & validator-rules.xml  
-> easy to use once you customize the validation check xml.  
name and message
```sql
<formset>
  <form name = "">
```
Form name.

Use Spring form tags in the jsp, and the beanvalidator annotation on the server side (it only holds the class and error message)

Constraint => only one form is recognized per jsp.
