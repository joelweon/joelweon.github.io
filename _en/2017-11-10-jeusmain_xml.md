---
layout: post
title: "JEUSMain.xml Explained"
description: "The JEUS 6 JEUSMain.xml configuration file explained line by line, including node, engine-container, base-port and sequential-start."
section: server
tags:
- jeus
---

```xml
<?xml version="1.0" encoding="utf-8"?>
<jeus-system xmlns="http://www.tmaxsoft.com/xml/ns/jeus">
    <node>
       <!-- node is basically the machine name of the server jeus is running on. Each server has its own jeusMain.xml and gets information about other servers through this file -->
        <name>your-host</name> <!-- Name of the machine jeus actually runs on. On windows, the computer name -->
        <engine-container> <!-- container that manages multiple JEUS Engines -->
            <name>container1</name> <!-- Name of the Engine Container -->
            <id>72</id> 
            <base-port>10471</base-port>
            <engine-command> <!-- An Engine provides the environment J2EE applications run in; it corresponds to a Container in the J2EE spec -->
                <type>servlet</type> <!-- Type of Engine included in the Engine Container -->
                <name>engine1</name> <!-- Name of the Engine -->
            </engine-command>
            <sequential-start>true</sequential-start> <!-- If true, engines boot in order -->
        </engine-container>
        <class-ftp>true</class-ftp>

<!-- class FTP sends EJB stubs to the client over FTP. Without class FTP you have to copy the files yourself -->
        <sequential-start>true</sequential-start> <!-- If true, Engine Containers boot in order -->
        <enable-webadmin>true</enable-webadmin>

<!-- Whether to use WebAdmin. WebAdmin is a web-based tool for managing JEUS -->
    </node>
    <resource> <!-- Holds information about external resources that work with JEUS: DB, TP monitor -->
        <data-source> <!-- Defines the datasources applications can use -->
            <database> <!-- Holds the properties the JDBC driver requires to configure a DataSource -->
                <vendor>oracle</vendor> <!-- Name of the JDBC driver vendor -->
                <export-name>your-datasource1</export-name> <!-- JNDI name of the DataSource. This value is used to register the datasource with the Naming Server -->
                <data-source-class-name>oracle.jdbc.pool.OracleConnectionPoolDataSource</data-source-class-name>  <!-- Name of the JDBC driver's datasource class -->
                <data-source-type>ConnectionPoolDataSource</data-source-type> <!-- Type of the DataSource -->
                <database-name>your-db</database-name> <!-- Name of the Database. For Oracle, the SID of the database -->
                <data-source-name>oracle.jdbc.pool.OracleConnectionPoolDataSource</data-source-name>   <!-- Name of the DataSource. Depends on the driver vendor and is usually the same as the DataSourceClassName value -->
                <port-number>1521</port-number>  <!-- Port number of the Database listener -->
                <server-name>192.0.2.10</server-name>  <!-- Applies only to the i-net JDBC driver; specifies the SID of the Oracle DB -->
                <user>your-user</user> <!-- DB user ID. Must have sufficient system privileges for things like transaction processing -->
                <password>your-password</password> <!-- password of the DB user -->
                <driver-type>thin</driver-type> <!-- Type of the JDBC driver; applies only to the Oracle driver -->
                <connection-pool> <!-- Holds the information needed for the Connection Pool -->
                    <pooling> <!-- Holds information about DB Connection Pooling -->
                        <min>10</min> <!-- Minimum number of pooled objects -->
                        <max>10</max> <!-- Maximum number of pooled objects -->
                        <step>2</step> <!-- Increment used when the number of pooled objects grows -->
                        <period>30000</period> <!-- Interval for cleaning up pooled objects -->
                    </pooling>
                    <wait-free-connection> <!-- Defines how connection requests are handled when every connection in the Pool is in use -->
                        <enable-wait>true</enable-wait> <!-- If true, the system waits for an available connection. If false, the system creates a new connection when a user request comes in and does not return it to the pool after use -->
                        <wait-time>400000</wait-time> <!-- Valid only when <enable-wait> is true. The time a user waits for a connection -->
                    </wait-free-connection>
                </connection-pool>
            </database>
            <database>
                <vendor>oracle</vendor>
                <export-name>service</export-name>
                <data-source-class-name>oracle.jdbc.pool.OracleConnectionPoolDataSource</data-source-class-name>
                <data-source-type>ConnectionPoolDataSource</data-source-type>
                <database-name>your-db</database-name>
                <data-source-name>oracle.jdbc.pool.OracleConnectionPoolDataSource</data-source-name>
                <port-number>1521</port-number>
                <server-name>192.0.2.10</server-name>
                <user>your-user</user>
                <password>your-password</password>
                <driver-type>thin</driver-type>
                <connection-pool>
                    <pooling>
                        <min>10</min>
                        <max>10</max>
                        <step>2</step>
                        <period>30000</period>
                    </pooling>
                    <wait-free-connection>
                        <enable-wait>true</enable-wait>
                        <wait-time>400000</wait-time>
                    </wait-free-connection>
                </connection-pool>
            </database>
            <database>
                <vendor>oracle</vendor>
                <export-name>your-datasource2</export-name>
                <data-source-class-name>oracle.jdbc.pool.OracleConnectionPoolDataSource</data-source-class-name>
                <data-source-type>ConnectionPoolDataSource</data-source-type>
                <database-name>your-db</database-name>
                <data-source-name>oracle.jdbc.pool.OracleConnectionPoolDataSource</data-source-name>
                <port-number>1521</port-number>
                <server-name>192.0.2.10</server-name>
                <user>your-user</user>
                <password>your-password</password>
                <driver-type>thin</driver-type>
                <connection-pool>
                    <pooling>
                        <min>10</min>
                        <max>10</max>
                        <step>2</step>
                        <period>30000</period>
                    </pooling>
                    <wait-free-connection>
                        <enable-wait>true</enable-wait>
                        <wait-time>400000</wait-time>
                    </wait-free-connection>
                </connection-pool>
            </database>
        </data-source>
    </resource>
    <application>  <!-- Specifies the application deployed when JEUS starts -->
        <absolute-path>C:\workspace\</absolute-path>
        <name>yourWebApp</name>
        <path>yourWebApp</path> <!-- Sets the path of this application -->
        <deployment-type>COMPONENT</deployment-type> <!-- Specifies the type in which this application is deployed -->
        <web-component>  <!-- Used when you want special settings for a web-component in this application -->
            <deployment-target>  <!-- Specifies the target to deploy this web component to -->
                <target>  <!-- Sets the target to deploy this application to -->
                    <engine-container-name>your-host_default</engine-container-name>
                </target>
            </deployment-target>
        </web-component>
        <deployment-target> <!--  Specifies the target this application is deployed to -->
            <all-targets/>
        </deployment-target>
        <classloading>ISOLATED</classloading> <!-- Selects the classloading method this application uses. If not specified, the value set in the jeus.classloading system property is used -->
        <class-ftp-unit>JAR</class-ftp-unit>  <!-- Sets whether classes of the EJB module in this application are sent to the remote side as a whole JAR file or one class at a time -->
        <auto-deploy/>
    </application>
</jeus-system>
```
