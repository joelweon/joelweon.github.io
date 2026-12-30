---
layout: post
title: "Design patterns (structural) with JavaScript"
description: "A list of 13 JavaScript design patterns, with the constructor pattern explained using the ES6 class syntax."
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
## Constructor pattern
ES6 introduced syntax for creating classes with a constructor.
- With constructor, you can define initialization code that runs when the instance object is initialized, before any other method is called.
- In fact, almost everything in JavaScript is an object, and classes are syntactic sugar over JavaScript's prototype-based approach to inheritance.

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

Ways to create an object
```javascript
const newObject1 = {};
const newObject2 = Object.create(Object.prototype);
const newObject3 = new Object();
```
