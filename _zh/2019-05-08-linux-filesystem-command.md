---
layout: post
title: "Linux 文件系统相关命令"
section: server
tags:
- linux
- filesystem
- command
---

### 列出已安装的硬盘
sudo fdisk -l

### 查看已挂载的文件系统
df -T

### 格式化
mkfs.xfs -f /dev/sda1

### 挂载
mount /dev/sda1 /home

### 卸载
umount /dev/sda1
