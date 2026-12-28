---
layout: post
title: "Web application startup and request handling in Spring"
section: web
tags:
- spring
- java
---

Server startup
- When the web application runs, the WAS loads web.xml.
- The ContextLoaderListener class registered in web.xml
(implements the ServletContextListener interface) is created.
- The ContextLoaderListener class creates the ApplicationContext.
- The ContextLoaderListener class starts the Spring container
registered in applicationContext.xml. (Service, VO, etc.)

Client request
- When a request comes in, the DispatcherServlet, which plays the role of frontController,
analyzes the incoming message (whether the request is of multiPart type, etc.)
HandlerMapping() configured in the dispatcher

The Spring IoC container needs a Bean configuration file.  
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
