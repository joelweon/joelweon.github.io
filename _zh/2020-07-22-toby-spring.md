---
layout: post
title: "《Toby 的 Spring》学习笔记"
section: study
tags:
- toby
- spring
- java
---

- 封装
    - 把对象的数据部分 + 函数部分集中到一起进行封装的概念。
    - 就像把多种药装进一粒胶囊里一样。
    - 重要的是，数据 + 函数之间必须相互关联。
    - 在分析阶段，也用作简化思考的抽象手段。
    - 对象的属性、函数等细节留到以后再考虑，先以对象这个整体为单位进行概括性的思考。
    - 这样封装起来的信息，也可以根据需要进行信息隐藏。

## 原则与模式

- 开闭原则（OCP: Open-Closed Principle）
    - 类或模块应当对扩展开放，对修改关闭。
    
- SOLID（面向对象设计原则）
    - SRP（The Single Responsibility Principle）：单一职责原则
    - OCP（The Open Closed Principle）：开闭原则
    - LSP（The Liskov Substitution Principle）：里氏替换原则
    - ISP（The Interface Segregation Principle）：接口隔离原则
    - DIP（The Dependency Inversion Principle）：依赖倒置原则

- 高内聚与低耦合（High cohesion and low coupling）
    - 高内聚：发生变更时，模块中的很多部分会一起改变。  
    -> 弄清哪些部分需要修改 + 考虑变更带来的副作用
    - 低耦合：一个对象发生变更时，要求与其有关系的其他对象随之变化的程度。
    -> 只以间接的形式提供必不可少的最少方法的松散关系。应对变化的速度更快，扩展也更方便。

- 策略模式
    - 通过接口把所需的算法整个分离到外部，使实现该接口的具体算法类可以根据需要替换使用的设计模式。  
    -> 算法：这里的算法是指可以作为独立职责分离出来的功能。
    
- 工厂类
    - 这个类的作用是决定对象的创建方式，并返回这样创建出来的对象。（不是工厂方法模式）
- 工厂方法模式
    - 预先定义好的方法，让子类可以决定对象的创建方式和所用的类。
    - 之所以不直接创建，而是创建工厂类再调用其方法，是为了降低耦合度，使某个类发生变更时对其他类的影响更小。

## 控制反转（IoC）

- 控制反转：控制的流程被颠倒过来。
- 一般的流程：main 开始 -> 决定要使用的对象 -> 创建对象 -> 调用对象的方法 -> 下一次调用 ...
- 控制反转：不选择、也不创建自己要使用的对象 -> 因为把控制权委托给了其他对象，所以不知道它是如何创建的。
    - Servlet：容器持有控制权，在适当的时机创建 Servlet 类的对象并调用其中的方法。开发者不直接控制。
    
- `模板方法模式`：把控制权交给上层的模板方法，自己则在需要时被调用，属于控制反转的概念
    - 把不变的功能放在父类中，把经常变更、需要扩展的功能放在子类中的技巧。
    - 在父类中预先定义抽象方法或可重写的方法，并利用它们编写模板方法。
    - ```java
      protected void hookMethod() {} // 可以选择性重写的钩子方法
      public abstract void abstractMethod(); // 子类必须实现的抽象方法
      ```
    - 也就是说，公共部分在父类中实现，其余需要的部分在子类中实现。
- `库`：由应用程序直接控制流程。需要某个功能时，主动使用库。
- `框架`：反过来，应用程序代码被框架使用。由框架主导流程，并在过程中使用开发者编写的代码。


## Bean / Bean 对象
- Spring 以 IoC 方式管理的对象
- Spring 持有控制权，亲自创建并赋予关系的对象（并非所有对象都是 Bean）
- 对象级别的应用程序组件
- Spring Bean 是应用了控制反转的对象，由 Spring 容器控制其创建、关系设置和使用等。

## Bean 工厂（bean factory）
- 负责 Spring IoC 的核心容器
- 负责 Bean 的注册、创建、查询、返回以及关系设置等控制工作。
- 通常不直接使用 Bean 工厂，而是使用对其进行了扩展的 application context。

