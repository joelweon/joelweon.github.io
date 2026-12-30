---
layout: post
title: "Maven clean install"
description: "The mvn clean install options that build a Maven project while skipping the tests and the PMD check."
section: tools
tags:
- maven
- command
---

`mvn clean install -Dpmd.skip=true -Dmaven.test.skip=true`
