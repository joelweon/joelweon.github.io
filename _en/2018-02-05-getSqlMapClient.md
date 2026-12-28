---
layout:  post
title: "queryForList vs. queryForObject"
section: database
tags:
- database
- dao
- oracle
- ibatis
---


### queryForObject

Fetches one record from the DB and stores it in a Java object.  
This method checks that only a single record is returned, so an exception is thrown if more than one record comes back.
If there is no value, it returns null
** Can only return Map, int, or String
In other words, use it when fetching a single object


### queryForList


Fetches one or more records from the DB
Used to build (receive the result as) a List of Java objects
** Can return both Map and list (in list form)
In eGovFrame (the Korean e-government framework), it is the same as simply calling list


### getSqlMapClientTemplate.insert()
Executes the requested insert immediately and completes the transaction (commit) right away
Same as calling insert() in eGovFrame

### getSqlMapClient.insert()
The transaction is not completed until the user explicitly performs the final transaction handling. This is called a local transaction, and the technique is called batch processing.


```
(Integer) getSqlMapClientTemplate().queryForObject("",);
insert("",);
```

Return values when using getSqlMapClientTemplate().insert() / update() / delete()

- insert : success -> return null (when there is no auto-increment pk)
                -> return pk (when there is an auto-increment pk)
           failure -> error
- update,delete : success -> return 1
                  failure -> return 0
Even for an insert() you can call the update() function and get success or failure as the return value. Using update() is better than using insert().

```

I'm not sure whether getSqlMapClientTemplate() commits immediately, but when using Spring you normally use a TransactionManager, so because of that an immediate commit does not happen.. Whether it's AOP or @Transactional, if you use either one of them, it won't commit immediately..

The difference between the two isn't something to look for in the fine details of their behaviour..
getSqlMapClientTemplate() isn't something you can just use; the class has to extend SqlMapClientDaoSupport before it is available..
If the DAO uses only one DB it doesn't matter, but if it uses two or more DBs, you can't use this method.. That's because Java doesn't support multiple inheritance..
This also leads to the problem of not being able to use ibatis batch mode..
Even with a single DB, using ibatis batch mode requires some work in the ibatis configuration, and in that case you end up creating and using one with the batch setting and one without..
But if a DAO has both work that uses batch and work that doesn't, it can only extend one SqlMapClientDaoSupport class, so running a batch job within a single DAO becomes a problem..

So personally, rather than extending SqlMapClientDaoSupport, 

@Autowired
private SqlMapClientTemplate sqlMapClientTemplate;

I recommend having it injected like this..
With this approach, the batch work I gave as an example above is also possible in a single DAO..
That's because you can inject both a SqlMapClientTemplate that does batch work and one that doesn't..
```

```
In a situation where many new transaction management techniques are available, I wrote a post that was too narrow and basic, so I think my perspective came across a little differently.
Everything you said was helpful. I think you explained things much more broadly than my topic, which was simply meant to explain transactions.
For transaction handling, I mostly use transaction handling at the Spring AOP level (TransactionManager) or the DB's own transactions.

Also, since each of my DAOs accessed only one DB, I had no major problem implementing them by extending SqlMapClientDaoSupport, 
(When access to several DBs was needed, I used a DB link, or defined multiple DBs in SqlMapConfig and implemented it with extends in the DAO.)
but if I am faced with a new situation where multiple DB connections have to be handled in a single DAO, as you describe, I will try implementing it the way you recommended.
```
