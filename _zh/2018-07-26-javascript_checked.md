---
layout: post
title: "JavaScript 判断 checkbox 是否选中"
section: frontend
tags:
- javascript
---

```javascript
/* 修改文章 function */
function fn_egov_update() {
	frm = document.getElementById("voForm");

	/* 发送邮件 */
	if ($("#emailSndngAt").is(":checked")) {
		if ($("input[name='emailAdres']").val() != "") {
			$("#emailSndngAt").val("1");
		} else {
			alert("收件人邮箱不存在。");
			$("#emailSndngAt").prop("checked",false);
			return;
		}
	} else {
		$("#emailSndngAt").val("0");
	}

	// 校验
 	if (!validateMntnceReqVO(frm)) {
		return;
	} else {
		if (confirm("<spring:message code='common.save.msg' />")) {
		  	frm.action = "<c:url value='/home/updateMntnceReq.do'/>";
		    frm.submit();
		}
	}
}
```
