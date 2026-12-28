---
layout:  post
title: "Checking byte length in JavaScript"
section: frontend
tags:
- javascript
- encoding
---

### Checking the byte length of Korean text with JavaScript

Input that shows the byte count

```jsp
<input type="text" name="cretExhiConeLength" size="4" readonly="true">&nbsp;Bytes
```

Textarea to check
```jsp
<textarea rows="5" cols="68" name="cretExhiCone" onkeyup="fnByteCheck(this); return false;"></textarea>
```

```javasscript
// Byte check
function fnByteCheck(input) {
    var max_byte  = 4000;

    if(getByteLength(input) > max_byte){
        alert("4000 Byte "+ "<c:out value='${W107}' default='You have exceeded the character limit.!'/>");
        checkByteLen(input, 0, max_byte);
        input.focus();
    }

    $("input[name=" + input.name + "Length" + "]").val(getByteLength(input));
    }

/**
 * Check the byte length of a string
 * Korean: 3 bytes, others: 2 bytes, 1 byte, line break: 2 bytes
 */
function getByteLength(input) {
	
	var stringByteLength = 0;
	
	stringByteLength = (function(s,b,i,c){
		//Korean: 3 bytes, others: 2 bytes, 1 byte
	    //for(b=i=0;c=s.charCodeAt(i++);b+=c>>11?3:c>>7?2:1);
		//Korean: 3 bytes, others: 2 bytes, 1 byte, line break: 2 bytes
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
