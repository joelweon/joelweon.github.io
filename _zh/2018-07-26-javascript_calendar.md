---
layout:  post
title: "JavaScript 日历设置（datepicker）"
section: frontend
tags:
- jquery
- javascript
- calendar
---


### Javascript

#### 公共部分 js
```javascript

function toDatepicker(objId)
{

	$('#'+objId).datepicker({
		changeMonth: true,
		changeYear: true,
//		yearRange: '2000:'+(new Date()).getFullYear()
//		yearRange: 'c-100:c+5'
    yearRange: '-100:+5'
	});
}
function openDatepicker(objId)
{
	$('#'+objId).focus();
}
```
#### 对应页面 js
```javascript
$(document).ready(function() {
	// 如果是循环，按下面这样设置
	<c:forEach items="${sereList}" varStatus="status">
		toDatepicker('termEndDay${status.count}');
	</c:forEach>
});
```

#### 对应页面 jsp
```html
<input type="text" name="termEndDay${status.count}" id="termEndDay${status.count}" value="${result2.termEndDay}" readonly="true"/>
<a href="javascript:void(0);" onclick="openDatepicker('termEndDay${status.count}'); return false;" class="calendar_b" title="选择日期"></a>
```
在要填入日期的 input 标签中加上 id 即可（在 ready 中生成的 id）。
a 标签使用 openDatepicker
