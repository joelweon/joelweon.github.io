---
layout: post
title: "设计模式（结构型模式）with JavaScript"
description: "列出 13 种 JavaScript 设计模式，并用 ES6 class 语法讲解其中的构造器（Constructor）模式。"
section: study
tags:
- design-pattern
- javascript
---

1. [Constructor Pattern]
2. [Module Pattern]
3. [Revealing Module Pattern]
4. [Singleton Pattern]
5. [Observer Pattern]
6. [Mediator Pattern]
7. [Prototype Pattern]
8. [Command Pattern]
9. [Facade Pattern]
10. [Factory Pattern] 
11. [Mixin Pattern] 
12. [Decorator Pattern]
13. [Flyweight Pattern]

---
## 构造器（Constructor）模式
从 ES6 开始，引入了用构造器创建类的语法。
- 使用 constructor，可以定义在初始化实例对象时执行的初始化代码，其执行时机早于其他所有方法调用。
- 实际上，JavaScript 中几乎一切都是对象，而类是 JavaScript 基于原型的继承方式的语法糖。

```javascript
class Polygon {
  constructor() {
    this.name = 'Polygon';
  }
}

const poly1 = new Polygon();

console.log(poly1.name);
```
> [constructor-MDN(ko)](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Classes/constructor)

创建对象的方法
```javascript
const newObject1 = {};
const newObject2 = Object.create(Object.prototype);
const newObject3 = new Object();
```
