---
layout: post
title: "Toby's Spring Study Notes"
section: study
tags:
- toby
- spring
- java
---

- Encapsulation
    - The concept of bundling an object's data and its functions together into one unit.
    - Like combining several medicines into a single capsule.
    - The important thing is that the data and the functions must be related to each other.
    - It is also used as a means of abstraction, to keep things simple during the analysis phase.
    - Details such as an object's attributes and functions are left for later, and you think in broad strokes, in units of whole objects.
    - Information encapsulated this way can also be hidden when needed (information hiding).

## Principles and patterns

- Open-Closed Principle (OCP)
    - A class or module should be open for extension but closed for modification.
    
- SOLID (principles of object-oriented design)
    - SRP: The Single Responsibility Principle
    - OCP: The Open Closed Principle
    - LSP: The Liskov Substitution Principle
    - ISP: The Interface Segregation Principle
    - DIP: The Dependency Inversion Principle

- High cohesion and low coupling
    - High cohesion: when a change happens, a large part of the module changes together.  
    -> Work out which parts need to change + consider the side effects of the change
    - Low coupling: the degree of change that a change in one object demands of the other objects it has relationships with.
    -> A loose relationship that provides only the bare minimum, in an indirect form. You can respond to change faster, and extending becomes easier.

- Strategy pattern
    - A design pattern that separates a needed algorithm out entirely through an interface, so that the concrete algorithm classes implementing it can be swapped as needed.  
    -> Algorithm: here, an algorithm means a feature that can be separated out as an independent responsibility.
    
- Factory class
    - The role of this class is to decide how objects are created and return the objects made that way. (Not the factory method pattern)
- Factory method pattern
    - A method defined in advance so that subclasses can decide how an object is created and which class it is.
    - The reason for making a factory class and calling its method instead of creating objects directly is to lower coupling, so that a change in one class affects other classes less.

## Inversion of Control (IoC)

- Inversion of control: the flow of control is turned upside down.
- Normal flow: main starts -> decide which object to use -> create the object -> call a method on the object -> next call ...
- Inversion of control: an object does not choose or create the objects it uses -> control is delegated to something else, so it does not know how they are made.
    - Servlets: the container holds control, creates an object of the servlet class at the right time and calls its methods. The developer does not control this directly.
    
- `Template method pattern`: an inversion of control concept, where control is handed to a template method in the superclass and your own code is called and used when needed
    - A technique where features that do not change go in the superclass, and features that change often and will be extended go in subclasses.
    - Define abstract methods or overridable methods in the superclass in advance, and use them to build the template method.
    - ```java
      protected void hookMethod() {} // Hook method that can optionally be overridden
      public abstract void abstractMethod(); // Abstract method that subclasses must implement
      ```
    - In other words, the common parts are implemented in the parent class and the remaining parts are implemented in the child classes.
- `Library`: the application controls its own flow directly. It actively uses the library when it needs a feature.
- `Framework`: the other way around, the application code is used by the framework. The framework drives the flow and uses the code the developer wrote along the way.


## Bean / bean object
- An object that Spring manages using IoC
- An object that Spring controls, creating it and wiring its relationships itself (not every object is a bean)
- An application component at the object level
- A Spring bean is an object with inversion of control applied: the Spring container controls its creation, relationships, use and so on.

## Bean factory
- The core container in charge of IoC in Spring
- Handles control such as registering, creating, looking up and returning beans, and setting up their relationships.
- Usually you do not use the bean factory directly, but the application context, which extends it.

## Application context
- Its basic features for registering and managing beans are the same as the bean factory's.
- You can think of it as a kind of bean factory built following IoC.
- An IoC engine in charge of controlling every component across the whole application
- You can regard the bean factory and the application context as almost the same thing.
- An interface that extends the BeanFactory interface

## IoC container / container / Spring container
- Refers to the application context or bean factory, in the sense that it manages beans using IoC.
- "Spring container" usually means the application context.


## An application context that uses DaoFactory
### DaoFactory.java
- Add @Configuration and @Bean

```java
@Configuration
public class DaoFactory {
  @Bean
  public UserDao myUserDao() {
    return new UserDao(connectionMaker());
  }
}
```

### Client.java
- Get the bean by the name registered in the ApplicationContext (myUserDao)
- Using the generic method style available since Java 5, if you pass the return type as the second parameter of getBean, you do not need to write casting code

```java
ApplicationContext applicationContext = new AnnotationConfigApplicationContext(DaoFactory.class);
applicationContext.getBean("myUserDao", UserDao.class);
```
- The ApplicationContext registers the DaoFactory class as configuration and builds a bean list from the names of the methods annotated with @Bean
- When the client requests UserDao from the ApplicationContext,
- the ApplicationContext looks through the list of beans it manages.
- If the bean is there, it calls the method, creates the object and returns it to the client.

### debug log
```shell
[main] DEBUG org.springframework.context.annotation.AnnotationConfigApplicationContext - Refreshing org.springframework.context.annotation.AnnotationConfigApplicationContext@453da22c
[main] DEBUG org.springframework.beans.factory.support.DefaultListableBeanFactory - Creating shared instance of singleton bean 'daoFactory'
[main] DEBUG org.springframework.beans.factory.support.DefaultListableBeanFactory - Creating shared instance of singleton bean 'myUserDao'
```

## Advantages of using ApplicationContext
- The client does not need to know the concrete factory class
- It provides a comprehensive IoC service
  - Variety in how, when and with what strategy objects are created
  - Automatic creation
  - Post-processing of objects
  - Combining information
  - Diverse configuration methods
  - Interception
  - Integration with external systems, provided at the container level
- The application context provides various ways to look up beans
  - Look up by bean name, as with the getBean() method
  - Look up by type
  - Look up beans that have a particular annotation

## Server applications and singletons
- The application context is also a singleton registry that stores and manages singletons.
- The reasons Spring creates beans as singletons:
  - It is mainly applied in server environments that use Java enterprise technology.
  - A server handles tens to hundreds of requests per second, so creating new objects every time is inefficient.
- The servlet is the most basic `service object` in Java enterprise technology.
- Servlets mostly run as singletons in a multithreaded environment.
- Only one object is created per servlet class, and the multiple threads handling user requests share that one object and use it at the same time.

## Singleton registry
- Because Spring acts as a singleton registry, you can keep an object a singleton while giving it an ordinary public constructor.
- You can also create objects freely in a test environment, and easily replace them with mock objects.

## State of singleton objects
- Be careful with singletons used globally in a multithreaded environment.
- They must be made stateless, holding no state information inside.
- Modifying instance variables concurrently is very dangerous.
- Of course, if a value is read-only, there is no problem storing it in an instance variable at initialization and sharing it.
- To handle request information, or information produced from the DB or server resources, in a stateless class, use
  - parameters
  - local variables
  - return values
    - and so on. Method parameters and local variables created inside a method are 
      created each time in a separate space for storing new values, so even with a singleton, multiple threads will not overwrite them.

## Spring bean scopes
1. Singleton (one object is created within the container)
2. Prototype (created every time a bean is requested from the container)
3. Request scope (created for every new HTTP request over the web)
4. Session scope (similar to a web session)
