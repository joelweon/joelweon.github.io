---
layout: post
title: "Spring Web 应用的启动与请求处理"
section: web
tags:
- spring
- java
---

服务器启动
- Web application 运行时，WAS 会加载 web.xml。
- 创建 web.xml 中注册的 ContextLoaderListener 类
（实现 ServletContextListener 接口）。
- ContextLoaderListener 类创建 ApplicationContext。
- ContextLoaderListener 类启动 applicationContext.xml 中
注册的 Spring container。（Service、VO 等）

客户端请求
- 请求进来后，充当 frontController 的 DispatcherServlet
会分析请求消息（请求是否为 multiPart 类型等）
dispatcher 中配置的 HandlerMapping()

Spring IoC 容器需要 Bean 配置文件。  
application.xml  
```xml
<bean id="bookService" class="package.service.BookService">
    <property name="bookRepository" ref="bookRepository"/>
</bean>

<bean id="bookRepository" class="package.service.BookRepository"/>
```


```xml
<context:component-scan base-package="package.service"></component-scan>
```
