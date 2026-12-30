---
layout:  post
title: "复制 VO 的方法"
description: "使用 Apache Commons BeanUtils 的 copyProperties，一次性复制 VO 之间同名字段的值。"
section: backend
tags:
- java
---

import org.apache.commons.beanutils.BeanUtils;

BeanUtils.copyProperties(目标, 源);

变量名相同就会自动 set。

调用两次 copyProperties 时是覆盖还是 add，还需要测试。
