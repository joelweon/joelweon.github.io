---
layout: post
title: "Using Jira with IntelliJ"
section: tools
tags:
- jira
- intellij
---


## Shortcuts for linking Jira issues in IntelliJ
- Open Task : `Alt + Shift + N`
- Close Task: `Alt + Shift + W`

## 1. Get an API token from Jira
https://id.atlassian.com/manage-profile/security/api-tokens

## 2. Connect to the Jira server (configure servers)
![intellij_configure_servers.png](/assets/img/intellij_configure_servers.png)

## 3. Add a Jira server
![set_configure_servers.png](/assets/img/set_configure_servers.png)

## 4. Bind the commit message (can also be applied in the settings tab)
![set_commit_msg.png](/assets/img/set_commit_msg.png)
- {summary} : summary (issue title)
- {id} : token ID (issue number)
