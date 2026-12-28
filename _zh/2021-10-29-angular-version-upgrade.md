---
layout: post
title: "Angular 版本升级：从 5.2 到 13"
section: frontend
tags:
- angular
---


### 由于不支持跨主版本迁移，所以必须逐个主版本升级。
---
> https://update.angular.io/?l=3&v=5.2-13.0




# 5.2 -> 6.0
> node version: 8 以上

### 没有 CLI，所以执行 `npm i @angular/cli@6`  
### 为了将 angular-cli.json -> 改为 angular.json
`ng update @angular/cli`

-> 如果获取到的不是 6 版本而是 latest，则在确认已变为 angular.json 后，需要再改回 @6。  


## 执行命令
```
npx @angular/cli@6 update @angular/cli@6
npx @angular/cli@6 update @angular/core@6  
npx @angular/cli@6 update @angular/material@6

Windows 使用以下命令
cmd /C "set "NG_DISABLE_VERSION_CHECK=1" && npx @angular/cli@6 update @angular/cli@6 @angular/core@6"
cmd /C "set "NG_DISABLE_VERSION_CHECK=1" && npx @angular/cli@6 update @angular/material@6"
```

### 如果明确指定了 @版本，却仍然更新到最新版本（latest），则执行以下操作
1. 将变为最新版本的模块改回之前的版本，然后执行以下命令  
`npx @angular/cli@6 update @angular/core@6 @angular/material@6` 合并成一条命令执行
2. 如果还是不行，则清除缓存  
`C:\Users\%USERNAME%\AppData\Roaming` > 删除 `npm-cache` 文件夹

### 其他清除缓存的方法
- `npm cache clean --force`
- 删除 `node_modules` 文件夹
- 删除 `package-lock.json`

## 修改 deprecated 代码

### @angular/http
```shell
@angular/http -> @angular/common/http
HttpModule -> HttpClientModule  
Http -> HttpClient  
```
### ng2-translate
```shell
ng2-translate -> @ngx-translate/core
import {TranslateModule, TranslateLoader} from '@ngx-translate/core'
import {TranslateHttpLoader} from '@ngx-translate/http-loader'
TranslateStaticLoader -> TranslateHttpLoader
```

### TranslateModule
```javascript
TranslateModule.forRoot({
  provide: TranslateLoader,
  useFactory: (createTranslateLoader),
  deps: [Http]
 })
```
### --> 改为
```javascript
TranslateModule.forRoot({
    loader: {
        provide: TranslateLoader,
        useFactory: (createTranslateLoader),
        deps: [HttpClient]
    }
})
```

## 包和模块的变更
如果从 `@angular/platform-browser` 中使用 `DOCUMENT`  
-> 则改为从 `@angular/common` 导入

## 运行自动完成 rxjs 相关迁移的工具
`npm i -g rxjs-tslint`  
`rxjs-5-to-6-migrate -p src/tsconfig.app.json`  -> 设置为 tsconfig.app.json 的位置即可。

### 删除 `rxjs-compat`
> 参考）https://github.com/ReactiveX/rxjs-tslint


## 错误）变更依赖版本
`Package "angular2-jwt" has an incompatible peer dependency to "rxjs" (requires "^5.0.0", would install "6.6.7").`  
-> 这种情况是 angular2-jwt 使用的 rxjs 版本较低，
而当前项目使用的 rxjs 是 6.x，所以要升级 angular2-jwt。  
要确认使用了哪些依赖，查看该包中的 `package.json > peerDependencies` 即可。
```
  "peerDependencies": {
    "@angular/core": "8.2.14",
    "@angular/common": "8.2.14",
    "@angular/platform-browser": "8.2.14",
    "rxjs": "^6.4.0"
  },
```


另外，^版本，即使用插入符号（caret）书写版本号时，实际下载的版本可能是更高的次版本，  
因此从项目的 package.json 中点击该包版本的链接进入，就可以确认所安装的准确版本。
```
"version": "0.19.43"
```

如果需要更新某个包，但没有更高的主版本，则可能是该包已被换成了其他包，  
因此同样点击链接进入，在 `repository > url` 中打开 git 页面确认  
```
  "repository": {
    "type": "git",
    "url": "git+https://github.com/moment/moment-timezone.git"
  },
```

---
## 执行 ng 相关命令时的错误
> ng : 无法加载文件 C:\Users\...\node_modules\.bin\ng.ps1，因为在此系统上禁止运行脚本。

