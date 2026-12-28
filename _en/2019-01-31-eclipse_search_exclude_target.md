---
layout: post
title: "Excluding the target folder in Eclipse"
section: tools
tags:
- eclipse
- target
- folder
---

1) Right-click the target folder -> properties -> Resource - check Derived

2) Right-click the project folder -> properties -> Resource -> Resource Filters -> click Add
- Check Exclude All
- Check Folders
- Check All children(recursive)
- Enter target in the Name - matches field, then Ok
