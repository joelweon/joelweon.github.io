---
layout: post
title: "Design patterns (structural) with Java"
description: "Structural design patterns with Java examples: adapter, bridge, composite, decorator, facade, flyweight and proxy."
section: study
tags:
- design-pattern
- java
---

> 1. [Design patterns (creational)](/en/2022/04/27/design-pattern-creational.html)
> 2. **[Design patterns (structural)](/en/2022/04/27/design-pattern-structural.html)**
> 3. [Design patterns (behavioral)](/en/2022/04/27/design-pattern-behavioral.html)


# Structural patterns
> [Structural_pattern-WIKI](https://en.wikipedia.org/wiki/Structural_pattern)

In software engineering, structural design patterns are design patterns that ease design by identifying a simple way to realize relationships among entities.


1. [Adapter pattern](#adapter-pattern) 'Adapts' one interface for a class into the one a client expects
2. [Bridge pattern](#bridge-pattern) Decouples an abstraction from its implementation so that the two can vary independently.
3. [Composite pattern](#composite-pattern) A tree structure of objects where every object has the same interface
4. [Decorator pattern](#decorator-pattern) Adds extra functionality to an object at runtime, where subclassing would result in an exponential rise of new classes
5. [Facade pattern](#facade-pattern) Creates a simplified interface of an existing interface to make it easy to use for common tasks.
6. [Flyweight pattern](#flyweight-pattern) A large number of objects share a common properties object to save space.
7. [Proxy pattern](#proxy-pattern) A class that functions as an interface to something else

---
## Adapter pattern
![pattern_adapter.png](/assets/img/pattern_adapter.png)
![pattern_adapter_example.png](/assets/img/pattern_adapter_example.png)
A pattern that turns existing code into an implementation of the interface the client uses
- Makes it possible to reuse existing code that does not follow the interface the client uses

The client uses the Target interface, and an Adapter is placed in between so that it can use new objects (Adaptee).

1. Create an Adapter class that implements the Target interface.
2. The Adapter receives the class corresponding to the Adaptee through dependency injection and uses its methods.
3. The client, Target and Adaptee can use the new Adaptee object without any source changes.
4. If it is not a third-party library and you can modify the Adaptee directly, you can have
the Adaptee implement the Target interface directly, without creating a separate Adapter.  
-> The advantage of 4 is lower complexity; the drawbacks are that existing source has to be modified and that it violates SRP (single responsibility principle).
(It is hard to say which is better; you need to apply them flexibly depending on the situation.)

Pros
- You can create and reuse an implementation of the interface you want without changing existing code (Adaptee). (OCP)
- The work the existing code did and the work of converting it to a specific interface implementation can be separated into different classes and managed. (SRP)

Cons
- New classes can increase complexity.  
-> In some cases, modifying the existing code to implement the interface may be a good choice


---
## Bridge pattern
![pattern_bridge.png](/assets/img/pattern_bridge.png)
![pattern_bridge_example.png](/assets/img/pattern_bridge_example.png)
Whereas the Adapter pattern connects two different interfaces, the Bridge pattern **separates and connects** `the abstract and the concrete`.  
(feature hierarchy vs implementation hierarchy, abstract vs concrete, behavior vs state, front vs back) -> A pattern that splits things into different hierarchies rather than a single one, and connects them.

Client -> Uses the Abstraction rather than using the Implementation directly

Abstraction -> A class containing high-level abstract logic

Abstraction implementations (several subclasses) -> Objects that can be extended in various ways

Implementation(interface) -> Concrete state, actions, platform-specific logic

Concrete Implementation -> Implements Implementation

The old logic tried to express various characteristics in a single hierarchy,
so the hierarchy grew large and each one's child classes were created redundantly.   

AS-IS) 4 classes in total were created -> not flexible when animals or clothes are added.
- Dog in a suit
- Cat in a suit
- Dog in a hanbok
- Cat in a hanbok

TO-BE) SRP and OCP principles applied
- Abstraction: holds the characteristics of the animal
- Implementation: holds the characteristics of the clothes
- Dressed animal (the animal uses the clothes interface)

-> Create an Abstraction called animal, and define the actual animals in Refined Abstraction  
-> Create an Implementation interface called clothes, and implement the actual clothes in Concrete Implementation

If a rabbit is added, previously you had to create a suit rabbit and a hanbok rabbit and implement the detailed rabbit logic redundantly,
but now you only need to create a single rabbit class.  
The clothes can be chosen by the client or injected.  
The actual client uses only the abstract class called animal.

-> Can be extended without touching the other hierarchy

Pros
- Abstract code can be extended independently, without changing concrete code.
- Abstract code and concrete code can be separated.

Cons
- More hierarchies can increase complexity.
- There is the extra work of separating them.


---
## Composite pattern
![pattern_composite.png](/assets/img/pattern_composite.png)
![pattern_composite_example.png](/assets/img/pattern_composite_example.png)
A pattern that lets you treat a whole group and an individual object the same way.
- From the client's point of view, both the 'whole' and the 'part' can be seen as the same component. (Part-Whole Hierarchy)
- The client uses the same interface and does not care which object it is.
- It applies only when things have to be organized as a tree.

- Leaf: a primitive unit (the most basic unit)
- Composite: a composite object that groups primitive types (holds several components as an array or list)  
-> Note that they are of the Component type, not the Composite type.

Pros
- Complex tree structures can be used conveniently. (You only need to use Component, whichever node it is.)
- Polymorphism and recursion can be used.
- New element types can be added without changing client code. (Adding a leaf or composite has no effect) => OCP

Cons
- Because you have to build a tree (because you have to define a common interface), you may end up having to over-generalize
- If you over-generalize, you may end up having to check types in the logic. (A symptom of applying the pattern too far)


---
## Decorator pattern
![pattern_decorator.png](/assets/img/pattern_decorator.png)
![pattern_decorator_example.png](/assets/img/pattern_decorator_example.png)
A structural pattern that adds extra functionality without changing existing code
- By using delegation instead of inheritance, extra functionality can also be added dynamically at runtime (not statically, at compile time)
- Similar to the Composite pattern, there is an interface acting as the Component, and both ConcreteComponent and Decorator implement the same operation.
- The difference from Composite is that, unlike a composite, which has several, the Decorator pattern has only one.
- A decorator wraps a ConcreteDecorator as exactly one Component type. (wrapper) 

1. Define a Component interface with the common operation.
2. Implement the Component interface and do the concrete work in ConcreteComponent.
3. Define a Decorator that abstracts the detailed tasks.
4. Inside the Decorator, reference the Component and define the operation.
5. ConcreteDecorator inherits from Decorator and handles the concrete logic.
   (It wraps using the Component type.)
```java
// Solved by decorators wrapping decorators, not by inheritance
CommentService commentService = new DefaultCommentService();
if (enabledSpamFilter) {
  commentService = new SpamFilteringCommentDecorator(commentService);
}
if (enabledTrimming) {
  commentService = new TrimmingCommentDecorator(commentService);
}
```

Pros
- Existing features can be **combined** without creating new classes. (OCP & SRP)
- Features can be changed **dynamically at runtime** rather than at compile time. (DIP, inverting the dependency by using an interface instead of a concrete class)

Cons
- The code that combines decorators can be complex.


---
## Facade pattern
Facade: the front or exterior of a building -> the client uses only the visible exterior.
![pattern_facade.png](/assets/img/pattern_facade.png)
![pattern_facade_example.png](/assets/img/pattern_facade_example.png)
A way to minimize dependencies on complex subsystems. (loosely coupled)
- The complex subsystem dependencies a client has to use can be abstracted into a simple interface.
  (The client uses only specific operations of the Facade in the middle, without knowing about the libraries or frameworks.)

Pros
- Dependencies on the subsystem can be gathered in one place.
- The facade can be reused when there are several clients.
- Mocking is easier.
- The facade can also be split into a parent interface and a default subclass for a more flexible implementation.

Cons
- The facade class ends up with all the dependencies on the subsystem (the dependencies cannot be avoided.)


---
## Flyweight pattern
![pattern_flyweight.png](/assets/img/pattern_flyweight.png)
![pattern_flyweight_example.png](/assets/img/pattern_flyweight_example.png)
A pattern that reduces memory use by making objects lightweight.
- Memory use can be reduced by separating properties that change often (extrinsic properties) from properties that do not change (intrinsic properties) and reusing the latter.
- A pattern used when creating and using many instances
- Collects the common parts and reuses them (separates properties that change often vs properties that do not change)

Pros
- The memory used by the application can be reduced.
- Individual instances do not hold duplicate values (deduplication)

Cons
- Code complexity increases

---
## Proxy pattern
![pattern_proxy.png](/assets/img/pattern_proxy.png)
![pattern_proxy_example.png](/assets/img/pattern_proxy_example.png)
A pattern that can control access to a particular object or add functionality.
- It can be applied in various ways, such as lazy initialization, access control, logging and caching.
- A proxy can also be implemented through inheritance, but an interface-based implementation is more flexible.

1. The class you were using becomes the RealSubject, and you create a parent interface, Subject.
2. Create a Proxy object, inject the Subject type, and override the operation() method.
3. Put the logic you need before and after running operation().
4. The client uses the Subject interface.

Pros
- New functionality can be added without changing existing code. (OCP)
- Existing code can keep doing only what it is supposed to do. (SRP)
- It can be used in various ways, such as adding functionality and lazy initialization (creating the RealSubject in the proxy when it is used).

Cons
- Code complexity increases



> Reference: [GoF Design Patterns, Learned by Coding (Inflearn course)](https://www.inflearn.com/course/%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4#curriculum)
