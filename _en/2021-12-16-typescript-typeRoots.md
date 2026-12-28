---
layout: post
title: "TypeScript: The typeRoots Compiler Option"
section: frontend
tags:
- typescript
- compile
- frontend
---


## When you set typeRoots, only the packages in those folders are included in compilation

```json
"typeRoots": [
  "node_modules/@types/!(node)"
],
```

> https://typescript-kr.github.io/pages/tsconfig.json.html
