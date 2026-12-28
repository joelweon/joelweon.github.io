---
layout: post
title: "Running Jenkins on Tomcat"
section: server
tags:
- jenkins
- tomcat
- ci
---
#### Jenkins
- A continuous integration (CI) server
- Java-based open source
	- Jenkins is a web application.
	- It needs a servlet container.
- Extensible with plugins
	- More than 400 plugins can be added


#### Jenkins features

- **Integrate with repository**
- **Checkout the codes**
- Distributed Builds
- **Build and test**
- Generate test report
- Notification of results
- Archive and store in artifact repository
- **Deploy**


> https://www.slideshare.net/sunnykwak90/ss-59330863

***

- Windows 10 64bit
- apache-maven-3.5.0
- apache-tomcat-8.0.47
- Jenkins 2.73.2(LTS)
- jdk1.8.0_144
- eclipse egov 3.5.1


#### 1. Jenkins war file [Download] https://jenkins.io/

#### 2. The path is `<tomcat-path>/webapp`

#### 3. Add permissions to tomcat-users.xml in `<tomcat-path>/conf` to set up access

```xml
<role rolename="manager-gui"/>
<role rolename="manager-script"/>
<role rolename="manager-status"/>
<user username="admin" password="your-password" roles="manager-gui,manager-script,manager-status"/>


<!--
Insert role / user.
1. manager-gui : Used for the services Tomcat provides on the web.
2. manager-status : Used only to access the "Server Status" page.
3. manager-script : Seems to be used when deploying with scripts.
4. manager-jmx : Used when using jmx.
-->
```

#### 4. Change the port (server.xml)
`C:\server\apache-tomcat-8.5.20\conf`

```xml
<Connector port="9999" protocol="HTTP/1.1"
               connectionTimeout="20000"
               redirectPort="8443" />
<!-- Changed to 9999 -->
```

#### 5. Start the server
`C:\server\apache-tomcat-8.0.47\bin\startup.bat`

#### 6. Open Jenkins
`http://localhost:9999/jenkins/`
[![Entering the initial Jenkins administrator password](/assets/img/jenkins_pw.jpg)](/assets/img/jenkins_pw.jpg)

Enter the initial password found at the path shown

#### 7. Click Install suggested plugins

[![Choosing how to install Jenkins plugins](/assets/img/jenkins_install.jpg)](/assets/img/jenkins_install.jpg)
Installing..

[![Suggested Jenkins plugins being installed](/assets/img/jenkins_install2.jpg)](/assets/img/jenkins_install2.jpg)

#### 8. Configure the environment to connect Svn and automatically build and deploy to Tomcat
(Manage Jenkins > Global Tool Configuration)
If you check Install automatically, it downloads automatically after you enter an Oracle account.
I am going to use the local JDK, so I unchecked it.
Install Maven 3.5.0
-> It is installed automatically when a job runs.

[![JDK and Maven paths in Jenkins](/assets/img/jenkins.jpg)](/assets/img/jenkins.jpg)

#### 9. Install the plugin for deploying to tomcat
(Manage Jenkins > Manage Plugins)
Go to the Available tab and search for deploy. You need to install Deploy to container Plugin to be able to deploy to Tomcat after a build

[![Installing the Deploy to container plugin](/assets/img/jenkins_deploy.jpg)](/assets/img/jenkins_deploy.jpg)

#### 10. Jenkins New Item

[![Freestyle project selected for a new item](/assets/img/jenkins_test1.jpg)](/assets/img/jenkins_test1.jpg)

#### 11. Source Code Management

[![Subversion configured under source code management](/assets/img/jenkins_test2.jpg)](/assets/img/jenkins_test2.jpg)
  - Enter the URL
  - Credentials -> Add, then enter the ID/password


#### 12. Build Triggers

[![Poll SCM schedule under build triggers](/assets/img/jenkins_build.jpg)](/assets/img/jenkins_build.jpg)
Poll SCM : when the build will run (10 minutes in the picture)

#### 13. Build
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


#### 14. Post-build Actions

[![Post-build action deploying the WAR to Tomcat](/assets/img/jenkins_war.jpg)](/assets/img/jenkins_war.jpg)
Enter the information needed to deploy to the WAS container after the build.
- Enter the container information.
- Enter the manager information configured in tomcat.
- Set the tomcat url.



> http://hjw1456.tistory.com/21
