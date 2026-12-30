---
layout:  post
title: "JEUS webserver 配置"
description: "解决 JEUS 连接 WebtoB 失败的方法：用 wscfl 重新生成配置，处理 8080 端口冲突，并将 WebtoB 注册为 Windows 服务。"
section: server
tags:
- jeus
- webtob
- error
---

```
[2018.01.30 10:47:04][1][b396] [container1-82] [WEB-3349] worker(webtob1-hth0(localhost:9900)-w02:null) : Connecting to WebtoB failed because of network error [java.net.ConnectException: Connection refused: connect]; Please check WebtoB, OS or network condition.
```

以管理员身份运行 cmd
`> cd C:\TmaxSoft\JEUS6.0\webserver\config`
`> C:\TmaxSoft\JEUS6.0\webserver\config>wscfl -i ws_engine.m`

会生成 wsconfig 文件。

`listen port(8080) in use, we'll retry after 10 seconds`
发生该错误时 -> 在 ws_engine.m 文件中修改 8080 端口









#### 将 WebtoB 注册为服务


进入 “srvinstall.exe” 所在的 %WEBTOBDIR% 下的 “bin” 目录。（默认:    C:\TmaxSoft\WebtoB4.1\bin）运行 “srvinstall.exe” 文件，就会在 Windows 中将 WebtoB 注册为服务。


要将 WebtoB 注册为 Windows 服务，请按如下方式运行。


c:\TmaxSoft\WebtoB4.1\bin> srvinstall.exe

Webtob service installed



##### 移除 WebtoB 服务

要停止服务，请在 Windows 中选择 开始->设置->控制面板->管理工具>服务。

要永久移除服务，请运行 %WEBTOBDIR%\bin 目录下的 “srvremove.exe”。


           c:\TmaxSoft\WebtoB4.1\bin> srvremove.exe

           Webtob service removed



> http://joke00.tistory.com/6
