---
layout: post
title: "Linux 安装 Wine（+ KakaoTalk）"
description: "按 Ubuntu 版本添加 WineHQ 仓库并安装 Wine，在 Linux 上使用 KakaoTalk 的方法。"
section: etc
tags:
- linux
- install
---

`sudo dpkg --add-architecture i386`

`sudo wget -nc https://dl.winehq.org/wine-builds/Release.key`  
`sudo apt-key add Release.key`

### 根据版本添加不同的软件源
Ubuntu 19.04  
`sudo apt-add-repository 'deb https://dl.winehq.org/wine-builds/ubuntu/ disco main'`  
Ubuntu 18.10  
`sudo apt-add-repository 'deb https://dl.winehq.org/wine-builds/ubuntu/ cosmic main'`  
#### Ubuntu 18.04(Linux Mint 19.x)  
`sudo apt-add-repository 'deb https://dl.winehq.org/wine-builds/ubuntu/ bionic main'`  
Ubuntu 16.04(Linux Mint 18.x)  
`sudo apt-add-repository 'deb https://dl.winehq.org/wine-builds/ubuntu/ xenial main'`  

`sudo apt update`

### 安装稳定版

#### Stable branch  
`sudo apt install --install-recommends winehq-stable`  
Development branch  
`sudo apt install --install-recommends winehq-devel`  
Staging branch  
`sudo apt install --install-recommends winehq-staging`

### 安装 KakaoTalk
`sudo apt-get install fonts-nanum*`

`sudo apt-get install --install-recommends winehq-stable`

### 确认安装
`which wine`  
`wine --version`

#### 在 home 文件夹中创建 ./wine 文件夹
`WINEARCH=win32 winecfg`

#### 安装 winetricks，安装 DLL 和库
`sudo apt-get install winetricks`    
`winetricks gdiplus wmp9 riched20`

#### 运行 KakaoTalk
`wine KakaoTalk_Setup.exe`

### 防火墙拦截问题是因为没有安装上面的库，所以请安装这些库。
