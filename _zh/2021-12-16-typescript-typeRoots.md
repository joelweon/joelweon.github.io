---
layout: post
title: "TypeScript 的 typeRoots 编译选项"
section: frontend
tags:
- typescript
- compile
- frontend
---


## 设置 typeRoots 后，只有该文件夹中的包会被包含在编译中

```json
"typeRoots": [
  "node_modules/@types/!(node)"
],
```

> https://typescript-kr.github.io/pages/tsconfig.json.html
