---
layout: post
title: "Maven clean install"
description: "使用 mvn clean install 构建 Maven 项目时，跳过测试和 PMD 检查的选项。"
section: tools
tags:
- maven
- command
---

`mvn clean install -Dpmd.skip=true -Dmaven.test.skip=true`
