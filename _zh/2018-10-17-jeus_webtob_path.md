---
layout: post
title: "JEUS 命令与错误"
section: server
tags:
- jeus
- webtob
- path
- error
- command
---

### 查看 JEUS 版本
`> jeusadmin -version`

### 查看 JEUS 完整版本
`> jeusadmin -fullversion`

### 查看许可证的方法
`> jeusadmin -licensedue`

### 查看 WebtoB 版本
`> wscfl -version`

## 设置环境变量
变量：JEUS_HOME
值：C:\TmaxSoft\JEUS6.0
变量：WEBTOBDIR
值：C:\TmaxSoft\WebtoB4.1

PATH:  
%WEBTOBDIR%\bin  
%WEBTOBDIR%\lib  
%JEUS_HOME%\bin  

## 启动 WebtoB
wsboot
## 停止 WebtoB
wsdown

## 编译 wsconfig
`> cd C:\TmaxSoft\WebtoB4.1\config`
`> wscfl -i http.m`

## JEUS 基本命令（连接 JEUS 之后）
### [连接 JEUS]
`> jeusadmin <hostname> -Uadministrator -P<your-password>`
### [运行中的容器列表]
`$ conlist`
### [停止容器]
`$ downcon <container name>`
### [启动容器]
`$ startcon <container name>`
### [确认引擎是否启动]
`$ allenglist`


## 强制停止容器
### [pid 列表]
`$ pidlist`
### [结束 pid]
`$ kill -9 [PID 号]`

## 在 command 窗口中直接执行命令
### [停止容器]
`jeusadmin <hostname> -U<admin id> -P<your-password> downcon <container name>`
### [启动容器]
`jeusadmin <hostname> -Uadministrator -P<your-password> startcon <container name>`

### 停止 JEUS
`> jeusadmin HOSTNAME  -U<admin id> -P<your-password> jeusexit`  
或者  
```
DESKTOP-EXAMPLE> down
Do you really want to shutdown the node [DESKTOP-EXAMPLE]? (y : n):>y
The JEUS node [DESKTOP-EXAMPLE] is down.
```

### 停止 JEUS MANAGER
DESKTOP-EXAMPLE> jeusexit
jeusexit successful

## 电脑开机时自动启动 JEUS
Windows 的情况下，创建 jeusStart.vbs 文件后
```vbs
Set WinScriptHost = CreateObject( "WScript.shell" )
WinScriptHost.Run Chr(34) & "C:\TmaxSoft\JEUS6.0\bin\jeus.cmd" & Chr(34), 0
Set WinScriptHost = Nothing
```
写好代码，再把文件移动到“启动”程序文件夹即可。



## 要删除部署到容器中的 war
1. 在 JEUSMain.xml 中删除对应的容器。
```xml
<application>
  <name>myapp</name>
  <path>C:\TmaxSoft\JEUS6.0\webhome\app_home\***.war</path>
  <deployment-type>COMPONENT</deployment-type>
  <web-component>
     <context-root>/</context-root>
  </web-component>
  <deployment-target>
    <target>
      <engine-container-name>DESKTOP-EXAMPLE_container2</engine-container-name>
      <web-context-group>
        <name>MyGroup</name>
      </web-context-group>
    </target>
  </deployment-target>
</application>
```

2. `C:\TmaxSoft\JEUS6.0\webhome\DESKTOP-EXAMPLE_container2`
进入该容器，把缓存的 _generated_ 文件夹和对应的项目文件夹也删除


## 1. JEUS 启动时的错误（session-config）
```
[ERROR] 'session-config' element does not contain 'cookie-config' child element.
[2018.10.17 09:43:35][0][b396] [container2-22] [MGR-0058] failed to unmarshal XML descriptor : WEB-INF\web.xml
class org.xml.sax.SAXParseException :
cvc-complex-type.2.4.a: Invalid content was found starting with element 'cookie-config'. One of '{"http://java.sun.com/xml/ns/javaee":session-timeout}' is expected.
```
-> 在对应 war 的 web.xml 中注释掉下面的代码
```xml
web.xml
   <session-config>
      <session-timeout>60</session-timeout>
      <!-- <cookie-config>
      	<http-only>true</http-only>
      	<secure>true</secure>
      </cookie-config> -->
   </session-config> 
```

## 2. JEUS 启动时的错误（java.io.FileNotFoundException）
问题出在源码 web.xml 中添加到 lib 的各个 jar 文件。  
用本地路径把它们添加为依赖即可。
这样在 Eclipse 中就不用另外添加 bild path - Web App Libraries 了。
```xml
pom.xml

<properties>
	<webcontent-dir>${basedir}\src\main\webapp\WEB-INF\lib</webcontent-dir>
</properties>

<dependencies>
    <dependency>
	    <groupId>webapp.xercesImpl</groupId>
	    <artifactId>xercesImpl</artifactId>
	    <version>0</version>
	    <scope>system</scope>
	    <systemPath>${webcontent-dir}\xercesImpl.jar</systemPath>
    </dependency>
</dependencies>

```


## 3. JEUS 启动时的错误（defaultServletName）
java.lang.IllegalStateException: Unable to locate the default servlet for serving static content. Please set the 'defaultServletName' property explicitly.
```xml
dispatcher-servlet.xml

<mvc:default-servlet-handler/>
->
<mvc:default-servlet-handler default-servlet-name="WorkerServlet"/>

添加 name
```
