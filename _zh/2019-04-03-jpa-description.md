---
layout: post
title: "JPA 相关技巧"
section: backend
tags:
- jpa
- entity
- joincolumn
---

### hibernate.hbm2ddl.auto 属性：p127（persistence.xml）
驼峰命名、下划线命名 - 名称映射策略：p128

序列增量 allocationSize 默认值 50 的注意事项：p138


### Entity 设置
- @ID：主键
- @GeneratedValue：自动递增
    - 默认是 AUTO 策略。（p.142）
- @Temporal(TemporalType.TIMESTAMP)：DATE、TIME、TIMESTAMP 3 种。
- @Lob：type 是 String 则为 CLOB，是 byte[] 则为 BLOB
- @Transient：不映射该字段。（用于在对象中临时保存时使用）
- @Column：default 是 (nullable = true)。
    - 省略 @Column 时会自动添加 not null
    - 需要 not null 时必须加上条件。@Column(nullable = false)

>
WARNNING 参考 URL：https://kingbbode.tistory.com/27  WARN 4664 --- [  restartedMain] aWebConfiguration$JpaWebMvcConfiguration : spring.jpa.open-in-view is enabled by default


`@JoinTable(name = "MEMBER_ROLE", joinColumns = @JoinColumn(name = "membSeq"), inverseJoinColumns = @JoinColumn(name = "roleSeq"))`
@JoinTable
- joinColumns：引用当前实体的外键  
- inverseJoinColumns：引用对方实体的外键

### 复合键标识相关
@IdClass vs @EmbeddedId  
必须实现标识符类，并满足以下条件。  
1. 实现 Serializable 接口
2. 实现 equals、hashCode
3. 必须有默认构造函数。
4. 标识符类必须是 public。
5-1.(@IdClass) 标识符类的属性名 = 实体的标识符属性名，
两者必须相同。
5-2 (@EmbeddedId) 必须把 @EmbeddedId 应用到标识符类，
并在标识符类中映射主键。

@IdClass 是贴合数据库的方式，  
@EmbeddedId 是更偏面向对象的方式。  
两者各有优缺点，选择顺手的方式并保持一致即可。  
另外，使用 @EmbeddedId 时查询语句可能会稍长一些。  

#### 省略 @JoinColumn 会怎样？
使用默认策略。
```java
//例)

@ManyToOne
private Team team;
```
- 字段名_被引用表的列名 
    ==> 使用 team_TEAM_ID 外键。
