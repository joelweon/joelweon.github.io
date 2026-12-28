---
layout: post
title: "修改 TLS 配置"
section: server
tags:
- tls
- setting
---

### 注释掉后即支持 1、1.1、1.2

haproxy/conf/haproxy-lbagent.cfg
-> 注释掉 ssl-default-bind-options、ssl-default-bind-ciphers

haproxy/conf/haproxy-lbdist-https.cfg
-> 如果有 ssl-default-bind-options、ssl-default-bind-ciphers，则注释掉

### 确认是否支持
openssl s_client -connect localhost:8804 -ssl3
openssl s_client -connect localhost:8804 -dtls1
openssl s_client -connect localhost:8804 -tls1
openssl s_client -connect localhost:8804 -tls1_1
openssl s_client -connect localhost:8804 -tls1_2

### 确认 Tomcat 的 TLS

tomcat/conf/server.xml
`<Connector port="8808" protocol="HTTP/1.1" maxThreads="256" SSLEnabled="true" scheme="https" secure="true" clientAuth="false" SSLProtocol="TLSv1.2" keystoreFile="/opt/" keystorePass="" keystoreType="" />`

---

1. SSL 通信的方法
进行 SSL 通信时，服务器端有时会限制 TLS 算法的版本。

这种情况下，客户端必须选择与服务器匹配的算法进行通信。这时可以使用 HttpComponentsClientHttpRequestFactory 和 HttpClient 来设置 TLS 算法。

TLS 算法设置示例
```java
SSLContext ssl = SSLContexts.custom().useProtocol("TLSv1.2").build(); // 设置 TLS 算法
HttpClient client = HttpClientBuilder.create().setSSLContext(ssl).build(); // 创建 HttpClient

HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory();
factory.setHttpClient(client); // 设置 HttpClient

RestTemplate template = new RestTemplate(factory); // 创建 RestTemplate 时设置 factory
// HttpComponentsClientHttpRequestFactory 依赖 Apache 的 httpcomponents，因此必须引入该库。
```
