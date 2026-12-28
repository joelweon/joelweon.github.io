---
layout: post
title: "WebtoB 监听器与 Thread Pool 说明"
section: server
tags:
- webtob
- thread
- listener
---

### WebtoB 监听器
WebtoB 是 JEUS Web 应用服务器的默认 Web 服务器。WebtoB 支持静态页面传输、CGI、SSI、PHP 等所有基本的 Web 服务器功能。
与 JEUS Web 容器对接时，还提供 Servlet/JSP 服务。

WebtoB 监听器可以说是与上面提到的监听器略有不同的一种监听器。与其他监听器不同，
WebtoB 监听器的特点是由监听器查找 WebtoB 服务器的位置并尝试连接。因此，
使用 WebtoB 监听器时，WebtoB 服务器以监听模式等待，由 WebtoB 监听器（即 Web 容器）
尝试建立连接。这种连接方式称为 Reverse Connection Pooling。

参考
上面这句话意味着 WebtoB 服务器必须先于 Web 容器运行。


### 4.2.2. Worker Thread 与 Worker Thread Pool
与 Web 服务器监听器相关的重要概念之一是“Worker Thread”。
每个监听器都包含一个 Pool（Worker Thread Pool），由它管理 Worker Thread。

当请求到达监听器的端口时，会从这个 Pool 中取出 1 个 Worker Thread，指派它处理请求，然后生成响应。这里的“处理”涵盖了从获取 static content
到执行 JSP 或 Servlet 的所有操作。

“Worker Thread”这个概念在本文档的很多地方都会提到。例如，Context Group 的 ActiveManagement 设置与这个 Worker Thread Pool 直接相关。因此，使用“Thread Pool 端口”或“Thread Pool 地址”的概念时，指的是主管 Worker Thread 的监听器的端口号和 IP 地址（也间接指 Worker Thread）。有时也用“Thread Pool”代替“Worker Thread Pool”。

配置 Web 服务器监听器时，也必须一并配置 Thread Pool 的一些规格

> TmaxSoft
