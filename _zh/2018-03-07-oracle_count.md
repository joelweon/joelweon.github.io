---
layout:  post
title: "Oracle COUNT OVER 等分析函数"
section: database
tags:
- database
- oracle
- count
---

COUNT(*) OVER () : 所有行的计数


COUNT(*) OVER (PARTITION BY column) : 按组分别计数


MAX(column) OVER() : 所有行中的最大值


MAX(column) OVER(PARTITION BY column) : 组内最大值


MIN(column) OVER () : 所有行中的最小值


MIN(column) OVER (PARTITION BY column) : 组内最小值


SUM(column) OVER () : 所有行的合计


SUM(column) OVER (PARTITION BY column) : 组内合计


AVG(column) OVER () : 所有行的平均值


AVG(column) OVER (PARTITION BY column) : 组内平均值


STDDEV(column) OVER () : 所有行的标准差


STDDEV(column) OVER (PARTITION BY column) : 组内标准差


RATIO_TO_REPORT(column) OVER () : 当前行的值/SUM(所有行的值)，要用百分比表示时乘以 100 即可。


RATIO_TO_REPORT(column) OVER (PARTITION BY column) : 当前行的值 / SUM(组内行的值)，要用百分比表示时乘以 100 即可。
