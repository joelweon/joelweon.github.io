---
layout: post
title: "JSP 列表中截断文字"
section: backend
tags:
- oracle
- ibatis
- iterate
---

#### 超出的文字用 ... 显示

在 title 中设置完整文本，鼠标悬停时显示全文。

```html
<td>
  <a href="javascript:void(0);" title="${ noticeVO.title }"><c:out value="${ fn:substring(noticeVO.title, 0, 30) }"/><c:if test='${ fn:length(noticeVO.title) > 35 }'><c:out value="..."/></c:if>
  </a>
</td>
```
