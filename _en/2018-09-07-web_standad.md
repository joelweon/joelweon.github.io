---
layout: post
title: "Web standards and accessibility"
section: web
tags:
- html
- css
---

1. The title attribute must be placed inside head only once.

2. `<col width="5%"/>` is the pre-HTML5 way.

`<col style="width: 5%;"/>`  
or  
`<col class="small-width"/>`  
It should be changed like this.

3. Code that is not allowed between `<li>` elements
```
   
&#160;(Html Entity) /  &nbsp;(Decimal Code)
```