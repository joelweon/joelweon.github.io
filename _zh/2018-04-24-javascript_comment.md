---
layout:  post
title: "JavaScript 中的 !-- 注释"
section: frontend
tags:
- javascript
- comment
---




```javascript
<!-- //--> 是 HTML 注释。

所以浏览器首先会把它识别为 HTML 注释。

但是，如果浏览器内置了 JavaScript（以下简称 js）引擎，<script> 标签内 <!-- //--> 中的内容就会被重新识别为 js 源码。

也就是说，在没有 js 引擎的情况下，如果没有 html 注释，HTML 解析器会因为不认识的内容（function、for、if...）而导致浏览器出错，为了防止这种情况，才先用 <!-- //--> 把 js 部分作为 HTML 注释处理。

但是目前主流浏览器都内置了 js 引擎，因此不再需要用 <!-- //--> 把 <script> 块内部作为 HTML 注释处理。
```
