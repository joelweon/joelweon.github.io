---
layout: post
title: "Using iterate in iBatis"
section: database
tags:
- oracle
- ibatis
- iterate
---

#### SELECT WHERE condition
```xml
<iterate prepend="PCKAGE_CODE IN" open="(" conjunction="," close=")" property="pckageCodeSearch">
    #pckageCodeSearch[]#
</iterate>
```

#### Multiple INSERT (Oracle)
```
<insert id="DAO.insert" parameterClass="VO">
    INSERT ALL
		<iterate property="membIdList">
			INTO table_name (
        INSTT_ID
		  , MEMB_ID
			) VALUES (
				#insttId#
      , #membIdList[]#
			)
  	</iterate>
  	SELECT * FROM DUAL
</insert>
```
