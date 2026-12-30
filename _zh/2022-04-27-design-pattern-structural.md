---
layout: post
title: "设计模式（结构型模式）with Java"
description: "用 Java 示例整理结构型设计模式：适配器、桥接、组合、装饰器、外观、享元和代理模式。"
section: study
tags:
- design-pattern
- java
---

> 1. [设计模式（创建型模式）](/zh/2022/04/27/design-pattern-creational.html)
> 2. **[设计模式（结构型模式）](/zh/2022/04/27/design-pattern-structural.html)**
> 3. [设计模式（行为型模式）](/zh/2022/04/27/design-pattern-behavioral.html)


# 结构型模式（structural patterns）
> [Structural_pattern-WIKI](https://en.wikipedia.org/wiki/Structural_pattern)

在软件工程中，结构型设计模式是通过识别实现实体之间关系的简单方法来简化设计的设计模式。


1. [适配器模式](#适配器模式adapter) 将类的一个接口“适配”成客户端所期望的接口
2. [桥接模式](#桥接模式bridge) 将抽象与实现分离，使两者可以独立变化。
3. [组合模式](#组合模式composite) 所有对象都具有相同接口的对象树结构
4. [装饰器模式](#装饰器模式decorator) 在使用子类化会导致新类呈指数级增长的情况下，在运行时为对象添加附加功能
5. [外观模式](#外观模式facade) 为现有接口创建简化的接口，使其可以轻松用于常见任务。
6. [享元模式](#享元模式flyweight) 大量对象共享公共属性对象，以节省空间。
7. [代理模式](#代理模式proxy) 充当其他事物的接口的类

---
## 适配器模式（Adapter）
![pattern_adapter.png](/assets/img/pattern_adapter.png)
![pattern_adapter_example.png](/assets/img/pattern_adapter_example.png)
将现有代码转换为客户端所用接口的实现的模式
- 使不遵循客户端所用接口的现有代码可以复用

客户端使用的是 Target 接口，为了能使用新的对象（Adaptee），在中间放入 Adapter。

1. 创建实现 Target 接口的 Adapter 类。
2. 在 Adapter 中通过依赖注入接收相当于 Adaptee 的类，并使用其方法。
3. 客户端、Target、Adaptee 都无需修改源码，就可以使用新的 Adaptee 对象。
4. 如果不是第三方库，可以直接修改 Adaptee，那么也可以不单独创建 Adapter，
而是让 Adaptee 直接实现 Target 接口。  
-> 第 4 种做法的优点是复杂度降低，缺点是需要修改现有源码，并且违反了 SRP（单一职责原则）。
（很难说哪个更好，需要根据情况灵活运用。）

优点
- 可以在不修改现有代码（Adaptee）的情况下，创建所需接口的实现并复用。(OCP)
- 可以将现有代码所做的工作与转换为特定接口实现的工作分离到不同的类中管理。(SRP)

缺点
- 会产生新的类，复杂度可能增加。  
-> 在某些情况下，修改现有代码使其实现该接口也可能是不错的选择


---
## 桥接模式（Bridge）
![pattern_bridge.png](/assets/img/pattern_bridge.png)
![pattern_bridge_example.png](/assets/img/pattern_bridge_example.png)
如果说适配器模式是连接两个不同的接口，那么桥接模式就是将`抽象的部分与具体的部分` **分离并连接** 的模式。  
（功能层次 vs 实现层次、抽象 vs 具体、行为 vs 状态、front vs back） -> 不是用一个层次结构，而是分离为不同的层次并将其连接的模式。

Client -> 不直接使用 Implementation，而是使用 Abstraction

Abstraction -> 包含高层抽象逻辑的类

Abstraction 实现（多个子类） -> 可以进行多种扩展的对象

Implementation(interface) -> 具体的状态、动作、特定于平台的逻辑

Concrete Implementation -> 实现 Implementation

原有逻辑试图用一个层次结构表达多种特征，
导致层次结构变大，各自的 child 类也被重复创建。   

AS-IS) 原来共创建 4 个类 -> 添加动物或衣服时不够灵活。
- 穿西装的小狗
- 穿西装的猫
- 穿韩服的小狗
- 穿韩服的猫

TO-BE) 应用了 SRP、OCP 原则
- Abstraction：包含动物的特征
- Implementation：包含衣服的特征
- 穿衣服的动物（动物使用衣服 interface）

-> 创建名为动物的 Abstraction，实际的动物在 Refined Abstraction 中定义  
-> 创建名为衣服的 Implementation interface，实际的衣服在 Concrete Implementation 中实现

如果要添加兔子，以前需要创建西装兔子、韩服兔子，并重复实现兔子的详细逻辑，
现在只需创建一个兔子类即可。  
衣服可以由客户端选择，或者通过注入来使用。  
实际的客户端只使用名为动物的抽象类。

-> 可以在不触碰其他层次结构的情况下进行扩展

优点
- 可以在不修改具体代码的情况下，独立扩展抽象代码。
- 可以将抽象代码与具体代码分离。

缺点
- 层次结构增多，复杂度可能增加。
- 会额外产生分离的工作。


---
## 组合模式（Composite）
![pattern_composite.png](/assets/img/pattern_composite.png)
![pattern_composite_example.png](/assets/img/pattern_composite_example.png)
可以用相同的方式处理整个组和单个对象的模式。
- 让客户端可以将“整体”和“部分”都看作相同的组件。(Part-Whole Hierarchy)
- 客户端使用相同的接口，不关心是哪个对象。
- 仅适用于需要以树结构组织的情况。

- Leaf：primitive 的单位（最基本的单位）
- Composite：将 primitive 类型分组的组合对象（以数组、列表的形式持有多个组件）  
-> 但是，类型是 Component，而不是 Composite。

优点
- 可以方便地使用复杂的树结构。（无论是哪个节点，都只需使用 Component。）
- 可以利用多态和递归。
- 可以在不修改客户端代码的情况下添加新的元素类型。（即使添加 leaf、composite 也没有影响） => OCP

缺点
- 因为必须构建树（因为必须定义公共接口），有时可能不得不过度泛化
- 如果过度泛化，可能会出现逻辑上必须检查类型的情况。（过度应用模式的现象）


---
## 装饰器模式（Decorator）
![pattern_decorator.png](/assets/img/pattern_decorator.png)
![pattern_decorator_example.png](/assets/img/pattern_decorator_example.png)
在不修改现有代码的情况下添加附加功能的结构型模式
- 使用委托而非继承，还可以在运行时动态添加附加功能（而不是在 static、compile 时）
- 与组合模式类似，有一个充当 Component 的接口，ConcreteComponent 和 Decorator 都实现了相同功能的 operation。
- 与组合模式的区别在于，组合有多个，而装饰器模式只有一个。
- 装饰器以恰好一个 Component 类型包装 ConcreteDecorator。(wrapper) 

1. 定义具有公共 operation 的 Component 接口。
2. 实现 Component 接口，在 ConcreteComponent 中做具体的工作。
3. 定义将各项细节工作抽象化的 Decorator。
4. 在创建的 Decorator 中引用 Component，并定义 operation。
5. ConcreteDecorator 继承 Decorator，处理具体的逻辑。
   （以 Component 类型进行包装。）
```java
// 不是用继承解决，而是由装饰器包装装饰器来解决
CommentService commentService = new DefaultCommentService();
if (enabledSpamFilter) {
  commentService = new SpamFilteringCommentDecorator(commentService);
}
if (enabledTrimming) {
  commentService = new TrimmingCommentDecorator(commentService);
}
```

优点
- 可以在不创建新类的情况下**组合**现有功能。(OCP & SRP)
- 可以**在运行时动态**地更改功能，而不是在编译时。（使用接口而非具体类来实现反转的 DIP）

缺点
- 组合装饰器的代码可能会很复杂。


---
## 外观模式（Facade）
Facade：建筑物的正面、外观 -> client 只使用看得见的外观。
![pattern_facade.png](/assets/img/pattern_facade.png)
![pattern_facade_example.png](/assets/img/pattern_facade_example.png)
将对复杂子系统的依赖降到最低的方法。(loosely coupled)
- 可以将客户端需要使用的复杂子系统依赖抽象为简单的接口。
  （让客户端在不了解库、框架的状态下，只使用中间的 Facade 的特定 operation。）

优点
- 可以将对子系统的依赖集中到一处。
- 有多个 client 时，可以复用外观。
- 更容易进行 Mockup。
- 外观也可以分离为上层接口和下层 default 类，从而更灵活地实现。

缺点
- 外观类会拥有对子系统的所有依赖（无法避免依赖。）


---
## 享元模式（Flyweight）
![pattern_flyweight.png](/assets/img/pattern_flyweight.png)
![pattern_flyweight_example.png](/assets/img/pattern_flyweight_example.png)
使对象变得轻量，从而减少内存使用的模式。
- 将经常变化的属性（或外在属性，extrinsic）与不变的属性（或内在属性，intrinsic）分离并复用，可以减少内存使用。
- 创建并使用大量实例时使用的模式
- 将共同的部分单独收集起来复用（经常变化的属性 vs 不变的属性 - 分离）

优点
- 可以减少应用使用的内存。
- 各个实例不会持有重复的值（去重）

缺点
- 代码的复杂度增加

---
## 代理模式（Proxy）
![pattern_proxy.png](/assets/img/pattern_proxy.png)
![pattern_proxy_example.png](/assets/img/pattern_proxy_example.png)
可以控制对特定对象的访问或添加功能的模式。
- 可以应用于延迟初始化、访问控制、日志、缓存等多种场景。
- 也可以通过继承实现 proxy，但基于 interface 实现更灵活。

1. 原来使用的类成为 RealSubject，并创建上层接口 Subject。
2. 创建 Proxy 对象，注入 Subject 类型，并 overriding operation() 方法。
3. 在执行 operation() 前后加入所需的逻辑。
4. client 使用 Subject 接口。

优点
- 可以在不修改现有代码的情况下添加新功能。(OCP)
- 可以让现有代码只保留其应做的工作。(SRP)
- 可以有多种用途，例如添加功能、延迟初始化（使用 RealSubject 时在 proxy 中创建）等。

缺点
- 代码的复杂度增加



> 参考：[通过编码学习 GoF 设计模式（Inflearn 课程）](https://www.inflearn.com/course/%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4#curriculum)
