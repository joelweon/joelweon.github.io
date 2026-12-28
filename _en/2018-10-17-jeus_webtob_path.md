---
layout: post
title: "JEUS commands and errors"
section: server
tags:
- jeus
- webtob
- path
- error
- command
---

### Check the JEUS version
`> jeusadmin -version`

### Check the full JEUS version
`> jeusadmin -fullversion`

### How to check the license
`> jeusadmin -licensedue`

### Check the WebtoB version
`> wscfl -version`

## Setting environment variables
Variable: JEUS_HOME
Value: C:\TmaxSoft\JEUS6.0
Variable: WEBTOBDIR
Value: C:\TmaxSoft\WebtoB4.1

PATH:  
%WEBTOBDIR%\bin  
%WEBTOBDIR%\lib  
%JEUS_HOME%\bin  

## Start WebtoB
wsboot
## Stop WebtoB
wsdown

## Compile wsconfig
`> cd C:\TmaxSoft\WebtoB4.1\config`
`> wscfl -i http.m`

## Basic JEUS commands (after connecting to JEUS)
### [Connect to JEUS]
`> jeusadmin <hostname> -Uadministrator -P<your-password>`
### [List running containers]
`$ conlist`
### [Stop a container]
`$ downcon <container name>`
### [Start a container]
`$ startcon <container name>`
### [Check that the engines have booted]
`$ allenglist`


## Force-stopping a container
### [List pids]
`$ pidlist`
### [Kill a pid]
`$ kill -9 [PID number]`

## Commands directly from the command window
### [Stop a container]
`jeusadmin <hostname> -U<admin id> -P<your-password> downcon <container name>`
### [Start a container]
`jeusadmin <hostname> -Uadministrator -P<your-password> startcon <container name>`

### Stop JEUS
`> jeusadmin HOSTNAME  -U<admin id> -P<your-password> jeusexit`  
or  
```
DESKTOP-EXAMPLE> down
Do you really want to shutdown the node [DESKTOP-EXAMPLE]? (y : n):>y
The JEUS node [DESKTOP-EXAMPLE] is down.
```

### Stop JEUS MANAGER
DESKTOP-EXAMPLE> jeusexit
jeusexit successful

## Starting JEUS automatically when the computer boots
On Windows, create a jeusStart.vbs file,
```vbs
Set WinScriptHost = CreateObject( "WScript.shell" )
WinScriptHost.Run Chr(34) & "C:\TmaxSoft\JEUS6.0\bin\jeus.cmd" & Chr(34), 0
Set WinScriptHost = Nothing
```
write the code, then move the file to the Startup programs folder.



## To remove a war deployed to a container
1. Delete the container in question from JEUSMain.xml.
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
Go into that container and also delete the cached _generated_ folder and the project folder


## 1. Error when starting JEUS (session-config)
```
[ERROR] 'session-config' element does not contain 'cookie-config' child element.
[2018.10.17 09:43:35][0][b396] [container2-22] [MGR-0058] failed to unmarshal XML descriptor : WEB-INF\web.xml
class org.xml.sax.SAXParseException :
cvc-complex-type.2.4.a: Invalid content was found starting with element 'cookie-config'. One of '{"http://java.sun.com/xml/ns/javaee":session-timeout}' is expected.
```
-> Comment out the code below in the web.xml of that war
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

## 2. Error when starting JEUS (java.io.FileNotFoundException)
In the source web.xml, the problem is the individual jar files added to lib.  
Add them as dependencies with a local path.
If you do this, you don't need to add bild path - Web App Libraries separately in Eclipse.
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


## 3. Error when starting JEUS (defaultServletName)
java.lang.IllegalStateException: Unable to locate the default servlet for serving static content. Please set the 'defaultServletName' property explicitly.
```xml
dispatcher-servlet.xml

<mvc:default-servlet-handler/>
->
<mvc:default-servlet-handler default-servlet-name="WorkerServlet"/>

Add the name
```
