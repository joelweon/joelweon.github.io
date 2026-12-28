---
layout: post
title: "Analyzing Oracle indexes"
section: database
tags:
- oracle
- db
- index
- analyze
---

### Look up indexes by table
`SELECT INDEX_NAME FROM USER_INDEXES WHERE TABLE_NAME = 'table_name'`

### Rebuild if BLEVEL is over 4

```sql
ANALYZE INDEX index_name COMPUTE STATISTICS;
```

```sql
SELECT BLEVEL FROM USER_INDEXES
WHERE INDEX_NAME = 'index_name'
```

### Rebuild candidate if PCT_DELETED is 20 or more
DISTINCTIVENESS: a value showing how often the values of the indexed column repeat.

```sql
ANALYZE INDEX index_name VALIDATE STRUCTURE;
```

```sql
SELECT DEL_LF_ROWS*100/DECODE(LF_ROWS,0,1,LF_ROWS) PCT_DELETED,
(LF_ROWS-DISTINCT_KEYS)*100/DECODE(LF_ROWS,0,1,LF_ROWS) DISTINCTIVENESS
 FROM INDEX_STATS
  WHERE NAME = 'index_name';
```

### Rebuild candidate if BALANCE (how broken the index is) is 20 or more

```sql
SELECT
	HEIGHT,
	DEL_LF_ROWS AS "DELETED_ROWS_DEL_LF_ROWS",
	(DEL_LF_ROWS_LEN / LF_ROWS_LEN) * 100 AS BALANCE,
	BLOCKS,
	NAME,
	PARTITION_NAME,
	LF_ROWS,
	LF_BLKS,
	LF_ROWS_LEN,
	LF_BLK_LEN,
	BR_ROWS,
	BR_BLKS,
	BR_ROWS_LEN,
	BR_BLK_LEN,
	DEL_LF_ROWS_LEN,
	DISTINCT_KEYS,
	MOST_REPEATED_KEY,
	BTREE_SPACE,
	USED_SPACE,
	PCT_USED,
	ROWS_PER_KEY,
	BLKS_GETS_PER_ACCESS,
	PRE_ROWS,
	PRE_ROWS_LEN,
	OPT_CMPR_COUNT,
	OPT_CMPR_PCTSAVE
FROM
	INDEX_STATS;
```