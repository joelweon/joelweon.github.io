---
layout: post
title: "Linux 安装 Docker"
description: "在 Ubuntu 上添加 apt 仓库并安装 Docker CE 的步骤，以及安装后常用的 docker 命令。"
section: server
tags:
- linux
- docker
- install
---

### 1. Uninstall old versions
$ `sudo apt-get remove docker docker-engine docker.io containerd runc`

### 2. Update the apt package index:
$ `sudo apt-get update`

### 3. Install packages to allow apt to use a repository over HTTPS:
$ ```sudo apt-get install \
    apt-transport-https \
    ca-certificates \
    curl \
    gnupg-agent \
    software-properties-common```
### 4. Add Docker’s official GPG key:
```shell
$ curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo apt-key add -
```

### 5. `sudo apt-key fingerprint 0EBFCD88`

### 6. `sudo add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu $(. /etc/os-release; echo "$UBUNTU_CODENAME") stable"`

### 7. `sudo add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu $(. /etc/os-release; echo "$UBUNTU_CODENAME") stable"`

### 8. `sudo apt-get update`

### 9. `sudo apt-get install docker-ce`

***

`sudo docker ps`

`sudo docker image ls`

`sudo docker rm [container_id]`

`sudo docker rmi [image_id]`


`sudo docker run -p 3306:3306 --name mysql_joel -e MYSQL_ROOT_PASSWORD=<your-password> -e MYSQL_DATABASE=joeldatabase -e MYSQL_USER=joel -e MYSQL_PASSWORD=<your-password> -d mysql`

`sudo docker exec -i -t mysql_joel bash`  
`mysql -u root -p`

`docker run -p 5432:5432 -e POSTGRES_PASSWORD=<your-password> -e POSTGRES_USER=joel -e POSTGRES_DB=springboot --name postgres_boot -d postgres`


***
`docker run -p 5432:5432 -e POSTGRES_PASSWORD=<your-password> -e POSTGRES_USER=joel -e POSTGRES_DB=springboot --name postgres_boot -d postgres`

`docker exec -i -t postgres_boot bash`

`psql -U joel springboot`

`su - postgres`

`psql springboot`

#### 查看数据库
`\list`

#### 查看表
`\dt`

#### 查询
`SELECT * FROM account;`
