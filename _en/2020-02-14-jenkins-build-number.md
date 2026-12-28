---
layout: post
title: "Setting a Fixed Jenkins Build Number"
section: server
tags:
- jenkins
- build number
---

### Manage Jenkins > Script Console
Jenkins.instance.getItemByFullName("Branches_1").updateNextBuildNumber(198)