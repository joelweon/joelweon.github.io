---
layout: post
title: "Cookies"
description: "JavaScript code that uses a dated cookie to stop showing a popup for the day, and only opens the popup until a set end date."
section: web
tags:
- cookie
- javascript
---

```javascript
//layout
	function fnSysPopup(){
		
		var today = new Date();
		var yyyy = today.getFullYear();
		var mm = today.getMonth() + 1;
		var dd = today.getDate();
		var date = yyyy.toString() + mm.toString() + dd.toString();
		
		if(fnGetCookie('sysPopup' + date) == null || fnGetCookie('sysPopup' + date) == ''){
			
			var option = "resizable=yes, scrolbars=yes, toolbar=no, width=520px, height=360px, status=yes, location=no, directory=no, number=no";
			var win = window.open("", "systemPopup", option);
			win.focus();
			win.location.href = getContextPath() + "/systemPopup.html";
		} else {
			
		}
	}
	
	function fnSysTempPopup(){
		
		var today = new Date();
		var yyyy = today.getFullYear();
		var mm = today.getMonth() + 1;
		var dd = today.getDate();
		var date = yyyy.toString() + mm.toString() + dd.toString();
		if(fnGetCookie('sysTempPopup' + date) == null || fnGetCookie('sysTempPopup' + date) == ''){
			
			var option = "resizable=yes, scrolbars=yes, toolbar=no, width=520px, height=360px, status=yes, location=no, directory=no, number=no, top=100px, left=100px";
			var win = window.open("", "systemTempPopup", option);
			win.focus();
			win.location.href = getContextPath() + "/systemTempPopup.html";
		} else {
			
		}
	}
	
	window.onload=function(){
		
		var today = new Date();
		var yyyy = today.getFullYear();
		// January starts at 0
		var mm = today.getMonth() + 1;
		// getDay returns the day of the week /Sunday:0
		var dd = today.getDate();
		var date = yyyy.toString() + mm.toString() + dd.toString();
		
		var endDate = 20171123;

		if (Number(date) <= endDate) {
			fnSysPopup();
			fnSysTempPopup();
		};
  };
```

```javascript
// popup
<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
	<script type="text/javascript">
		
		function fnAbortSysPopup(){
			
			var today = new Date();
			var yyyy = today.getFullYear();
			var mm = today.getMonth() + 1;
			var dd = today.getDate();
			var name = 'sysPopup' + yyyy.toString() + mm.toString() + dd.toString();

			fnSetCookie(name, 'sysPopup', 1);
			window.close();
		}
		
		function fnPopClose(){
			window.close();
		}
	</script>
	
	<style type="text/css">
		<!--
		body {
			margin: 0 auto;
			padding: 0;font-family: "맑은 고딕", "Malgun Gothic", 돋움, Dotum, Tahoma, Geneva, sans-serif;
		}
		
		p, img, ul, li, div, a {padding:0; margin:0;}
		img { border:0;}
		ul,ol,li{list-style:none;}
		
		.check_wrap { width:500px; height:350px; background-image:url(/res/images/systemPopup2.gif); background-repeat:no-repeat; margin: 0 auto; margin-top: 5px;}
		.check1 { float:left; width:380px; margin-top: 25px; margin-left: 20px; height:40px; line-height:40px; font-size:18px; font-weight:bold; }
		.check2 { float:left; width:380px; margin-top: 25px; margin-left: 20px; height:40px; line-height:30px; font-size:16px; font-weight:bold; }
		.check3 { float:left; width:380px; margin:85px 60px 0 60px; height:40px; line-height:40px; font-size:18px; font-weight:bold; text-align:center; }
		.close{text-align: center; padding-top: 315px;}
		-->
	</style>
	
<title> Notice of Temporary System Outage</title>
</head>
<body>
	<div class="check_wrap">
		<div class="check1">
			<ul>
				<li> Notice of Temporary System Outage</li>
			</ul>
		</div>
		<div class="check2">
			<ul>
				<li>The system will be temporarily unavailable while aging network and server equipment is replaced and new equipment is installed.</li>
			</ul>
		</div>
	 	<div class="check3">
		    <ul>
		    	<li>Work period : from Fri, Nov 25, 2016 22:00</li>
		    	<li>to Sun, Nov 27, 2016 24:00
		    </ul>
	    </div>
	    <div class="close">
			<a href="javascript:fnAbortSysPopup();">Do not open this window again today.</a>
			<span style="margin-left: 10px; margin-right: 10px;">|</span>
			<a href="javascript:fnPopClose();"><span style="font-size: 18px;">⌧</span>Close</a>
		</div>
	</div>
</body>
</html>
```

In JavaScript dates, new Date() getMonth starts at 0 for January.  
getDate is the date / getDat is the day of the week (Sunday is 0)
