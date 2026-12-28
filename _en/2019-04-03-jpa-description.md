---
layout: post
title: "JPA tips"
section: backend
tags:
- jpa
- entity
- joincolumn
---

### hibernate.hbm2ddl.auto property: p127 (persistence.xml)
Camel case and underscore notation - naming strategy: p128

Watch out for the sequence increment allocationSize default of 50: p138


### Entity settings
- @ID: primary key
- @GeneratedValue: auto increment
    - The AUTO strategy is the default. (p.142)
- @Temporal(TemporalType.TIMESTAMP): three kinds: DATE, TIME, TIMESTAMP.
- @Lob: CLOB if the type is String, BLOB if it is byte[]
- @Transient: this field is not mapped. (Used for temporary storage in the object)
- @Column: the default is (nullable = true).
    - If you omit @Column, not null is added automatically
    - You have to add the condition when not null is needed. @Column(nullable = false)

>
WARNNING reference URL: https://kingbbode.tistory.com/27  WARN 4664 --- [  restartedMain] aWebConfiguration$JpaWebMvcConfiguration : spring.jpa.open-in-view is enabled by default


`@JoinTable(name = "MEMBER_ROLE", joinColumns = @JoinColumn(name = "membSeq"), inverseJoinColumns = @JoinColumn(name = "roleSeq"))`
@JoinTable
- joinColumns: foreign key that references the current entity  
- inverseJoinColumns: foreign key that references the entity on the opposite side

### Composite key identification
@IdClass vs @EmbeddedId  
You have to implement an identifier class, and it must meet the following conditions.  
1. Implement the Serializable interface
2. Implement equals and hashCode
3. It must have a default constructor.
4. The identifier class must be public.
5-1.(@IdClass) The attribute names of the identifier class and the identifier attribute names of the entity
must be the same.
5-2 (@EmbeddedId) @EmbeddedId must be applied to the identifier class, and
the primary key is mapped in the identifier class.

@IdClass is the approach that fits the database, and  
@EmbeddedId is the slightly more object-oriented approach.  
Each has pros and cons, so use whichever is convenient, consistently.  
Note that queries can get slightly longer with @EmbeddedId.  

#### What if you omit @JoinColumn?
The default strategy is used.
```java
//e.g.

@ManyToOne
private Team team;
```
- fieldName_column name of the referenced table 
    ==> uses the team_TEAM_ID foreign key.