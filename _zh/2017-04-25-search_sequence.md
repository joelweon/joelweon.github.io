---
layout: post
title: "搜索与 ID 序列"
section: database
tags:
- search
- sequence
- egov
---


### 1. 搜索

![搜索条件下拉框和搜索按钮](/assets/img/egov_search.jpg)

&nbsp; 1) 将搜索条件 (id,name) 改为 (name,description)

&nbsp; 2) 增加按是否使用 Y/N 搜索的条件

&nbsp; 3) 搜索全部时设为 name or description

&nbsp; 4) 修改查询，使默认页面不执行 where 条件子句。

&nbsp; 5) 只有在存在 searchKeyword（搜索内容）时才执行 where 子句

<br>
**[[CDATA]]** 在需要使用特殊符号时使用。但其中不能使用动态查询。

创建 DB 模式（schema）时，最好设置默认值。

搜索条件一般写成 Equal Y（USE_YN == Y）和 NotEqual Y（USE_YN != Y）。
原因是为了区分 Y 和 Y 以外的情况。否则，如果值为空白，就可能完全搜索不到。

```sql
SELECT A.ID, A.NAME, A.DESCRIPTION, A.USE_YN, A.REG_USER
FROM
  (SELECT  ROWNUM RNUM, S.*
  FROM
    (SELECT ID, NAME, DESCRIPTION, USE_YN, REG_USER, ROWNUM
    FROM SAMPLE
	  <dynamic prepend="WHERE">
	    <isEqual prepend="AND" property="searchUseBox" compareValue="Y">
	      USE_YN = 'Y'
	    </isEqual>
	    <isEqual prepend="AND" property="searchUseBox" compareValue="N">
	      USE_YN != 'Y'
	    </isEqual>

	    <isNotEmpty property="searchKeyword">
	      <isEqual prepend="AND" property="searchCondition" compareValue="0">
	        NAME LIKE '%' || #searchKeyword# || '%' or DESCRIPTION LIKE '%' || #searchKeyword# || '%'
	      </isEqual>
	      <isEqual prepend="AND" property="searchCondition" compareValue="1">
	        NAME LIKE '%' || #searchKeyword# || '%'
	      </isEqual>
	      <isEqual prepend="AND" property="searchCondition" compareValue="2">
	        DESCRIPTION LIKE '%' || #searchKeyword# || '%'
	      </isEqual>
	    </isNotEmpty>
	  </dynamic>
	  ORDER BY ID DESC
	  ) S
  ) A
```

```html
<form:select path="searchCondition" cssClass="use">
	<form:option value="0"label="全部" />
	<form:option value="1" label="标题" />
	<form:option value="2" label="内容" />
</form:select>
<form:select path="searchUseBox" cssClass="useBox">
	<form:option value="." label="是否使用" />
	<form:option value="Y" label="使用" />
	<form:option value="N" label="未使用" />
</form:select>

```


### 2. ID 序列
Oracle 没有 MySQL 的 Autoincrement。一般使用序列来递增 ID 值。

![Toad 的创建序列窗口](/assets/img/sequence.jpg)

设置 NAME – 设置 start/min – max 设为 999999999999（9000 亿）。

eGov 的 ID 是“SAMPLE-数字”的格式，所以按此格式做了修改。

&nbsp; 1) 为了凑满 12 位，修改已有的分类 ID

```sql
UPDATE SAMPLE A
SET (ID) =
  (SELECT SUBSTR(ID, 0, 7) || LPAD(SUBSTR(ID,8,5),9,'0') AS ID 
   FROM SAMPLE B
   WHERE A.ID=B.ID
  )
```
=> LPAD(第一个值, 总位数, 左侧用什么填充)
   原有的值要保持不变，只在前面补 0，所以设为 LPAD(SUBSTR(ID,8,5),9,'0')。

&nbsp; 2) 在 insert 之前，先用 select 执行序列。因为有时需要在其他表中也使用同一个 ID 值。

查询语句如下。
```sql
<select id="sampleDAO.categorySequence" resultClass="String">
  <![CDATA[
    SELECT 'SAMPLE-' || LPAD(CATEGORY_SEQUENCE.NEXTVAL,9,'0') AS ID 
    FROM DUAL
  ]]>
</select>
```

**出错的查询写的是 FROM SAMPLE，返回的结果过多，因此发生了错误**



=> 使用临时表 DUAL，只 SELECT 对应的一个值。

### 调试
调试时，如果像 `return (String)insert("sampleDAO.insertSample_S", vo);`
这样写返回值，就无法知道为什么会出错。  
（调试时会直接跳到错误页面）  
所以

```java
String resultString = null;

try {
    resultString = (String)getSqlMapClientTemplate().queryForObject("sampleDAO.categorySequence");
} catch(Exception e) {
  e.printStackTrace();
}

return resultString;
```

用 try catch 语句包起来再调试！
