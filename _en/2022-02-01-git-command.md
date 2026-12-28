---
layout: post
title: "Git Commands"
section: tools
tags:
- git
- command
- tag
---

### View 1 git history entry
`git log -n 1`

### Add changes to the index
`git add ./*`
### <-> Undo add
`git restore --staged <file>`

### Add changes to the index
`git commit -m "comment"`  
-> Applied to Head

### Check the remote repository URL
`git remote -v`

### Change the existing remote repository URL
`git remote set-url origin https://192.0.2.10/project`

### Add remote/origin if it does not exist
`git remote add origin https://192.0.2.10/project`

### Push to the changed remote repository
`git push -u origin master`

### Check only the result without running the command
git ~~ `--dry-run`

### Delete a tag
`git push --delete origin tagName`

### Rename a tag
`git tag new old`  
`git tag -d old`  
`git push origin new :old`  

### When you want to revert a commit on the remote
`git reset --hard revision` (if you are deleting it locally too)  
`git push -f origin branchName` (force push)  
-> The remote is changed to match the current local branch.

### When you want to cancel in the middle of a rebase
`git rebase --abort`


---
### git pull vs git fetch
```
fetch: bring changes from the remote to local without merging
pull: bring changes from the remote, then merge automatically

pull = fetch + merge
```
---

## stash
- When you add files in the Working Directory, they become tracked.
- These files are in the Index area, and stashing moves the files in this Index area to the Stash area.
- Use it when you need to switch branches but it does not feel right to commit unfinished files 

### Save temporarily
`git stash`

### List stashes
`git stash list`

### Apply a stash and delete it
`gir stash pop`

### Apply a stash (the name can be omitted - applies the most recent one)
`git stash apply <name>`  
`e.g. git stash apply 0`

### Delete a stash
`git stash drop <name>`


---

## Branches

### Show the branch currently in use
`git branch -v`

### View the last revision of every branch
`git show-branch -a`

### List local branches
`git branch`

### List remote branches
`git branch -r`

### List all branches
`git branch -a`

### Pull a specific branch
`git pull origin branchName`

### Clone based on a branch
```
git clone -b branchName --single-branch repositoryURL  
-> git clone -b branch1 --single-branch https://192.0.2.10/project
```

### Create/switch branches
`git checkout -b branchName`

### Link with the remote
`git branch --set-upstream-to origin/branchName`

### Create a branch on the remote (also created locally)
`git push origin branchName`

### Delete a branch
`git branch -d branchName`  
(-d deletes only branches that are already merged.)

### Delete a remote branch
`git push origin --delete branchName`  
`git push origin:branchName`

### Force delete
`git branch -D branchName`  
(-D is --delete --force, and deletes the branch whether or not it is merged.)
