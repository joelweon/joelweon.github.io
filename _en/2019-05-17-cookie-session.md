---
layout: post
title: "Difference between cookies and sessions"
section: web
tags:
- cookie
- session
---

### cookie
1. Stored on the client (no load on the server)
2. An expiry time can be set. ("Don't show for a week" popups, saving an id)
3. Weak on security, with a risk of cookie theft and tampering
4. Complicated to write

#### There are two kinds of cookies.
- Session cookie  
Disappears automatically when the browser is closed
- Permanent cookie  
If you set Max-Age or Expires, it lives for that length of time.
    - Max-Age : how long it will live from the current time
    - Expires : an absolute time (expired after the set time)

#### There is a dedicated cookie for Secure.
The cookie is sent only when the web server communicates over https (SSL).
`cookiename=value; Secure`
#### HttpOnly
Can be set so that it is not visible to javascript (issued only when communicating with the web server)
`cookiename=value; HttpOnly`
### path: the cookie is valid from that path down to its sub-paths

### session
1. Stored on the server (puts load on the server when there are many session users)
2. The session lifetime can be set (web.xml)
3. Better security than cookies
4. Easier to write than cookies
`session.setAttribute();session.getAttribute;session.invalidate()`
