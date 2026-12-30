---
layout: post
title: "JavaScript core concepts"
description: "Core JavaScript concepts: var vs let, hoisting, execution context, lexical environment, closures and the event loop."
section: frontend
tags:
- javascript
---

## var vs let

### 1. Variable creation
- Declaration phase: the variable is registered in the Variable Object. This Variable Object can be referenced from the scope.
- Initialization phase: the variable registered in the Variable Object is allocated in memory and initialized to undefined.
- Assignment phase

-> For variables declared with the var keyword, the declaration and initialization phases happen at once. That is, the variable is registered in the scope, space is reserved for it in memory, and it is initialized to undefined.
So accessing a variable before its declaration does not cause an error, because the variable exists in the Variable Object. It just returns undefined.
This is called variable hoisting.
-> For let and const, the phases happen separately.  
-> The span before a variable is initialized is called the TDZ (Temporal Dead Zone).

### 2. var has no block scope.
- The scope of a variable declared with var is either function scope or global scope.
- Code blocks such as if and for are ignored, and the var variable can be accessed from the global scope.
- Inside a function, it becomes a function-level variable and cannot be referenced globally.


### 3. A var variable can be used before it is assigned.
- When the JavaScript engine loads code, it creates an `execution context` and lifts the variables and functions declared in it to the `top of the execution context`. This is `hoisting`.
  In other words, hoisting means they are pulled up (hoisted) and processed when the function starts executing.
- The declaration of a var is hoisted, but the assignment is processed when the flow of execution reaches that code.
- In the initial execution context it is defined as undefined. (let and const raise an error - `Cannot access 'variableName' before initialization`)

```javascript
function sayHi() {
  alert(phrase); // 2. Already declared, so no error; the property value is undefined
  phrase = "Hello"; // 3. The variable is assigned when the flow of execution reaches this code.

  alert(phrase); // 4. Shows Hello

  var phrase; // 1. Lifted to the top of the execution context
  //let phrase; // Cannot access 'phrase' before initialization
}
sayHi();
```

## Execution Context
- A structure that collects the information needed to track the actual progress of code
- An internal data structure that contains details about the execution of a function
- Detailed internal information such as the current position of the control flow, the current values of variables and the value of this is stored in the execution context.


## Lexical Environment
The lexical environment refers to the place where a particular piece of code is declared.  
In JavaScript, every running function, code block (`{}`) and the script as a whole have an internal hidden associated object called the lexical environment.

The lexical environment object consists of two parts.
1. Environment Record = special internal object
- An object that stores all local variables as its properties.
- Other information, such as the value of this, is also stored here.
- A 'variable' is just a property of the special internal object, the environment record.
- 'Getting or changing a variable' means 'getting or changing a property of the environment record'.

2. A reference to the Outer Lexical Environment
- Associated with the outer code
- In the image below, outer is null because the declaration is global.

### - Variables
![lexical_variable.png](/assets/img/lexical_variable.png)

The rectangles on the right show how the global lexical environment changes as the code runs line by line.
1. When the script starts, the lexical environment is pre-populated with all the variables declared in the script.
- At this point the variables are in a special internal state, `uninitialized`.
  The JavaScript engine knows about a variable in the `uninitialized` state, but it cannot be referenced until `let` is encountered.
2. `let phrase` appears. No value has been assigned yet, so the property value is `undefined`. `phrase` can be used from this point on.
3. A value is assigned to `phrase`.
4. The value of `phrase` is changed.

```
The lexical environment exists only in the specification.
The 'lexical environment' is a 'theoretical' object used in the specification to describe how JavaScript works.
So it is not possible to get or manipulate the lexical environment directly in code.

JavaScript engines optimize the lexical environment in their own ways while complying with the specification.
For example, they discard unused variables to save memory, or use various other internal tricks.
```
### - Function declarations
- A function is a value, just like a variable.
- However, a function declared with a function declaration is initialized immediately, unlike an ordinary variable
- A function declared with a function declaration can be used as soon as the lexical environment is created.
- This is why a function can be used even before it is declared.

The image below shows how the initial state of the global lexical environment changes when a function is added to the script.
![lexical_function.png](/assets/img/lexical_function.png)
- Note that this does not apply to function expressions, where a function is assigned to a variable, as in `let func = function(name) {}`.

