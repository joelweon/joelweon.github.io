---
layout: post
title: "设置 input 必填值并提交数据"
section: backend
tags:
- error
- input
---


```html
<input type="checkbox" checked="true" disabled />
<input type="hidden" value="A" id="a1" name="artiTitl" 
  <c:if test='${fn:indexOf(accnReguVO.artiTitl,"A") > -1 || fn:indexOf(accnReguVO.artiTitl,"C") > -1}'>checked="true"
  </c:if>
```

如果 input 有 value 值，直接设为 disabled 的话，value 值不会被提交。  
-> 再创建一个 hidden 类型的 input。
