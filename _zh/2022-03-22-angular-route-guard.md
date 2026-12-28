---
layout: post
title: "Angular 路由守卫"
section: frontend
tags:
- angular
- guard
---

路由守卫（Route Guard）通过路由器控制对模块或组件的访问，用来检查权限等。  
Angular 为守卫提供了 5 个接口。

## CanActivate
- 决定能否激活`路由`
- 主要检查视图的访问权限
```typescript
export class GuardSample implements CanActivate {
    canActivate() {
        if (!/*执行权限检查逻辑*/) {
            this.router.navigate(["home"]);
            return false;
        }
        return true;
    }
}
```

### 在模块中注册 guard
```typescript
{path: "/home", component: HomeComponent, canActivate: [GuardSample]}
```
-> 只有 canActivate 为 true 时才会激活 HomeComponent。

---
## CanActivateChild
- 决定是否激活`子路由`
- 主要控制对子组件的访问
```typescript
export class GuardSample implements CanActivateChild {
    canActivateChild() {
        if (!/*执行权限检查逻辑*/) {
            this.router.navigate(["home"]);
            return false;
        }
        return true;
    }
}
```

### 在模块中注册 guard
```typescript
{
    path: "/home",
    component: HomeComponent,
    canActivateChild: [GuardSample],
    children: [
        {path: ":id", component: ChildComponet}
    ]
}
```

---
## CanLoad
- 在模块加载之前决定是否激活`模块`
- 使用在调用时才编译的 lazy loading 时，如果 canLoad 为 false，就不会编译该模块。
```typescript
export class GuardSample implements CanLoad {
    canLoad() {
        
    }
}
```

---
## Resolve
- 用于在各路由的视图渲染之前，加载渲染视图所需的数据
- 使用在调用时才编译的 lazy loading 时，如果 canLoad 为 false，就不会编译该模块。
```typescript
export class HeroResolver implements Resolve<Hero> {
    constructor(private service: HeroService) {}

    resolve(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): Observable<Hero>|Promise<Hero>|Hero {
        return this.service.getHero(route.paramMap.get('id'));
    }
}
```

### 在模块中注册 Resolve
```typescript
{
    path: 'base'
    canActivate: [BaseGuard],
    resolve: {data: BaseDataResolver},
    children: [
        {
            path: 'child',
            guards: [ChildGuard],
            component: ChildComponent,
            resolve: {childData: ChildDataResolver}
        }
    ]
}
```
-> 执行顺序为 BaseGuard、ChildGuard、BaseDataResolver、ChildDataResolver

---
## CanDeactivate
- 离开视图时（组件被停用时）使用
```typescript
export class GuardSample implements CanDeactivate {
    canDeactivate() {
        // return true/false
    }
}
```

> 参考：[Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
