---
layout: post
title: "Making an Input Required and Submitting Its Value"
description: "A disabled checkbox does not submit its value. Add a hidden input next to it so the required value still reaches the server (JSP, JSTL)."
section: backend
tags:
- html
- jsp
---


```html
<input type="checkbox" checked="true" disabled />
<input type="hidden" value="A" id="a1" name="artiTitl" 
  <c:if test='${fn:indexOf(accnReguVO.artiTitl,"A") > -1 || fn:indexOf(accnReguVO.artiTitl,"C") > -1}'>checked="true"
  </c:if>
```

If there is a value and you set the input straight to disabled, the value is not submitted.  
-> Create one more input as hidden.
