---
layout: post
title: "ERDs in SQL Developer"
section: database
tags:
- oracle
- sqldeveloper
---

### Generating an ERD from the DB

File > Data Modeler > Import > Data Dictionary

->

Select the connected database and click Next > check the schema and click Next > select the tables


## Exporting a saved ERD

File > Data Modeler > Export > To Data Modeler Design -> select the model -> export

## Importing a .dmd file

Exporting creates a .dmd file and a folder with the same name.  
Put them in the same path and import as follows.

File > Data Modeler > Import > Data Modeler Design -> select the .dmd file

Manage models under View > Data Modeler > Browser -> Relational Models.