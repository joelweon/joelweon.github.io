---
layout:  post
title: "A method for copying VOs"
description: "Copy fields with the same name from one VO to another in a single call with copyProperties from Apache Commons BeanUtils."
section: backend
tags:
- java
---

import org.apache.commons.beanutils.BeanUtils;

BeanUtils.copyProperties(target, source);

Variables with the same name are set automatically.

Still need to test whether calling copyProperties twice overwrites or adds.
