---
layout: post
title: "Oracle 10g 的安装与卸载"
section: database
tags:
- oracle
- install
- uninstall
---

## 安装 Oracle 10g

全局数据库名 -> orcl（SID 名称）  
用户名: system  
密码: `<your-password>`

安装完成后
[![Oracle 数据库创建完成并显示 SID](/assets/img/oracle1.jpg)](/assets/img/oracle1.jpg)


#### 卸载步骤

1. 右键点击“我的电脑” -> 管理 -> 服务 -> 将所有以 oracle 开头的服务设为停止状态
[![Windows 服务列表中的 Oracle 服务](/assets/img/oracle2.png)](/assets/img/oracle2.png)

2. 在菜单中选择 Oracle - Oracle Installation Products – Universal Installer - 卸载产品
[![Oracle Universal Installer 的卸载确认窗口](/assets/img/oracle3.png)](/assets/img/oracle3.png)

3. 清理注册表
开始 – 运行 – regedit
[![需要删除的 Oracle 注册表项列表](/assets/img/oracle4.png)](/assets/img/oracle4.png)

4. 删除 D 盘或 C 盘中的 oracle 文件夹

5. C:\Program Files (x86) -> 删除 oracle 文件夹

6. 从“开始”菜单中删除空的 oracle 文件夹。

7. 确认是否已删除干净 => 再次进入“服务”，刷新后确认与 oracle 相关的 5 个服务已经不存在。
