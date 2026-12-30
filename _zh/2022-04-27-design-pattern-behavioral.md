---
layout: post
title: "设计模式（行为型模式）with Java"
description: "用 Java 示例整理行为型设计模式：责任链、命令、观察者、状态、策略、模板方法、访问者等。"
section: study
tags:
- design-pattern
- java
---

> 1. [设计模式（创建型模式）](/zh/2022/04/27/design-pattern-creational.html)
> 2. [设计模式（结构型模式）](/zh/2022/04/27/design-pattern-structural.html)
> 3. **[设计模式（行为型模式）](/zh/2022/04/27/design-pattern-behavioral.html)**


# 行为型模式（Behavioral pattern）
> [Behavioral_pattern-WIKI](https://en.wikipedia.org/wiki/Behavioral_pattern)

在软件工程中，行为型设计模式是识别对象之间常见通信模式的设计模式。
这样一来，这些模式就提高了进行通信时的灵活性。  
主要通过分散职责、解耦（decoupling）依赖来改善结构


1. [责任链模式](#责任链模式chain-of-responsibility) 命令对象由包含逻辑的处理对象处理，或传递给其他对象。
2. [命令模式](#命令模式command) 命令对象封装操作及其参数。
3. [解释器模式](#解释器模式interpreter) 实现专用的计算机语言，以快速解决特定的一组问题。
4. [迭代器模式](#迭代器模式iterator) 迭代器用于顺序访问聚合对象的元素，而不暴露其底层表示。
5. [中介者模式](#中介者模式mediator) 为子系统的一组接口提供统一的接口。
6. [备忘录模式](#备忘录模式memento) 提供将对象恢复到之前状态（回滚）的功能
7. [观察者模式](#观察者模式observer) 也称为发布/订阅或事件监听器。对象通过注册来观察可能由其他对象触发的事件。
8. [状态模式](#状态模式state) 对象在运行时部分改变其类型的简洁方法
9. [策略模式](#策略模式strategy) 可以使用组合即时选择算法。
10. [模板方法模式](#模板方法模式template-method) 描述程序的骨架。可以使用继承即时选择算法。
11. [模板回调模式](#模板回调模式template-callback) 通过回调使用委托来代替继承的模板模式。
12. [访问者模式](#访问者模式visitor) 将对象与算法分离的方法

---
## 责任链模式（Chain of Responsibility）
![pattern_chain_of_responsibility.png](/assets/img/pattern_chain_of_responsibility.png)
![pattern_chain_of_responsibility_example.png](/assets/img/pattern_chain_of_responsibility_example.png)
将发送请求的一方（sender）与处理请求的一方（receiver）分离的模式
- 使用处理器链来处理请求。
- 客户端不选择具体的处理器，而是在不知情的状态下只使用抽象类处理器。 

优点
- 可以在不修改客户端代码的情况下向链中添加新的处理器。
- 每个链只做自己该做的事。
- 可以用多种方式组成链。（前置、后置处理等）

缺点
- 调试有点困难。（流程较多，比较繁琐）

Java
- Servlet 过滤器

Spring
- Spring Security 过滤器
![servlet_security_filter.png](/assets/img/servlet_security_filter.png)

---
## 命令模式（Command）
![pattern_command.png](/assets/img/pattern_command.png)
![pattern_command_example.png](/assets/img/pattern_command_example.png)
封装请求，将调用者（invoker）与接收者（receiver）分离的模式。
- 即使处理请求的方法改变，调用者的代码也不会改变。
（命令是必须具体了解接收者的类，因此命令类需要改变。）

优点
- 可以在不修改现有代码的情况下创建新的命令。(OCP)
- 即使接收者的代码改变，调用者的代码也不会改变。
- 命令对象还可以有多种用途，例如记录日志、保存到 DB、通过网络发送等。

缺点
- 代码变复杂，类也会增多

---
## 解释器模式（Interpreter）
![pattern_interpreter.png](/assets/img/pattern_interpreter.png)
![pattern_interpreter_example.png](/assets/img/pattern_interpreter_example.png)
将经常出现的问题定义为简单的语言并加以复用的模式。
- 可以将反复出现的问题模式定义为语言或语法，并进行扩展
- Expression 树结构与组合模式类似

- Context：存放所有 Expression 共用信息的地方（全局的值）
- Expression：参考 Context，表示实际要表达的语法
- TerminalExpression：自身即终止的 expression
- NonTerminalExpression：引用其他 expression 的 expression（递归地）

优点
- 可以将经常出现的问题模式定义为语言和语法。
- 可以在不修改现有代码的情况下添加新的 Expression。

缺点
- 要表达复杂的语法，Expression 和 Parser 会变得复杂

=> 需要考虑实现所需的成本，以及该问题是否常用到值得应用此模式（ROI-Return On Investment）


---
## 迭代器模式（Iterator）
![pattern_iterator.png](/assets/img/pattern_iterator.png)
![pattern_iterator_example.png](/assets/img/pattern_iterator_example.png)
提供遍历集合对象的方法，而不暴露其内部结构的模式。
- 可以在不修改遍历集合对象的客户端代码的情况下，提供多种遍历方法。

优点
- 可以轻松访问集合对象所持有的对象。
  - Client 只需了解集合对象提供的 Iterator，不必了解集合对象内部（ConcreteAggregate）。
- 可以使用一致的接口遍历多种形式的集合结构。
- 即使集合对象改变，对 Client 来说也是隐藏的，因此很灵活。

缺点
- 类增多，复杂度增加


---
## 中介者模式（Mediator）
![pattern_mediator.png](/assets/img/pattern_mediator.png)
![pattern_mediator_example.png](/assets/img/pattern_mediator_example.png)
封装多个对象通信方式的模式。
- 可以通过中介者降低多个组件之间的耦合度

优点
- 可以在不修改组件代码的情况下创建并使用新的中介者。
- 可以让每个组件的代码保持得更简洁。

缺点
- 充当中介者的类的复杂度和耦合度会增加

---
## 备忘录模式（Memento）
![pattern_memento.png](/assets/img/pattern_memento.png)
![pattern_memento_example.png](/assets/img/pattern_memento_example.png)
在保持封装的同时，将对象内部状态保存到外部的方法。
- 可以将对象状态保存到外部，之后再恢复到该状态

优点
- 可以在保持封装的同时创建对象状态的快照。
- 可以将保存和恢复对象状态的职责委托给 CareTaker。
- 即使对象状态改变，客户端代码也不会改变。

缺点
- 如果频繁创建保存大量信息的 Memento，可能会对内存使用量产生很大影响

---
## 观察者模式（Observer）
![pattern_observer.png](/assets/img/pattern_observer.png)
![pattern_observer_example.png](/assets/img/pattern_observer_example.png)
多个对象感知特定对象的状态变化并接收通知的模式。
- 可以实现发布（publish）-订阅（subscribe）模式

优点
- 可以让改变状态的对象（publisher）与感知变化的对象（subscriber）保持松散的关系。
- 可以自动感知 Subject 的状态变化，而无需定期查询。
- 可以在运行时添加或移除观察者。

缺点
- 复杂度增加。
- 如果注册了大量 Observer 对象后不注销，可能会发生 memory leak

---
## 状态模式（State）
![pattern_state.png](/assets/img/pattern_state.png)
![pattern_state_example.png](/assets/img/pattern_state_example.png)
对象的行为随其内部状态的变化而改变的模式。
- 可以将特定于状态的行为分离出来，即使添加新的行为也不会影响其他行为
- 将原本在 if 语句或 switch 语句中按状态区分的逻辑分离出来。 

优点
- 可以将各状态对应的行为移到单独的类中管理。
- 可以在不修改现有特定状态的行为的情况下，为新状态添加其他行为。
- 可以降低代码复杂度。

缺点
- 复杂度增加


---
## 策略模式（Strategy）
![pattern_strategy.png](/assets/img/pattern_strategy.png)
![pattern_strategy_example.png](/assets/img/pattern_strategy_example.png)
封装多种算法并使其可以相互替换的模式。
- 由客户端选择在上下文中使用的算法。

优点
- 即使添加新的策略，也不需要修改现有代码。
- 可以使用委托代替继承。
- 可以在运行时更改策略。
 
缺点
- 复杂度增加。
- 客户端代码必须了解具体的策略


---
## 模板方法模式（Template method）
![pattern_template_method.png](/assets/img/pattern_template_method.png)
![pattern_template_method_example.png](/assets/img/pattern_template_method_example.png)
将算法结构作为模板提供，以便子类扩展的方法。
- 抽象类提供模板，子类提供具体的算法

优点
- 可以复用模板代码，减少重复代码。
- 可以在不修改模板代码的情况下，通过继承只更改具体的算法。
 
缺点
- 可能会违反里氏替换原则。
  - 给模板方法加上 final 关键字，可以防止一部分 LISKOV 违规。
- 算法结构越复杂，模板就越难维护


---
## 模板回调模式（Template Callback）
![pattern_template_callback.png](/assets/img/pattern_template_callback.png)
通过回调使用委托来代替继承的模板模式。
- 可以使用匿名内部类或 lambda 表达式代替继承（简洁，委托优于继承）
- 像策略模式一样，将一个方法抽取为 interface，使其可以替换。
- 不过，策略模式可以有多个方法，而模板回调只定义一个方法。
- GoF 中没有的模式

---
## 访问者模式（Visitor）
![pattern_visitor.png](/assets/img/pattern_visitor.png)
在不修改现有代码的情况下添加新功能的方法。
- 可以利用双重分派（Double Dispatch）

优点
- 可以在不修改现有代码的情况下添加新代码。
- 可以将附加功能集中在一处。
 
缺点
- 复杂。
- 添加或移除 Element 时，必须修改所有 Visitor 代码


> 参考：[通过编码学习 GoF 设计模式（Inflearn 课程）](https://www.inflearn.com/course/%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4#curriculum)
