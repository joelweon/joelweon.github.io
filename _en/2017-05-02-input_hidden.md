---
layout: post
title: "Making an Input Required and Submitting Its Value"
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

If there is a value and you set the input straight to disabled, the value is not submitted.  
-> Create one more input as hidden.
