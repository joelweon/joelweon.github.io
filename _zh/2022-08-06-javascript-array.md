---
layout: post
title: "JavaScript 数组方法是否改变原数组"
section: frontend
tags:
- javascript
- array
---

## 不改变原数组
- `Array.isArray` - 返回 boolean
- `Array.prototype.concat` - 返回添加后的新数组
- `Array.prototype.every` - 返回 boolean，表示是否全部满足给定条件
- `Array.prototype.forEach` - 返回 undefined
- `Array.prototype.filter` - 返回由符合条件的元素组成的新数组
- `Array.prototype.includes` - 返回 boolean
- `Array.prototype.indexOf` - 有则返回对应 index，没有则返回 -1
- `Array.prototype.join` - 合并后以 string 返回（"1,2,3"）
- `Array.prototype.map` - 返回函数调用的结果
- `Array.prototype.slice` - 将某个数组从 begin 到 end（不含 end）的浅拷贝作为新的数组对象返回
- `Array.prototype.some` - 只要有一个满足条件就为 true。返回 boolean
- `[...Array]`

## 改变原数组
- `Array.prototype.fill` - (value, ?start, ?end) 返回用 value 填充的数组
- `Array.prototype.pop` - 移除最后一个元素并返回该元素
- `Array.prototype.push` - 在末尾添加一个或多个元素，并返回数组的新长度
- `Array.prototype.reverse` - 返回顺序反转的数组
- `Array.prototype.shift` - 移除第一个元素，并返回被移除的元素
- `Array.prototype.splice` - 有移除时返回包含被移除元素的数组，没有移除时返回空数组
- `Array.prototype.unshift` - 添加到数组开头后返回 length
