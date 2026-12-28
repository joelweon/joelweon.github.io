---
layout: post
title: "Java Excel 整理（HSSF）"
section: backend
tags:
- oracle
- ibatis
- iterate
---

#### 用于文件输入输出的代码
```
ServletOutputStream servletoutputstream = response.getOutputStream();
```
向浏览器输出时使用 ServletOutputStream。

`response.reset();`
如果响应尚未提交，可以使用 ServletResponse.reset() 清除已缓冲的响应数据、状态码和响应头。如果正在使用 Servlet 3.1 的功能，该方法还会清除之前调用过 ServletResonse.getWriter() 或 ServletResponse.getOutputStream() 的记录。也就是说，会清除缓冲区中的数据。


```
response.reset(); // IE 8 Problem - not find page
response.setContentType("application/vnd.ms-excel;charset=euc-kr");
response.setHeader("Content-disposition", "attachment;filename=" + new String(("파일명.xls").getBytes("KSC5601"), "ISO8859_1")); // 파일명 = "文件名"
```

```
创建工作簿
HSSFWorkbook wb = new HSSFWorkbook();
创建工作表
HSSFSheet sheet = wb.createSheet();
设置工作表名称。
wb.setSheetName(sheetNumber, sheetNm);
```
