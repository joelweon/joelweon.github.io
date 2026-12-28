---
layout: post
title: "保存 Windows 锁屏界面的 Windows 聚焦图片"
section: etc
tags:
- windows
- background
- image
---

1. 打开文件资源管理器，把下面的路径复制粘贴到顶部的地址栏，然后按 Enter 键。  
`%LocalAppData%\Packages\Microsoft.Windows.ContentDeliveryManager_cw5n1h2txyewy\LocalState\Assets`

2. 进入该路径后，选中所有文件并复制，粘贴到任意路径。  
（下面的示例中，我在“此电脑 - 图片”文件夹里新建了 spotlight 文件夹并粘贴进去。）

3. 在选中所有已复制文件的状态下，点击文件资源管理器左上角菜单中的 [文件 - 打开命令提示符]。

4. 命令提示符打开后，输入下面的命令并按 Enter 键。  
（也可以不用 jpg，而输入 png 或其他图片文件扩展名。）
`ren * *.jpg`

5. 确认刚才在文件资源管理器中选中的文件扩展名已经改变，然后使用想要的图片。

[参考]
在文件资源管理器的“查看”菜单中切换为超大图标，就可以通过图片预览方便地查看图片文件。  
另外，如果想查看图片尺寸，用鼠标右键点击列标题（显示名称、日期、类型、大小等的部分），勾选“尺寸”，就可以方便地查看文件的图片尺寸。

> https://answers.microsoft.com/ko-kr/windows/forum/windows_10-desktop-winpc/%EC%9C%88%EB%8F%84%EC%9A%B010/f3394cca-dad7-4d00-ac24-329898fb736d
