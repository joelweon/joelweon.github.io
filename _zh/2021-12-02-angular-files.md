---
layout: post
title: "Angular 项目的默认文件说明"
section: frontend
tags:
- angular
- frontend
---

### app.component.{ts, html, css, spec.ts}
构成根组件（所有组件的父组件）的组件类、模板、CSS 和单元测试用的 spec 文件。

### app.module.ts
注册 Angular 构成要素的根模块。

### assets/
用于存放图片、字体等静态文件的文件夹。

### environments
存放项目构建时使用的生产环境/开发环境配置文件的文件夹。

### browserslist
[browserslist](https://github.com/browserslist/browserslist) 库的配置文件，用于在 `Autoprefixer`、`babel` 等
前端工具之间共享目标浏览器。

### index.html
访问 Web 应用程序时最先加载的默认页面。通过根组件（`/src/app/app.component.*`）的选择器 `<app-root>`，
根组件的视图会被加载并显示在浏览器中。
构建时，会在 `/dist` 文件夹中生成自动添加了打包后的 JavaScript 文件的 `index.html`。

### karma.conf.js
[Karma test runner](https://karma-runner.github.io/latest/index.html) 的配置文件。执行 `ng test` 命令时会引用它。

### main.ts
项目的主入口。使用根模块（`AppModule`）引导（启动）应用程序。

### polyfills.ts
负责导入用于跨浏览器支持的 polyfill。
详细内容请参考 [Browser support](https://angular.kr/guide/browser-support)。

### styles.css
应用于整个应用程序的全局 CSS 文件。

### test.ts
单元测试的主入口。

### tsconfig.{app|spec}.json
TypeScript 编译选项配置文件。

### typings.d.ts
用于 TypeScript 的类型声明文件。

### e2e/
存放 e2e（end-to-end）测试相关文件的文件夹。其中包含 [Protractor](https://github.com/angular/protractor) 进行 e2e 测试时使用的
配置文件 `protractor.conf.js`。执行 `ng e2e` 命令时会引用它。

### node_modules
依赖模块的存储库，package.json 中注册的依赖模块由包管理器安装到这里。

### .editorconfig
代码编辑器的基本配置文件。详细内容请参考 [editorconfig](https://editorconfig.org/)。

### angular.json
Angular CLI 的配置文件。详细内容请参考 [Angular-JSON](https://angular.kr/guide/workspace-config)。

### package.json
包管理器用于管理依赖模块的模块管理文件。

### README.md
描述项目概要的 README 文件。Angular CLI 会自动生成基本内容。

### tsconfig.json
TypeScript 编译选项配置文件。

### tslint.json
TSLint 使用的 linting（语法检查）配置文件。执行 `ng lint` 命令时会引用它。

> 参考：[Angular Essentials](http://www.yes24.com/Product/Goods/62063090)
