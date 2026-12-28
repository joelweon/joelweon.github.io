---
layout:  post
title: "queryForList 与 queryForObject 的区别"
section: database
tags:
- database
- dao
- oracle
- ibatis
---


### queryForObject

从 DB 中取出 1 条记录并保存到 Java 对象中。  
该方法会检查是否只返回一条记录，因此返回多条记录时会按异常处理。
另外，没有值时返回 null
** 只能以 Map、int、String 返回
也就是说，在获取单个对象时使用


### queryForList


从 DB 中取出 1 条以上的记录
用于生成 Java 对象的 List（以 List 接收）
** Map、list 都可以返回（列表形式）
在 eGovFrame（韩国电子政务框架）中，等同于直接调用 list


### getSqlMapClientTemplate.insert()
立即执行所请求的 insert，并马上完成事务（commit）
等同于在 eGovFrame 中调用 insert()

### getSqlMapClient.insert()
在用户显式进行最终的事务处理之前，事务不会完成。这称为本地事务（Local Transaction），这种技术称为批处理（Batch Processing）。


```
(Integer) getSqlMapClientTemplate().queryForObject("",);
insert("",);
```

使用 getSqlMapClientTemplate().insert() / update() / delete() 时的 return

- insert : 成功 -> return null（没有自增 pk 时）
                -> return pk（有自增 pk 时）
           失败 -> error
- update,delete : 成功 -> return 1
                  失败 -> return 0
执行 insert() 时也可以调用 update() 函数，以返回值得知成功或失败。比起 insert() 函数，使用 update() 函数更好。

```

我不确定 getSqlMapClientTemplate() 是否会立即 commit，不过使用 Spring 时一般都会用 TransactionManager，因此不会立即发生 commit..不管是 AOP 还是 @Transactional，只要用了其中一个，就不会立即 commit..

这两者的区别并不是要从细微的动作上去看的..
getSqlMapClientTemplate() 不是直接就能用的，类必须继承 SqlMapClientDaoSupport 类才能使用..
如果 DAO 只使用一个 DB 倒没关系，但如果使用两个以上的 DB，就不能使用这个方法了..因为 Java 不支持多重继承..
这个问题还会导致无法使用 ibatis 的批处理模式..
即使只使用一个 DB，要使用 ibatis 的 batch 模式也需要在 ibatis 配置中做一些处理，这种情况下就要把配置了 batch 的和没有配置的各建一个来使用..
但是，如果 DAO 中既有使用批处理的，也有不使用的，由于只能继承一个 SqlMapClientDaoSupport 类，在一个 DAO 中跑批处理作业就会出问题..

所以我个人认为，与其继承 SqlMapClientDaoSupport， 

@Autowired
private SqlMapClientTemplate sqlMapClientTemplate;

不如像这样通过 Injection 注入来使用，我推荐这种方式..
用这种方法，上面举例的 batch 作业也可以在一个 DAO 中完成..
因为只要把执行 batch 作业的 SqlMapClientTemplate 和不执行 batch 作业的 SqlMapClientTemplate 都 Injection 进来就行了..
```

```
在可以运用多种新的事务管理技术的情况下，我写的帖子过于片面和基础，所以看起来观点可能有些不同。
您说的内容都很有帮助。相比我原本只想简单说明事务的主题，您的讲解要广泛得多。
为了处理事务，我大多使用 Spring AOP 层的事务处理（TransactionManager），或者通常是 DB 自身的 Transaction。

另外，我之前一个 DAO 只访问一个 DB，所以通过继承 SqlMapClientDaoSupport 来实现并没有什么大问题， 
（需要访问多个 DB 时，使用 DB Link，或者在 SqlMapConfig 中定义多个 DB 后，在 DAO 中 extends 来实现。）
如果以后遇到像您所说的、必须用一个 DAO 处理多个 DB 连接的新情况，我会试着用您推荐的方法来实现。
```
