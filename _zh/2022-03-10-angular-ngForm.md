---
layout: post
title: "Angular 中的 ngForm"
section: frontend
tags:
- ngForm
- angular
---

## ngForm 指令
管理整个模板驱动表单的指令。  
只要在根模块中添加 `FormsModule`，即使不单独声明 NgForm 指令，  
所有 `<form>` 元素也会自动应用 NgForm 指令，作为模板驱动表单运行。  
这样一来，就会使用`模板驱动表单`提供的有效性验证，而不是 `HTML 标准表单`提供的有效性验证。

### 禁用 HTML 标准表单
- 由于要使用模板驱动表单提供的有效性验证，因此添加 `novalidate`

```html
<form novalidate></form>
```

### 禁用模板驱动表单
- 取消因添加 `FormsModule` 而自动应用的 `NgForm 指令`（作为 HTML 标准表单运行）

```html
<form ngNoForm></form>
```

HTML 标准表单在点击 `submit` 按钮时，会将表单数据发送到服务器并刷新页面。  
而应用了 `NgForm 指令`的`模板驱动表单`会拦截 `submit` 事件，发送表单数据并阻止页面跳转的默认行为。  
因此，在模板驱动表单中，使用 `NgForm` 指令发出的 ngSubmit 事件来代替 `submit` 事件。
```html
<form #userForm="ngForm" (ngSubmit)="onNgSubmit(userForm)" novalidate></form>
```
将 `NgForm 实例`而不是`原生 DOM` 赋值给 `userForm` 引用变量，并调用 `onNgSubmit()`

> 参考：[Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
