---
layout:  post
title: "Java Excel：HSSFWorkbook"
section: backend
tags:
- java
- excel
---


## HSSFWorkbook 支持 xls 格式（2007）。

### Controller
```java
/**
 * 统计情况 Excel 下载
 * @param VO
 * @param response
 * @throws Exception
 */
@RequestMapping("/common/excelDownload.do")
public void excelDownload (
    @ModelAttribute("VO") VO vo,
    HttpServletResponse response) throws Exception {

  List<?> list = service.selectList(VO);

  // 保存 Excel 文件
  MakeExcelFile excel = new MakeExcelFile();
  String fileNm = "statistics.xls";
  String SheetNm = "统计";
  String titleNm = "统计";

  String headerNm[] = { "姓名", "电话号码", "邮箱", "所属机构" };
  int colSize[] = { 20, 20, 20, 20 };
  int align[] = { 1, 1, 3, 3 };

  excel.makeExcel(statsList, response, fileNm, titleNm, SheetNm, align, headerNm, colSize);

}
```

### Service
#### makeExcel
```java
import java.io.IOException;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Hashtable;
import java.util.Iterator;
import java.util.List;
import java.util.Map.Entry;
import java.util.Set;
import java.util.StringTokenizer;
import java.util.Vector;

import javax.naming.NamingException;
import javax.servlet.ServletOutputStream;
import javax.servlet.http.HttpServletResponse;

import org.apache.poi.hssf.usermodel.HSSFCell;
import org.apache.poi.hssf.usermodel.HSSFCellStyle;
import org.apache.poi.hssf.usermodel.HSSFFont;
import org.apache.poi.hssf.usermodel.HSSFRow;
import org.apache.poi.hssf.usermodel.HSSFSheet;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.hssf.usermodel.contrib.HSSFCellUtil;
import org.apache.poi.hssf.util.HSSFColor;
import org.apache.poi.hssf.util.Region;

public void makeExcel(List DataList, HttpServletResponse response, String fileNm, String titleNm, String sheetNm, int[] range, String[] headerNm, int[] colSize) throws NamingException, IOException {

    ServletOutputStream servletoutputstream = null;
    Calendar cal = Calendar.getInstance();
    String var = "[" + String.valueOf(cal.get(Calendar.YEAR));
    int mon = cal.get(Calendar.MONTH) + 1;
    int day = cal.get(Calendar.DAY_OF_MONTH);
    String convMon = String.format("%02d", mon); // %d -> 数字 / 0-> 用 0 填充空位 / 2-> 位数
    String ConvDay = String.format("%02d", day);

    var += convMon + ConvDay + "]";
    response.reset(); // IE 8 Problem - not find page
    response.setContentType("application/vnd.ms-excel;charset=euc-kr");


    //response.setHeader("Content-disposition", "attachment;filename=" + var + new String(java.net.URLDecoder.decode(fileNm).getBytes(), "ISO8859_1")); //文件名
    response.setHeader("Content-disposition", "attachment;filename=" + var + new String((fileNm).getBytes("KSC5601"), "ISO8859_1"));
    servletoutputstream = response.getOutputStream();

    String paramName = "";
    String paramValue = "";
    Hashtable h = new Hashtable();
    try {

        HSSFWorkbook wb = new HSSFWorkbook();
        HSSFSheet sheet = wb.createSheet();
        //wb.setSheetName(0, java.net.URLDecoder.decode(sheetNm)); // Sheet Name Setting
        wb.setSheetName(0, sheetNm); // Sheet Name Setting
        sheet.setDefaultColumnWidth((short) 20); // Sheet default Width setting

        // 生成 Excel 文件
        if (DataList.size() > 0)
            MakeExcelDetail(wb, sheet, DataList, titleNm, range, headerNm, colSize);
        wb.write(servletoutputstream);
    } catch (Exception ex) {
        log.debug("makeExcel Exception : " + ex.getMessage());
    }
}
```
#### MakeExcelDetail
```java
// 写入 Excel 文件的详细内容
private void MakeExcelDetail(HSSFWorkbook wb, HSSFSheet sheet, List list, String titleNm, int[] range, String[] headerNm, int[] colSize) throws NamingException, IOException {

    LoginVO loginVO = new LoginVO();
    Boolean isAuthenticated = EgovUserDetailsHelper.isAuthenticated();
    if(isAuthenticated) {
        loginVO = (LoginVO)EgovUserDetailsHelper.getAuthenticatedUser();
    } else {
        loginVO.setMberId("guest");
        loginVO.setMberNm("访客");
    }

    HSSFRow row;
    HSSFCell cell;

    // 定义 Title Cell Style
    HSSFCellStyle cellStyleTitle = wb.createCellStyle();
    cellStyleTitle.setWrapText(true);
    cellStyleTitle.setVerticalAlignment(HSSFCellStyle.VERTICAL_CENTER);
    cellStyleTitle.setAlignment(HSSFCellStyle.ALIGN_CENTER);
    cellStyleTitle.setFillPattern(HSSFCellStyle.SOLID_FOREGROUND);
    cellStyleTitle.setFillBackgroundColor(HSSFColor.GREY_25_PERCENT.index);
    cellStyleTitle.setFillForegroundColor(HSSFColor.GREY_40_PERCENT.index);

    cellStyleTitle.setBorderBottom(HSSFCellStyle.BORDER_THIN);
    cellStyleTitle.setBorderLeft(HSSFCellStyle.BORDER_THIN);
    cellStyleTitle.setBorderTop(HSSFCellStyle.BORDER_THIN);
    cellStyleTitle.setBorderRight(HSSFCellStyle.BORDER_THIN);

    // 定义 Value Cell Style
    HSSFCellStyle cellStyleValue = wb.createCellStyle();
    cellStyleValue.setWrapText(true);
    cellStyleValue.setAlignment(HSSFCellStyle.ALIGN_CENTER);
    cellStyleValue.setVerticalAlignment(HSSFCellStyle.VERTICAL_CENTER);
    cellStyleValue.setBorderBottom(HSSFCellStyle.BORDER_THIN);
    cellStyleValue.setBorderLeft(HSSFCellStyle.BORDER_THIN);
    cellStyleValue.setBorderTop(HSSFCellStyle.BORDER_THIN);
    cellStyleValue.setBorderRight(HSSFCellStyle.BORDER_THIN);

    Calendar cal = Calendar.getInstance();
    String var = String.valueOf(cal.get(Calendar.YEAR)) + "年 ";
    var += String.valueOf(cal.get(Calendar.MONTH) + 1) + "月 ";
    var += String.valueOf(cal.get(Calendar.DAY_OF_MONTH)) + "日 ";
    String[] subTitle = { titleNm };
    Vector titleVector = new Vector();
    titleVector.add(subTitle);

    // 生成 Title
    int i = 0, k = 0;
    String[] tmp = null;

    String s = "";
    String temp_header = "";
    String temp_header_key = "";

    HashMap rMap1 = (HashMap) list.get(0);
    Set set = rMap1.entrySet();
    Iterator key1 = set.iterator();

    while (key1.hasNext()) {
        Entry entry = (Entry) key1.next();
        temp_header += (String) entry.getKey() + ",";

    }
    tmp = filedDiv(temp_header, ",");
    makeTitle(sheet, titleVector, wb, headerNm.length); //顶部标题

    String id = loginVO.getMberId();
    String nm = loginVO.getMberNm();

    String subTitle2 = "下载人( 姓名: " + nm + " 账号: " + id + " )/ 数据生成日期 : " + var;
    makeTitle_sub(sheet, subTitle2, wb, headerNm.length); //顶部副标题
    row = sheet.createRow((short) 2); //添加行
    for (i = 0; i < headerNm.length; i++) { // 按表头名称的数量 loop
        cell = row.createCell((short) i);
        cell.setCellType(HSSFCell.CELL_TYPE_STRING);
        sheet.setColumnWidth(i, (short) ((colSize[i]) * 256)); //调整列宽
        for (int l = 0; l < tmp.length; l++) //与 DB hashMap 中列名相同的数据进行映射
        {
            if (headerNm[i].equals(tmp[l]))
                cell.setCellValue(tmp[l]);
        }
        cell.setCellStyle(cellStyleTitle);
    }

    // 生成内容
    try {
        for (int j = 0; j < list.size(); j++) {

            HashMap rMap2 = (HashMap) list.get(j);

            HSSFRow rowOut = sheet.createRow((short) (j + 3));

            for (i = 0; i < headerNm.length; i++) {
                cell = rowOut.createCell((short) i);
                cell.setCellValue(makeExcelMutiLine(rMap2.get(headerNm[i]) == null ? "" : rMap2.get(headerNm[i]) + ""));
                cell.setCellStyle(cellStyleValue);
                HSSFCellUtil.setAlignment(cell, wb, (short) range[i]); //对齐
            }
        }

    } catch (Exception e1) {
        e1.getMessage();
    }

}
```
#### filedDiv
```java
// 逗号(,) String -> String [] 转换
public String[] filedDiv(String strValue, String tmp) throws IOException {
    StringTokenizer token = new StringTokenizer(strValue, tmp);
    String s[] = new String[token.countTokens()];
    int i = 0;

    while (token.hasMoreTokens()) {
        s[i] = token.nextToken();
        i++;
    }
    return s;
}
```
#### makeTitle
```java
public static void makeTitle(HSSFSheet sheet, Vector title, HSSFWorkbook wb, int size) throws IOException, NamingException {
    HSSFRow row;
    HSSFCell cell;
    Region region = new Region(0, (short) 0, 0, (short) (size - 1)); // 从第 0 行的第 0 列开始，按表头大小 merge
    sheet.addMergedRegion(region);
    HSSFFont font = wb.createFont();
    font.setFontHeight((short) 600); //将字号设为 800
    HSSFCellStyle cellStyleTitle1 = wb.createCellStyle();
    cellStyleTitle1.setWrapText(true);
    cellStyleTitle1.setVerticalAlignment(HSSFCellStyle.VERTICAL_CENTER);
    cellStyleTitle1.setAlignment(HSSFCellStyle.ALIGN_CENTER);
    cellStyleTitle1.setFillPattern(HSSFCellStyle.SOLID_FOREGROUND);
    cellStyleTitle1.setFillBackgroundColor(HSSFColor.WHITE.index);
    cellStyleTitle1.setFillForegroundColor(HSSFColor.WHITE.index);
    cellStyleTitle1.setFont(font);

    for (int i = 0; i < title.size(); i++) {
        String t[] = (String[]) title.get(i);

        row = sheet.createRow((short) 0); // 添加第 0 行
        row.setHeight((short) 1200); // 将 Excel 的行高设为 1200

        for (int j = 0; j < t.length; j++) {
            cell = row.createCell((short) j);
            if (j == 0) {
                cell.setCellType(HSSFCell.CELL_TYPE_STRING);

                cell.setCellValue(t[j]);
                cell.setCellStyle(cellStyleTitle1);
            } else if (j != 0 && !t[j].equals("")) {
                cell.setCellValue(t[j]);
                HSSFCellUtil.setAlignment(cell, wb, (short) 3);
            }
        }
    }
}
```
#### makeTitle_sub
```java
public static void makeTitle_sub(HSSFSheet sheet, String title, HSSFWorkbook wb, int size) throws IOException, NamingException {
    HSSFRow row;
    HSSFCell cell = null;
    Region region = new Region(1, (short) 0, 1, (short) (size - 1)); // 从第 0 行的第 0 列开始，按表头大小 merge
    sheet.addMergedRegion(region);
    HSSFFont font = wb.createFont();
    font.setFontHeight((short) 180);
    HSSFCellStyle cellStyleTitle1 = wb.createCellStyle();
    cellStyleTitle1.setWrapText(true);
    cellStyleTitle1.setVerticalAlignment(HSSFCellStyle.VERTICAL_CENTER);
    cellStyleTitle1.setAlignment(HSSFCellStyle.ALIGN_RIGHT);
    cellStyleTitle1.setFillPattern(HSSFCellStyle.SOLID_FOREGROUND);
    cellStyleTitle1.setFillBackgroundColor(HSSFColor.WHITE.index);
    cellStyleTitle1.setFillForegroundColor(HSSFColor.WHITE.index);
    cellStyleTitle1.setFont(font);

    row = sheet.createRow((short) 1); // 添加第 1 行
    row.setHeight((short) 300); // 将 Excel 的行高设为 100
    cell = row.createCell((short) 0);
    cell.setCellType(HSSFCell.CELL_TYPE_STRING);

    cell.setCellValue(title);
    cell.setCellStyle(cellStyleTitle1);
}
```
#### makeExcelMutiLine
```java
public static String makeExcelMutiLine(String in) {
    if (in == null || in.trim().equals("")) {
        return in;
    }
    String out = in.replaceAll("\r\n", "\n");
    return out;
}
```

### 用 XML alias 指定为与要生成的 Excel 列名相同。
```xml
<select id="DAO.excelDownlosd" parameterClass="String" resultClass="java.util.HashMap">
    SELECT
    name   AS "姓名"
    telNo  AS "电话号码"
    email  AS "邮箱"
    posiNm AS "工作单位"
    FROM TABLE
<select>
```

### Javascript
```javascript
function fncExcelSubmit() {
	document.acForm.action = "/common/excelDownlosd.do";
	document.acForm.submit();
}
```
