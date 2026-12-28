---
layout: post
title: "Git 命令"
section: tools
tags:
- git
- command
- tag
---

### 查看 1 条 git history
`git log -n 1`

### 将变更内容添加到索引
`git add ./*`
### <-> 取消 add
`git restore --staged <file>`

### 将变更内容添加到索引
`git commit -m "注释"`  
-> 反映到 Head

### 查看远程仓库 URL
`git remote -v`

### 修改现有的远程仓库 URL
`git remote set-url origin https://192.0.2.10/project`

### 如果没有 remote/origin 则添加
`git remote add origin https://192.0.2.10/project`

### push 到修改后的远程仓库
`git push -u origin master`

### 不执行命令，只确认结果
git ~~ `--dry-run`

### 删除标签
`git push --delete origin 标签名`

### 修改标签名
`git tag new old`  
`git tag -d old`  
`git push origin new :old`  

### 想要撤销远程上的提交时
`git reset --hard 修订版本`（本地也要删除时）  
`git push -f origin 分支名`（强制 push）  
-> remote 会变更为当前本地的分支。

### 想在 rebase 过程中取消时
`git rebase --abort`


---
### git pull vs git fetch
```
fetch: 从 remote 获取到本地，不进行 merge
pull: 从 remote 获取后自动执行 merge

pull = fetch + merge
```
---

## stash
- 在 Working Directory 中执行 add 后，文件会变为 track 中的状态。
- 这些文件处于 Index area 中，stash 就是把这个 Index area 中的文件移动到 Stash area。
- 需要切换分支，但又不太适合提交未完成的文件时使用 

### 临时保存
`git stash`

### stash 列表
`git stash list`

### 取出 stash 并删除
`gir stash pop`

### 取出 stash（名称可省略 - 取出最近的内容）
`git stash apply <名称>`  
`例) git stash apply 0`

### 删除 stash
`git stash drop <名称>`


---

## 分支

### 查询当前使用的分支
`git branch -v`

### 查看所有分支的最后一个 revision
`git show-branch -a`

### 查询本地分支
`git branch`

### 查询远程分支
`git branch -r`

### 查询所有分支
`git branch -a`

### pull 特定分支
`git pull origin branchName`

### 以分支为基准 clone
```
git clone -b 分支名 --single-branch 仓库URL  
-> git clone -b branch1 --single-branch https://192.0.2.10/project
```

### 创建/切换分支
`git checkout -b branchName`

### 与 remote 关联
`git branch --set-upstream-to origin/branchName`

### 在 remote 创建分支（local 也会一起创建）
`git push origin branchName`

### 删除分支
`git branch -d branchName`  
（-d 只删除已经 merge 的分支。）

### 删除 remote 分支
`git push origin --delete branchName`  
`git push origin:branchName`

### 强制删除
`git branch -D branchName`  
（-D 即 --delete --force，无论是否 merge 都会删除。）
