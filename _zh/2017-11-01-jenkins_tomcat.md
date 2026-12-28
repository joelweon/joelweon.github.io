---
layout: post
title: "在 Tomcat 上运行 Jenkins"
section: server
tags:
- jenkins
- tomcat
- ci
---
#### Jenkins
- 持续集成（CI）服务器
- 基于 Java 的开源软件
	- Jenkins 是一个 Web 应用。
	- 需要 Servlet 容器（servlet container）。
- 可通过插件扩展
	- 可添加 400 多个插件


#### Jenkins 功能

- **与仓库集成（Integrate with repository）**
- **检出源代码（Checkout the codes）**
- 分布式构建（Distributed Builds）
- **构建与测试（Build and test）**
- 生成测试报告（Generate test report）
- 通知执行结果（Notification）
- 将产出物保存到制品仓库（Archive and store in artifact repository）
- **部署（Deploy）**


> https://www.slideshare.net/sunnykwak90/ss-59330863

***

- Windows 10 64bit
- apache-maven-3.5.0
- apache-tomcat-8.0.47
- Jenkins 2.73.2(LTS)
- jdk1.8.0_144
- eclipse egov 3.5.1


#### 1. Jenkins war 文件 [下载] https://jenkins.io/

#### 2. 路径为 `<tomcat-path>/webapp`

#### 3. 为了设置访问，在 `<tomcat-path>/conf` 的 tomcat-users.xml 中添加权限

```xml
<role rolename="manager-gui"/>
<role rolename="manager-script"/>
<role rolename="manager-status"/>
<user username="admin" password="your-password" roles="manager-gui,manager-script,manager-status"/>


<!--
插入 role / user。
1. manager-gui : 使用 Tomcat 以 Web 方式提供的服务时使用。
2. manager-status : 仅在访问 "Server Status" 页面时使用。
3. manager-script : 似乎是在使用脚本部署时使用。
4. manager-jmx : 使用 jmx 时使用。
-->
```

#### 4. 修改端口（server.xml）
`C:\server\apache-tomcat-8.5.20\conf`

```xml
<Connector port="9999" protocol="HTTP/1.1"
               connectionTimeout="20000"
               redirectPort="8443" />
<!-- 改为 9999 -->
```

#### 5. 启动服务器
`C:\server\apache-tomcat-8.0.47\bin\startup.bat`

#### 6. 访问 Jenkins
`http://localhost:9999/jenkins/`
[![输入 Jenkins 初始管理员密码](/assets/img/jenkins_pw.jpg)](/assets/img/jenkins_pw.jpg)

输入对应路径下的初始密码

#### 7. 点击 Install suggested plugins

[![选择 Jenkins 插件安装方式](/assets/img/jenkins_install.jpg)](/assets/img/jenkins_install.jpg)
安装中..

[![正在安装 Jenkins 推荐插件](/assets/img/jenkins_install2.jpg)](/assets/img/jenkins_install2.jpg)

#### 8. 需要进行环境配置，以便连接 Svn 并自动构建、部署到 Tomcat
（系统管理（Manage Jenkins） > Global Tool Configuration）
勾选 Install automatically 后，输入 Oracle 账号就会自动下载。
因为要使用本地的 JDK，所以取消勾选。
Maven 选择 3.5.0 进行 install
-> 执行任务时会自动安装。

[![Jenkins 的 JDK 和 Maven 路径设置](/assets/img/jenkins.jpg)](/assets/img/jenkins.jpg)

#### 9. 安装用于部署到 tomcat 的插件
（系统管理（Manage Jenkins） > Manage Plugins）
转到“可选插件（Available）”选项卡搜索 deploy，需要安装 Deploy to container Plugin，构建后才能部署到 Tomcat

[![安装 Deploy to container 插件](/assets/img/jenkins_deploy.jpg)](/assets/img/jenkins_deploy.jpg)

#### 10. Jenkins 新建任务（New Item）

[![新建任务时选择 Freestyle project](/assets/img/jenkins_test1.jpg)](/assets/img/jenkins_test1.jpg)

#### 11. 源码管理（Source Code Management）

[![在源码管理中配置 Subversion](/assets/img/jenkins_test2.jpg)](/assets/img/jenkins_test2.jpg)
  - 输入 URL
  - Credentials -> Add，输入对应的用户名/密码


#### 12. 构建触发器（Build Triggers）

[![在构建触发器中设置 Poll SCM 周期](/assets/img/jenkins_build.jpg)](/assets/img/jenkins_build.jpg)
Poll SCM : 何时执行构建（图中为 10 分钟）

#### 13. 构建（Build）
1) 点击 Invoke top-level Maven targets
在输入框中输入 Build 信息。
  - 选择 Maven Version
  - 输入 Goals –> clean package
  - 点击“高级（Advanced）”按钮
  - 输入 POM – pom.xml  （输入 pom.xml 的位置）
[![Jenkins 构建步骤：Maven clean package 与重启 Tomcat 的命令](/assets/img/jenkins_maven_run.jpg)](/assets/img/jenkins_maven_run.jpg)

2) Run with timeout
如果 3 分钟内构建未完成，则报错并结束构建。
- Time-out strategy : Absolute
- Timeout minutes : 3
- Build Step : Execute Windows batch command
- 在 Command 中输入以下内容
```
cd C:\eGovFrame-3.5.1\bin\apache-tomcat-8.0.47\bin
cmd /c shutdown.bat
PING -n 10 127.0.0.1 1>nul
cmd /c startup.bat
```


#### 14. 构建后操作（Post-build Actions）

[![在构建后操作中设置将 WAR 部署到 Tomcat](/assets/img/jenkins_war.jpg)](/assets/img/jenkins_war.jpg)
输入相关信息，以便构建后部署到 WAS 容器。
- 输入容器信息。
- 输入在 tomcat 中设置的 manager 信息。
- 设置 tomcat url。



> http://hjw1456.tistory.com/21
