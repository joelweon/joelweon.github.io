---
layout: post
title: "在 WSL 中安装 GitLab"
description: "在 WSL 的 Ubuntu 20.04 上安装 GitLab，修改 IP 和端口，并整理 gitlab-ctl 命令与初始管理员账号设置。"
section: server
tags:
- git
- wsl
- install
---

# 在 WSL 中安装 GitLab
> Ubuntu20.04LTS

`sudo apt-get update`  
`sudo apt-get install -y curl openssh-server ca-certificates`

### 添加 GitLab 仓库后安装
`curl https://packages.gitlab.com/install/repositories/gitlab/gitlab-ce/script.deb.sh | sudo bash`

`sudo EXTERNAL_URL="http://localhost:8888" apt-get install gitlab-ce`

### 设置 IP、端口（需要修改时）
`sudo vi /etc/gitlab/gitlab.rb`

### 修改 gitlab.rb 后重启服务
`sudo gitlab-ctl reconfigure`

> 安装时出现的错误请看下文（与 runsv 相关）

## 安装后的操作

### 查看 GitLab 状态
`sudo gitlab-ctl status`

### 停止 GitLab
`sudo gitlab-ctl stop`

### 启动 GitLab
`sudo gitlab-ctl start`

### 应用 GitLab 配置
`sudo gitlab-ctl reconfigure`

---
### gitlab-ctl 出错时执行 runsvdir-start &
> warning: logrotate: unable to open supervise/ok: file does not exist`  
fail: logrotate: runsv not running

`sudo /opt/gitlab/embedded/bin/runsvdir-start &`

### 确认服务
```
> ps -ef
root     10871 10853  0 15:07 pts/3    00:00:00 sudo /opt/gitlab/embedded/bin/runsvdir-start
```

### 访问 localhost:8888 时会提示输入初始 admin 账户

### 如果没有出现，或者忘记了密码  
用 `sudo gitlab-rake "gitlab:password:reset"` 重置


---

### 以下内容不确定
### git 配置
```
git config --global user.name "姓名"
git config --global user.email "邮箱"

apt-get install libpcre3
gitlab-ctl reconfigure
gitlab-ctl status
gitlab-ctl restart
```

### 删除 gitlab-ctl
`sudo gitlab-ctl stop`

`sudo apt-get remove gitlab-ce`

`rm -rf /var/opt/gitlab`  
--杀掉所有存活的进程

`sudo pkill -f gitlab`  
-- 删除路径

`sudo rm -rf /opt/gitlab`  
`sudo rm -rf /etc/gitlab`  
`sudo rm -rf /var/opt/gitlab`
