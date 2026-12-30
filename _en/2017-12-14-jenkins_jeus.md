---
layout:  post
title: "Jenkins with JEUS"
description: "Installing Jenkins as a Windows service, building SVN source with Maven, and deploying the result to JEUS 6, with screenshots."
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
- jre8 is installed automatically when you install Jenkins.

#### **1. Jenkins war file [download] https://jenkins.io/**

#### **2. Run cmd as administrator.**
`java -jar <jenkins-path>\jenkins.war --httpPort=8090`

#### **3. Go to localhost:8090**
Enter the initial password found at the path shown (the password also appears in the command window)
[![Entering the initial Jenkins administrator password](/assets/img/jenkins_pw.jpg)](/assets/img/jenkins_pw.jpg)
Install suggested plugins
[![Choosing how to install Jenkins plugins](/assets/img/jenkins_install.jpg)](/assets/img/jenkins_install.jpg)
[![Suggested Jenkins plugins being installed](/assets/img/jenkins_install2.jpg)](/assets/img/jenkins_install2.jpg)


#### **4. Change the port to 9999**
`C:\Users\<username>\.jenkins\jenkins.xml`

```xml
<arguments>-Xrs -Xmx256m -Dhudson.lifecycle=hudson.lifecycle.WindowsServiceLifecycle -jar "%BASE%\jenkins.war" --httpPort=9999 --webroot="%BASE%\war"</arguments>
```

#### **5. Install Jenkins as a service**

- Go to Manage Jenkins > Install as Windows Service
- Leave the path at its initial default. (where .jenkins is installed)
[![Installing Jenkins as a Windows service](/assets/img/jenkins_install_service.jpg)](/assets/img/jenkins_install_service.jpg)
- Check for the name jenkins in Services.
[![Jenkins in the Windows services list](/assets/img/jenkins_service.jpg)](/assets/img/jenkins_service.jpg)
Once the service is registered, the jenkins you started from the administrator cmd shuts down.

#### **6. Jenkins running as a service**
`Go to localhost:9999`

#### **7. Set up the environment to connect SVN and automatically build and deploy to Tomcat**
(Manage Jenkins > Global Tool Configuration)  
Set the paths of the jdk and maven you already have (jdk1.5.0_22(x86)/maven 3.0.4)

[![JDK and Maven paths in Jenkins](/assets/img/jenkins.jpg)](/assets/img/jenkins.jpg)

#### **8. Jenkins New Item**

[![Freestyle project selected for a new item](/assets/img/jenkins_test1.jpg)](/assets/img/jenkins_test1.jpg)

#### **9. Source Code Management**

[![Subversion configured under source code management](/assets/img/jenkins_test2.jpg)](/assets/img/jenkins_test2.jpg)
  - Enter the URL
  - Credentials -> Add, then enter the ID/password

#### **10. Build Triggers**

[![Poll SCM schedule under build triggers](/assets/img/jenkins_build.jpg)](/assets/img/jenkins_build.jpg)
Poll SCM : when the build should run (10 minutes in the screenshot)  
Set it to 2 minutes. `H/2 * * * *`  
Check that the time shown at the bottom is right.

#### **9. Connecting JEUS**

1) Click Invoke top-level Maven targets and enter the build information in the input fields.

Select the Maven Version  
Enter Goals –> clean package  
Click the Advanced button  
Enter POM – pom.xml (the location of pom.xml)

[![Jenkins build steps: run Maven, then restart the JEUS container](/assets/img/20171213_150400.jpg)](/assets/img/20171213_150400.jpg)

2) Run with timeout: if the build isn't done within 3 minutes, raise an error and end the build.

Time-out strategy : Absolute  
Timeout minutes : 3  
Build Step : Execute Windows batch command  
Enter the following in Command

```
Create start.bat in C:\TmaxSoft\JEUS6.0\bin
jeusadmin DESKTOP-0000000 -Uadministrator -P<your-password> startcon DESKTOP-0000000_container1

Create down.bat in C:\TmaxSoft\JEUS6.0\bin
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
### \<Other notes\>

#### Editing pom.xml for the Maven build in JENKINS (adding Web app libraries)
It can't pick up the libraries inside webapp.

```xml
<properties>
	...
  // added
  <webcontent-dir>${basedir}\src\main\webapp\WEB-INF\lib</webcontent-dir>
</properties>
...
	  <!-- Add Web app libraries for JENKINS -->
    <dependency>
      <groupId>webapp.commons</groupId>
      <artifactId>codec</artifactId>
      <version>1.3</version>
      <scope>system</scope>
      <systemPath>${webcontent-dir}\commons-codec-1.3.jar</systemPath>
    </dependency>
    ...
```
