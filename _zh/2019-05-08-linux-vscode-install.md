---
layout: post
title: "Linux 安装 VS Code"
section: server
tags:
- linux
- vscode
- install
---

#### 1. 下载微软 GPG 密钥，并复制到 /etc/apt/trusted.gpg.d/ 路径。
$ `sudo sh -c 'curl https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > /etc/apt/trusted.gpg.d/microsoft.gpg'`

#### 2. 添加用于下载 Visual Studio Code 的软件源。
$ `sudo sh -c 'echo "deb [arch=amd64] https://packages.microsoft.com/repos/vscode stable main" > /etc/apt/sources.list.d/vscode.list'`

#### 3. 从添加的软件源获取软件包列表。
$ `sudo apt-get update`

#### 4. 安装 Visual Studio Code。
$ `sudo apt-get install code`

#### 5. 可以在终端或桌面环境中运行。
$ `code`
