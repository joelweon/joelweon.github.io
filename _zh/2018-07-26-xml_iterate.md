---
layout: post
title: "iBatis iterate 用法"
section: database
tags:
- oracle
- ibatis
- iterate
---

#### SELECT WHERE 条件
```xml
<iterate prepend="PCKAGE_CODE IN" open="(" conjunction="," close=")" property="pckageCodeSearch">
    #pckageCodeSearch[]#
</iterate>
```

#### 批量 INSERT（Oracle）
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