## 应用上下文（application context）
- 注册和管理 Bean 的基本功能与 Bean 工厂相同。
- 可以把它看作是按照 IoC 方式创建的一种 Bean 工厂。
- 负责控制整个应用程序中所有组成部分的 IoC 引擎
- 可以认为 Bean 工厂和应用上下文几乎相同。
- 继承了 BeanFactory 接口的接口

## IoC 容器 / 容器 / Spring 容器
- 从以 IoC 方式管理 Bean 的意义上，指 application context 或 bean factory。
- 一般说到 Spring 容器时，指的是 application context。


## 使用 DaoFactory 的 Application Context
### DaoFactory.java
- 添加 @Configuration、@Bean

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
- 通过在 ApplicationContext 中注册的 Bean 名称（myUserDao）取出
- 使用 Java 5 及以上的泛型方法方式，在 getBean 的第二个参数中传入返回类型，就不需要另外编写类型转换代码

```java
ApplicationContext applicationContext = new AnnotationConfigApplicationContext(DaoFactory.class);
applicationContext.getBean("myUserDao", UserDao.class);
```
- ApplicationContext 把 DaoFactory 类注册为配置信息，并获取带有 @Bean 的方法名来生成 Bean 列表
- 当 client 向 ApplicationContext 请求 UserDao 时
- ApplicationContext 会查询自己管理的 Bean 列表。
- 如果存在，就调用方法创建对象，然后返回给客户端。

### debug log
```shell
[main] DEBUG org.springframework.context.annotation.AnnotationConfigApplicationContext - Refreshing org.springframework.context.annotation.AnnotationConfigApplicationContext@453da22c
[main] DEBUG org.springframework.beans.factory.support.DefaultListableBeanFactory - Creating shared instance of singleton bean 'daoFactory'
[main] DEBUG org.springframework.beans.factory.support.DefaultListableBeanFactory - Creating shared instance of singleton bean 'myUserDao'
```

## 使用 ApplicationContext 的优点
- 客户端不需要知道具体的工厂类
- 提供综合性的 IoC 服务
  - 对象创建方式、时机、策略的多样性
  - 自动创建
  - 对象的后处理
  - 信息的组合
  - 配置方式的多样化
  - 拦截
  - 在容器层面提供的与外部系统的联动
- 应用上下文提供多种查找 Bean 的方法
  - 像 getBean() 方法那样按 Bean 名称查找
  - 按类型查找 Bean
  - 查找带有特定注解配置的 Bean

## 服务器应用程序与单例
- Application Context 也是保存和管理单例的单例注册表。
- Spring 把 Bean 创建为单例的原因是
  - 其主要应用对象是使用 Java 企业级技术的服务器环境。
  - 服务器每秒要处理几十到几百次请求，不断创建新对象效率很低。
- Servlet 是 Java 企业级技术中最基本的`服务对象`。
- Servlet 大多在多线程环境中以单例方式运行。
- 每个 Servlet 类只创建一个对象，由负责处理用户请求的多个线程共享这一个对象并同时使用。

## 单例注册表
- 由于 Spring 起到单例注册表的作用，因此即使创建普通的 public 构造方法，也能保持单例状态。
- 在测试环境中也可以自由创建对象，并且很容易用 Mock 对象替换。

## 单例对象的状态
- 在多线程环境中全局使用的单例需要注意。
- 必须以内部不持有状态信息的无状态（stateless）方式创建。
- 同时修改实例变量是非常危险的。
- 当然，如果是只读的值，在初始化时保存到实例变量中并共享，是没有任何问题的。
- 在无状态的类中，要处理请求信息或由 DB、服务器资源生成的信息，可以使用
  - 参数
  - 局部变量
  - 返回值
    - 等。方法参数和在方法内创建的局部变量， 
      每次都会在保存新值的独立空间中创建，因此即使是单例，也不会被多个线程覆盖。

## Spring Bean 的作用域
1. 单例（在容器内创建一个对象）
2. 原型（每次向容器请求 Bean 时创建）
3. 请求作用域（每当通过 Web 产生新的 HTTP 请求时创建）
4. 会话作用域（与 Web 的会话类似）
