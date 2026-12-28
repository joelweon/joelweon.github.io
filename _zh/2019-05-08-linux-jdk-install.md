---
layout: post
title: "Linux 安装 JDK"
section: server
tags:
- linux
- java
- install
---

### 安装 JDK 并设置符号链接（path）

### 符号链接手动模式及查看（--config） 
1. 从官网下载 tar 文件
2. sudo update-alternatives --install /usr/bin/java java /home/oelo/dev/jdk/jdk-11.0.2/bin/java 1
3. sudo update-alternatives --config java
4. sudo update-alternatives --install /usr/bin/javac javac /home/oelo/dev/jdk/jdk-11.0.2/bin/javac 1
5. sudo update-alternatives --config javac


### 删除 : 
`update-alternatives --remove <name> 路径名/文件名`
### 查看符号链接列表（--display） : 
`update-alternatives --display <name>`
