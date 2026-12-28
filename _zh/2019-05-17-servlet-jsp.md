---
layout: post
title: "Servlet 与 JSP"
section: backend
tags:
- java
- jsp
---

## Servlet
- 使用 Java 动态生成网页的服务器端程序（规范）
- 以前的 CGI 为每个请求创建一个进程，而 Servlet 为每个请求使用一个线程
- 这个线程可以新建，也可以使用之前创建好的。
Java 代码中包含 HTML。

### 优点
- 速度快
- 平台无关
- 安全性好
- 可移植性

### 运行特点
- 首次请求 : 编译 Servlet -> 加载到内存 -> 启动线程 -> 响应
- 后续请求 : 启动线程 -> 响应
=> 首次响应慢，后续响应快。

### 工作方式
请求（client 的 url request）
-> Web 服务器创建 request、response 对象
-> 创建 Servlet 实例和 Thread
-> 线程调用 service() 方法
-> 以 response、request 对象为参数调用 doGet()
-> 方法调用后生成网页，由 Web 容器 response

### Servlet Container(=Web container)
- 会话管理
- 网络服务
- 基于 MIME 的消息编码和解码
- 管理 life cycle
- 包含 JVM、JRE

### 生命周期
初始化 - 运行 - 释放

init() - service() - destroy()
service() => doGet() , doPut()

- => 请求   
- => Web 服务器接收  
- => 容器接收  
- => 调用构造函数（创建时间点）  
- => 加载到内存（执行 Servlet 实例的 init() 方法进行初始化）
--后续请求只执行下面的步骤--   
- => 启动线程（调用 Servlet 实例的 service() 方法
service() 方法根据 HTTP Method 把处理委托给 doGet() 等 
- => 根据 get、post 调用方法  

## JSP
HTML 中包含 JAVA 代码。

### 运行特点
- 首次请求 : JSP -> 转换为 Servlet -> 编译 Servlet -> 加载到内存 -> 启动线程 -> 响应
- 后续请求 : 启动线程 -> 响应
=> 首次响应慢，后续响应快。

***

## CGI
请求 -> 分配工作进程（请求集中时产生负载）
## PHP, ASP
请求 -> 分配线程（转换、运算之后） -> 响应（解释器方式）
