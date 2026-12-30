---
layout:  post
title: "Jenkins 与 JEUS 搭配使用"
description: "图文整理：将 Jenkins 安装为 Windows 服务，用 Maven 构建 SVN 源码并部署到 JEUS 6 的过程。"
section: server
tags:
- jenkins
- jeus
- ci
---

`https://192.0.2.10/svn/<repository>`

- jdk1.5.0_22(x86)
- maven 3.0.4
- JEUS6 FIX#9(x86)
- VisualSVN-Server-2.7.4
- 安装 Jenkins 时会自动安装 jre8。

#### **1. Jenkins war 文件 [下载] https://jenkins.io/**

#### **2. 以管理员身份运行 cmd**
`java -jar <jenkins-path>\jenkins.war --httpPort=8090`

#### **3. 访问 localhost:8090**
输入对应路径下的初始密码（命令行窗口中也会显示密码）
[![输入 Jenkins 初始管理员密码](/assets/img/jenkins_pw.jpg)](/assets/img/jenkins_pw.jpg)
Install suggested plugins
[![选择 Jenkins 插件安装方式](/assets/img/jenkins_install.jpg)](/assets/img/jenkins_install.jpg)
[![正在安装 Jenkins 推荐插件](/assets/img/jenkins_install2.jpg)](/assets/img/jenkins_install2.jpg)


#### **4. 将端口改为 9999**
`C:\Users\<username>\.jenkins\jenkins.xml`

```xml
<arguments>-Xrs -Xmx256m -Dhudson.lifecycle=hudson.lifecycle.WindowsServiceLifecycle -jar "%BASE%\jenkins.war" --httpPort=9999 --webroot="%BASE%\war"</arguments>
```

#### **5. 安装 Jenkins 服务**

- 进入 Jenkins 管理（Manage Jenkins）> Install as Windows Service
- 路径保持初始默认值即可。（.jenkins 的安装位置）
[![将 Jenkins 安装为 Windows 服务](/assets/img/jenkins_install_service.jpg)](/assets/img/jenkins_install_service.jpg)
- 在服务中确认 jenkins 这个名称。
[![Windows 服务列表中的 Jenkins](/assets/img/jenkins_service.jpg)](/assets/img/jenkins_service.jpg)
服务注册完成后，之前用管理员 cmd 启动的 jenkins 会被关闭。

#### **6. 以服务方式运行的 Jenkins**
`访问 localhost:9999`

#### **7. 需要配置环境，以便对接 SVN 并自动构建、部署到 Tomcat**
（Jenkins 管理（Manage Jenkins）> 全局工具配置（Global Tool Configuration））  
设置之前已下载的 jdk、maven 的路径 (jdk1.5.0_22(x86)/maven 3.0.4)

[![Jenkins 的 JDK 和 Maven 路径设置](/assets/img/jenkins.jpg)](/assets/img/jenkins.jpg)

#### **8. Jenkins 新建任务（New Item）**

[![新建任务时选择 Freestyle project](/assets/img/jenkins_test1.jpg)](/assets/img/jenkins_test1.jpg)

#### **9. 源码管理（Source Code Management）**

[![在源码管理中配置 Subversion](/assets/img/jenkins_test2.jpg)](/assets/img/jenkins_test2.jpg)
  - 输入 URL
  - Credentials -> Add，输入对应的账号/密码

#### **10. 构建触发器（Build Triggers）**

[![在构建触发器中设置 Poll SCM 周期](/assets/img/jenkins_build.jpg)](/assets/img/jenkins_build.jpg)
Poll SCM : 何时执行构建（图中为 10 分钟）  
请设置为 2 分钟。 `H/2 * * * *`  
确认下方显示的时间是否正确。

#### **9. 连接 JEUS**

1) 点击 Invoke top-level Maven targets，在输入框中填写 Build 信息。

选择 Maven Version  
输入 Goals –> clean package  
点击高级（Advanced）按钮  
输入 POM – pom.xml（填写 pom.xml 的位置）

[![Jenkins 构建步骤：运行 Maven 后重启 JEUS 容器](/assets/img/20171213_150400.jpg)](/assets/img/20171213_150400.jpg)

2) Run with timeout：如果 3 分钟内没有构建完成，则报错并结束构建。

Time-out strategy : Absolute  
Timeout minutes : 3  
Build Step : Execute Windows batch command  
在 Command 中输入以下内容

```
在 C:\TmaxSoft\JEUS6.0\bin 路径下创建 start.bat
jeusadmin DESKTOP-0000000 -Uadministrator -P<your-password> startcon DESKTOP-0000000_container1

在 C:\TmaxSoft\JEUS6.0\bin 路径下创建 down.bat
jeusadmin DESKTOP-0000000 -Uadministrator -P<your-password> downcon DESKTOP-0000000_container1
```


```
cd C:\Users\Owner\.jenkins\workspace\projectName\target
copy projectName.war C:\TmaxSoft\JEUS6.0\webhome\app_home

cd C:\TmaxSoft\JEUS6.0\bin
cmd /c down.bat
cmd /c PING -n 10 127.0.0.1 1>nul
cmd /c start.bat
```




***
### \<其他事项\>

#### 为了在 JENKINS 中进行 maven 构建而修改 pom.xml（添加 Web app libraries）
无法读取 webapp 里面的库。

```xml
<properties>
	...
  // 添加
  <webcontent-dir>${basedir}\src\main\webapp\WEB-INF\lib</webcontent-dir>
</properties>
...
	  <!-- 为 JENKINS 添加 Web app libraries -->
    <dependency>
      <groupId>webapp.commons</groupId>
      <artifactId>codec</artifactId>
      <version>1.3</version>
      <scope>system</scope>
      <systemPath>${webcontent-dir}\commons-codec-1.3.jar</systemPath>
    </dependency>
    ...
```
