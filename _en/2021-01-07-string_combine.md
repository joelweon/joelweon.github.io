---
layout: post
title: "Ways to Concatenate Strings in Java"
section: backend
tags:
- string
- java
---

### Notes on String concatenation

Use String.join when a delimiter is involved

StringBuffer in a multithreaded environment

In ordinary cases, concatenate with + -> since Java 1.5, + is converted to StringBuilder at compile time.

StringBuilder when looping or handling a lot of data
