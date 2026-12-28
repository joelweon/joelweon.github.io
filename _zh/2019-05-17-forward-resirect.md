---
layout: post
title: "forward 与 redirect 的区别"
section: web
tags:
- forward
- redirect
---

### forward
1. URL 不变
2. 请求对象和响应对象会保留。
3. 速度快

请求进来后由 Servlet 接收，找到与请求匹配的页面并响应。
`RequestDispatcher rd
rd.forward;
`

### redirect
1. URL 改变（可以加书签）
2. request、response 对象不会保留。
3. 速度慢

`response.sendRedirect(page);`
