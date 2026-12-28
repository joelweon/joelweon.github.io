---
layout:  post
title: "JavaScript calendar setup (datepicker)"
section: frontend
tags:
- jquery
- javascript
- calendar
---


### Javascript

#### Common js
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
#### Page js
```javascript
$(document).ready(function() {
	// For a loop, set it up as below
	<c:forEach items="${sereList}" varStatus="status">
		toDatepicker('termEndDay${status.count}');
	</c:forEach>
});
```

#### Page jsp
```html
<input type="text" name="termEndDay${status.count}" id="termEndDay${status.count}" value="${result2.termEndDay}" readonly="true"/>
<a href="javascript:void(0);" onclick="openDatepicker('termEndDay${status.count}'); return false;" class="calendar_b" title="Select date"></a>
```
Just put the id on the input tag that will hold the date (the id created in ready).
The a tag uses openDatepicker
