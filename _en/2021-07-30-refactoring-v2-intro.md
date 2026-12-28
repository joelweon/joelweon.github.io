---
layout: post
title: "Refactoring, 2nd Edition: Introduction"
section: study
tags:
- refactoring
- javascript
- book
---



I have enjoyed refactoring since before Eclipse was born, back in the days of Visual Age for Java, which hardly anyone knows today, so translating this book meant a great deal to me personally. But my personal feelings are probably of no interest to you, the reader, and refactoring has by now become an essential skill for developers, so there should be no need to explain or stress it. So in place of a translator's preface, I would like to offer a few brief notes for readers of the Korean edition.

First, the translation is based on the web version of the original book. The author said that content in the web version would keep being updated even after the print book was published, and in fact, as I write this, 5 refactorings have been added and the example for 1 refactoring has been
expanded. All of these are reflected in the Korean edition too. If there are updates, announcements or other useful information after the Korean edition is published, I plan to share them through this GitHub page.

The web version of the original is accessible only to buyers of the original book after verification, so unfortunately I cannot share it directly with readers of the Korean edition.

Second, this book does not provide official source code (instead, I will point you to a link to code made by another reader, and I have made a backup just in case, so please refer to it if you want to practice). When you think about it, each example is modified over several steps, so simply comparing before and after the refactoring would not show the process of 'proceeding in small steps', and it was hard to find a suitable way to show every step-by-step change together with a proper explanation.

So, although it still leaves something to be desired, I reinforced a few things from an editorial standpoint to help readers understand at least a little better. Broadly, there are two.

Numbers in the mechanics and example explanations: In the original, the mechanics of each refactoring are not numbered, and the refactoring process in the examples almost never follows the mechanics exactly. Certain steps are skipped, the order is jumbled, or changes not mentioned in the mechanics are made. As the author explained in the preface, this is because the mechanics are only guidelines that assume a general situation, while the examples are specific situations. You should understand the concepts from this book, and in practice apply them to fit the situation you are in.

Whatever the reason, the result is that the mechanics and the examples do not match 1:1, and I felt this got in the way of following the content. So as a remedy, I numbered each step of the mechanics in the style [1], [2], [3], and in the example explanations I attached the number of each step where that step begins. As I said earlier, please keep in mind that steps are often skipped or out of order (if the numbers confuse you more, please ignore them).

Arrow comments: In the example code, the parts to pay attention to are emphasized in bold, but that alone does not make the meaning clear at a glance, so I added arrow comments in various places, as in the following example.

`totalAmount += **amountFor**(perf);     ← inline the thisAmount variable`

Third, the 2nd edition provides its examples in JavaScript code, which may be somewhat unfamiliar and confusing for readers who were expecting Java. If you are not familiar with JavaScript, knowing the following points as background before you start should help you read the code.

On object orientation: JavaScript began supporting object orientation with ES6 (ES2015), but it does not force you to use classes the way Java does. So the top level of the source code is often a function (as in C) rather than a class. The same goes for the examples in this book. Refactorings related to object orientation use classes, but elsewhere things are handled at the function level.

Function vs. method: The term 'function' is used by default, but 'method' is used in an object-oriented context. So, for example, 'Inline Function' and 'Inline Method' refer to the same refactoring, and only the context in which they are used differs.

Nested functions: JavaScript lets you define functions nested inside each other. When functions are nested, an inner function can access the function variables (variables whose scope is the function) defined in the outer function, as well as the other inner functions. It is the same as an instance method in Java being able to access fields and other instance methods.

Quite a lot of the example code consists of a top-level function and nested functions, which may be a little confusing for readers who have mainly dealt with Java-style code.

Naming and calling getters/setters: In Java, getters and setters are usually named in the form getX()/setX(...), with a prefix in front of the field name, and are called in exactly the same way as ordinary methods. In JavaScript, on the other hand, getter and setter names usually have no particular prefix, and you can call them as if you were working directly with an object's public fields. Take a look at the following code.
```javascript
class Person {
...
get name() {return this._name;} // getter
set name(arg) {this._name = arg;} // setter
}
```

```javascript
// in other code
let person = ... // Create a Person object.
console.log(person.name); // The getter is called.
person.name = "new name"; // The setter is called.
```

**Duck typing**: Java's type system distinguishes types based on 'name'. Even if classes A and B provide exactly the same fields and methods, they are treated as different classes because their class names differ. JavaScript, on the other hand, distinguishes types based on 'structure'. That is, regardless of the class name, any object that has the fields and methods befitting a type is considered to be of that type. The name duck typing comes from the analogy, "If a bird walks like a duck, swims like a duck and quacks like a duck, I will call that bird a duck." Even if the code is unfamiliar, there is no need to worry. As the author also said, this is not a refactoring book for JavaScript but a general-purpose refactoring book. The examples just happen to be written in JavaScript code (Java code shows up occasionally too).


Fourth, Java and C# have considerably more advanced automated refactoring tools than other programming languages. For example, IntelliJ IDEA, Eclipse and Visual Studio for C# each support dozens of refactorings at the IDE level. With automated refactoring tools you can perform a great many refactorings quickly and without errors, so once you get used to them, your coding productivity multiplies. On top of that, because you can change code this way and that without worry, you will feel your thinking about design become more flexible too.

Once you have read this book and become familiar with the concept of refactoring and general-purpose refactoring techniques, I hope you will look into which refactoring tools are available in the language you use and try them out. Java and C# developers in particular should be able to find links to the refactoring help pages of the major IDEs in the following document. Language-specific tools also provide a good number of language-specific refactorings that this book could not cover, so be sure to check them out.

> [Martin Fowler](https://refactoring.com/catalog/)  
[Translator's GitHub](https://github.com/WegraLee/Refactoring)  
Source of the above: https://github.com/WegraLee/Refactoring
