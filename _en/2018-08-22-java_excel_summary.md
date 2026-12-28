---
layout: post
title: "Java Excel notes (HSSF)"
section: backend
tags:
- oracle
- ibatis
- iterate
---

#### Source for file input/output
```
ServletOutputStream servletoutputstream = response.getOutputStream();
```
Use ServletOutputStream when writing output to the browser.

`response.reset();`
If the response has not been committed yet, you can use ServletResponse.reset() to clear the buffered response data, status code and response headers. If you are using Servlet 3.1 features, this method also clears any record of previously called ServletResonse.getWriter() or ServletResponse.getOutputStream(). In other words, it clears the data in the buffer.


```
response.reset(); // IE 8 Problem - not find page
response.setContentType("application/vnd.ms-excel;charset=euc-kr");
response.setHeader("Content-disposition", "attachment;filename=" + new String(("파일명.xls").getBytes("KSC5601"), "ISO8859_1")); // 파일명 = "filename"
```

```
Create the workbook
HSSFWorkbook wb = new HSSFWorkbook();
Create the sheet
HSSFSheet sheet = wb.createSheet();
Set the sheet name.
wb.setSheetName(sheetNumber, sheetNm);
```