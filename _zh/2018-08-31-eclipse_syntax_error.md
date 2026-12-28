---
layout: post
title: "解决 Eclipse 的 syntax error on tokens 错误"
section: tools
tags:
- eclipse
- error
- systax
---

1) 右键点击项目。  
2) properties -> JavaScript -> Include Path -> Source  
3) 展开源文件夹，双击 Excluded  
4) Exclusion patterns: -> Add  
**/res/js/jquery/jquery*.min.js  
**/res/js/payplus_test_un.js  
**/res/mobile/js/jquery.js  

像这样把对应的报错源文件添加进去即可。
