---
layout: post
title: "修改 IntelliJ Code Style 以兼容 Prettier（ESLint）"
section: tools
tags:
- prettier
- eslint
- formatter
- intellij
---

执行自动格式化时，代码会按照 IntelliJ 中应用的 formatter 发生改变。
> `编辑器位置: Settings | Editor | Code Style | TypeScript`

### 避免 Fix ESLint 后执行自动格式化（`Ctrl + Alt + L`）时发生冲突


## 1. 自动格式化后也保持原来的 `{}`
![code_style1.png](/assets/img/code_style1.png)
#### Fix 后会变成 `{}`。-> 自动格式化后会变成下面这样。-> 用上面的设置保持原有空格
```javascript
export class PrivateDataAccLogModule {
}
```

## 2. 在 import braces / Object 中加入空格
![code_style2.png](/assets/img/code_style2.png)

## 3. import 语句过长时换行（Chop down if long）
![code_style3.png](/assets/img/code_style3.png)
