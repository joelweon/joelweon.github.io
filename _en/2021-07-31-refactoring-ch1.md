---
layout: post
title: "Refactoring, 2nd Edition: Chapter 1"
section: study
tags:
- refactoring
- javascript
- book
---

> These are personal study notes I am writing up while reading Refactoring, 2nd Edition.

# Refactoring_v2 by Martin Fowler

There is a theater company that takes commissions to perform various plays.

It sets the price based on the genre of the play and the size of the audience.  
Currently it performs only tragedies and comedies.

Separately from the performance fee, it gives out points, which can be used for a discount on the fee for the next commission.

## Extract Function (6.1)
amountFor()
***
## Replace Temp with Query (7.4)
## Inline Variable (6.4)
### Remove the play variable
Remove the play variable and inline it as playFor().  
The play parameter of amountFor() comes from the individual performance (aPerformance), so there was no need to pass it as a parameter in the first place.  
Just compute it again inside amountFor(). Temporary variables are what make things complicated when you break functions into small pieces.

### Remove the thisAmount variable
Remove the thisAmount variable and inline it as amountFor(perf).

Performance lookup goes from once per loop -> 3 times per loop  
No big effect on performance, and refactored code is much easier to speed up.  
=> Remove local variables first, before extracting. - There is less scope to worry about.
***
