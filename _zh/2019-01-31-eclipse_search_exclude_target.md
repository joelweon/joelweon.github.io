---
layout: post
title: "在 Eclipse 中排除 target 文件夹"
section: tools
tags:
- eclipse
- target
- folder
---

1) 右键点击 target 文件夹 -> properties -> Resource - 勾选 Derived

2) 右键点击项目文件夹 -> properties -> Resource -> Resource Filters -> 点击 Add
- 勾选 Exclude All
- 勾选 Folders
- 勾选 All children(recursive)
- 在 Name - matches 项中输入 target，然后点 Ok
