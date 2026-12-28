---
layout: post
title: "Linux file system commands"
section: server
tags:
- linux
- filesystem
- command
---

### List installed hard disks
sudo fdisk -l

### Check mounted file systems
df -T

### Format
mkfs.xfs -f /dev/sda1

### Mount
mount /dev/sda1 /home

### Unmount
umount /dev/sda1