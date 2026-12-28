---
layout: post
title: "Using the tail command on Windows"
section: tools
tags:
- windows
- tail
- command
---

In PowerShell: `Get-Content <path> -Wait -Tail 10`

With the Wait option, it stays waiting and prints the log each time it is updated.
The value after the tail command means: print from the last line back to the -nth line.