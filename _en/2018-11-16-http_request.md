---
layout: post
title: "Getting HTTP request information"
section: web
tags:
- http
- request
---

### Check the HTTP method
```
String method = request.getMethod();
```

### ContextPath
```
String cp = request.getContextPath();
//: /study
```

### Request URL
```
String url = request.getRequestURL().toString();
//http://localhost:9090/study/0222/test3_ok.jsp

String path = request.getScheme() + "://"
    +  request.getServerName() + ":"
    +  request.getServerPort()
    +  request.getContextPath(); //http://localhost:9090/study
```

### The rest of the address and parameters, without the scheme, server name and port number
```
String excludeHost = request.getRequestURI();
//: /study/0222/test3_ok.jsp
```

### Client IP and port information
```
Remote IP: <%= request.getRemoteAddr()%>
Remote Host: <%= request.getRemoteHost()%>
Remote Port: <%= request.getRemotePort()%>
```

> https://noritersand.tistory.com/111