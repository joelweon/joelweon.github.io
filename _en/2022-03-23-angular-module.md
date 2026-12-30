---
layout: post
title: "Angular modules"
description: "What core, shared and feature modules each hold in an Angular app, and how they import one another."
section: frontend
tags:
- angular
---

> [ngModule - Angular docs](https://angular.kr/guide/ngmodules)

| Module | Overview | Contents |
|-------|--------------------------------------------------------------------------------------|-------------------------------------------|
| Core module | A module made up of building blocks used in common across the whole application, registered in the root module.<br/>The core module is registered in the root module and used as a singleton. | Data services, authentication services, auth guards, etc. used across the application |
| Shared module | A module made up of building blocks shared across the whole application, imported by feature modules. | Components, directives, pipes, etc. used across the application |
| Feature module | A module made up of building blocks with similar concerns | Building blocks that make up a specific screen |

## Core module (core.module)
- Registered in the root module.
- Similar to the shared module, but used as a singleton. (The shared module is used by feature modules.)
- An independent element, organized as a module to keep things concise and manageable.
- Services used globally, such as user.service.ts (services are registered in providers)

## Shared module (shared.module)
- Mainly made up of building blocks that feature modules use in common


## Feature module (**.module)
- Generally organized per screen

---
The root module imports several feature modules, and imports the core module.

The shared module is not imported into the root module; it is imported and used by feature modules. 

Feature modules import the shared module.

shared.module declares and exports HeaderComponent.

The home module looks like this:
```typescript
{
    imports: [CommonModule, SharedModule,],
    declarations: [HomeComponent,],
    exports: [HomeComponent]
]  
```

---
## The @NgModule decorator
### imports
- `Angular library module`s it depends on
- Child modules, called feature modules
- Routing modules
- Third-party module declarations

#### -> `Angular library module`
- Built-in modules provided by Angular.
- You can find them in package.json.
- List only the ones you need in the root module's imports.
- The root module must import `BrowserModule`, and child modules must import `CommonModule`.


### providers
- Declares the list of services, which are injectable objects.
- Services declared in the root module can be used across the whole application.

### declarations
- Components
- Directives
- Declares the list of pipes.
- Building blocks declared in a module can be used in that module.

### bootstrap
- A property used in the root module; it declares the root component, which is the application's entry point.



> Reference: [Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
