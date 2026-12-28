---
layout: post
title: "Token stores: JWT, in-memory and JDBC"
section: backend
tags:
- jwtTokenStore
- inMemoryTokenStore
- jdbcTokenStore
- token
---


## JwtTokenStore
> JwtTokenStore encodes token-related data into the token itself. It does not make tokens persistent, and it needs a JwtAccessTokenConverter as a translator between JWT-encoded tokens and OAuth authentication information. ("Spring Essentials" by Shameer Kunjumohamed and Hamidreza Sattari).

The important point is that the token is not persisted at all and is verified "on the fly" based on its signature.

> One disadvantage is that you can't easily revoke an access token, so they are normally granted with a short expiry and revocation is handled at the refresh token. Another disadvantage is that the tokens can get quite large if you store a lot of user credential information in them. The JwtTokenStore is not really a "store" in the sense that it doesn't persist any data.

## InMemoryTokenStore
InMemoryTokenStore stores tokens in server memory, so it is almost impossible to share them between different servers. If you restart the authorization server, you lose all the access tokens in InMemoryTokenStore. I prefer to use InMemoryTokenStore only during development, not in a production environment.

> The default InMemoryTokenStore is perfectly fine for a single server (i.e. low traffic and no hot swap to a backup server in the case of failure). Most projects can start here, and maybe operate this way in development mode, to make it easy to start a server with no dependencies.

## JdbcTokenStore
> The JdbcTokenStore is the JDBC version of the same thing, which stores token data in a relational database. Use the JDBC version if you can share a database between servers: either scaled up instances of the same server if there is only one, or the Authorization and Resources Servers if there are multiple components. To use the JdbcTokenStore you need "spring-jdbc" on the classpath.

With JdbcTokenStore, you are storing the tokens in an actual database. So you are safe even if the Authorization service restarts. Tokens can be easily shared between servers and can also be revoked. However, you have more of a dependency on the database.

> [OAuth 2 Developers Guide](https://projects.spring.io/spring-security-oauth/docs/oauth2.html)  
> Reference: https://stackoverflow.com/questions/39210683/how-inmemorytokenstore-works-with-spring-security-oauth2-and-is-this-the-safest

