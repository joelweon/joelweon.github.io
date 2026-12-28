---
layout: post
title: "获取 HTTP Request 信息"
section: web
tags:
- http
- request
---

### 查看 HTTP method
```
String method = request.getMethod();
```

### ContextPath
```
String cp = request.getContextPath();
//: /study
```

### 请求 URL
```
String url = request.getRequestURL().toString();
//http://localhost:9090/study/0222/test3_ok.jsp

String path = request.getScheme() + "://"
    +  request.getServerName() + ":"
    +  request.getServerPort()
    +  request.getContextPath(); //http://localhost:9090/study
```

### URL 中除协议、服务器名、端口号以外的其余地址和参数
```
String excludeHost = request.getRequestURI();
//: /study/0222/test3_ok.jsp
```

### 客户端的 IP 和端口信息
```
Remote IP: <%= request.getRemoteAddr()%>
Remote Host: <%= request.getRemoteHost()%>
Remote Port: <%= request.getRemotePort()%>
```

> https://noritersand.tistory.com/111
