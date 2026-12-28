---
layout: post
title: "Spring Boot .\\mvnw 执行错误（SSL、PKIX）"
section: backend
tags:
- spring
- mvn
- ssl
- pkix
- error
---

### Spring Boot `.\mvnw` 执行错误
```shell
> .\mvnw
Exception in thread "main" javax.net.ssl.SSLHandshakeException: PKIX path building failed: sun.security.provider.certpath.SunCertPathBuilderException: unable to find valid certification path to requested target
```

```shell
> curl -O https://gist.githubusercontent.com/lesstif/cd26f57b7cfd2cd55241b20e05b5cd93/raw/InstallCert.java
> javac InstallCert.java

> java -cp ./ InstallCert  repo.maven.apache.org
  1 -> 按下后 quit
  Added certificate to keystore 'jssecacerts' using alias 'repo.spring.io-1' -> 确认结果

导出证书
> keytool -exportcert -keystore  jssecacerts -storepass changeit -file mavenoutput2.cert -alias repo.maven.apache.org-1
证书密码 : changeit 

导入证书
> keytool -importcert -keystore "%JAVA_HOME%\lib\security\cacerts" -storepass changeit -file mavenoutput2.cert -alias repo.maven.apache.org-1

> .\mvnw
```

> 参考）https://young7935.tistory.com/12
