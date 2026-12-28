---
layout: post
title: "Difference in JSP loading between JEUS and Tomcat (error)"
section: server
tags:
- jeus
- webtob
- path
- error
- command
---

In a Tomcat environment, mvc:default-servlet-handler (`<mvc:default-servlet-handler />`) in dispatcher-servlet.xml is a handler that passes requests dispatcher-servlet could not process to the servlet container's DefaultServlet.


web.xml
```xml
  <servlet>
    <servlet-name>action</servlet-name>
    <servlet-class>
      org.springframework.web.servlet.DispatcherServlet
    </servlet-class>
    <init-param>
      <param-name>contextConfigLocation</param-name>
      <param-value>
        /WEB-INF/config/egovframework/springmvc/dispatcher-servlet.xml,
        /WEB-INF/config/egovframework/springmvc/urlfilename-servlet.xml
      </param-value>
    </init-param>
    <load-on-startup>1</load-on-startup>
  </servlet>

  <servlet-mapping>
    <servlet-name>action</servlet-name>
    <url-pattern>/</url-pattern>
  </servlet-mapping>
```
-> If you set the servlet url-pattern to root, DispatcherServlet receives everything. So whatever is mapped in an @Controller goes there, and unmapped files such as js and png go to the internal DefaultServletHttpRequestHandler that lives in `<mvc:default-servlet-handler />` in dispatcher-servlet.xml. This handler receives whatever Spring could not process. In other words, it passes requests the Dispatcher could not take to the WAS.

If you set url-pattern to *.do in web.xml (web.xml is WAS configuration), anything other than *.do is not sent to the Dispatcher. The WAS handles all the rest.

On the other hand, if you set url-pattern to / in web.xml (WAS configuration), it has no way of knowing what is a servlet, so the Dispatcher returns not found for anything other than the servlets and JSP forwarding it can handle.

So when you set url-pattern to /, you have to list every extension in web.xml. If you specify them concretely, like /res/js/a.js,  /res/css/b.css, the WAS reads web.xml and, by priority, looks in that path first, then sends the request to the Dispatcher if nothing is there. So to control several extensions you have to touch web.xml, and the source gets messy as you do.

Back to the point: the role of `<mvc:default-servlet-handler />` is to pass what the Dispatcher could not handle to the WAS. If the WAS doesn't have the png etc. either, you get a 404 error.

For reference, every WAS has a basic servlet handler and jsp handler, and you can give them any name; this is specified in servlet-name in web.xml.
In Tomcat the basic servlet handler is named default, and that is already built into the spring mvc tag, so just writing <mvc:default-servlet-handler /> works. But if you have changed the name to something else, you have to write `<mvc:default-servlet-handler default-servlet-name="servletName" />`.

Conclusion: in JEUS you have to give default-servlet-name, as in `<mvc:default-servlet-handler default-servlet-name="WorkerServlet" />`.
For Tomcat, `<mvc:default-servlet-handler />` is enough.

> References http://bigzero37.tistory.com/22
> http://stove99.tistory.com/101

※ Default servlet name by WAS
Tomcat : default
Resin : resin-file
Weblogic :  FileServlet
WebSphere : SimpleFileServlet
jetty : default
jboss : default
jeus : WorkerServlet
