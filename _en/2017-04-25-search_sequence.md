---
layout: post
title: "Search & ID Sequences"
section: database
tags:
- search
- sequence
- egov
---


### 1. Search

![Search condition dropdowns and search button](/assets/img/egov_search.jpg)

&nbsp; 1) Change the search conditions (id,name) to (name,description)

&nbsp; 2) Add a search condition for the Y/N "in use" flag

&nbsp; 3) Make "search all" mean name or description

&nbsp; 4) Change the query so that the default page does not run the where clause.

&nbsp; 5) Run the where clause only when there is a searchKeyword (search text)

<br>
**[[CDATA]]** is used when you need special characters. However, dynamic queries cannot be used inside it.

It is a good idea to define default values when creating the DB schema.

For searches, the conditions are usually Equal Y (USE_YN == Y) and NotEqual Y (USE_YN != Y).
The reason is to separate Y from everything else. Otherwise, if the value is blank, it may not be found by the search at all.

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
	<form:option value="0"label="All" />
	<form:option value="1" label="Title" />
	<form:option value="2" label="Content" />
</form:select>
<form:select path="searchUseBox" cssClass="useBox">
	<form:option value="." label="In use?" />
	<form:option value="Y" label="Used" />
	<form:option value="N" label="Not used" />
</form:select>

```


### 2. ID sequences
Oracle has no equivalent of MySQL's Autoincrement. ID values are usually incremented with a sequence.

![Create Sequence dialog in Toad](/assets/img/sequence.jpg)

Set NAME – set start/min – set max to 999999999999 (900 billion).

The eGov ID has the form SAMPLE-number, so I changed it to match.

&nbsp; 1) Change the existing category IDs to make them 12 characters

```sql
UPDATE SAMPLE A
SET (ID) =
  (SELECT SUBSTR(ID, 0, 7) || LPAD(SUBSTR(ID,8,5),9,'0') AS ID 
   FROM SAMPLE B
   WHERE A.ID=B.ID
  )
```
=> LPAD(first value, total length, what to fill the left side with)
   The existing value must stay as it is with only 0s added in front, hence LPAD(SUBSTR(ID,8,5),9,'0').

&nbsp; 2) Before the insert, run the sequence first with a select. This is because one ID value sometimes has to be used in other tables too.

The query is as follows.
```sql
<select id="sampleDAO.categorySequence" resultClass="String">
  <![CDATA[
    SELECT 'SAMPLE-' || LPAD(CATEGORY_SEQUENCE.NEXTVAL,9,'0') AS ID 
    FROM DUAL
  ]]>
</select>
```

**In the query that failed, I had used FROM SAMPLE, which returned many rows and caused the error**



=> Use the temporary table DUAL to SELECT just the one value.

### Debugging
When debugging, if you put the return value like this, `return (String)insert("sampleDAO.insertSample_S", vo);`,
you cannot tell why the error occurred.  
(Debugging just takes you to the error page)  
So

```java
String resultString = null;

try {
    resultString = (String)getSqlMapClientTemplate().queryForObject("sampleDAO.categorySequence");
} catch(Exception e) {
  e.printStackTrace();
}

return resultString;
```

wrap it in try catch and debug!
