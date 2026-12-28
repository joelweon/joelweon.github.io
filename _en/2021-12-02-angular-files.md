---
layout: post
title: "Default Files in an Angular Project"
section: frontend
tags:
- angular
- frontend
---

### app.component.{ts, html, css, spec.ts}
The component class, template, CSS and unit test spec file that make up the root component, the parent of all components.

### app.module.ts
The root module, where Angular building blocks are registered.

### assets/
A folder for static files such as images and fonts.

### environments
A folder containing the production/development environment configuration files used when building the project.

### browserslist
The configuration file for the [browserslist](https://github.com/browserslist/browserslist) library, which shares target browsers
between front-end tools such as `Autoprefixer` and `babel`.

### index.html
The default page loaded first when someone visits the web application. The root component's view is loaded through `<app-root>`,
the selector of the root component (`/src/app/app.component.*`), and displayed in the browser.
On build, an `index.html` with the bundled JavaScript files added automatically is created in the `/dist` folder.

### karma.conf.js
The configuration file for the [Karma test runner](https://karma-runner.github.io/latest/index.html). It is referenced when you run the `ng test` command.

### main.ts
The main entry point of the project. It bootstraps (starts) the application using the root module (`AppModule`).

### polyfills.ts
Imports polyfills for cross-browser support.
For details, see [Browser support](https://angular.kr/guide/browser-support).

### styles.css
The global CSS file applied across the whole application.

### test.ts
The main entry point for unit tests.

### tsconfig.{app|spec}.json
TypeScript compiler option configuration files.

### typings.d.ts
A type declaration file for TypeScript.

### e2e/
A folder for files related to e2e (end-to-end) tests. It contains `protractor.conf.js`, the configuration file used by [Protractor](https://github.com/angular/protractor)
for e2e testing. It is referenced when you run the `ng e2e` command.

### node_modules
The dependency store, where the package manager installs the dependencies registered in package.json.

### .editorconfig
The basic configuration file for code editors. For details, see [editorconfig](https://editorconfig.org/).

### angular.json
The configuration file for the Angular CLI. For details, see [Angular-JSON](https://angular.kr/guide/workspace-config).

### package.json
The module management file the package manager uses to manage dependencies.

### README.md
A README file that gives an overview of the project. The Angular CLI generates the basic content automatically.

### tsconfig.json
The TypeScript compiler option configuration file.

### tslint.json
The linting (syntax checking) configuration file used by TSLint. It is referenced when you run the `ng lint` command.

> Reference: [Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
