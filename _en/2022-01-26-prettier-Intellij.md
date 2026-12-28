---
layout: post
title: "Making IntelliJ Code Style Compatible with Prettier (ESLint)"
section: tools
tags:
- prettier
- eslint
- formatter
- intellij
---

When you auto-format, the code is changed by the formatter set in IntelliJ.
> `Editor location: Settings | Editor | Code Style | TypeScript`

### Avoiding conflicts when you auto-format (`Ctrl + Alt + L`) after Fix ESLint


## 1. Keep `{}` as it was even after auto-formatting
![code_style1.png](/assets/img/code_style1.png)
#### Fix turns it into `{}`. -> Auto-formatting turns it into the code below. -> Keep the original spacing with the setting above
```javascript
export class PrivateDataAccLogModule {
}
```

## 2. Add spaces in import braces / objects
![code_style2.png](/assets/img/code_style2.png)

## 3. Break long import statements onto new lines (Chop down if long)
![code_style3.png](/assets/img/code_style3.png)
