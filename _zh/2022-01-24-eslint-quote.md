---
layout: post
title: "JavaScript 中单引号与双引号的使用比例"
section: frontend
tags:
- statistics
- quotation
---


我原本以为 JavaScript 的引号一般都使用单引号。

但在应用 ESLint 时，看到它默认使用 double，于是查了一下。

大多数 JavaScript 项目都使用 single。

|项目|single 比例|
|---|---|
|lodash|99% 的引号|
|chalk|100% 的引号|
|react|90% 的引号|
|request|97% 的引号|
|commander.js|97% 的引号|
|moment|90% 的引号|
|express|92% 的引号|
|tslib|100% 的引号|
|debug|97% 的引号|


[prettier](https://prettier.io/) 默认偏好 `"double"`  
[gjslint](https://developers.google.com/closure/utilities/)（Google Closure Linter）偏好 `'single'`  
[standard](https://www.npmjs.com/package/standard)（NPM 包）偏好 `'single'`  
[jslint](https://www.jslint.com/) 默认偏好 `"double"`
[eslint](https://eslint.org/) 默认偏好 `"double"`  
[TypeScript Contributors Coding Guidelines](https://github.com/Microsoft/TypeScript/wiki/Coding-guidelines) 偏好 `"double"`

> 参考 https://bytearcher.com/articles/single-or-double-quotes-strings-javascript/
