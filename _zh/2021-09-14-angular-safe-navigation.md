---
layout: post
title: "Angular 模板中的可选链"
section: frontend
tags:
- angular
---

就像 JavaScript 中的可选链（optional chaining）一样，Angular 也有处理 null 的方法。


## 安全导航运算符（The safe navigation operator）
```
<h1 *ngIf="data?.details">Welcome to your life</h1>
```
