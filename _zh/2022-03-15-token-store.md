---
layout: post
title: "Token Store（JWT、InMemory、JDBC）"
section: backend
tags:
- jwtTokenStore
- inMemoryTokenStore
- jdbcTokenStore
- token
---


## JwtTokenStore
> JwtTokenStore 将令牌相关数据编码到令牌本身。它不会持久化令牌，并且需要 JwtAccessTokenConverter 作为 JWT 编码的令牌与 OAuth 认证信息之间的转换器。（Shameer Kunjumohamed、Hamidreza Sattari 的《Spring Essentials》）。

重要的是，令牌完全不会被持久化，而是基于签名“即时”验证。

> 一个缺点是无法轻易撤销访问令牌，因此通常会以较短的有效期签发，撤销则在刷新令牌时处理。另一个缺点是，如果在令牌中存储大量用户凭据信息，令牌可能会变得相当大。JwtTokenStore 不持久化任何数据，从这一点来说，它并不是真正的“存储”。

## InMemoryTokenStore
InMemoryTokenStore 将令牌存储在服务器内存中，因此几乎不可能在不同服务器之间共享令牌。重启认证服务器后，InMemoryTokenStore 中的所有访问令牌都会丢失。我倾向于只在开发期间使用 InMemoryTokenStore，而不在生产环境中使用。

> 默认的 InMemoryTokenStore 非常适合单台服务器（即流量较低，且发生故障时不会热切换到备用服务器）。大多数项目都可以从这里开始，在开发模式下也可以这样运行，从而轻松启动没有依赖的服务器。

## JdbcTokenStore
> JdbcTokenStore 是同一事物的 JDBC 版本，它将令牌数据存储在关系型数据库中。如果可以在服务器之间共享数据库，就使用 JDBC 版本：只有一种服务器时，是同一服务器扩展出的多个实例；有多个组件时，则是授权服务器和资源服务器。要使用 JdbcTokenStore，类路径中需要有 "spring-jdbc"。

使用 JdbcTokenStore 时，令牌存储在实际的数据库中。因此即使 Authorization 服务重启也是安全的。令牌可以轻松地在服务器之间共享，也可以撤销。但是，对数据库的依赖会更多。

> [OAuth 2 Developers Guide](https://projects.spring.io/spring-security-oauth/docs/oauth2.html)  
> 参考：https://stackoverflow.com/questions/39210683/how-inmemorytokenstore-works-with-spring-security-oauth2-and-is-this-the-safest

