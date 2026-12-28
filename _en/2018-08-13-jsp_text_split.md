---
layout: post
title: "Truncating text in a JSP list"
section: backend
tags:
- oracle
- ibatis
- iterate
---

#### Show ... for text over the limit

Set the full text in title so that it appears on mouse hover.

```html
<td>
  <a href="javascript:void(0);" title="${ noticeVO.title }"><c:out value="${ fn:substring(noticeVO.title, 0, 30) }"/><c:if test='${ fn:length(noticeVO.title) > 35 }'><c:out value="..."/></c:if>
  </a>
</td>
```
