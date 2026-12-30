---
layout: post
title: "使用 git-svn 从 SVN 迁移到 Git"
description: "使用 git svn 将 SVN 仓库连同提交记录和作者一起迁移到 Git 的步骤，以及过程中遇到的错误。"
section: tools
tags:
- git
- svn
---

# 在 WSL 中从 SVN 迁移到 Git

> 为了在从 SVN 迁移到 Git 时保留原有的 SVN 提交历史

安装 Git SCM - 如果在 WSL 中操作则无需安装  
[http://git-scm.com/download/win](http://git-scm.com/download/win)

### 1. 为了测试，先创建 SVN 仓库的副本再进行
#### 在 VisualSVN Server 工具中
- 选择仓库后点击 backup
- 选择主菜单后 restore 备份文件

### 2. 设置用于映射提交信息的 author
创建 `users.txt`  
`svn账户名 = git账户名 <邮箱>`  
`joel = git_joel <user@example.com>`  
> 离职人员可以用现有账户代替

曾经提交过的 SVN 账户可以在 `tortoiseSVN` 中查看  
`show log > Statistics > commits by author`

[![TortoiseSVN 统计中的按作者提交图表](/assets/img/svn_commit_author.png)](/assets/img/svn_commit_author.png)

### 3. 从 SVN clone 到 Git
```
git svn clone https://192.0.2.10/svn/project --no-metadata -A /mnt/c/Users/joel/dev/users.txt ./project-git
```

如果 `git svn clone` 之后 SVN 中有新的提交，则在 fetch、merge 之后 push
```
git svn fetch -A /mnt/c/Users/joel/dev/users.txt
git merge git-svn
```
用下面的命令比较当前 master 与 git-svn 的 revision，确认 `git merge git-svn` 是否成功  
（我是用 Tortoise 进行 merge 的，所以不确定这条命令是否正确）
```
git show-branch -a
```

> 如果 users.txt 报错  
`Author: VisualSVN Server not defined in users.txt file`    
在 `users.txt` 文件顶部添加  
`VisualSVN Server = Visual SVN Server <user@example.com>`

### 最终的 users.txt
```
VisualSVN Server = Visual SVN Server <user@example.com>
joel = git_joel <user@example.com>
joel2 = git_joel2 <user2@example.com>
...
```

### git svn 错误
应该是版本问题，但下面的错误一直没能解决，所以在 `wsl` 中安装 subversion 后继续进行
```
Can't load '/usr/lib/perl5/vendor_perl/auto/SVN/_Core/_Core.dll' for module SVN::_Core: No such file or directory at /usr/lib/perl5/core_perl/DynaLoader.pm line 193.
 at /usr/lib/perl5/vendor_perl/SVN/Base.pm line 59.
BEGIN failed--compilation aborted at /usr/lib/perl5/vendor_perl/SVN/Core.pm line 5.
Compilation failed in require at C:/Program Files/Git/mingw64/share/perl5/Git/SVN/Utils.pm line 6.
BEGIN failed--compilation aborted at C:/Program Files/Git/mingw64/share/perl5/Git/SVN/Utils.pm line 6.
Compilation failed in require at C:/Program Files/Git/mingw64/share/perl5/Git/SVN.pm line 32.
BEGIN failed--compilation aborted at C:/Program Files/Git/mingw64/share/perl5/Git/SVN.pm line 32.
Compilation failed in require at C:/Program Files/Git/mingw64/libexec/git-core\git-svn line 64.
BEGIN failed--compilation aborted at C:/Program Files/Git/mingw64/libexec/git-core\git-svn line 64.
```

---
# 在 WSL 中安装 SVN
`sudo apt-get install subversion git ruby git-svn`

用 `git svn --version` 确认安装

> 这次是 SVN 证书错误
```
Error validating server certificate for 'https://192.0.2.10/project':
 - The certificate is not issued by a trusted authority. Use the
   fingerprint to validate the certificate manually!
 - The certificate hostname does not match.
Certificate information:
 - Hostname: DESKTOP-***
 - Valid: from Jan 30 05:58:53 2018 GMT until Jan 28 05:58:53 2028 GMT
 - Issuer: DESKTOP-***
 - Fingerprint: 98:**:
Certificate problem.
(R)eject, accept (t)emporarily or accept (p)ermanently?
```
#### => 输入 p 后继续

#### 连接测试
`svn list https://192.0.2.10/project`
