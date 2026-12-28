---
layout: post
title: "Notes on the Book \"SQL Level Up\""
section: study
tags:
- sql
- book
---

## Iterative vs. set-based approach (p165)

### Drawbacks of the iterative approach
#### SQL execution overhead
When SQL is executed, various kinds of processing take place besides the actual SQL work of searching or computing data.

##### **Pre-processing**
1) Send the SQL statement over the network
2) Connect to the database
3) Parse the SQL statement (syntax analysis)
4) Generate or evaluate the execution plan of the SQL statement

**Post-processing**
5) Send the result set over the network

(1) and (5) do not occur if the application running the SQL and the database are physically on the same machine. However, systems above a certain size keep them separate, so the SQL statement or result set has to be sent over the network. Even so, the two are generally on the same LAN inside a data center, so the transfer itself is fast (roughly milliseconds) and causes no particular overhead.

(2) is the work needed to execute the SQL statement on the database. It occurs because you first have to connect to the database and set up a session. These days, however, applications use a technique called a connection pool, which secures a certain number of connections in advance to reduce this overhead, so it is hardly a problem.

The most problematic overheads are (3) and (4). Parsing is done in subtly different ways by each DBMS, and there are very many kinds. Oracle has two: hard parse / soft parse. A hard parse is used when running SELECT statements on various tables. It therefore takes longer than a soft parse.

#### Hard to parallelize and distribute
The iterative approach makes the work of each iteration extremely simple. As a result, it cannot be optimized by distributing resources and processing in parallel. Most database server storage consists of RAID disks so that the I/O load can be spread. But the SQL statements run in the iterative approach are mostly simple, so each one accesses only a small amount of data. The drawback is therefore that I/O is hard to parallelize.

#### - Cannot benefit from advances in databases
