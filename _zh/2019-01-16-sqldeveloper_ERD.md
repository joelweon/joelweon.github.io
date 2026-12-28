---
layout: post
title: "SQL Developer 中的 ERD"
section: database
tags:
- oracle
- sqldeveloper
---

### 从 DB 生成 ERD

文件 > Data Modeler > 导入 > 数据字典

->

选择已连接的数据库后点“下一步” > 勾选方案（Schema）后点“下一步” > 选择表


## 导出已保存的 ERD

文件 > Data Modeler > 导出 > 到 Data Modeler 设计 -> 选择对应模型 -> 导出

## 导入 .dmd 文件

导出后会生成 .dmd 文件和一个同名文件夹。  
把它们放在同一路径下，按如下方式导入。

文件 > Data Modeler > 导入 > Data Modeler 设计 -> 选择 .dmd 文件

模型在 查看 > Data Modeler > 浏览器 -> 关系模型 中管理。
