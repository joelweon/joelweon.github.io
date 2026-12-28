---
layout: post
title: "Oracle Dumps: Moving from 11g to 10g"
section: database
tags:
- oracle
- database
- dump
---

(11g -> 10g)

##### Steps
1. An 11g .dmp file cannot be imported into the existing 10g, so install 11g

2. Run the imp command from the installed 11g path, `C:\oraclexe\app\oracle\product\11.2.0\server\bin`

3. Using a newly created account as the username caused the error below.
```
Export file created by EXPORT:V11.02.00 via conventional path
IMP-00013: only a DBA can import a file exported by another DBA
IMP-00000: Import terminated unsuccessfully
```
It says only a DBA can import, so I used system as the username for imp from the start.

4. I left everything else at the default. The .dmp file could not be found even with an absolute path, but it was recognized once I put it in the bin folder.
[![Console importing a dump file with the imp command](/assets/img/import1.png)](/assets/img/import1.png)

**Error during import**
```
ORA-12953: The request exceeds the maximum allowed database size of 11 GB
=> The Express edition is limited to 11GB.
```

5. Now that imp is done on 11g, export again with the version set to 10.2

6. Remove Oracle 11g and import into 10g

7. Export again from 11g with the version=10.2 option


---

Error caused by mismatched versions (when loading an 11g dump file into 10g)
```
다음에 접속됨 (Connected to): Oracle Database 10g Enterprise Edition Release 10.2.0.3.0 - Production
With the Partitioning, OLAP and Data Mining options

IMP-00010: 엑스포트 파일이 유효하지 않고, 헤더가 검증에 실패했습니다 (not a valid export file, header failed verification)
IMP-00000: 임포트가 실패로 끝났습니다 (Import terminated unsuccessfully)
```

##### Checking the Oracle version
1) Connect with the system account
`c:\> sqlplus "/as sysdba" `

2) Check the version
`SQL> select * from v%version;`

<br>
> cf) Oracle 11g express-edition download
http://www.oracle.com/technetwork/database/database-technologies/express-edition/downloads/index.html
