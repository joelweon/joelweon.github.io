---
layout:  post
title: "java.security.AccessControlException - access denied"
section: server
tags:
- tomcat
- java
- error
---

***
我的解决办法..
2-0 解决方法 (0)
删除 Eclipse 里的服务器，
C:\project\workspace\.metadata\.plugins\org.eclipse.wst.server.core
把 server.core 删掉，
然后重新配置服务器
-> 解决了。
***


1. 背景

直到昨天还正常运行的 Tomcat，今天早上突然出了问题。这是一个与安全相关的问题，因为是平生第一次遇到，所以有些不知所措。先说一下，开发环境如下。



OS : Windows 7

WAS : Tomcat 7.0

JAVA : 1.8



2-1 解决方法 (1)

https://tomcat.apache.org/tomcat-7.0-doc/security-manager-howto.html

我参照上面 URL 提供的指南，尝试从 tomcat 配置入手解决。



进入 ..\apache-tomcat-7.0.77\conf 目录，可以看到一个名为 catalina.PROPERTIES 的文件。

打开这个文件，grant { } 区域中有多个 permission，把与所发生问题对应的 permission 加进去即可。

```
grant {
    permission java.lang.RuntimePermission "accessDeclaredMembers";
}
```

2-2 解决方法 (2)

可惜方法 1 没能解决问题。所以这次我决定不从 Tomcat，而是直接从 java 入手修改权限。



进入 ..\Java\jdk1.8.0_91\jre\lib\security 目录， 

打开 java.POLICY，和方法 1 一样，grant { } 区域中有多个 permission， 

同样在该区域中添加权限即可。

嫌麻烦的时候，也可以像下面这样全部放行...

```
permission java.security.AllPermission;
```

> https://blog.naver.com/onblack_/221003113886
