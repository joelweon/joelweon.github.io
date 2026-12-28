---
layout: post
title: "Servlet & JSP"
section: backend
tags:
- java
- jsp
---

## Servlet
- A server-side program (specification) that generates web pages dynamically using Java
- Unlike the older CGI, which creates a process per request, a servlet uses a thread per request
- This thread is either newly created or a previously created one is used.
HTML is contained inside Java code.

### Advantages
- Fast
- Platform independent
- Good security
- Portability

### Execution characteristics
- First request : compile Servlet -> load into memory -> run thread -> respond
- Later requests : run thread -> respond
=> The first response is slow and later responses are fast.

### How it works
Request (the client's url request)
-> The web server creates the request and response objects
-> A Servlet instance and a Thread are created
-> The thread calls the service() method
-> doGet() is called with the response and request objects as arguments
-> After the method call, the web page is generated and the web container responds

### Servlet Container(=Web container)
- Session management
- Network services
- MIME-based message encoding and decoding
- Manages the life cycle
- Includes the JVM and JRE

### Life cycle
Initialize - run - release

init() - service() - destroy()
service() => doGet() , doPut()

- => Request   
- => Received by the web server  
- => Received by the container  
- => Constructor called (creation point)  
- => Loaded into memory (initialized by running the servlet instance's init() method)
--Later requests only go through the steps below--   
- => Thread runs (calls the servlet instance's service() method
The service() method delegates processing to doGet() etc. depending on the HTTP Method 
- => Method called according to get or post  

## JSP
JAVA code is contained inside HTML.

### Execution characteristics
- First request : JSP -> convert to Servlet -> compile Servlet -> load into memory -> run thread -> respond
- Later requests : run thread -> respond
=> The first response is slow and later responses are fast.

***

## CGI
Request -> a worker process is allocated (load when requests pile up)
## PHP, ASP
Request -> a thread is allocated (after conversion and computation) -> response (interpreter style)