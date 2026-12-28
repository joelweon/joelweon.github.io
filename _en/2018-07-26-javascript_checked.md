---
layout: post
title: "Checking whether a checkbox is checked in JavaScript"
section: frontend
tags:
- javascript
---

```javascript
/* Update post function */
function fn_egov_update() {
	frm = document.getElementById("voForm");

	/* Send email */
	if ($("#emailSndngAt").is(":checked")) {
		if ($("input[name='emailAdres']").val() != "") {
			$("#emailSndngAt").val("1");
		} else {
			alert("The recipient has no email address.");
			$("#emailSndngAt").prop("checked",false);
			return;
		}
	} else {
		$("#emailSndngAt").val("0");
	}

	// Validation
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
