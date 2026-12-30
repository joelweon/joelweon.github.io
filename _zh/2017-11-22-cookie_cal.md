---
layout: post
title: "Cookie"
description: "用 JavaScript Cookie 实现弹窗今日不再显示的代码：检查带日期的 Cookie，并且只在指定日期之前弹出窗口。"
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
		// 1 月从 0 开始
		var mm = today.getMonth() + 1;
		// getDay 返回星期几 /星期日:0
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
// 弹窗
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
	
<title> 系统暂停服务通知</title>
</head>
<body>
	<div class="check_wrap">
		<div class="check1">
			<ul>
				<li> 系统暂停服务通知</li>
			</ul>
		</div>
		<div class="check2">
			<ul>
				<li>由于更换老旧网络和服务器设备以及安装设备，系统将暂时停止使用。</li>
			</ul>
		</div>
	 	<div class="check3">
		    <ul>
		    	<li>作业时间 : 2016 年 11 月 25 日（周五）22:00 起</li>
		    	<li>至 2016 年 11 月 27 日（周日）24:00
		    </ul>
	    </div>
	    <div class="close">
			<a href="javascript:fnAbortSysPopup();">今天不再打开此窗口。</a>
			<span style="margin-left: 10px; margin-right: 10px;">|</span>
			<a href="javascript:fnPopClose();"><span style="font-size: 18px;">⌧</span>关闭</a>
		</div>
	</div>
</body>
</html>
```

在 JavaScript 日期中，new Date() 的 getMonth 从 0 开始表示 1 月。  
getDate 是日期 / getDat 是星期几（从星期日 0 开始）
