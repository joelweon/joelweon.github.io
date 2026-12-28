---
layout: post
title: "cookie 与 session 的区别"
section: web
tags:
- cookie
- session
---

### cookie
1. 保存在客户端（服务器没有负载）
2. 可以设置过期时间。（“一周内不再显示”弹窗、保存 id）
3. 有 cookie 被窃取、被篡改的风险，安全性较弱
4. 编写方法复杂

#### cookie 有 2 种。
- Session cookie  
关闭浏览器后自动消失
- Permanent cookie  
设置 Max-Age 或 Expires 后，会在对应的时间内有效。
    - Max-Age : 从当前时间起能存活多久
    - Expires : 绝对时间（超过设置的时间后过期）

#### 有用于 Secure 的专用 cookie。
只有 Web 服务器通过 https(SSL) 通信时才发送 cookie。
`cookiename=value; Secure`
#### HttpOnly
可以设置为在 javascript 中不可见（只在与 Web 服务器通信时发放）
`cookiename=value; HttpOnly`
### path 从该路径到其下级路径 cookie 均有效

### session
1. 保存在服务器（服务器有负载 - 当 session 用户较多时）
2. 可以设置 session 有效时间（web.xml）
3. 安全性优于 cookie
4. 编写方法比 cookie 简单
`session.setAttribute();session.getAttribute;session.invalidate()`
