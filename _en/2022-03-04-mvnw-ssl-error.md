---
layout: post
title: "Spring Boot .\\mvnw Fails with an SSL PKIX Error"
section: backend
tags:
- spring
- mvn
- ssl
- pkix
- error
---

### Error when running Spring Boot `.\mvnw`
```shell
> .\mvnw
Exception in thread "main" javax.net.ssl.SSLHandshakeException: PKIX path building failed: sun.security.provider.certpath.SunCertPathBuilderException: unable to find valid certification path to requested target
```

```shell
> curl -O https://gist.githubusercontent.com/lesstif/cd26f57b7cfd2cd55241b20e05b5cd93/raw/InstallCert.java
> javac InstallCert.java

> java -cp ./ InstallCert  repo.maven.apache.org
  1 -> press to quit
  Added certificate to keystore 'jssecacerts' using alias 'repo.spring.io-1' -> check the result

Export the certificate
> keytool -exportcert -keystore  jssecacerts -storepass changeit -file mavenoutput2.cert -alias repo.maven.apache.org-1
Certificate password : changeit 

Import the certificate
> keytool -importcert -keystore "%JAVA_HOME%\lib\security\cacerts" -storepass changeit -file mavenoutput2.cert -alias repo.maven.apache.org-1

> .\mvnw
```

> Reference) https://young7935.tistory.com/12
