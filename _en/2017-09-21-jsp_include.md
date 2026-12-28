---
layout: post
title: "JSP Include"
section: backend
tags:
- jsp
- include
---


##### 3 ways to include

1) `<%@ include file="" %>`
```
=> Included statically, when the jsp file is compiled.
   The file to include is merged first, then compiled.
   The existing file and the included file are treated as one file,
   so variables you want to use can be shared.
   The page Directive (<%@ page ... %>) is omitted. The two files are
   merged and compiled, so there would be two page Directives, which causes an error.


Same one present, so an error occurs
```

2) `<jsp:include page="">`
```
=> Included dynamically, when the jsp is executed.
   This syntax uses a jsp action; each file is compiled first and then combined.
```

3) `<c:import>`
```
=> When the jsp is executed, the page given by the url is read as text and merged into the current page.
More powerful than <jsp:include>, but it is compiled and works the same way.
What sets it apart from <jsp:include> is that it can fetch content from external websites or web applications.
```
```java
<c:import url="aa.jsp" charEncoding="UTF-8">
  <c:param name="" value="${}"></c:param>
</c:import>
```
