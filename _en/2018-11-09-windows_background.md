---
layout: post
title: "Saving the Windows Spotlight photos from the Windows lock screen"
section: etc
tags:
- windows
- background
- image
---

1. Open File Explorer, copy and paste the path below into the address bar at the top, and press Enter.  
`%LocalAppData%\Packages\Microsoft.Windows.ContentDeliveryManager_cw5n1h2txyewy\LocalState\Assets`

2. Once you are in that folder, select all the files, copy them, and paste them into any folder you like.  
(In the example below, I created a spotlight folder under This PC - Pictures and pasted them there.)

3. With all the copied files selected, click [File - Open command prompt] in the menu at the top left of File Explorer.

4. When the command prompt opens, type the command below and press Enter.  
(Instead of jpg, you can also enter png or another image file extension.)
`ren * *.jpg`

5. Check that the extensions of the files you selected in File Explorer have changed, and use the images you want.

[Note]
If you switch to Extra large icons in File Explorer's View menu, it is easier to check the photo files through their previews.  
Also, to check the photo dimensions, right-click the column header (where name, date, type, size and so on are shown) and tick Dimensions, which makes it easy to see the dimensions of each file.

> https://answers.microsoft.com/ko-kr/windows/forum/windows_10-desktop-winpc/%EC%9C%88%EB%8F%84%EC%9A%B010/f3394cca-dad7-4d00-ac24-329898fb736d