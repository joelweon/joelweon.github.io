---
layout: post
title: "韩文文件名下载编码"
section: web
tags:
- encoding
- java
---

下载韩文文件时，为了避免韩文乱码， 
需要针对不同的浏览器做不同的处理。

首先，为了区分浏览器，需要如下逻辑。

```
private String getBrowser(HttpServletRequestrequest) {

      String header =request.getHeader("User-Agent");

      if (header.contains("MSIE")) {

             return "MSIE";

      } else if(header.contains("Chrome")) {

             return "Chrome";

      } else if(header.contains("Opera")) {

             return "Opera";

      }

      return "Firefox";

}
```

把 request 作为参数传入，就会返回对应的浏览器。

再根据返回的浏览器进行分支，指定文件名。
```
String header = getBrowser(request);

if (header.contains("MSIE")) {

   String docName = URLEncoder.encode(fileName,"UTF-8").replaceAll("\\+", "%20");

   response.setHeader("Content-Disposition", "attachment;filename=" + docName + ";");

} else if (header.contains("Firefox")) {

    String docName = new String(fileName.getBytes("UTF-8"), "ISO-8859-1");

    response.setHeader("Content-Disposition", "attachment; filename=\"" + docName + "\"");

} else if (header.contains("Opera")) {

    String docName = new String(fileName.getBytes("UTF-8"), "ISO-8859-1");

    response.setHeader("Content-Disposition", "attachment; filename=\"" + docName + "\"");

} else if (header.contains("Chrome")) {

    String docName = new String(fileName.getBytes("UTF-8"), "ISO-8859-1");

    response.setHeader("Content-Disposition", "attachment; filename=\"" + docName + "\"");

}

response.setHeader("Content-Type", "application/octet-stream");

response.setContentLength((int)file.getSize());

response.setHeader("Content-Transfer-Encoding", "binary;");

response.setHeader("Pragma", "no-cache;");

response.setHeader("Expires", "-1;");
```
