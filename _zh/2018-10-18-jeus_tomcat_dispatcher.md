---
layout: post
title: "JEUS 与 Tomcat 加载 JSP 的差异（错误）"
section: server
tags:
- jeus
- webtob
- path
- error
- command
---

在 Tomcat 环境中，dispatcher-servlet.xml 里的 mvc:default-servlet-handler（`<mvc:default-servlet-handler />`）是一个处理器，负责把 dispatcher-servlet 无法处理的请求交给 Servlet 容器的 DefaultServlet。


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
-> 如果把 servlet 的 url-pattern 设为根路径，DispatcherServlet 会接收所有请求。所以映射到 @Controller 的请求会走到那里，而 js、png 这类没有映射的文件会走到 dispatcher-servlet.xml 的 `<mvc:default-servlet-handler />` 中存在的内部 DefaultServletHttpRequestHandler。这个处理器接收 Spring 处理不了的请求。也就是说，把 Dispatcher 没能接收的请求交给 WAS。

如果在 web.xml（web.xml 是 WAS 配置）中把 url-pattern 设为 *.do，那么除 *.do 以外的请求都不会发给 Dispatcher。其余的全部由 WAS 处理。

反之，如果在 web.xml（WAS 配置）中把 url-pattern 设为 /，由于不知道哪些是 Servlet，除了自己能处理的 Servlet 和 JSP forwarding 之外，Dispatcher 都会返回 not found。

所以把 url-pattern 设为 / 时，必须在 web.xml 中把扩展名全部写明。像 /res/js/a.js、/res/css/b.css 这样具体写明后，WAS 会读取 web.xml，按优先级先在对应路径中查找，没有的话再发给 Dispatcher。因此要控制多种扩展名就得改 web.xml，改着改着代码就会变乱。

回到正题，`<mvc:default-servlet-handler />` 的作用是把 Dispatcher 处理不了的请求交给 WAS。如果 WAS 里也没有 png 等文件，就是 404 错误。

另外，所有 WAS 都有基本的 servlet handler 和 jsp handler，名称可以任意指定，在 web.xml 的 servlet-name 中可以看到。
Tomcat 的基本 servlet handler 名称是 default，并且已经内置在 spring mvc tag 中，所以直接写 <mvc:default-servlet-handler /> 也能生效；但如果改成了别的名称，就必须写成 `<mvc:default-servlet-handler default-servlet-name="servletName" />`。

结论：在 JEUS 中必须像 `<mvc:default-servlet-handler default-servlet-name="WorkerServlet" />` 这样指定 default-servlet-name。
Tomcat 只写 `<mvc:default-servlet-handler />` 就可以。

> 参考 http://bigzero37.tistory.com/22
> http://stove99.tistory.com/101

※ 各 WAS 的 default servlet name
Tomcat : default
Resin : resin-file
Weblogic :  FileServlet
WebSphere : SimpleFileServlet
jetty : default
jboss : default
jeus : WorkerServlet
