---
layout: post
title: "Installing GitLab on WSL"
description: "Install GitLab on Ubuntu 20.04 under WSL, change its IP and port, use the gitlab-ctl commands, and set up the first admin account."
section: server
tags:
- git
- wsl
- install
---

# install gitlab in WSL
> Ubuntu20.04LTS

`sudo apt-get update`  
`sudo apt-get install -y curl openssh-server ca-certificates`

### Add the GitLab repository, then install
`curl https://packages.gitlab.com/install/repositories/gitlab/gitlab-ce/script.deb.sh | sudo bash`

`sudo EXTERNAL_URL="http://localhost:8888" apt-get install gitlab-ce`

### Set the IP and port (if you need to change them)
`sudo vi /etc/gitlab/gitlab.rb`

### Restart the service after changing gitlab.rb
`sudo gitlab-ctl reconfigure`

> For errors during installation, see below (related to runsv)

## After installation

### Check GitLab status
`sudo gitlab-ctl status`

### Stop GitLab
`sudo gitlab-ctl stop`

### Start GitLab
`sudo gitlab-ctl start`

### Apply GitLab settings
`sudo gitlab-ctl reconfigure`

---
### If gitlab-ctl fails, run runsvdir-start &
> warning: logrotate: unable to open supervise/ok: file does not exist`  
fail: logrotate: runsv not running

`sudo /opt/gitlab/embedded/bin/runsvdir-start &`

### Check the service
```
> ps -ef
root     10871 10853  0 15:07 pts/3    00:00:00 sudo /opt/gitlab/embedded/bin/runsvdir-start
```

### When you open localhost:8888, you are asked to enter the initial admin account

### If that does not appear, or you lose the password  
Reset it with `sudo gitlab-rake "gitlab:password:reset"`


---

### I am not sure about the parts below
### git settings
```
git config --global user.name "name"
git config --global user.email "email"

apt-get install libpcre3
gitlab-ctl reconfigure
gitlab-ctl status
gitlab-ctl restart
```

### Remove gitlab-ctl
`sudo gitlab-ctl stop`

`sudo apt-get remove gitlab-ce`

`rm -rf /var/opt/gitlab`  
--kill all process live

`sudo pkill -f gitlab`  
-- Remove paths

`sudo rm -rf /opt/gitlab`  
`sudo rm -rf /etc/gitlab`  
`sudo rm -rf /var/opt/gitlab`
