---
layout:  post
title: "复制 VO 的方法"
section: backend
tags:
- database
- oracle
- count
---

import org.apache.commons.beanutils.BeanUtils;

BeanUtils.copyProperties(目标, 源);

变量名相同就会自动 set。

调用两次 copyProperties 时是覆盖还是 add，还需要测试。
