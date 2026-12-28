---
layout: post
title: "JavaScript 核心概念"
section: frontend
tags:
- execution context
- javascript
- lexical environment
- closure
- call stack
- scope
- event loop
---

## var vs let

### 1. 变量的创建
- 声明阶段（Declaration phase）：将变量注册到变量对象（Variable Object）。该变量对象可以在作用域中引用。
- 初始化阶段（Initialization phase）：为注册到变量对象（Variable Object）的变量分配内存，并初始化为 undefined。
- 赋值阶段（Assignment phase）

-> 用 var 关键字声明的变量，声明阶段和初始化阶段是一次完成的。也就是说，变量注册到作用域中，并在内存中获得空间后被初始化为 undefined。
因此，即使在变量声明语句之前访问变量，由于 Variable Object 中存在该变量，也不会发生错误，只是返回 undefined。
这种现象称为变量提升（Variable Hoisting）。
-> let、const 则是分开进行的。  
-> 变量初始化之前的区间称为 TDZ（Temporal Dead Zone：暂时性死区）。

### 2. var 没有块级作用域。
- 用 var 声明的变量的作用域是函数作用域或全局作用域。
- 会忽略 if、for 语句这样的代码块，可以在全局作用域中访问该 var 变量。
- 在 function 函数中，它会成为该函数级别的变量，无法在全局引用。


### 3. var 变量可以在赋值之前使用。
- JavaScript 引擎加载代码时会创建`执行上下文`，并将其中声明的变量、函数提升到`执行上下文的最顶端`。这就是`提升（hoisting）`。
  换句话说，在函数开始执行时被提上来（hoisted：提升）处理，就是 hoisting。
- var 的声明会被提升，但赋值要等执行流程到达该代码时才处理。
- 在最初的执行上下文中被定义为 undefined。（let、const 会报错 - `Cannot access '变量名' before initialization`）

```javascript
function sayHi() {
  alert(phrase); // 2. 已经声明，因此不会报错，属性值为 undefined
  phrase = "Hello"; // 3. 执行流程到达该代码时进行变量赋值。

  alert(phrase); // 4. 显示 Hello

  var phrase; // 1. 提升到执行上下文的最顶端
  //let phrase; // Cannot access 'phrase' before initialization
}
sayHi();
```

## 执行上下文（Execution Context）
- 汇集了跟踪代码实际执行情况所需信息的结构
- 包含函数执行详细信息的内部数据结构
- 控制流的当前位置、变量的当前值、this 的值等详细内部信息都保存在执行上下文中。


## 词法环境（Lexical Environment）
词法环境是指特定代码被声明的位置。  
在 JavaScript 中，运行中的函数、代码块（`{}`）以及整个脚本，都有一个称为词法环境的内部隐藏关联对象（internal hidden associated object）。

词法环境对象由两部分组成。
1. 环境记录（Environment Record） = 特殊内部对象
- 将所有局部变量作为属性保存的对象。
- this 的值等其他信息也保存在这里。
- “变量”只是环境记录这个特殊内部对象的属性。
- “获取或修改变量”意味着“获取或修改环境记录的属性”。

2. 对外部词法环境（Outer Lexical Environment）的引用
- 与外部代码相关联
- 下图中是全局声明，因此 outer 为 null。

### - 变量
![lexical_variable.png](/assets/img/lexical_variable.png)

右侧的方框展示了代码逐行执行时，全局词法环境是如何变化的。
1. 脚本启动时，脚本中声明的所有变量都会进入词法环境（pre-populated）。
- 此时变量的状态是特殊内部状态（special internal state）`uninitialized`。
  JavaScript 引擎虽然知道处于 `uninitialized` 状态的变量，但在遇到 `let` 之前无法引用该变量。
2. `let phrase` 出现了。由于还没有赋值，属性值为 `undefined`。从这一刻起就可以使用 `phrase` 了。
3. `phrase` 被赋值了。
4. `phrase` 的值被修改了。

```
词法环境只存在于规范中。
“词法环境”是规范中用来说明 JavaScript 如何工作的“理论上的”对象。
因此，无法通过代码直接获取或操作词法环境。

各 JavaScript 引擎在遵守规范所述事项的同时，使用引擎自有的方法优化词法环境。
例如丢弃不使用的变量以节省内存，或者使用各种内部技巧。
```
### - 函数声明
- 函数与变量一样，也是值。
- 不过，用函数声明（function declaration）声明的函数与普通变量不同，会立即初始化
- 用函数声明来声明的函数，在词法环境创建后就可以立即使用。
- 正因如此，函数在声明之前也可以使用。

下图展示了在脚本中添加函数时，全局词法环境的初始状态如何变化。
![lexical_function.png](/assets/img/lexical_function.png)
- 但是，像 `let func = function(name) {}` 这样将函数赋值给变量的函数表达式不适用。

