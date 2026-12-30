---
layout: post
title: "设计模式（创建型模式）with Java"
description: "用 Java 示例整理创建型设计模式：单例的六种写法、工厂方法、抽象工厂、建造者和原型模式。"
section: study
tags:
- design-pattern
- java
---

> 1. **[设计模式（创建型模式）](/zh/2022/04/27/design-pattern-creational.html)**
> 2. [设计模式（结构型模式）](/zh/2022/04/27/design-pattern-structural.html)
> 3. [设计模式（行为型模式）](/zh/2022/04/27/design-pattern-behavioral.html)


# 创建型模式（creational patterns）
> [Creational_pattern-WIKI](https://en.wikipedia.org/wiki/Creational_pattern)
- 封装关于系统所使用的具体类的知识
- 隐藏这些具体类的实例如何被创建和组合。

创建型设计模式进一步分为对象创建型模式和类创建型模式，其中对象创建型模式处理对象的创建，类创建型模式处理类的实例化。  
更具体地说，对象创建型模式将对象创建的一部分委托给其他对象，而类创建型模式将对象创建委托给子类。


1. [单例模式](#单例模式singleton) 确保一个类只有一个实例，并为其提供全局访问点的模式
2. [工厂方法模式](#工厂方法模式factory-method) 让类可以将实例化委托给子类的模式
3. [抽象工厂模式](#抽象工厂模式abstract-factory) 提供一个接口，用于创建相关或相互依赖的对象，而无需指定其具体类的模式
4. [建造者模式](#建造者模式builder) 将复杂对象的构建与其表示分离，使同样的构建过程可以创建不同表示的模式
5. [原型模式](#原型模式prototype) 使用原型实例指定要创建的对象种类，并通过克隆该原型来创建新对象的模式

---
## 单例模式（Singleton）
只需要创建一个实例时使用的模式

系统运行时、环境设置的相关信息等，有些情况下存在多个实例可能会出现问题。  
需要一个只创建并提供唯一一个实例的类

### 1. private 构造方法加 static 方法
-> 缺点是在多线程环境中不安全

```java
public class SingletonBasic {
  SingletonBasic instance;

  private SingletonBasic() {}

  public static SingletonBasic getInstance() {
    if (instance == null) {
      instance = new SingletonBasic();
    }
    return instance;
  }
}
```

### 2. 使用同步（synchronized）使其在多线程环境中安全的方法
-> 优点：只允许一个线程，因此解决了第 1 种方法的问题，但是  
-> 缺点：每次调用方法时都会加同步锁，会产生少许负载

```java
public class SingletonSync {
  private static SingletonSync instance;

  private SingletonSync() {}

  public static synchronized SingletonSync getInstance() {
    if (instance == null) {
      instance = new SingletonSync();
    }
    return instance;
  }
}
```

### 3. 使用饿汉式初始化（eager initialization）的方法
-> 优点：在加载 SingletonEager class 时就会创建实例，因此是 thread safe 的。  
-> 缺点：如果创建该实例需要占用大量内存且耗时较长，却又不使用它，就成了不必要的工作。

```java
public class SingletonEager {
  private static final SingletonEager INSTANCE = new SingletonEager();
  private SingletonEager() {}
  
  public static SingletonEager getInstance() {
    return INSTANCE;
  }
}
```

### 4. 用 double checked locking 创建高效的同步块
-> 优点
- Thread safe
- 不会每次都 synchronize，因此性能更有优势，并且在需要时才创建（lazy）

-> 缺点
- 从 jdk 1.5 版本开始才可以使用
- 涉及复杂的 volatile 概念。

```java
public class SingletonDoubleCheck {
  private static volatile SingletonDoubleCheck instance;
  private SingletonDoubleCheck() {}
  
  public static SingletonDoubleCheck getInstance() {
    if (instance == null) {
      synchronized (SingletonDoubleCheck.class) { // 将 class 用作 lock
        if (instance == null) {
          instance = new SingletonDoubleCheck();
        }
      }
    }
  return instance;
  }
}
```

### 5. 使用 static inner 类的方法
-> 优点
- Thread safe。
- 调用 getInstance 时才加载 SingletonInnerHolder 类，并在那时创建实例

-> 缺点：如果加入反射（SingletonInner.class.getDeclaredConstructor()）或序列化过程，就无法强制保证单例。

```java
public class SingletonInner {
  private SingletonInner() {}
  
  private static class SingletonInnerHolder {
    private static final SingletonInner INSTANCE = new SingletonInner();
  }
  
  public static SingletonInner getInstance() {
    return SingletonInnerHolder.INSTANCE;
  }
}
```

### 6. 使用 enum 的方法
-> 优点  
- Thread safe
- 对反射也是安全的
- 默认实现了 Serialize

-> 缺点
- 会提前创建（eager）
- 因为是类，所以有单继承的限制。

```java
public enum SingletonEnum {
  INSTANCE;
}
```

---
## 工厂方法模式（Factory method）
![pattern_factory_method.png](/assets/img/pattern_factory_method.png)
![pattern_factory_method_example.png](/assets/img/pattern_factory_method_example.png)
将某个对象（实例）的创建封装在抽象接口的方法中，而不是具体类（concrete class）中

1. 创建充当 factory 的接口（Creator）
2. 在接口中编写不会改变的实现部分，会改变的部分则定义为抽象方法
- 可以由 default 方法（java8）、private 方法（java9）组成
3. 在具体类（子类）中实现具体的方法
4. 可以创建多种 Product，即 factory 所创建对象的类型。
5. 与 concreteCreator 一样，ConcreteProduct 也可以有多个。

[Creator - ShipFactory]----> [Product - Ship]  
[ConcreteCreator -WhiteshipFactory]


优点
- 遵守了 OCP 原则。（可以在不修改现有逻辑的情况下创建新的对象。）
- 可以用不同的方法扩展实现新的实例。
- 降低了 Creator - Product 之间的耦合度，变得更灵活。

缺点
- 类增多，复杂度增加


---
## 抽象工厂模式（Abstract factory）
![pattern_abstract_factory.png](/assets/img/pattern_abstract_factory.png)
![pattern_abstract_factory_example.png](/assets/img/pattern_abstract_factory_example.png)
以抽象化的形式提供工厂（接口 or 抽象类）  
在具体工厂中创建具体实例的过程与工厂方法模式类似。  
但是，如果重点放在使用工厂的客户端上，就是抽象工厂方法模式。

在不做更改的情况下不断扩充产品族的方法


---
## 工厂方法 vs 抽象工厂 比较
两者都将创建对象的过程抽象化了。
- 工厂方法模式：侧重于实现工厂的方法（inheritance）
- 抽象工厂模式：侧重于使用工厂的方法（composition）

`工厂方法模式`的目的是将创建 Concrete（具体）类型实例的过程移到具体工厂（子类）中

`抽象工厂模式`是将多个相关的对象抽象化后使用（不依赖具体类型）  
从客户端的角度来看，通过工厂就可以只使用抽象化的接口。  
不再需要使用具体类。


---
## 建造者模式（builder）
![pattern_builder.png](/assets/img/pattern_builder.png)
![pattern_builder_example.png](/assets/img/pattern_builder_example.png)
通过相同的流程创建多种构成的实例的方法

可以只使用 Builder 接口实现建造者模式，也可以使用 Director 实现。

如果使用 Director，就将重复的 builder 栈隐藏在 Director 中，
客户端通过 Director 获取 product 并使用。

1. 创建建造者接口
2. 为了实现字段链式调用，返回建造者类。
3. 最后返回 Product。（getProduct - 也可以在这里做 validation 检查）

优点
- 如果不使用建造者，就需要创建多个构造方法，或者设置为 null。
- 可以不分顺序，按需要的构成来创建。
- 可以防止创建不完整的对象。 

缺点
- 增加了必须创建建造者类的资源。（+ Director）
- 与原来相比，结构会变得更复杂一些。


---
## 原型模式（Prototype）
![pattern_prototype.png](/assets/img/pattern_prototype.png)
![pattern_prototype_example.png](/assets/img/pattern_prototype_example.png)
通过克隆现有实例来创建新实例的方法
- 可以将具备克隆功能的现有实例用作原型，创建新的实例

```java
    x.clone() != x;
    // will be true, and that the expression:

    x.clone().getClass() == x.getClass();
    // will be true, but these are not absolute requirements. While it is typically the case that:

    x.clone().equals(x);
    // will be true, this is not an absolute requirement.
```

- ArrayList 提供的复制：`new ArrayList<>(source);`
- ModelMapper 提供的复制：`modelMapper.map(source, destinationType)`
- 使用 java 提供的 clone
1. 实现 Cloneable 接口（因为 protected 访问修饰符）
2. 重写 clone 方法
3. 必要时，在 clone 方法中创建所使用的其他对象的实例

由于默认支持的是 `shallow copy`，复制出的对象中使用的实例仍是同一个对象。  
如果想要完全独立的 clone（deep copy），就需要在重写的 clone 方法中创建新的实例来使用。

优点
- 可以隐藏创建复杂对象的过程。
- 不必重复相同的工作。
- 对于使用 DB、网络等消耗大量资源的工作，克隆的好处很多。
- 可以返回抽象类型。

缺点
- 需要创建相同的对象，但对象之间存在循环引用时，必须自行实现，会带来复杂度。



> 参考：[通过编码学习 GoF 设计模式（Inflearn 课程）](https://www.inflearn.com/course/%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4#curriculum)
