---
layout: post
title: "Fixing the Eclipse \"syntax error on tokens\" error"
section: tools
tags:
- eclipse
- error
- systax
---

1) Right-click the project.  
2) properties -> JavaScript -> Include Path -> Source  
3) Open the source folder and double-click Excluded  
4) Exclusion patterns: -> Add  
**/res/js/jquery/jquery*.min.js  
**/res/js/payplus_test_un.js  
**/res/mobile/js/jquery.js  

Add the sources that cause the error, like the ones above.
