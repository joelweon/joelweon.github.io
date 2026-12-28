---
layout:  post
title: "复制 selectBox"
section: frontend
tags:
- select
- javascript
- sql
---

### 复制 selectBox

#### javascript
```javascript
/* 复制 select */
var list = new Array();

function fn_clone(currentCode, selectName, tdId) {
	// 选中“请选择”时移除
	if (currentCode.value == "") {
		currentCode.remove();
		return;
	}

	// 重复检查
	$("select[name='"+selectName+"'] option:selected").each(function() {
		if (this.value != "") {
			list.push(this.value);
		}
	})
	list.splice(list.indexOf(currentCode.value),1);

	// 检查最后一个 select 是否为空值
	var lastSelectVal = $("select[name='"+selectName+"']:last").val();

	for (var i in list) {
		if (currentCode.value == list[i]) {
			alert("不能选择重复的值。");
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
            <option value="">请选择</option>
            <c:forEach var="result" items="${code_001}" varStatus="status">
                <option value="${result.code}" <c:if test="${result.codeNm eq pckageCodeNmOne}">selected</c:if>><c:out value="${result.codeNm}"/></option>
            </c:forEach>
        </select>
     </c:forTokens>
     <select name="pckageCode" class="w_150" onchange="fn_clone(this,'pckageCode','selectPckageCode'); return false;">
        <option value="">请选择</option>
        <c:forEach var="result" items="${code_001}" varStatus="status">
            <option value="${result.code}"><c:out value="${result.codeNm}"/></option>
        </c:forEach>
    </select>
</td>
```


### 传入 ID，获取以逗号分隔存储的数据的值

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
