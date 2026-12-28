---
layout:  post
title: "Spring beans: Java config vs. XML config"
section: backend
tags:
- spring
- java
---

### A simple example of wiring beans in Spring

Spring offers **Java-based** configuration as an alternative to XML configuration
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
XML-based configuration
```xml
  <bean id="knight" class="spring.BraveKnight">
    <constructor-arg ref="quest" />
  </bean>
  
  <bean id="quest" class="spring.SlayDragonQuest">
    <constructor-arg value="#{T(System).out}" />
  </bean>
```

Same DI benefits.
