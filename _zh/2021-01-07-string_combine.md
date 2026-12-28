---
layout: post
title: "Java 字符串拼接方法整理"
section: backend
tags:
- string
- java
---

### String 拼接整理

包含分隔符时使用 String.join

多线程环境使用 StringBuffer

一般情况用 + 拼接 -> 从 Java 1.5 开始，即使用 +，也会在编译时转换为 StringBuilder。

循环或处理大量数据时使用 StringBuilder
