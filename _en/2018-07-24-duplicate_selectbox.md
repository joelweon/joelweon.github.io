---
layout:  post
title: "Cloning a select box"
section: frontend
tags:
- select
- javascript
- sql
---

### Cloning a select box

#### javascript
```javascript
/* clone select */
var list = new Array();

function fn_clone(currentCode, selectName, tdId) {
	// Remove when "Select" is chosen
	if (currentCode.value == "") {
		currentCode.remove();
		return;
	}

	// Check for duplicates
	$("select[name='"+selectName+"'] option:selected").each(function() {
		if (this.value != "") {
			list.push(this.value);
		}
	})
	list.splice(list.indexOf(currentCode.value),1);

	// Check whether the last select is empty
	var lastSelectVal = $("select[name='"+selectName+"']:last").val();

	for (var i in list) {
		if (currentCode.value == list[i]) {
			alert("You cannot select a duplicate value.");
			if (lastSelectVal == "") {
				currentCode.remove();
			} else {
				currentCode.value = "";
			}
			list = [];
			return;
		}
	}
	if (lastSelectVal != "") {
		$("select[name='"+selectName+"']:last").clone().appendTo($("#"+tdId+""));
	}
	list = [];
}
```

#### html
```html
<td colspan="3" id="selectPckageCode">
    <c:forTokens var="pckageCodeNmOne" items="${VO.pckageCodeNm}" delims=",">
        <select name="pckageCode" class="w_150" onchange="fn_clone(this,'pckageCode','selectPckageCode'); return false;">
            <option value="">Select</option>
            <c:forEach var="result" items="${code_001}" varStatus="status">
                <option value="${result.code}" <c:if test="${result.codeNm eq pckageCodeNmOne}">selected</c:if>><c:out value="${result.codeNm}"/></option>
            </c:forEach>
        </select>
     </c:forTokens>
     <select name="pckageCode" class="w_150" onchange="fn_clone(this,'pckageCode','selectPckageCode'); return false;">
        <option value="">Select</option>
        <c:forEach var="result" items="${code_001}" varStatus="status">
            <option value="${result.code}"><c:out value="${result.codeNm}"/></option>
        </c:forEach>
    </select>
</td>
```


### Passing an ID to get the values of comma-separated data

#### sql
```sql
(
SELECT wm_concat ((SELECT IDCODE.CODE_NM FROM LETTCCMMNDETAILCODE IDCODE WHERE IDCODE.CODE_ID = '001' AND IDCODE.CODE = txt))
FROM (
    SELECT TRIM (REGEXP_SUBSTR ((SELECT T.PCKAGE_CODE FROM TABLE_NAME T WHERE T.uniqueId = #uniqueId#), '[^' || ',' || ']+', 1, LEVEL)) AS txt, LEVEL
    FROM dual
    CONNECT BY INSTR ((SELECT T.PCKAGE_CODE FROM TABLE_NAME T WHERE T.uniqueId = #uniqueId#), ',', 1, LEVEL - 1) > 0)
)                                                                                                AS CodeNm
```
