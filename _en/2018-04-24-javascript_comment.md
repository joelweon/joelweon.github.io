---
layout:  post
title: "The !-- comment in JavaScript"
section: frontend
tags:
- javascript
- comment
---




```javascript
<!-- //--> is an HTML comment.

So at first, the browser recognizes it as an HTML comment.

But if the browser has a built-in JavaScript (js below) engine, the content inside <!-- //--> within a <script> tag is then recognized as js source.

In the end, without a js engine and without the HTML comment, content the HTML parser doesn't know (function, for, if...) would cause browser errors. To prevent that, the js part is first commented out as HTML with <!-- //-->.

But all major browsers now have a built-in js engine, so there is no longer any need to comment out the inside of a <script> block as HTML with <!-- //-->.
```
