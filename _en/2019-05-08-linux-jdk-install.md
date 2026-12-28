---
layout: post
title: "Installing the JDK on Linux"
section: server
tags:
- linux
- java
- install
---

### Install the JDK and set up symbolic links (path)

### Symbolic link manual mode and check (--config) 
1. Download the tar file from the official site
2. sudo update-alternatives --install /usr/bin/java java /home/oelo/dev/jdk/jdk-11.0.2/bin/java 1
3. sudo update-alternatives --config java
4. sudo update-alternatives --install /usr/bin/javac javac /home/oelo/dev/jdk/jdk-11.0.2/bin/javac 1
5. sudo update-alternatives --config javac


### Remove : 
`update-alternatives --remove <name> path/filename`
### Check the symbolic link list ( --display) : 
`update-alternatives --display <name>`