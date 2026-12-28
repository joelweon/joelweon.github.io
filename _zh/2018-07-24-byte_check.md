---
layout:  post
title: "JavaScript 字节长度检查"
section: frontend
tags:
- javascript
- encoding
---

### 用 JavaScript 检查韩文字节数

显示字节数的 input

```jsp
<input type="text" name="cretExhiConeLength" size="4" readonly="true">&nbsp;Bytes
```

要检查字节数的 textarea
```jsp
<textarea rows="5" cols="68" name="cretExhiCone" onkeyup="fnByteCheck(this); return false;"></textarea>
```

```javasscript
// 字节检查
function fnByteCheck(input) {
    var max_byte  = 4000;

    if(getByteLength(input) > max_byte){
        alert("4000 Byte "+ "<c:out value='${W107}' default='已超出字符数限制。!'/>");
        checkByteLen(input, 0, max_byte);
        input.focus();
    }

    $("input[name=" + input.name + "Length" + "]").val(getByteLength(input));
    }

/**
 * 检查字符串的字节长度
 * 韩文: 3Byte, 其他: 2Byte, 1Byte, 换行: 2Byte
 */
function getByteLength(input) {
	
	var stringByteLength = 0;
	
	stringByteLength = (function(s,b,i,c){
		//韩文: 3Byte, 其他: 2Byte, 1Byte
	    //for(b=i=0;c=s.charCodeAt(i++);b+=c>>11?3:c>>7?2:1);
		//韩文: 3Byte, 其他: 2Byte, 1Byte, 换行: 2Byte
		for(b = i = 0; c = s.charCodeAt(i++); b += c>>11 ? 3 : c>>7 ? 2 : c>>4 ? 1 : c == 10 ? 2 : 1);
	    return b
	})(input.value);
	
	return stringByteLength;
}

function checkByteLen(inputObj, min, max){
	var dataLen = getByteLength(inputObj);
	var returnBoolean = dataLen >= min && dataLen <= max;
	if(!returnBoolean){
		inputObj.value = subStringChar(inputObj.value, max);
	}
	
	return returnBoolean;
}
```
