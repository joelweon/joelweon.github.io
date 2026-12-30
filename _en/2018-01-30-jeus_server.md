---
layout:  post
title: "JEUS webserver setup"
description: "Fixing a failed JEUS to WebtoB connection: regenerate the config with wscfl, resolve the port 8080 conflict, and register WebtoB as a Windows service."
section: server
tags:
- jeus
- webtob
- error
---

```
[2018.01.30 10:47:04][1][b396] [container1-82] [WEB-3349] worker(webtob1-hth0(localhost:9900)-w02:null) : Connecting to WebtoB failed because of network error [java.net.ConnectException: Connection refused: connect]; Please check WebtoB, OS or network condition.
```

Run cmd as administrator
`> cd C:\TmaxSoft\JEUS6.0\webserver\config`
`> C:\TmaxSoft\JEUS6.0\webserver\config>wscfl -i ws_engine.m`

A wsconfig file is created.

`listen port(8080) in use, we'll retry after 10 seconds`
If this error occurs -> change port 8080 in the ws_engine.m file









#### Registering WebtoB as a service


Go to the “bin” directory under %WEBTOBDIR%, where “srvinstall.exe” is located. (Default:    C:\TmaxSoft\WebtoB4.1\bin) Running “srvinstall.exe” registers WebtoB as a service in Windows.


To register WebtoB as a Windows service, run the following.


c:\TmaxSoft\WebtoB4.1\bin> srvinstall.exe

Webtob service installed



##### Removing the WebtoB service

To stop the service, in Windows select Start->Settings->Control Panel->Administrative Tools>Services.

To remove the service permanently, run “srvremove.exe” in the %WEBTOBDIR%\bin directory.


           c:\TmaxSoft\WebtoB4.1\bin> srvremove.exe

           Webtob service removed



> http://joke00.tistory.com/6
