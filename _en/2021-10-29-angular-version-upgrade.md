---
layout: post
title: "Upgrading Angular from 5.2 to 13"
section: frontend
tags:
- angular
---


### Migrating across multiple major versions is not supported, so you have to go up one major version at a time.
---
> https://update.angular.io/?l=3&v=5.2-13.0




# 5.2 -> 6.0
> node version: 8 or higher

### There is no CLI, so `npm i @angular/cli@6`  
### To change angular-cli.json -> angular.json
`ng update @angular/cli`

-> If this pulls in latest instead of version 6, check that the file has changed to angular.json, then change back to @6.  


## Run the commands
```
npx @angular/cli@6 update @angular/cli@6
npx @angular/cli@6 update @angular/core@6  
npx @angular/cli@6 update @angular/material@6

On Windows, use the following
cmd /C "set "NG_DISABLE_VERSION_CHECK=1" && npx @angular/cli@6 update @angular/cli@6 @angular/core@6"
cmd /C "set "NG_DISABLE_VERSION_CHECK=1" && npx @angular/cli@6 update @angular/material@6"
```

### If it updates to the latest version even though you specified @version, do the following
1. Change the modules that moved to the latest version back to the previous version, then run the command below  
`npx @angular/cli@6 update @angular/core@6 @angular/material@6` Send it as one combined command
2. If that still does not work, clear the cache  
`C:\Users\%USERNAME%\AppData\Roaming` > delete the `npm-cache` folder

### Other ways to clear the cache
- `npm cache clean --force`
- Delete the `node_modules` folder
- Delete `package-lock.json`

## Fix deprecated code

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
### --> Change to
```javascript
TranslateModule.forRoot({
    loader: {
        provide: TranslateLoader,
        useFactory: (createTranslateLoader),
        deps: [HttpClient]
    }
})
```

## Package and module changes
If you use `DOCUMENT` from `@angular/platform-browser`  
-> change it to import from `@angular/common`

## Run the tool that automates the rxjs migration
`npm i -g rxjs-tslint`  
`rxjs-5-to-6-migrate -p src/tsconfig.app.json`  -> set this to the location of your tsconfig.app.json.

### Remove `rxjs-compat`
> Reference) https://github.com/ReactiveX/rxjs-tslint


## Error) Changing dependency versions
`Package "angular2-jwt" has an incompatible peer dependency to "rxjs" (requires "^5.0.0", would install "6.6.7").`  
-> In this case, angular2-jwt uses a low version of rxjs,
but the current project uses rxjs 6.x, so upgrade angular2-jwt.  
To see which dependencies a package uses, check `package.json > peerDependencies` inside that package.
```
  "peerDependencies": {
    "@angular/core": "8.2.14",
    "@angular/common": "8.2.14",
    "@angular/platform-browser": "8.2.14",
    "rxjs": "^6.4.0"
  },
```


Note that with ^version, i.e. a version written with a caret, the version actually downloaded may be a higher minor version,  
so follow the link from that package's version in your project's package.json to see the exact version installed.
```
"version": "0.19.43"
```

If a package needs updating but there is no higher major version, it may have been replaced by a different package,  
so follow the link in the same way and check the git page at `repository > url`  
```
  "repository": {
    "type": "git",
    "url": "git+https://github.com/moment/moment-timezone.git"
  },
```

---
## Error when running ng
> ng : File C:\Users\...\node_modules\.bin\ng.ps1 cannot be loaded because running scripts is disabled on this system.

-> Run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

## Permission error when running npm commands
> Run the terminal as administrator (in my case, IntelliJ as administrator)



---
# 6.0 -> 7.0
```
npx @angular/cli@7 update @angular/cli@7 @angular/core@7
npx @angular/cli@7 update @angular/material@7
```

### Updating to @7 takes you to `7.2.16`. After that, updating material@7 has a problem where it updates to 13, the latest LTS.
Try the following order
1. `npx @angular/cli@7 update @angular/cli@7 @angular/core@7` After updating core 7,
2. change the packages updated to 7 from `^7.2.16` -> `7.2.15`. Then `npm i`
3. `npx @angular/cli@7 update @angular/cli@7 @angular/core@7 @angular/material@7.0.0`

(=> It feels like it just happened to work while I was trying this and that..  
As long as core is not the one being updated, it might also be fine to let material go up to 13 and then lower it back to the previous version..)

# 7.0 -> 8.0

> node version: 10.13 or higher  
I use version 12.22.7 locally.

```
npx @angular/cli@8 update @angular/cli@8 @angular/core@8

npx @angular/cli@8 update @angular/material@8
or
npx @angular/cli@8 update @angular/material@8 --allow-dirty
-> if you get the "Repository is not clean" error (happens on Angular 8 or higher & when there are commit changes)
```
Imports from `@angular/material` have changed to deep imports.  
`@angular/material -> @angular/material/button` This is done automatically when you update to material@8.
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
### Note -> Migration can be rerun with: `ng update @angular/core --from 7 --to 8 --migrate-only`


## CSS change
`/deep/` -> `::ng-deep`


## "Repository is not clean" error (from Angular 8)
> Repository is not clean. Update changes will be mixed with pre-existing changes.

In some cases the message above appears and the version update does not go through.
(It blocks the commit when the repository contains modified or untracked files)  
If so, add `--allow-dirty` to the command as shown below.

-> Run the command with `--allow-dirty` added

---
# 8.0 -> 9.0
```
npx @angular/cli@9 update @angular/core@9 @angular/cli@9
npx @angular/cli@9 update @angular/material@9 --allow-dirty
```

From v9, AOT is used as the default compiler.  
If you get compile errors, use the previous View Engine compiler.

### `angular.json` -> change to aot: false
```
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:browser",
          "options": {
            "aot": false,
```

### `tsconfig.app.json` -> add the code below 
```
  "angularCompilerOptions": {
    "enableIvy": false
  }
```

---
# 9.0 -> 10.0

> node version: 12 or higher

You can check the list of required dependencies with the `npm ls` command.

```
npx @angular/cli@10 update @angular/core@10 @angular/cli@10
npx @angular/cli@10 update @angular/material@10 --allow-dirty
```

From v10, a warning is shown if you use CommonJS modules.  
CommonJS modules cannot take advantage of code minification during the application optimization stage,
so the build output is relatively larger.

> WARNING in C:\Users\...ts depends on 'lodash'. CommonJS or AMD dependencies can cause optimization bailouts

There are 2 solutions.  
1) Use a package implemented with ECMAScript modules (recommended), or  
2) allow the warning.

### Below is how to apply option 2 - angular.json - add a build option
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
> Reference: [Configuring CommonJS dependencies - Angular official docs](https://angular.kr/guide/build#configuring-commonjs-dependencies)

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

From version 12, the View Engine compiler is deprecated.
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
