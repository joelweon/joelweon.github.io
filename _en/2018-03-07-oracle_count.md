---
layout:  post
title: "Oracle COUNT OVER and other analytic functions"
section: database
tags:
- database
- oracle
- count
---

COUNT(*) OVER () : count of all rows


COUNT(*) OVER (PARTITION BY column) : count per group


MAX(column) OVER() : maximum across all rows


MAX(column) OVER(PARTITION BY column) : maximum within the group


MIN(column) OVER () : minimum across all rows


MIN(column) OVER (PARTITION BY column) : minimum within the group


SUM(column) OVER () : sum of all rows


SUM(column) OVER (PARTITION BY column) : sum within the group


AVG(column) OVER () : average of all rows


AVG(column) OVER (PARTITION BY column) : average within the group


STDDEV(column) OVER () : standard deviation of all rows


STDDEV(column) OVER (PARTITION BY column) : standard deviation within the group


RATIO_TO_REPORT(column) OVER () : current row value/SUM(all row values). Multiply by 100 to show it as a percentage.


RATIO_TO_REPORT(column) OVER (PARTITION BY column) : current row value / SUM(group row values). Multiply by 100 to show it as a percentage.
