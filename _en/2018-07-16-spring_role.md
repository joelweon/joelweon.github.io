---
layout:  post
title: "Spring Security authentication & authorization"
description: "A look at the code where Spring Security's RoleHierarchyImpl automatically gives an admin the lower roles such as ROLE_USER."
section: backend
tags:
- spring
- security
---


`(package org.springframework.security.access.hierarchicalroles;)`
public class RoleHierarchyImpl implements RoleHierarchy {}

In this class, 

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
Here, for admin, the roles below admin (ROLE_USER, ROLE_ANONYMOUS) are set automatically. For a user, it is ROLE_USER and ROLE_ANONYMOUS.

Whether you can configure it so that admin automatically picks up other permissions is an open question!

As for permissions, managing them per menu does solve it


* * *


eGov extends the class with its own implementation so that user information can be managed in the DB.
```java
public class EgovJdbcUserDetailsManager extends JdbcUserDetailsManager {

...


/**
* Overrides the loadUsersByUsername method of the JdbcDaoImpl class.
* Looks up EgovUserDetails information by username (or ID).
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

// The Role Hierarchy information saved by RoleHierarchyImpl is stored here.
Collection<? extends GrantedAuthority> authorities = roleHierarchy.getReachableGrantedAuthorities(dbAuths);

// Overrides the createUserDetails method of the JdbcDaoImpl class
return new EgovUserDetails(this.userDetails.getUsername(),
    this.userDetails.getPassword(), this.userDetails.isEnabled(), true,
    true, true, authorities, this.userDetails.getEgovUserVO());
}

```

`(package org.springframework.security.access;)`




http://blog.naver.com/PostView.nhn?blogId=tmondev&logNo=220310743818
