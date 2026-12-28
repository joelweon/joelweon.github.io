---
layout: post
title: "HTTP Interceptors in Angular"
section: frontend
tags:
- interceptor
- angular
---

## HttpInterceptor
HttpClient introduced the interceptor (HttpInterceptor), which lets you insert middleware logic into the pipeline.    
It can inspect and transform HTTP requests, and run processing before and after a request.

You need to implement the HttpInterceptor interface, which requires an implementation of the intercept method.
```typescript
export interface HttpInterceptor {
/**
* Intercept an outgoing `HttpRequest` and optionally transform it or the
* response.
*
* Typically an interceptor will transform the outgoing request before returning
* `next.handle(transformedReq)`. An interceptor may choose to transform the
* response event stream as well, by applying additional Rx operators on the stream
* returned by `next.handle()`.
*
* More rarely, an interceptor may choose to completely handle the request itself,
* and compose a new event stream instead of invoking `next.handle()`. This is
* acceptable behavior, but keep in mind further interceptors will be skipped entirely.
*
* It is also rare but valid for an interceptor to return multiple responses on the
* event stream for a single request.
*/
intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>>;
}
```
The intercept method has 2 parameters.  
- req: the request to handle
- next: the handler that points to the next interceptor

This handler is of the HttpHandler class type.
HttpHandler is used to chain interceptors, similar to middleware in [Express](https://poiemaweb.com/express-basics#4-middleware).
If there is a next interceptor, the request is passed on to next.  
If not, HttpBackend, which is an HttpHandler (the final HttpHandler), sends the request and returns an observable.  
HttpHandler's role is to connect the interceptors in sequence.

The first parameter, HttpRequest, is immutable, so you cannot change the contents of the object.  
So you create a new copy with the clone method.
```typescript
req = req.clone({ headers: req.headers.append('Authorization', `Bearer ${token}`) });
req = req.clone({ headers: req.headers.append('Content-Type', 'application/json;charset=UTF-8') });
req = req.clone({ headers: req.headers.append('Accept', 'application/json') });
return next.handle(req);
```


Add the HTTP_INTERCEPTORS provider to the providers of the root module.
## app.module.ts
```typescript
@NgModule({
    //...
    providers: [{
        provide: HTTP_INTERCEPTORS,
        useClass: YourInterceptor,
        multi: true
    }]
}
export class AppModule {}
```

> Reference: [Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
