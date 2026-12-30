---
layout: post
title: "Installing Wine on Linux (+ KakaoTalk)"
description: "How to add the right WineHQ repository for your Ubuntu version, install Wine, and run KakaoTalk on Linux."
section: etc
tags:
- linux
- install
---

`sudo dpkg --add-architecture i386`

`sudo wget -nc https://dl.winehq.org/wine-builds/Release.key`  
`sudo apt-key add Release.key`

### Add a different repository depending on the version
Ubuntu 19.04  
`sudo apt-add-repository 'deb https://dl.winehq.org/wine-builds/ubuntu/ disco main'`  
Ubuntu 18.10  
`sudo apt-add-repository 'deb https://dl.winehq.org/wine-builds/ubuntu/ cosmic main'`  
#### Ubuntu 18.04(Linux Mint 19.x)  
`sudo apt-add-repository 'deb https://dl.winehq.org/wine-builds/ubuntu/ bionic main'`  
Ubuntu 16.04(Linux Mint 18.x)  
`sudo apt-add-repository 'deb https://dl.winehq.org/wine-builds/ubuntu/ xenial main'`  

`sudo apt update`

### Install the stable version

#### Stable branch  
`sudo apt install --install-recommends winehq-stable`  
Development branch  
`sudo apt install --install-recommends winehq-devel`  
Staging branch  
`sudo apt install --install-recommends winehq-staging`

### Install KakaoTalk
`sudo apt-get install fonts-nanum*`

`sudo apt-get install --install-recommends winehq-stable`

### Check the installation
`which wine`  
`wine --version`

#### Create a ./wine folder in the home folder
`WINEARCH=win32 winecfg`

#### Install winetricks, DLLs and libraries
`sudo apt-get install winetricks`    
`winetricks gdiplus wmp9 riched20`

#### Run Kakao
`wine KakaoTalk_Setup.exe`

### The firewall blocking problem appears when the libraries above are not installed, so install them.