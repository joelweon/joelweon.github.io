---
layout: post
title: "JSP include"
section: backend
tags:
- jsp
- include
---


##### include 的 3 种方式

1) `<%@ include file="" %>`
```
=> 静态包含，在该 jsp 文件编译时包含进来。
   先合并要 include 的文件，再编译。
   原文件和要 include 的文件会被当作一个文件，
   因此可以共享要使用的变量。
   需要省略 page Directive(<%@ page ... %>)。因为两个文件
   会合并后编译，page Directive 会出现两次，从而报错。


存在相同内容，发生错误
```

2) `<jsp:include page="">`
```
=> 动态包含，在该 jsp 执行时包含进来。
   这是使用 jsp action 的语法，各个文件分别编译后再合并。
```

3) `<c:import>`
```
=> jsp 执行时，把 url 指定的页面作为 text 读取，并合并到当前页面。
功能比 <jsp:include> 更强大，编译和运行方式相同。
与 <jsp:include> 不同的特点是，可以从外部网站或 Web 应用中获取内容。
```
```java
<c:import url="aa.jsp" charEncoding="UTF-8">
  <c:param name="" value="${}"></c:param>
</c:import>
```
