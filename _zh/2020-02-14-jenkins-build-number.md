---
layout: post
title: "固定 Jenkins 构建号"
section: server
tags:
- jenkins
- build number
---

### 系统管理 (Manage Jenkins) > 脚本命令行 (Script Console)
Jenkins.instance.getItemByFullName("Branches_1").updateNextBuildNumber(198)
