---
layout: post
title: "以 Windows 服务方式运行 Jenkins"
section: server
tags:
- jenkins
- ci
---

开发环境
- Windows 10 64bit
- apache-maven-3.2.1
- apache-tomcat-8.0.47(x64)
- Jenkins 2.73.2(LTS)
- jdk1.7.0_80(x64)
- eclipse egov 3.5.1

#### **1. Jenkins war 文件 [下载] https://jenkins.io/**

#### **2. 以管理员权限运行 cmd。**
`java -jar <jenkins-path>\jenkins.war --httpPort=8090`

#### **3. 访问 localhost:8090**
输入对应路径下的初始密码
[![输入 Jenkins 初始管理员密码](/assets/img/jenkins_pw.jpg)](/assets/img/jenkins_pw.jpg)
Install suggested plugins
[![选择 Jenkins 插件安装方式](/assets/img/jenkins_install.jpg)](/assets/img/jenkins_install.jpg)
[![正在安装 Jenkins 推荐插件](/assets/img/jenkins_install2.jpg)](/assets/img/jenkins_install2.jpg)


#### **4. 修改端口**
`C:\Users\<username>\.jenkins\jenkins.xml`

```xml
<arguments>-Xrs -Xmx256m -Dhudson.lifecycle=hudson.lifecycle.WindowsServiceLifecycle -jar "%BASE%\jenkins.war" --httpPort=9999 --webroot="%BASE%\war"</arguments>
```

#### **5. 安装 Jenkins 服务**

- 转到 系统管理（Manage Jenkins） > Install as Windows Service
- 路径保持初始默认值即可。（.jenkins 的安装位置）
[![将 Jenkins 安装为 Windows 服务](/assets/img/jenkins_install_service.jpg)](/assets/img/jenkins_install_service.jpg)
- 在“服务”中确认 jenkins 名称。
[![Windows 服务列表中的 Jenkins](/assets/img/jenkins_service.jpg)](/assets/img/jenkins_service.jpg)
服务注册完成后，以管理员权限 cmd 运行的 jenkins 会被终止。

#### **6. 服务端的 Jenkins**
`localhost:9999`

#### **7. 需要进行环境配置，以便连接 Svn 并自动构建、部署到 Tomcat**
（系统管理（Manage Jenkins） > Global Tool Configuration）  
设置之前已下载的 jdk、maven 的路径

[![Jenkins 的 JDK 和 Maven 路径设置](/assets/img/jenkins.jpg)](/assets/img/jenkins.jpg)

#### **8. 安装用于部署到 tomcat 的插件**
（系统管理（Manage Jenkins） > Manage Plugins）  
转到“可选插件（Available）”选项卡搜索 deploy，需要安装 Deploy to container Plugin，构建后才能部署到 Tomcat

[![安装 Deploy to container 插件](/assets/img/jenkins_deploy.jpg)](/assets/img/jenkins_deploy.jpg)

#### **9. Jenkins 新建任务（New Item）**

[![新建任务时选择 Freestyle project](/assets/img/jenkins_test1.jpg)](/assets/img/jenkins_test1.jpg)

#### **10. 源码管理（Source Code Management）**

[![在源码管理中配置 Subversion](/assets/img/jenkins_test2.jpg)](/assets/img/jenkins_test2.jpg)
  - 输入 URL
  - Credentials -> Add，输入对应的用户名/密码


#### **11. 构建触发器（Build Triggers）**

[![在构建触发器中设置 Poll SCM 周期](/assets/img/jenkins_build.jpg)](/assets/img/jenkins_build.jpg)
Poll SCM : 何时执行构建（图中为 10 分钟）

#### **12. 构建（Build）**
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


#### **13. 构建后操作（Post-build Actions）**

[![在构建后操作中设置将 WAR 部署到 Tomcat](/assets/img/jenkins_war.jpg)](/assets/img/jenkins_war.jpg)
输入相关信息，以便构建后部署到 WAS 容器。
- 输入容器信息。
- 输入在 tomcat 中设置的 manager 信息。
- 设置 tomcat url。



***
## issue
1) Jenkins 会在构建结束时，终止（kill）构建过程中产生的子进程（child process）。
原本没有的错误，突然出现了。
```
경고（警告）: Process leaked file descriptors. See https://jenkins.io/redirect/troubleshooting/process-leaked-file-descriptors for more information

系统管理（Manage Jenkins） > 系统配置（Configure System） > Global properties
添加环境变量
- 名称 : BUILD_ID
- 值   : dontkillme

据说还要设置 JVM 参数值，但我没有设置。
-Dhudson.util.ProcessTree.disable=true
```

2) 在重启 Tomcat 服务器之前加入延迟
```
timeout 5
오류: 입력 리디렉션이 지원되지 않습니다. 프로세스를 즉시 끝냅니다.（错误: 不支持输入重新定向，立即退出此进程。）

PING -n 5 127.0.0.1 1>nul
改成这个
```

> http://hanuli7.tistory.com/entry/JENKINS-HUDSON%EC%97%90%EC%84%9C-%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4-%EC%A2%85%EB%A3%8C%ED%95%98%EC%A7%80-%EC%95%8A%EA%B3%A0-%EA%B3%84%EC%86%8D-%EC%8B%A4%ED%96%89%EC%8B%9C%ED%82%A4%EA%B8%B0