-> 执行 `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

## 执行 npm 相关命令时的 permission 错误
> 以管理员身份运行终端（我是以管理员身份运行 IntelliJ）



---
# 6.0 -> 7.0
```
npx @angular/cli@7 update @angular/cli@7 @angular/core@7
npx @angular/cli@7 update @angular/material@7
```

### 更新到 @7 时会更新为 `7.2.16`。之后更新 material@7 时，存在会更新到最新 LTS 版本 13 的问题。
尝试按以下顺序进行
1. `npx @angular/cli@7 update @angular/cli@7 @angular/core@7` 更新 core 7 之后
2. 将更新到 7 的包从 `^7.2.16` -> 改为 `7.2.15`。然后执行 `npm i`
3. `npx @angular/cli@7 update @angular/cli@7 @angular/core@7 @angular/material@7.0.0`

（=> 感觉像是试来试去碰巧成功的..  
只要被更新的不是 core，就算 material 升到了 13，再降回原来的版本好像也可以..）

# 7.0 -> 8.0

> node version: 10.13 以上  
本地使用的是 12.22.7 版本。

```
npx @angular/cli@8 update @angular/cli@8 @angular/core@8

npx @angular/cli@8 update @angular/material@8
或者
npx @angular/cli@8 update @angular/material@8 --allow-dirty
-> 出现 Repository is not clean 错误时（Angular 8 以上 & 有提交内容时发生）
```
导入 `@angular/material` 时，改为了 deep import 的方式。  
`@angular/material -> @angular/material/button` 更新到 material@8 时会自动完成。
```
** Executing migrations of package '@angular/material' **
> Updates Angular Material to v8.
  ✓  Updated Angular Material to version 8
```
```
TypeScript project "src/tsconfig.spec.json" has syntactical errors which could cause an incomplete migration. Please fix the following failures and rerun the migration:
node_modules/@types/node/assert.d.ts(12,72): error TS1144: '{' or ';' expected.
...
```
### 参考 -> Migration can be rerun with: `ng update @angular/core --from 7 --to 8 --migrate-only`


## CSS 变更
`/deep/` -> `::ng-deep`


## Repository is not clean 错误（从 Angular 8 版本开始）
> Repository is not clean. Update changes will be mixed with pre-existing changes.

有时会出现上面这样的提示，导致版本无法更新。
（当仓库中包含已修改或未跟踪的文件时，会阻止提交）  
这时按照下面的方法，加上 `--allow-dirty` 来调用命令。

-> 加上 `--allow-dirty` 执行命令

---
# 8.0 -> 9.0
```
npx @angular/cli@9 update @angular/core@9 @angular/cli@9
npx @angular/cli@9 update @angular/material@9 --allow-dirty
```

从 v9 开始，使用 AOT 作为默认编译器。  
如果编译时出错，则改用原来的 View Engine 编译器。

### `angular.json` -> 改为 aot: false
```
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:browser",
          "options": {
            "aot": false,
```

### `tsconfig.app.json` -> 添加以下代码 
```
  "angularCompilerOptions": {
    "enableIvy": false
  }
```

---
# 9.0 -> 10.0

> node version: 12 以上

可以通过 `npm ls` 命令查看所需的依赖列表。

```
npx @angular/cli@10 update @angular/core@10 @angular/cli@10
npx @angular/cli@10 update @angular/material@10 --allow-dirty
```

从 v10 开始，如果使用 CommonJS 模块方式，会显示 warning。  
CommonJS 模块方式在应用程序优化阶段无法利用代码压缩功能，
因此构建产物的体积相对更大。

> WARNING in C:\Users\...ts depends on 'lodash'. CommonJS or AMD dependencies can cause optimization bailouts

解决方法有 2 种。  
1) 使用以 ECMAScript 模块方式实现的包（推荐），或者  
2) 允许 warning。

### 以下是采用第 2 种方法的情况 - angular.json - 添加 build 选项
```json
"build": {
  "builder": "@angular-devkit/build-angular:browser",
  "options": {
     "allowedCommonJsDependencies": [
        "lodash"
     ]
     ...
   }
   ...
},
```
> 参考：[CommonJS 包管理 - Angular 官方文档](https://angular.kr/guide/build#configuring-commonjs-dependencies)

---
# 10.0 -> 11.0
```
npx @angular/cli@11 update @angular/core@11 @angular/cli@11
npx @angular/cli@11 update @angular/material@11 --allow-dirty
```

---
# 11.0 -> 12.0
```
npx @angular/cli@12 update @angular/core@12 @angular/cli@12
npx @angular/cli@12 update @angular/material@12 --allow-dirty
```

从 12 版本开始，View Engine compiler 已被 deprecated。
> Project is attempting to disable the Ivy compiler. Angular versions 12 and higher do not support the deprecated View Engine compiler for applications. The Ivy compiler will be used to build this project.  
For additional information or if the build fails, please see https://angular.io/guide/ivy

### tsconfig.app.json -> `"enableIvy": true`
```json
  "angularCompilerOptions": {
    "enableIvy": true
  }
```

### angular.json -> `"aot": true`
```json
"architect": {
"build": {
  "builder": "@angular-devkit/build-angular:browser",
  "options": {
    "aot": true,
...
```

---
# 12.0 -> 13.0

```shell
npx @angular/cli@13 update @angular/core@13 @angular/cli@13
npx @angular/cli@13 update @angular/material@13
```
