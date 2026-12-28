---
layout: post
title: "Difference between forward and redirect"
section: web
tags:
- forward
- redirect
---

### forward
1. The URL does not change
2. The request and response objects are kept.
3. Fast

When a request comes in, the Servlet receives it, finds the page that matches the request, and responds.
`RequestDispatcher rd
rd.forward;
`

### redirect
1. The URL changes (can be bookmarked)
2. The request and response objects are not kept.
3. Slow

`response.sendRedirect(page);`