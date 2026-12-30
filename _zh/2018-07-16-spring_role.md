---
layout:  post
title: "Spring Security 认证与授权"
description: "通过代码了解 Spring Security 的 RoleHierarchyImpl 如何自动为管理员赋予 ROLE_USER 等下级权限。"
section: backend
tags:
- spring
- security
---


`(package org.springframework.security.access.hierarchicalroles;)`
public class RoleHierarchyImpl implements RoleHierarchy {}

在这个类中， 

```java
	// SEC-863
	private void addReachableRoles(Set<GrantedAuthority> reachableRoles,
			GrantedAuthority authority) {

		for (GrantedAuthority testAuthority : reachableRoles) {
			String testKey = testAuthority.getAuthority();
			if ((testKey != null) && (testKey.equals(authority.getAuthority()))) {
				return;
			}
		}
		reachableRoles.add(authority);
	}
```
在这里，如果是 admin，会自动设置 admin 的下级角色（ROLE_USER、ROLE_ANONYMOUS）。如果是 user，则是 ROLE_USER、ROLE_ANONYMOUS。

至于能否设置成 admin 自动获取其他权限，还是个疑问！

权限方面，按菜单分别管理是可以解决的


* * *


eGov 另外通过继承来实现，以便在 DB 中管理用户信息。
```java
public class EgovJdbcUserDetailsManager extends JdbcUserDetailsManager {

...


/**
* 重写 JdbcDaoImpl 类的 loadUsersByUsername 方法。
* 通过用户名（或 ID）查询 EgovUserDetails 的信息。
* 
* @param username
* @return
* @throws UsernameNotFoundException
* @throws DataAccessException
*/
@Override
public EgovUserDetails loadUserByUsername(String username)
    throws UsernameNotFoundException, DataAccessException {

List<UserDetails> users = loadUsersByUsername(username);

if (users.size() == 0) {
    LOGGER.debug("Query returned no results for user '{}'", username);

    throw new UsernameNotFoundException(messages.getMessage("EgovJdbcUserDetailsManager.notFound", new Object[] { username }, "Username {0} not found"));
}

UserDetails obj = users.get(0);
this.userDetails = (EgovUserDetails) obj;

Set<GrantedAuthority> dbAuthsSet = new HashSet<GrantedAuthority>();

dbAuthsSet.addAll(loadUserAuthorities(this.userDetails.getUsername()));

List<GrantedAuthority> dbAuths = new ArrayList<GrantedAuthority>(dbAuthsSet);

addCustomAuthorities(this.userDetails.getUsername(), dbAuths);

if (dbAuths.size() == 0) {
    throw new UsernameNotFoundException(messages.getMessage("EgovJdbcUserDetailsManager.noAuthority", new Object[] { username }, "User {0} has no GrantedAuthority"));
}

// 保存由 RoleHierarchyImpl 存储的 Role Hierarchy 信息。
Collection<? extends GrantedAuthority> authorities = roleHierarchy.getReachableGrantedAuthorities(dbAuths);

// 重写 JdbcDaoImpl 类的 createUserDetails 方法
return new EgovUserDetails(this.userDetails.getUsername(),
    this.userDetails.getPassword(), this.userDetails.isEnabled(), true,
    true, true, authorities, this.userDetails.getEgovUserVO());
}

```

`(package org.springframework.security.access;)`




http://blog.naver.com/PostView.nhn?blogId=tmondev&logNo=220310743818
