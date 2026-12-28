---
layout: post
title: "Angular 的构成要素"
section: frontend
tags:
- angular
- frontend
---

## Angular 是 CBD（基于组件的开发）。

### 组件（Component）
组件由模板、元数据和组件类构成，并通过数据绑定连接起来。
组件的主要作用是创建和管理构成画面的视图（View），
画面由 1 个以上的组件组装而成。

### 指令（Directive）
指令是把可在整个应用程序中使用的、与视图相关的公共关注点从组件中分离出来
加以实现的，可以降低组件的复杂度并提高可读性。指令可以分为结构型指令（structural directive）
和属性型指令（attribute directive），从大的框架来看，组件也可以
归类为指令。

### 服务（Service）
负责各种用途的应用程序公共逻辑。用于从组件中分离出
应用程序的全局关注点，并编写为可以进行依赖注入的类。

### 路由器（Router）
通过替换组件的方式切换视图，从而实现画面之间的跳转。

### 模块（Module）
指把功能上相关的构成要素组合成一个单元的机制。
模块是把相关功能聚集在一起的功能块，形成构成应用程序的一个单元。
模块可以与其他模块结合，Angular 通过组合多个模块来构成应用程序。
组件、指令、管道、服务等 Angular 构成要素必须在模块中注册后才能使用。

### 装饰器的种类
- 类装饰器：`@Component`, `@NgModule`, `@Directive`, `@Injectable`, `@Pipe` 
- 属性装饰器：`@HostBinding`, `@Input`, `@Output`, `@ViewChild`, `@ViewChildren`, `@ComponentChild`, `@ComponentChildren`
- 方法装饰器：`@HostListener` 
- 参数装饰器：`@Inject`

> 参考）  
> [Angular Essentials](http://www.yes24.com/Product/Goods/62063090)  
> [Angular 概述 - Angular docs](https://angular.kr/guide/architecture)
