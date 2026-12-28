---
layout: post
title: "Oracle 转储：从 11g 迁移到 10g"
section: database
tags:
- oracle
- database
- dump
---

(11g -> 10g)

##### 步骤
1. 原有的 10g 无法 import 11g 的 .dmp 文件，所以安装 11g

2. 在已安装的 11g 路径 `C:\oraclexe\app\oracle\product\11.2.0\server\bin` 下执行 imp 命令

3. username 使用新建的账号时，出现如下错误。
```
Export file created by EXPORT:V11.02.00 via conventional path
IMP-00013: only a DBA can import a file exported by another DBA
IMP-00000: Import terminated unsuccessfully
```
据说只有 DBA 才能 import，所以一开始执行 imp 时就把 username 设为 system。

4. 其他部分保持默认。.dmp 文件即使输入绝对路径也找不到，放到 bin 文件夹后就识别到了。
[![用 imp 命令导入转储文件的控制台](/assets/img/import1.png)](/assets/img/import1.png)

**import 过程中发生错误**
```
ORA-12953: The request exceeds the maximum allowed database size of 11 GB
=> Express 版本的容量限制为 11GB。
```

5. 在 11g 中 imp 已完成，接下来将 exp 的版本指定为 10.2，重新 export

6. 删除 Oracle 11g，然后 import 到 10g

7. 在 11g 中加上 version=10.2 选项，重新 export


---

版本不匹配导致的错误（将 11g 转储文件导入 10g 时）
```
다음에 접속됨（连接到）: Oracle Database 10g Enterprise Edition Release 10.2.0.3.0 - Production
With the Partitioning, OLAP and Data Mining options

IMP-00010: 엑스포트 파일이 유효하지 않고, 헤더가 검증에 실패했습니다（不是有效的导出文件，标头验证失败）
IMP-00000: 임포트가 실패로 끝났습니다（未成功终止导入）
```

##### 确认 Oracle 版本
1) 用 system 账号连接
`c:\> sqlplus "/as sysdba" `

2) 确认版本
`SQL> select * from v%version;`

<br>
> cf) Oracle 11g express-edition 下载
http://www.oracle.com/technetwork/database/database-technologies/express-edition/downloads/index.html
