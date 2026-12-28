---
layout: post
title: "Newline Character Error in JavaScript"
section: frontend
tags:
- error
- carriage return
---


Because of how JavaScript works, putting in newline characters (\r\n) causes an error.

Solutions

Option 1) When first passing the value to JavaScript, replace the newline characters with `<br>` tags, and since it will go into a `TextArea`, turn the `<br>` tags back into newline characters.

Option 2) Fetch the value from the DB

Solved with option 1.

```java
<!-- Replace newline characters -->
<% pageContext.setAttribute("crlf","\r\n");%>
<% pageContext.setAttribute("lf","");%>

<a href="#" onclick="fncMsgAdd('${fn:replace(list.poolCont,crlf,'<br/>') }');"></a>
```
```javascript
function fncMsgAdd(content){
	var regex = /<br\s*[\/]?>/gi;
	content = content.replace(regex,"\r\n");
	window.opener.document.getElementById("mesgCone").value = content;
	window.close();
}
```
The `<br>` tags are handled with a regular expression.
