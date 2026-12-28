---
layout: post
title: "ngForm in Angular"
section: frontend
tags:
- ngForm
- angular
---

## The ngForm directive
A directive that manages an entire template-driven form.  
Once you add `FormsModule` to the root module, you do not need to declare the NgForm directive separately:  
it is applied automatically to every `<form>` element, which then works as a template-driven form.  
Validation is then done by the `template-driven form` instead of the `standard HTML form`.

### Disable the standard HTML form
- Add `novalidate`, because you will use the validation provided by the template-driven form

```html
<form novalidate></form>
```

### Disable the template-driven form
- Cancels the `NgForm directive` that is applied automatically by adding `FormsModule` (works as a standard HTML form)

```html
<form ngNoForm></form>
```

A standard HTML form sends the form data to the server and refreshes the page when you click the `submit` button.  
A `template-driven form` with the `NgForm directive` applied, on the other hand, intercepts the `submit` event, sends the form data and prevents the default page transition.  
So in a template-driven form, you use the ngSubmit event emitted by the `NgForm` directive instead of the `submit` event.
```html
<form #userForm="ngForm" (ngSubmit)="onNgSubmit(userForm)" novalidate></form>
```
Assign the `NgForm instance`, not the `native DOM`, to the `userForm` reference variable and call `onNgSubmit()`

> Reference: [Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
