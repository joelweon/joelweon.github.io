---
layout: post
title: "The Building Blocks of Angular"
section: frontend
tags:
- angular
- frontend
---

## Angular is CBD (component-based development).

### Component
A component consists of a template, metadata and a component class, which are connected by data binding.
Its main role is to create and manage the views that make up the screen,
and a screen is built by assembling one or more components.

### Directive
A directive implements view-related common concerns that can be used across the whole application, separated out
from components. This lowers component complexity and improves readability. Directives can be divided into structural directives
and attribute directives, and broadly speaking, components can also be classed
as directives.

### Service
A service handles common application logic for various purposes. It is used to separate application-wide concerns
from components, and is written as a class that can be dependency-injected.

### Router
The router implements navigation between screens by swapping components to switch views.

### Module
A module is a mechanism for grouping functionally related building blocks into one unit.
It is a functional block in which related features are gathered together, forming one unit that makes up the application.
Modules can be combined with other modules, and Angular composes an application by combining several modules.
Angular building blocks such as components, directives, pipes and services must be registered in a module before they can be used.

### Types of decorators
- Class decorators: `@Component`, `@NgModule`, `@Directive`, `@Injectable`, `@Pipe` 
- Property decorators: `@HostBinding`, `@Input`, `@Output`, `@ViewChild`, `@ViewChildren`, `@ComponentChild`, `@ComponentChildren`
- Method decorators: `@HostListener` 
- Parameter decorators: `@Inject`

> References)  
> [Angular Essentials](http://www.yes24.com/Product/Goods/62063090)  
> [Angular overview - Angular docs](https://angular.kr/guide/architecture)