### - Functions that return functions
![lexical_env_ref.png](/assets/img/lexical_env_ref.png)
- Every function remembers the lexical environment in which it was created.
- It stores a reference to the environment where it was defined, its parent scope, in its internal slot `[[Environment]]`.
- `[[Environment]]` is set exactly once, when the function is created, and never changes.
- It is thanks to the `[[Environment]]` property that a function remembers where it was born.
- Reference to the `count` variable
    - It first looks in its own lexical environment, inside the anonymous function (in the image, the lexical environment inside the anonymous function is empty - there are no local variables either)
    - If it is not there, it looks in outer (the outer lexical environment).


## Closure
A closure is a function that remembers outer variables and can access them.  
In some languages, closures are impossible to implement, or a function has to be written in a special way to make one.  
But in JavaScript, every function is naturally a closure.
- A function + the lexical environment in which the function was declared
- It remains in the lexical environment even after the function's life cycle ends.
- Because it references variables that remain in the lexical environment, it is good for hiding data and saving memory.

## Call stack
- The call stack is a structure for tracking execution contexts.
- The JavaScript engine knows which execution context is currently running from the `top` of the call stack.
- When a function is called, a new execution context is created and `push`ed onto the call stack, and when the function ends it is `pop`ped.
- At the very bottom is the global context (GC).

## Scope
- The range in which an identifier (variable) is valid.
- The JavaScript engine uses scope to decide which variable to reference.
- So scope can also be described as the rules the JavaScript engine uses when looking up identifiers.

When accessing a variable
- Search the inner lexical environment
- If it is not there, search the outer lexical environment that the inner one references. (scope chain)
- Repeat until the outer lexical environment is null; if it is not found, an error occurs

Lexical scope
- A function's parent scope is determined by where it was defined, not where it was called
- Static scope = lexical scope

The reference value to store in the lexical environment's "reference to the outer lexical environment", that is, the reference to the parent scope,
is determined by the environment in which the function is defined, at the time the function definition is evaluated

## JavaScript engine
- Consists of the call stack and the heap.
- Execution contexts reference objects stored in heap memory.
- Unlike primitive values, objects do not have a fixed size, so the size of the memory space to allocate has to be decided at runtime (dynamic allocation).
- For this reason the heap, the memory space where objects are stored, is characteristically unstructured.

## Execution flow in the browser
### Macrotask queue (= task queue (what people usually just call the queue), event queue, callback queue)
- An area where callback functions of asynchronous functions and event handlers are held temporarily.
- Rendering does not happen while the engine is processing a task.
### Microtask queue (= PromiseJobs, job queue-ES6)
- An area where the callback functions of Promise follow-up methods are held temporarily.
- It has higher priority than the task queue.
- Promise handling (`.then/catch/finally`) is always processed asynchronously.
### Event loop
- Checks whether there is a running execution context on the call stack
- Checks whether there are functions waiting in the task queue
- If the call stack is empty, moves the functions waiting in the task queue to the call stack and runs them

Logic runs synchronously  
-> When an asynchronous function is encountered   
-> It is delegated to the browser (Web API) and the asynchronous function is popped off the call stack
-> Synchronous functions keep running + when the browser finishes its work, the callback function is enqueued to the task queue (the two are processed in parallel)  
-> When the synchronous functions finish, the callback function in the task queue is pushed onto the call stack and run

#### `queueMicrotask`  
If you need to run your own function asynchronously after the current code has finished,
but before new event handlers are processed and before rendering happens,
you can schedule the custom function with `queueMicrotask`.



---
> [event loop - spec](https://html.spec.whatwg.org/multipage/webappapis.html#event-loop-processing-model)
> [Execution context and stack](https://ko.javascript.info/recursion#ref-810)
> [NHN FORWARD 2021-YOUTUBE](https://www.youtube.com/watch?v=HoqMPUkzMSA)
> [Why did JavaScript choose prototypes?](https://medium.com/@limsungmook/%EC%9E%90%EB%B0%94%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8%EB%8A%94-%EC%99%9C-%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85%EC%9D%84-%EC%84%A0%ED%83%9D%ED%96%88%EC%9D%84%EA%B9%8C-997f985adb42)  
> [The old "var"](https://ko.javascript.info/var)  
> [Lexical environment](https://ko.javascript.info/closure#ref-501)  
> [Variable hoisting](https://poiemaweb.com/js-data-type-variable#24-%EB%B3%80%EC%88%98-%ED%98%B8%EC%9D%B4%EC%8A%A4%ED%8C%85variable-hoisting)
> [JS handbook](https://github.com/junh0328/prepare_frontend_interview/blob/main/js.md)
> [Event loop - macrotasks/microtasks](https://ko.javascript.info/event-loop)
