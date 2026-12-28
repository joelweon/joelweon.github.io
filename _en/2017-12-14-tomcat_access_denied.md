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
What fixed it for me..
2-0 Solution (0)
Delete the server in Eclipse,
C:\project\workspace\.metadata\.plugins\org.eclipse.wst.server.core
wipe out server.core,
and set the server up again
-> Fixed.
***


1. Background

Tomcat had been running without a problem until yesterday, then suddenly threw an issue this morning. It is security-related, and since I had never run into anything like it, I was thrown off. First, the development environment is as follows.



OS : Windows 7

WAS : Tomcat 7.0

JAVA : 1.8



2-1 Solution (1)

https://tomcat.apache.org/tomcat-7.0-doc/security-manager-howto.html

Following the guide at the URL above, I tried to solve it in the Tomcat configuration.



If you go to ..\apache-tomcat-7.0.77\conf, there is a file called catalina.PROPERTIES.

Open this file and you will find several permissions in the grant { } block. Just add the permission for the issue that occurred.

```
grant {
    permission java.lang.RuntimePermission "accessDeclaredMembers";
}
```

2-2 Solution (2)

Unfortunately, method 1 did not solve it. So this time I decided to go directly to Java, rather than Tomcat, and change the permissions there.



Go to ..\Java\jdk1.8.0_91\jre\lib\security 

and open java.POLICY. As in method 1, there are several permissions in the grant { } block, 

and again you just add the permission to that block.

When you can't be bothered, you could also allow everything, as below...

```
permission java.security.AllPermission;
```

> https://blog.naver.com/onblack_/221003113886
