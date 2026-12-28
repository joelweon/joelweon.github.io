---
layout: post
title: "Angular 中的 HTTP 拦截器"
section: frontend
tags:
- interceptor
- angular
---

## HttpInterceptor
HttpClient 引入了拦截器（HttpInterceptor），可以将中间件逻辑插入到管道中。    
可以检查、转换 HTTP 请求，也可以在请求前后进行处理。

需要实现 HttpInterceptor 接口，该接口强制要求实现 intercept 方法。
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
intercept 方法有 2 个参数。  
- req：要处理的请求
- next：指向下一个拦截器的处理器

这个处理器是 HttpHandler 类类型，
HttpHandler 与 [Express](https://poiemaweb.com/express-basics#4-middleware) 的中间件类似，用于将拦截器串联成链。
如果有下一个拦截器，则传递给 next；  
如果不存在，则由作为 HttpHandler 的 HttpBackend（最终的 HttpHandler）发送请求并返回 Observable。  
按顺序连接拦截器，就是 HttpHandler 的作用。

第一个参数 HttpRequest 是不可变的（immutable），因此无法修改对象的内容。  
所以要通过 clone 方法创建新的副本。
```typescript
req = req.clone({ headers: req.headers.append('Authorization', `Bearer ${token}`) });
req = req.clone({ headers: req.headers.append('Content-Type', 'application/json;charset=UTF-8') });
req = req.clone({ headers: req.headers.append('Accept', 'application/json') });
return next.handle(req);
```


在根模块的 providers 中添加 HTTP_INTERCEPTORS 提供者。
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

> 参考：[Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
