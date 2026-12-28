---
layout:  post
title: "Spring Bean：Java 配置与 XML 配置"
section: backend
tags:
- spring
- java
---

### 在 Spring 中装配 Bean 的简单示例

作为 XML 配置的替代方案，Spring 提供了**基于 Java** 的配置
```java
@Configuration
public class KnightConfig {
  
  @Bean
  public Knight knight() {
    return new BraveKnight(quest());
  }
  
  @Bean
  public Quest quest() {
    return new SlayDragonQuest(System.out);
  }
```
==
基于 XML 的配置
```xml
  <bean id="knight" class="spring.BraveKnight">
    <constructor-arg ref="quest" />
  </bean>
  
  <bean id="quest" class="spring.SlayDragonQuest">
    <constructor-arg value="#{T(System).out}" />
  </bean>
```

同样具备 DI 的好处。
