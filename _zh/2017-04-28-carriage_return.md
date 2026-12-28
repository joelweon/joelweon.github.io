---
layout: post
title: "JavaScript 换行符错误"
section: frontend
tags:
- error
- carriage return
---


由于 Javascript 的特性，放入换行符（\r\n）会发生错误。

解决方法

方案 1）最初把值传给 JavaScript 时，将换行符替换为 `<br>` 标签；因为之后要放入 `TextArea`，所以再把 `<br>` 标签还原为换行符。

方案 2）从 DB 中获取值

用方案 1 解决。

```java
<!-- 替换换行符 -->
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
使用正则表达式处理 `<br>` 标签。
