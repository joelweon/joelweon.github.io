---
layout: post
title: "Which JavaScript array methods mutate the original array?"
section: frontend
tags:
- javascript
- array
---

## Does not change the original array
- `Array.isArray` - returns a boolean
- `Array.prototype.concat` - returns a new array with the items added
- `Array.prototype.every` - returns a boolean for whether every element passes the given condition
- `Array.prototype.forEach` - returns undefined
- `Array.prototype.filter` - returns a new array of the elements that match the condition
- `Array.prototype.includes` - returns a boolean
- `Array.prototype.indexOf` - returns the index if found, -1 if not
- `Array.prototype.map` - returns the results of calling the function
- `Array.prototype.slice` - returns a shallow copy of an array from begin to end (end not included) as a new array object
- `Array.prototype.some` - true if at least one element passes the condition. Returns a boolean
- `[...Array]`

## Changes the original array
- `Array.prototype.fill` - (value, ?start, ?end) returns the array filled with value
- `Array.prototype.join` - joins the elements and returns a string ("1,2,3")
- `Array.prototype.pop` - removes the last element and returns it
- `Array.prototype.push` - adds one or more elements to the end and returns the new length of the array
- `Array.prototype.reverse` - returns the array in reverse order
- `Array.prototype.shift` - removes the first element and returns the removed element
- `Array.prototype.splice` - returns an array of the removed elements, or an empty array if nothing was removed
- `Array.prototype.unshift` - adds to the front of the array and returns the length