### - 返回函数的函数
![lexical_env_ref.png](/assets/img/lexical_env_ref.png)
- 所有函数都会记住创建该函数时所在的词法环境。
- 在自己的内部槽 `[[Environment]]` 中，保存对自己被定义的环境，即上层作用域的引用。
- `[[Environment]]` 只在函数创建时设置一次值，之后永远不变。
- 函数之所以能记住自己诞生的地方，正是得益于 `[[Environment]]` 属性。
- 对 `count` 变量的引用
    - 首先在自身的词法环境，即匿名函数内部查找（图中匿名函数内部的词法环境为 empty，也没有局部变量）
    - 如果没有，就到 outer（外部词法环境）中查找。


## 闭包（closure）
闭包是指能够记住外部变量并访问这些外部变量的函数。  
在某些语言中，无法实现闭包，或者必须以特殊方式编写函数才能创建闭包。  
但在 JavaScript 中，所有函数都自然而然地成为闭包。
- 函数 + 声明函数的词法环境
- 即使函数的生命周期结束，也会保留在词法环境中。
- 由于引用的是保留在词法环境中的变量，因此有利于隐藏数据和节省内存。

## 调用栈
- 调用栈是用于跟踪执行上下文的结构体。
- JavaScript 引擎通过调用栈的 `top` 得知当前正在运行的执行上下文。
- 调用函数时会创建新的执行上下文，并 `push` 到调用栈中，函数结束时则会 `pop`。
- 最底部是全局上下文（GC）。

## 作用域（scope）
- 指标识符（变量）有效的范围。
- JavaScript 引擎通过作用域决定应该引用哪个变量。
- 因此，作用域也可以说是 JavaScript 引擎查找标识符时使用的规则。

访问变量时
- 在内部词法环境中查找
- 如果没有，就在内部词法环境所引用的外部词法环境中查找。（作用域链）
- 重复此过程，直到外部词法环境为 null，如果仍没有则发生错误

词法作用域
- 根据函数在哪里定义，而不是在哪里调用，来决定函数的上层作用域
- 静态作用域 = 词法作用域

要保存在词法环境的“对外部词法环境的引用”中的引用值，即对上层作用域的
引用，在函数定义被求值时，由定义该函数的环境决定

## JavaScript 引擎
- 由调用栈和堆（heap）组成。
- 执行上下文引用保存在堆内存中的对象。
- 与原始值不同，对象的大小不固定，因此必须在运行时决定要分配的内存空间大小（动态分配）。
- 因此，保存对象的内存空间，即堆，具有非结构化的特点。

## 浏览器端的执行流程
### 宏任务队列（=任务队列（通常所说的队列）、事件队列、回调队列）
- 临时存放异步函数的回调函数或事件处理程序的区域。
- 引擎处理特定任务期间不会进行渲染。
### 微任务队列（=PromiseJobs、作业队列-ES6）
- 临时存放 Promise 后续处理方法的回调函数的区域。
- 优先级高于任务队列。
- Promise（`.then/catch/finally`）的处理始终是异步的。
### 事件循环
- 检查调用栈中是否有正在运行的执行上下文
- 检查任务队列中是否有等待的函数
- 如果调用栈为空，就将任务队列中等待的函数移到调用栈中执行

同步执行逻辑  
-> 遇到异步函数时   
-> 委托给浏览器（Web API）后，异步函数从调用栈中 pop
-> 继续执行同步函数 + 浏览器工作结束后将回调函数 enqueue 到任务队列（两者并行处理）  
-> 同步函数结束后，将任务队列中的回调函数 push 到调用栈并执行

#### `queueMicrotask`  
如果需要让自己编写的函数在当前代码执行结束后、
新的事件处理程序被处理之前，并且在渲染执行之前
异步执行，可以使用 `queueMicrotask` 来调度自定义函数。



---
> [event loop - spec](https://html.spec.whatwg.org/multipage/webappapis.html#event-loop-processing-model)
> [执行上下文和栈](https://ko.javascript.info/recursion#ref-810)
> [NHN FORWARD 2021-YOUTUBE](https://www.youtube.com/watch?v=HoqMPUkzMSA)
> [JavaScript 为什么选择了原型](https://medium.com/@limsungmook/%EC%9E%90%EB%B0%94%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8%EB%8A%94-%EC%99%9C-%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85%EC%9D%84-%EC%84%A0%ED%83%9D%ED%96%88%EC%9D%84%EA%B9%8C-997f985adb42)  
> [老旧的 "var"](https://ko.javascript.info/var)  
> [词法环境](https://ko.javascript.info/closure#ref-501)  
> [变量提升](https://poiemaweb.com/js-data-type-variable#24-%EB%B3%80%EC%88%98-%ED%98%B8%EC%9D%B4%EC%8A%A4%ED%8C%85variable-hoisting)
> [JS 手册](https://github.com/junh0328/prepare_frontend_interview/blob/main/js.md)
> [事件循环 - 宏任务/微任务](https://ko.javascript.info/event-loop)
