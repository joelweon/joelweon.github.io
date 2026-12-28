---
layout:  post
title: "A method for copying VOs"
section: backend
tags:
- database
- oracle
- count
---

import org.apache.commons.beanutils.BeanUtils;

BeanUtils.copyProperties(target, source);

Variables with the same name are set automatically.

Still need to test whether calling copyProperties twice overwrites or adds.
