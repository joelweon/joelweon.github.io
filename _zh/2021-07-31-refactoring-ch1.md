---
layout: post
title: "《重构（第 2 版）》：第 1 章"
section: study
tags:
- refactoring
- javascript
- book
---

> 这是我阅读《重构（第 2 版）》时整理的个人学习笔记。

# Refactoring_v2 by Martin Fowler

有一个剧团，接受外部委托演出各种戏剧。

根据戏剧的类型和观众规模来确定费用。  
目前只演出悲剧（tragedy）和喜剧（comedy）。

除演出费外，还会发放积分，下次委托时可以用来抵扣演出费。

## 提炼函数（6.1）
amountFor()
***
## 以查询取代临时变量（7.4）
## 内联变量（6.4）
### 去除 play 变量
去除 play 变量，并内联为 playFor()。  
amountFor() 的参数 play 是从单场演出（aPerformance）中获取的，所以本来就不需要作为参数传递。  
只要在 amountFor() 内部重新计算即可。临时变量是在把函数拆小时使其变复杂的因素。

### 去除 thisAmount 变量
去除 thisAmount 变量，并内联为 amountFor(perf)。

查询演出：每次 loop 1 次 -> 每次 loop 3 次  
对性能影响不大，而且重构后的代码更容易改善性能。  
=> 在提炼之前先去除局部变量。- 需要关注的作用域会减少。
***
