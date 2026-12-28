---
layout: post
title: "WebtoB listener and thread pool explained"
section: server
tags:
- webtob
- thread
- listener
---

### WebtoB listener
WebtoB is the default web server of the JEUS web application server. WebtoB supports all the basic web server features, such as serving static pages, CGI, SSI and PHP.
When it interfaces with the JEUS web container, it also provides Servlet/JSP services.

The WebtoB listener can be called a slightly different kind of listener from the ones mentioned above. Unlike other listeners,
the WebtoB listener has the characteristic that the listener finds the location of the WebtoB server and tries to connect to it. Therefore,
when you use a WebtoB listener, the WebtoB server waits in listening mode and the WebtoB listener (that is, the web container)
attempts the connection. This connection method is called Reverse Connection Pooling.

Note
The statement above means that the WebtoB server must be up and running before the web container.


### 4.2.2. Worker Thread and Worker Thread Pool
One of the important concepts related to web server listeners is the "Worker Thread".
Each listener contains a pool (Worker Thread Pool). It manages the Worker Threads.

When a request arrives at the listener's port, one Worker Thread is taken from this pool, assigned to process the request, and then produces the response. Here, the concept of "processing" covers everything from fetching static content
to executing a JSP or Servlet.

The concept of a "Worker Thread" is mentioned in many parts of this document. For example, the ActiveManagement setting of a Context Group is directly related to this Worker Thread Pool. Therefore, when the concept of a "Thread Pool port" or "Thread Pool address" is used, it means the port number and IP address of the listener that is in charge of the Worker Threads (and indirectly the Worker Threads too). "Thread Pool" is sometimes used instead of "Worker Thread Pool".

When you configure a web server listener, you must also configure certain specifications of the Thread Pool

> TmaxSoft
