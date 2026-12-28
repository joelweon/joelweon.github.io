---
layout: post
title: "Encoding Korean file names for download"
section: web
tags:
- encoding
- java
---

To avoid broken Korean characters when downloading files with Korean names, 
each browser needs to be handled differently.

First, you need logic like the following to tell the browsers apart.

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

Pass in the request as a parameter and it returns the matching browser.

Then branch again on the returned browser and set the file name.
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