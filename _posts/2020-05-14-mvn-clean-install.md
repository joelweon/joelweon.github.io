---
layout:  post
title: maven clean install
description: "Maven에서 테스트와 PMD 검사를 건너뛰고 빌드하는 mvn clean install 옵션입니다."
section: tools
tags:
- maven
- command
---

`mvn clean install -Dpmd.skip=true -Dmaven.test.skip=true`
