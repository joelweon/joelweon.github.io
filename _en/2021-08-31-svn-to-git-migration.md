---
layout: post
title: "Migrating from SVN to Git with git-svn"
description: "Move an SVN repository to Git with git svn while keeping commit history and authors, plus the errors I ran into along the way."
section: tools
tags:
- git
- svn
---

# SVN to GIT migration in WSL

> To bring over the existing SVN commit history when moving from SVN to Git

Install Git SCM - not needed if you do this in WSL  
[http://git-scm.com/download/win](http://git-scm.com/download/win)

### 1. Create a copy of the SVN repository for testing, then proceed
#### In the VisualSVN Server tool
- Select the repository, then click backup
- Select the main menu, then restore the backup file

### 2. Set up authors to map commit messages
Create `users.txt`  
`svn_account = git_account <email>`  
`joel = git_joel <user@example.com>`  
> For people who have left the company, you can substitute an existing account

Check which SVN accounts have committed in `tortoiseSVN`  
`show log > Statistics > commits by author`

[![Commits by author graph in TortoiseSVN statistics](/assets/img/svn_commit_author.png)](/assets/img/svn_commit_author.png)

### 3. Clone from SVN to Git
```
git svn clone https://192.0.2.10/svn/project --no-metadata -A /mnt/c/Users/joel/dev/users.txt ./project-git
```

If there are new commits in SVN after `git svn clone`, fetch and merge, then push
```
git svn fetch -A /mnt/c/Users/joel/dev/users.txt
git merge git-svn
```
Use the command below to compare the current master and git-svn revisions and check that `git merge git-svn` worked  
(I merged with Tortoise, so I am not certain about this command)
```
git show-branch -a
```

> If users.txt causes an error  
`Author: VisualSVN Server not defined in users.txt file`    
Add this at the top of the `users.txt` file  
`VisualSVN Server = Visual SVN Server <user@example.com>`

### Final users.txt
```
VisualSVN Server = Visual SVN Server <user@example.com>
joel = git_joel <user@example.com>
joel2 = git_joel2 <user2@example.com>
...
```

### git svn error
It is probably a version problem, but I could not resolve the error below, so I installed subversion in `wsl` and continued there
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
# Installing SVN in WSL
`sudo apt-get install subversion git ruby git-svn`

Check the installation with `git svn --version`

> This time, an SVN certificate error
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
#### => Enter p and continue

#### Connection test
`svn list https://192.0.2.10/project`
