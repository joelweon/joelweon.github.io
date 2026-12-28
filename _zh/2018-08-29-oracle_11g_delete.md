---
layout: post
title: "卸载 Oracle 11g"
section: database
tags:
- oracle
- delete
- 11g
---

### 1. 使用批处理文件卸载

`C:\app_new\product\11.2.0\dbhome_1\deinstall`  
运行 deinstall.bat。  
一路按回车，出现 ASM | FS 时用大写输入 FS。

### 2. 删除服务

在命令提示符中运行 `rededit`。
-> 删除以 oracle 开头的项

### 3. 确认服务已删除

运行 [Windows 搜索 - 服务]。  
确认以 oracle 开头的服务是否已正确删除。  
如果没有删除，就用控制台删除。

以管理员身份运行 cmd。  
`sc delete <service name>`

#### 删除错误
```cmd
C:\WINDOWS\system32>sc delete "oracle orcl vss writer service"
[SC] OpenService 失败 1060:

指定的服务未安装。
```

-> 出现这种错误说明名称不一样，需要先确认名称再删除。

```cmd
C:\WINDOWS\system32>sc getkeyname "oracle orcl vss writer service"
[SC] GetServiceKeyName 成功
名称 = OracleVssWriterORCL

C:\WINDOWS\system32>sc delete OracleVssWriterORCL
[SC] DeleteService 成功
```
