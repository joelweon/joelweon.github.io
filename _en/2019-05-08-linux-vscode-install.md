---
layout: post
title: "Installing VS Code on Linux"
section: server
tags:
- linux
- vscode
- install
---

#### 1. Download the Microsoft GPG key and copy it to /etc/apt/trusted.gpg.d/.
$ `sudo sh -c 'curl https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > /etc/apt/trusted.gpg.d/microsoft.gpg'`

#### 2. Add the repository for downloading Visual Studio Code.
$ `sudo sh -c 'echo "deb [arch=amd64] https://packages.microsoft.com/repos/vscode stable main" > /etc/apt/sources.list.d/vscode.list'`

#### 3. Fetch the package list from the repository you added.
$ `sudo apt-get update`

#### 4. Install Visual Studio Code.
$ `sudo apt-get install code`

#### 5. You can run it from the terminal or the desktop environment.
$ `code`