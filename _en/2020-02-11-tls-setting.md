---
layout: post
title: "Changing TLS Settings"
section: server
tags:
- tls
- setting
---

### Commenting these out enables support for 1, 1.1 and 1.2

haproxy/conf/haproxy-lbagent.cfg
-> comment out ssl-default-bind-options and ssl-default-bind-ciphers

haproxy/conf/haproxy-lbdist-https.cfg
-> comment out ssl-default-bind-options and ssl-default-bind-ciphers if present

### Check what is supported
openssl s_client -connect localhost:8804 -ssl3
openssl s_client -connect localhost:8804 -dtls1
openssl s_client -connect localhost:8804 -tls1
openssl s_client -connect localhost:8804 -tls1_1
openssl s_client -connect localhost:8804 -tls1_2

### Check TLS in Tomcat

tomcat/conf/server.xml
`<Connector port="8808" protocol="HTTP/1.1" maxThreads="256" SSLEnabled="true" scheme="https" secure="true" clientAuth="false" SSLProtocol="TLSv1.2" keystoreFile="/opt/" keystorePass="" keystoreType="" />`

---

1. How to communicate over SSL
When communicating over SSL, the server sometimes restricts which TLS algorithm versions it accepts.

In that case, the client has to choose an algorithm that matches the server. You can set the TLS algorithm using HttpComponentsClientHttpRequestFactory and HttpClient.

Example of setting the TLS algorithm
```java
SSLContext ssl = SSLContexts.custom().useProtocol("TLSv1.2").build(); // Set the TLS algorithm
HttpClient client = HttpClientBuilder.create().setSSLContext(ssl).build(); // Create the HttpClient

HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory();
factory.setHttpClient(client); // Set the HttpClient

RestTemplate template = new RestTemplate(factory); // Pass the factory when creating the RestTemplate
// HttpComponentsClientHttpRequestFactory depends on Apache httpcomponents, so that library must be included.
```
