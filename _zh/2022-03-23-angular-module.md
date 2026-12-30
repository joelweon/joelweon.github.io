---
layout: post
title: "Angular 模块"
description: "整理 Angular 的核心模块、共享模块和特性模块各自包含的内容，以及它们之间的 import 关系。"
section: frontend
tags:
- angular
---

> [ngModule - Angular docs](https://angular.kr/guide/ngmodules)

| 模块 | 概述 | 对象 |
|-------|--------------------------------------------------------------------------------------|-------------------------------------------|
| 核心模块 | 由整个应用中共同使用的构成要素组成的模块，在根模块中注册。<br/>核心模块注册到根模块，以单例方式使用。 | 整个应用中使用的数据服务、认证服务、认证守卫等 |
| 共享模块 | 由整个应用中共享的构成要素组成的模块，由功能模块导入。 | 整个应用中使用的组件、指令、管道等 |
| 功能模块 | 由关注点相似的构成要素组成的模块 | 构成特定页面的要素 |

## 核心模块（core.module）
- 在根模块中注册。
- 与共享模块类似，但以单例方式使用。（共享模块由功能模块使用。）
- 作为独立的要素，是为了简洁地管理而组成的模块。
- user.service.ts 这类全局使用的服务等（service 注册在 providers 中）

## 共享模块（shared.module）
- 主要由功能模块中共同使用的构成要素组成


## 功能模块（**.module）
- 一般以特定页面为单位组成

---
根模块 import 多个功能模块，并 import 核心模块。

共享模块不会 import 到根模块中，而是由功能模块 import 后使用。 

各功能模块 import 共享模块。

在 shared.module 中对 HeaderComponent 进行 declaration 和 exports。

Home 模块如下：
```typescript
{
    imports: [CommonModule, SharedModule,],
    declarations: [HomeComponent,],
    exports: [HomeComponent]
]  
```

---
## @NgModule 装饰器
### imports
- 存在依赖关系的 `Angular library module`
- 被称为功能模块（feature module）的子模块
- 路由模块
- 声明第三方模块

#### -> `Angular library module`
- Angular 提供的内置模块。
- 可以在 package.json 中查看。
- 只需将其中需要的模块写入根模块的 imports 即可。
- 根模块必须 import `BrowserModule`，子模块必须 import `CommonModule`。


### providers
- 声明服务的列表，服务是可注入的对象（injectable object）。
- 在根模块中声明的服务可以在整个应用中使用。

### declarations
- 组件
- 指令
- 声明管道的列表。
- 在模块中声明的构成要素可以在该模块中使用。

### bootstrap
- 在根模块中使用的属性，用来声明作为应用入口点（entry point）的根组件。



> 参考：[Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
