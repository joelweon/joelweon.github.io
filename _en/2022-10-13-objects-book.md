---
layout: post
title: "Notes on the book \"Objects\""
section: study
tags:
- java
- object
- oop
---


## Object orientation
- Looking at objects, not classes
- An object is not an independent being but a member of a community that cooperates to implement functionality
- You need a way to give objects appropriate roles and responsibilities
- You need to know how to design collaborations that are flexible yet fit the requirements
- You need to think about the various aspects between design and quality

## Clean Software (Robert Martin)
### Three purposes of a software module
### 1. It must work properly while running
- The reason the module exists

### 2. It exists to be changed
- It must be possible to change it with only simple work
- A module that is hard to change must be improved even if it works properly

### 3. It communicates with the people who read the code
- Developers must be able to read and understand it easily without special training

> Understandable code: code that does not stray far from what we expect

## The purpose of encapsulation
- Making objects that are easy to change
- Hiding the internal details of an object, conceptually or physically
- Encapsulation restricts access to the inside of an object, which lowers coupling

## Encapsulation and cohesion
- Encapsulate the internal state of an object
- Objects interact with each other only through messages
- Only the promise that a message will get a response is defined (the fact that it will return the desired result)
- There is no need to know what is going on inside another object

## Cohesion
- An object that performs only closely related work
- and delegates unrelated work to other objects is said to have high cohesion.
- Making autonomous objects that handle their own data themselves = `low coupling & high cohesion`
- To raise an object's cohesion, it should take responsibility for its own data and process it itself
- Interact only through messages
