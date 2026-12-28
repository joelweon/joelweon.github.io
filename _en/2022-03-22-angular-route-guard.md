---
layout: post
title: "Angular route guards"
section: frontend
tags:
- angular
- guard
---

A route guard controls access to modules or components through the router, checking things like permissions.  
Angular provides five interfaces for guards.

## CanActivate
- Decides whether a `route` can be activated
- Mainly checks access permission for a view
```typescript
export class GuardSample implements CanActivate {
    canActivate() {
        if (!/*run permission check logic*/) {
            this.router.navigate(["home"]);
            return false;
        }
        return true;
    }
}
```

### Register the guard in a module
```typescript
{path: "/home", component: HomeComponent, canActivate: [GuardSample]}
```
-> HomeComponent is activated only when canActivate is true.

---
## CanActivateChild
- Decides whether to activate a `child route`
- Mainly controls access to child components
```typescript
export class GuardSample implements CanActivateChild {
    canActivateChild() {
        if (!/*run permission check logic*/) {
            this.router.navigate(["home"]);
            return false;
        }
        return true;
    }
}
```

### Register the guard in a module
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
- Decides whether to activate a `module` before it is loaded
- When using lazy loading, which compiles at the time of the call, the module is not compiled if canLoad is false.
```typescript
export class GuardSample implements CanLoad {
    canLoad() {
        
    }
}
```

---
## Resolve
- Used to load the data a view needs before each route's view is rendered
- When using lazy loading, which compiles at the time of the call, the module is not compiled if canLoad is false.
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

### Register the resolver in a module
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
-> The execution order is BaseGuard, ChildGuard, BaseDataResolver, ChildDataResolver

---
## CanDeactivate
- Used when leaving a view (when the component is deactivated)
```typescript
export class GuardSample implements CanDeactivate {
    canDeactivate() {
        // return true/false
    }
}
```

> Reference: [Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
