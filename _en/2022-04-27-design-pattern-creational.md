---
layout: post
title: "Design patterns (creational) with Java"
description: "Creational design patterns with Java examples: six ways to write a singleton, factory method, abstract factory, builder and prototype."
section: study
tags:
- design-pattern
- java
---

> 1. **[Design patterns (creational)](/en/2022/04/27/design-pattern-creational.html)**
> 2. [Design patterns (structural)](/en/2022/04/27/design-pattern-structural.html)
> 3. [Design patterns (behavioral)](/en/2022/04/27/design-pattern-behavioral.html)


# Creational patterns
> [Creational_pattern-WIKI](https://en.wikipedia.org/wiki/Creational_pattern)
- Encapsulate knowledge about which concrete classes the system uses
- Hide how instances of these concrete classes are created and combined.

Creational design patterns are further categorized into object-creational patterns and class-creational patterns, where object-creational patterns deal with object creation and class-creational patterns deal with class instantiation.  
In more detail, object-creational patterns defer part of object creation to other objects, while class-creational patterns defer object creation to subclasses.


1. [Singleton pattern](#singleton-pattern) A pattern that ensures a class has only one instance and provides a global access point to it
2. [Factory method pattern](#factory-method-pattern) A pattern that allows a class to defer instantiation to subclasses
3. [Abstract factory pattern](#abstract-factory-pattern) A pattern that provides an interface for creating related or dependent objects without specifying their concrete classes
4. [Builder pattern](#builder-pattern) A pattern that separates the construction of a complex object from its representation so that the same construction process can create different representations
5. [Prototype pattern](#prototype-pattern) A pattern that specifies the kind of object to create using a prototype instance, and creates new objects by cloning this prototype

---
## Singleton pattern
A pattern used when only one instance should be created

There are cases where having several instances can cause problems, such as information about the system runtime or environment settings.  
You need a class that creates and provides only a single instance

### 1. A static method with a private constructor
-> Has the drawback of not being safe in a multithreaded environment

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

### 2. Making it safe in a multithreaded environment with synchronized
-> Pros: only one thread is allowed in, so the problem in 1 is solved, but  
-> Cons: a synchronization lock is taken on every method call, which adds a little overhead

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

### 3. Using eager initialization
-> Pros: thread safe, because the instance is created when the SingletonEager class is loaded.  
-> Cons: if creating the instance uses a lot of memory and takes a long time, it is wasted work when the instance is never used.

```java
public class SingletonEager {
  private static final SingletonEager INSTANCE = new SingletonEager();
  private SingletonEager() {}
  
  public static SingletonEager getInstance() {
    return INSTANCE;
  }
}
```

### 4. Making an efficient synchronized block with double checked locking
-> Pros
- Thread safe
- Better performance because synchronize is not applied every time, and the instance is created when needed (lazy)

-> Cons
- Only possible from jdk 1.5
- Involves the complicated concept of volatile.

```java
public class SingletonDoubleCheck {
  private static volatile SingletonDoubleCheck instance;
  private SingletonDoubleCheck() {}
  
  public static SingletonDoubleCheck getInstance() {
    if (instance == null) {
      synchronized (SingletonDoubleCheck.class) { // use the class as the lock
        if (instance == null) {
          instance = new SingletonDoubleCheck();
        }
      }
    }
  return instance;
  }
}
```

### 5. Using a static inner class
-> Pros
- Thread safe.
- The SingletonInnerHolder class is loaded when getInstance is called, and the instance is created then

-> Cons: the singleton cannot be enforced once reflection (SingletonInner.class.getDeclaredConstructor()) or serialization is involved.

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

### 6. Using an enum
-> Pros  
- Thread safe
- Safe against reflection too
- Implements Serialize by default

-> Cons
- Created in advance (eager)
- Limited by single inheritance, because it is a class.

```java
public enum SingletonEnum {
  INSTANCE;
}
```

---
## Factory method pattern
![pattern_factory_method.png](/assets/img/pattern_factory_method.png)
![pattern_factory_method_example.png](/assets/img/pattern_factory_method_example.png)
Wrapping the creation of an object (instance) in a method of an abstract interface rather than a concrete class

1. Create an interface to act as the factory (Creator)
2. Write the implementation that won't change in the interface, and make the parts that change abstract methods
- Can be composed with default methods (java8) and private methods (java9)
3. Implement the concrete methods in a concrete class (subclass)
4. Product, the type of the object made by the factory, can be made in many varieties.
5. Just like concreteCreator, there can be several ConcreteProducts.

[Creator - ShipFactory]----> [Product - Ship]  
[ConcreteCreator -WhiteshipFactory]


Pros
- It follows the OCP principle. (New objects can be created without modifying existing logic.)
- New instances can be implemented by extension in different ways.
- Coupling between Creator and Product is lower, so it is more flexible.

Cons
- More classes and more complexity


---
## Abstract factory pattern
![pattern_abstract_factory.png](/assets/img/pattern_abstract_factory.png)
![pattern_abstract_factory_example.png](/assets/img/pattern_abstract_factory_example.png)
Providing a factory in abstracted form (interface or abstract class)  
The process of creating a concrete instance in a concrete factory is similar to the factory method pattern.  
But if the focus is on the client that uses the factory, it is the abstract factory method pattern.

A way to grow a product family without changing anything


---
## Factory method vs abstract factory
Both abstract the process of creating objects.
- Factory method pattern: focuses on how to implement the factory (inheritance)
- Abstract factory pattern: focuses on how to use the factory (composition)

The purpose of the `factory method pattern` is to move the process of creating instances of a Concrete type into a concrete factory (subclass)

The `abstract factory pattern` abstracts several related objects so they can be used (without depending on concrete types)  
From the client's point of view, it can use only abstracted interfaces through the factory.  
There is no longer any need to use concrete classes.


---
## Builder pattern
![pattern_builder.png](/assets/img/pattern_builder.png)
![pattern_builder_example.png](/assets/img/pattern_builder_example.png)
A way to create instances with various configurations through the same process

The builder pattern can be implemented with only a Builder interface, or with a Director.

If you use a Director, you hide the repeated builder stack in the Director
and the client gets the product through the Director.

1. Create the builder interface
2. Return the builder class to allow field chaining.
3. Finally, return the Product. (getProduct - validation can also be checked here)

Pros
- Without a builder, you have to create several constructors or set values to null.
- Objects can be created with just the configuration you need, in any order.
- It can prevent the creation of incomplete objects. 

Cons
- Creating the builder class is an extra resource. (+ Director)
- The structure becomes a bit more complex than before.


---
## Prototype pattern
![pattern_prototype.png](/assets/img/pattern_prototype.png)
![pattern_prototype_example.png](/assets/img/pattern_prototype_example.png)
A way to create a new instance by cloning an existing one
- An existing instance that can be cloned is used as a prototype to create new instances

```java
    x.clone() != x;
    // will be true, and that the expression:

    x.clone().getClass() == x.getClass();
    // will be true, but these are not absolute requirements. While it is typically the case that:

    x.clone().equals(x);
    // will be true, this is not an absolute requirement.
```

- Copy provided by ArrayList : `new ArrayList<>(source);`
- Copy provided by ModelMapper: `modelMapper.map(source, destinationType)`
- Using the clone provided by java
1. Implement the Cloneable interface (because of the protected access modifier)
2. Override the clone method
3. If needed, create instances of the other objects in use inside the clone method

Because `shallow copy` is what is supported by default, the instances used in the copied object are the same objects.  
If you want a fully independent clone (deep copy), you have to create and use new instances in the overridden clone method.

Pros
- The process of creating a complex object can be hidden.
- You don't have to repeat the same work.
- Cloning pays off when creation is resource-intensive, such as using a DB or the network.
- An abstract type can be returned.

Cons
- When you need to create an identical object but there are circular references between objects, there is the complexity of having to implement it yourself.



> Reference: [GoF Design Patterns, Learned by Coding (Inflearn course)](https://www.inflearn.com/course/%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4#curriculum)
