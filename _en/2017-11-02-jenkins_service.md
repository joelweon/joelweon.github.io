---
layout: post
title: "Running Jenkins as a Windows Service"
section: server
tags:
- jenkins
- ci
---

Development environment
- Windows 10 64bit
- apache-maven-3.2.1
- apache-tomcat-8.0.47(x64)
- Jenkins 2.73.2(LTS)
- jdk1.7.0_80(x64)
- eclipse egov 3.5.1

#### **1. Jenkins war file [Download] https://jenkins.io/**

#### **2. Run cmd as administrator.**
`java -jar <jenkins-path>\jenkins.war --httpPort=8090`

#### **3. Open localhost:8090**
Enter the initial password found at the path shown
[![Entering the initial Jenkins administrator password](/assets/img/jenkins_pw.jpg)](/assets/img/jenkins_pw.jpg)
Install suggested plugins
[![Choosing how to install Jenkins plugins](/assets/img/jenkins_install.jpg)](/assets/img/jenkins_install.jpg)
[![Suggested Jenkins plugins being installed](/assets/img/jenkins_install2.jpg)](/assets/img/jenkins_install2.jpg)


#### **4. Change the port**
`C:\Users\<username>\.jenkins\jenkins.xml`

```xml
<arguments>-Xrs -Xmx256m -Dhudson.lifecycle=hudson.lifecycle.WindowsServiceLifecycle -jar "%BASE%\jenkins.war" --httpPort=9999 --webroot="%BASE%\war"</arguments>
```

#### **5. Install the Jenkins service**

- Go to Manage Jenkins > Install as Windows Service
- The initial default path is fine. (where .jenkins is installed)
[![Installing Jenkins as a Windows service](/assets/img/jenkins_install_service.jpg)](/assets/img/jenkins_install_service.jpg)
- Check for the name jenkins in Services.
[![Jenkins in the Windows services list](/assets/img/jenkins_service.jpg)](/assets/img/jenkins_service.jpg)
Once the service is registered, the jenkins started from the administrator cmd shuts down.

#### **6. Jenkins on the service side**
`localhost:9999`

#### **7. Configure the environment to connect Svn and automatically build and deploy to Tomcat**
(Manage Jenkins > Global Tool Configuration)  
Set the paths of the jdk and maven you already have

[![JDK and Maven paths in Jenkins](/assets/img/jenkins.jpg)](/assets/img/jenkins.jpg)

#### **8. Install the plugin for deploying to tomcat**
(Manage Jenkins > Manage Plugins)  
Go to the Available tab and search for deploy. You need to install Deploy to container Plugin to be able to deploy to Tomcat after a build

[![Installing the Deploy to container plugin](/assets/img/jenkins_deploy.jpg)](/assets/img/jenkins_deploy.jpg)

#### **9. Jenkins New Item**

[![Freestyle project selected for a new item](/assets/img/jenkins_test1.jpg)](/assets/img/jenkins_test1.jpg)

#### **10. Source Code Management**

[![Subversion configured under source code management](/assets/img/jenkins_test2.jpg)](/assets/img/jenkins_test2.jpg)
  - Enter the URL
  - Credentials -> Add, then enter the ID/password


#### **11. Build Triggers**

[![Poll SCM schedule under build triggers](/assets/img/jenkins_build.jpg)](/assets/img/jenkins_build.jpg)
Poll SCM : when the build will run (10 minutes in the picture)

#### **12. Build**
1) Click Invoke top-level Maven targets
Enter the build information in the input fields.
  - Select the Maven Version
  - Enter Goals –> clean package
  - Click the Advanced button
  - Enter POM – pom.xml  (enter the location of pom.xml)
[![Jenkins build steps: Maven clean package and Tomcat restart commands](/assets/img/jenkins_maven_run.jpg)](/assets/img/jenkins_maven_run.jpg)

2) Run with timeout
If the build does not finish within 3 minutes, raise an error and end the build.
- Time-out strategy : Absolute
- Timeout minutes : 3
- Build Step : Execute Windows batch command
- Enter the following in Command
```
cd C:\eGovFrame-3.5.1\bin\apache-tomcat-8.0.47\bin
cmd /c shutdown.bat
PING -n 10 127.0.0.1 1>nul
cmd /c startup.bat
```


#### **13. Post-build Actions**

[![Post-build action deploying the WAR to Tomcat](/assets/img/jenkins_war.jpg)](/assets/img/jenkins_war.jpg)
Enter the information needed to deploy to the WAS container after the build.
- Enter the container information.
- Enter the manager information configured in tomcat.
- Set the tomcat url.



***
## issue
1) When a build ends, Jenkins kills the child processes that were spawned during the build.
This error was not there before and suddenly appeared.
```
경고 (WARNING): Process leaked file descriptors. See https://jenkins.io/redirect/troubleshooting/process-leaked-file-descriptors for more information

Manage Jenkins > Configure System > Global properties
Add an environment variable
- Name  : BUILD_ID
- Value : dontkillme

I was also told to set this JVM parameter, but I did not.
-Dhudson.util.ProcessTree.disable=true
```

2) Adding a delay before restarting the Tomcat server
```
timeout 5
오류: 입력 리디렉션이 지원되지 않습니다. 프로세스를 즉시 끝냅니다. (ERROR: Input redirection is not supported, exiting the process immediately.)

PING -n 5 127.0.0.1 1>nul
Changed to this
```

> http://hanuli7.tistory.com/entry/JENKINS-HUDSON%EC%97%90%EC%84%9C-%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4-%EC%A2%85%EB%A3%8C%ED%95%98%EC%A7%80-%EC%95%8A%EA%B3%A0-%EA%B3%84%EC%86%8D-%EC%8B%A4%ED%96%89%EC%8B%9C%ED%82%A4%EA%B8%B0
