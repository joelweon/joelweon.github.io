---
layout: post
title: "Single vs. Double Quotes: Usage Ratio in JavaScript"
section: frontend
tags:
- statistics
- quotation
---


I used to think that single quotes were the norm in JavaScript.

But while setting up ESLint, I saw that it uses double by default, so I looked into it.

Most JavaScript projects use single quotes heavily.

|Project|Single quote ratio|
|---|---|
|lodash|99% of quotes|
|chalk|100% of quotes|
|react|90% of quotes|
|request|97% of quotes|
|commander.js|97% of quotes|
|moment|90% of quotes|
|express|92% of quotes|
|tslib|100% of quotes|
|debug|97% of quotes|


[prettier](https://prettier.io/) prefers `"double"` by default  
[gjslint](https://developers.google.com/closure/utilities/) (Google Closure Linter) prefers `'single'`  
[standard](https://www.npmjs.com/package/standard) (NPM package) prefers `'single'`  
[jslint](https://www.jslint.com/) prefers `"double"` by default
[eslint](https://eslint.org/) prefers `"double"` by default  
[TypeScript Contributors Coding Guidelines](https://github.com/Microsoft/TypeScript/wiki/Coding-guidelines) prefers `"double"`

> Reference https://bytearcher.com/articles/single-or-double-quotes-strings-javascript/
