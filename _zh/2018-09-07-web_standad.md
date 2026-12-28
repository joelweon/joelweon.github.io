---
layout: post
title: "Web 标准与无障碍"
section: web
tags:
- html
- css
---

1. title 属性只能在 head 中放置一次。

2. `<col width="5%"/>` 是 HTML5 之前的写法。

`<col style="width: 5%;"/>`  
或者  
`<col class="small-width"/>`  
需要改成这样。

3. `<li>` 之间不允许出现的代码
```
   
&#160;(Html Entity) /  &nbsp;(Decimal Code)
```
