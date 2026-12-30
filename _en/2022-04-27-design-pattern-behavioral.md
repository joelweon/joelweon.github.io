---
layout: post
title: "Design patterns (behavioral) with Java"
description: "Behavioral design patterns with Java examples: chain of responsibility, command, observer, state, strategy, template method, visitor and more."
section: study
tags:
- design-pattern
- java
---

> 1. [Design patterns (creational)](/en/2022/04/27/design-pattern-creational.html)
> 2. [Design patterns (structural)](/en/2022/04/27/design-pattern-structural.html)
> 3. **[Design patterns (behavioral)](/en/2022/04/27/design-pattern-behavioral.html)**


# Behavioral patterns
> [Behavioral_pattern-WIKI](https://en.wikipedia.org/wiki/Behavioral_pattern)

In software engineering, behavioral design patterns are design patterns that identify common communication patterns among objects.
By doing so, these patterns increase flexibility in carrying out communication.  
They mainly improve structure by distributing responsibility and decoupling dependencies


1. [Chain of Responsibility pattern](#chain-of-responsibility-pattern) Command objects are handled by, or passed on to other objects by, processing objects that contain logic.
2. [Command pattern](#command-pattern) Command objects encapsulate an action and its parameters.
3. [Interpreter pattern](#interpreter-pattern) Implements a specialized computer language to rapidly solve a specific set of problems.
4. [Iterator pattern](#iterator-pattern) Iterators are used to access the elements of an aggregate object sequentially without exposing its underlying representation.
5. [Mediator pattern](#mediator-pattern) Provides a unified interface to a set of interfaces in a subsystem.
6. [Memento pattern](#memento-pattern) Provides the ability to restore an object to its previous state (rollback)
7. [Observer pattern](#observer-pattern) Also known as publish/subscribe or event listener. Objects register to observe an event that may be raised by another object.
8. [State pattern](#state-pattern) A clean way for an object to partially change its type at runtime
9. [Strategy pattern](#strategy-pattern) Algorithms can be selected on the fly, using composition.
10. [Template method pattern](#template-method-pattern) Describes the skeleton of a program. Algorithms can be selected on the fly, using inheritance.
11. [Template callback pattern](#template-callback-pattern) A template pattern that uses delegation through callbacks instead of inheritance.
12. [Visitor pattern](#visitor-pattern) A way to separate an algorithm from an object

---
## Chain of Responsibility pattern
![pattern_chain_of_responsibility.png](/assets/img/pattern_chain_of_responsibility.png)
![pattern_chain_of_responsibility_example.png](/assets/img/pattern_chain_of_responsibility_example.png)
A pattern that separates the side sending a request (sender) from the side handling it (receiver)
- Requests are handled using a chain of handlers.
- The client does not pick a concrete handler; it uses only the abstract handler class without knowing which one it is. 

Pros
- New handlers can be added to the chain without changing client code.
- Each link in the chain does only its own job.
- The chain can be composed in various ways. (pre-processing, post-processing, etc.)

Cons
- Debugging is a little harder. (There is a lot of flow to follow, which is tedious)

Java
- Servlet filters

Spring
- Spring Security filters
![servlet_security_filter.png](/assets/img/servlet_security_filter.png)

---
## Command pattern
![pattern_command.png](/assets/img/pattern_command.png)
![pattern_command_example.png](/assets/img/pattern_command_example.png)
A pattern that encapsulates a request to separate the invoker from the receiver.
- Even if the way a request is handled changes, the invoker's code does not.
(The command is a class that has to know the receiver concretely, so the command class does have to change.)

Pros
- New commands can be created without changing existing code. (OCP)
- Even if the receiver's code changes, the invoker's code does not.
- Command objects can be used in various ways, such as logging them, saving them to a DB or sending them over the network.

Cons
- The code gets complex and the number of classes grows

---
## Interpreter pattern
![pattern_interpreter.png](/assets/img/pattern_interpreter.png)
![pattern_interpreter_example.png](/assets/img/pattern_interpreter_example.png)
A pattern that defines frequently occurring problems as a simple language and reuses it.
- Recurring problem patterns can be defined as a language or grammar and extended
- The Expression tree structure is similar to the Composite pattern

- Context: where the common information used by all Expressions lives (global values)
- Expression: represents the grammar actually being expressed, referring to the Context
- TerminalExpression: an expression that terminates by itself
- NonTerminalExpression: an expression that refers to other expressions (recursively)

Pros
- Frequently occurring problem patterns can be defined as a language and grammar.
- New Expressions can be added without changing existing code.

Cons
- Expressing a complex grammar makes the Expressions and Parser complex

=> You need to consider the cost of implementation and whether the problem comes up often enough to justify the pattern (ROI-Return On Investment)


---
## Iterator pattern
![pattern_iterator.png](/assets/img/pattern_iterator.png)
![pattern_iterator_example.png](/assets/img/pattern_iterator_example.png)
A pattern that provides a way to traverse an aggregate object without exposing its internal structure.
- Various traversal methods can be provided without changing the client code that traverses the aggregate object.

Pros
- The objects held by an aggregate object can be accessed easily.
  - The Client only needs to know the Iterator the aggregate object provides, and does not need to know the inside of the aggregate object (ConcreteAggregate).
- Various kinds of aggregate structures can be traversed through a consistent interface.
- It is flexible, because changes to the aggregate object are hidden from the Client.

Cons
- More classes and more complexity


---
## Mediator pattern
![pattern_mediator.png](/assets/img/pattern_mediator.png)
![pattern_mediator_example.png](/assets/img/pattern_mediator_example.png)
A pattern that encapsulates how multiple objects communicate.
- Coupling between multiple components can be lowered through a mediator

Pros
- A new mediator can be created and used without changing component code.
- Each component's code can be kept more concise.

Cons
- The complexity and coupling of the class acting as the mediator increase

---
## Memento pattern
![pattern_memento.png](/assets/img/pattern_memento.png)
![pattern_memento_example.png](/assets/img/pattern_memento_example.png)
A way to store an object's internal state externally while preserving encapsulation.
- An object's state can be stored externally and later restored to that state

Pros
- Snapshots of an object's state can be made while preserving encapsulation.
- The role of saving and restoring object state can be delegated to the CareTaker.
- Client code does not change even if the object's state changes.

Cons
- Frequently creating Mementos that store a lot of information can have a big impact on memory usage

---
## Observer pattern
![pattern_observer.png](/assets/img/pattern_observer.png)
![pattern_observer_example.png](/assets/img/pattern_observer_example.png)
A pattern in which many objects detect a state change in a particular object and get notified.
- The publish-subscribe pattern can be implemented with it

Pros
- The relationship between the object that changes state (publisher) and the objects that detect the change (subscriber) can be kept loose.
- State changes in the Subject can be detected automatically, without polling periodically.
- Observers can be added or removed at runtime.

Cons
- Complexity increases.
- If many Observer objects are registered and never unregistered, a memory leak can occur

---
## State pattern
![pattern_state.png](/assets/img/pattern_state.png)
![pattern_state_example.png](/assets/img/pattern_state_example.png)
A pattern in which an object's behavior changes as its internal state changes.
- State-specific behaviors can be separated out, and adding a new behavior does not affect the others
- Logic that used to be split by state in if or switch statements is separated. 

Pros
- Behavior for each state can be moved into individual classes and managed there.
- Different behavior can be added for a new state without changing the behavior of existing states.
- Code complexity can be reduced.

Cons
- Complexity increases


---
## Strategy pattern
![pattern_strategy.png](/assets/img/pattern_strategy.png)
![pattern_strategy_example.png](/assets/img/pattern_strategy_example.png)
A pattern that encapsulates multiple algorithms and makes them interchangeable.
- The client chooses the algorithm to use in the context.

Pros
- Adding a new strategy does not change existing code.
- Delegation can be used instead of inheritance.
- The strategy can be changed at runtime.
 
Cons
- Complexity increases.
- Client code has to know the concrete strategies


---
## Template method pattern
![pattern_template_method.png](/assets/img/pattern_template_method.png)
![pattern_template_method_example.png](/assets/img/pattern_template_method_example.png)
A way to provide an algorithm's structure as a template that subclasses can extend.
- The abstract class provides the template and subclasses provide the concrete algorithm

Pros
- Template code can be reused and duplicate code reduced.
- Only the concrete algorithm can be changed, through inheritance, without changing the template code.
 
Cons
- It may violate the Liskov substitution principle.
  - Adding the final keyword to the template method can prevent some LISKOV violations.
- The more complex the algorithm structure, the harder the template is to maintain


---
## Template Callback pattern
![pattern_template_callback.png](/assets/img/pattern_template_callback.png)
A template pattern that uses delegation through callbacks instead of inheritance.
- Anonymous inner classes or lambda expressions can be used instead of inheritance (concise, delegation over inheritance)
- Like the Strategy pattern, it pulls a single method out into an interface so it can be swapped.
- However, while the Strategy pattern can have multiple methods, the template callback defines only one.
- A pattern that is not in GoF

---
## Visitor pattern
![pattern_visitor.png](/assets/img/pattern_visitor.png)
A way to add new functionality without changing existing code.
- Double Dispatch can be used

Pros
- New code can be added without changing existing code.
- Additional functionality can be gathered in one place.
 
Cons
- It is complex.
- Adding or removing an Element requires changing all the Visitor code


> Reference: [GoF Design Patterns, Learned by Coding (Inflearn course)](https://www.inflearn.com/course/%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4#curriculum)
