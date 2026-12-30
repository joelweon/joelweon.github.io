---
layout: post
title: "JEUSMain.xml 说明"
description: "逐项注释说明 JEUS 6 的 JEUSMain.xml 配置文件，包括 node、engine-container、base-port 等项的含义。"
section: server
tags:
- jeus
---

```xml
<?xml version="1.0" encoding="utf-8"?>
<jeus-system xmlns="http://www.tmaxsoft.com/xml/ns/jeus">
    <node>
       <!-- node 基本上是正在运行 jeus 的服务器的机器名。每台服务器都有自己的 jeusMain.xml，并通过该文件获取其他服务器的信息 -->
        <name>your-host</name> <!-- 实际运行 jeus 的机器名称。在 windows 中为计算机名 -->
        <engine-container> <!-- 管理多个 JEUS Engine 的 container -->
            <name>container1</name> <!-- Engine Container 的名称 -->
            <id>72</id> 
            <base-port>10471</base-port>
            <engine-command> <!-- Engine 提供 J2EE 应用运行所需的环境，对应 J2EE 规范中的 Container -->
                <type>servlet</type> <!-- Engine Container 中包含的 Engine 类型 -->
                <name>engine1</name> <!-- Engine 的名称 -->
            </engine-command>
            <sequential-start>true</sequential-start> <!-- 为 true 时，engine 按顺序启动 -->
        </engine-container>
        <class-ftp>true</class-ftp>

<!-- class FTP 使用 FTP 将 EJB 存根（stub）传输到客户端。不使用 class FTP 时，需要自己复制相应文件 -->
        <sequential-start>true</sequential-start> <!-- 为 true 时，Engine Container 按顺序启动 -->
        <enable-webadmin>true</enable-webadmin>

<!-- 指定是否使用 WebAdmin。WebAdmin 是用于管理 JEUS 的基于 Web 的工具 -->
    </node>
    <resource> <!-- 包含与 JEUS 联动的外部资源的信息：DB、TP monitor -->
        <data-source> <!-- 定义应用程序可以使用的 datasource -->
            <database> <!-- 包含 JDBC 驱动配置 DataSource 所必需的属性 -->
                <vendor>oracle</vendor> <!-- JDBC 驱动厂商的名称 -->
                <export-name>your-datasource1</export-name> <!-- DataSource 的 JNDI 名称。该值用于在 Naming Server 中注册 datasource -->
                <data-source-class-name>oracle.jdbc.pool.OracleConnectionPoolDataSource</data-source-class-name>  <!-- JDBC 驱动的 datasource 类名 -->
                <data-source-type>ConnectionPoolDataSource</data-source-type> <!-- DataSource 的类型 -->
                <database-name>your-db</database-name> <!-- Database 的名称。Oracle 则为 database 的 SID -->
                <data-source-name>oracle.jdbc.pool.OracleConnectionPoolDataSource</data-source-name>   <!-- DataSource 的名称。取决于驱动厂商，一般与 DataSourceClassName 的值相同 -->
                <port-number>1521</port-number>  <!-- Database listener 的端口号 -->
                <server-name>192.0.2.10</server-name>  <!-- 仅适用于 i-net JDBC 驱动的设置，指定 Oracle DB 的 SID -->
                <user>your-user</user> <!-- DB 用户 ID，为了进行 transaction 处理等，必须拥有足够的 system 权限 -->
                <password>your-password</password> <!-- DB 用户的 password -->
                <driver-type>thin</driver-type> <!-- JDBC 驱动的类型，仅适用于 Oracle 驱动的设置 -->
                <connection-pool> <!-- 包含 Connection Pool 所需的信息 -->
                    <pooling> <!-- 包含有关 DB Connection Pooling 的信息 -->
                        <min>10</min> <!-- 指定 pooling 对象的最小值 -->
                        <max>10</max> <!-- 指定 pooling 对象的最大值 -->
                        <step>2</step> <!-- 设置 pooling 对象增加时的增量 -->
                        <period>30000</period> <!-- 指定清理 pooling 对象的时间 -->
                    </pooling>
                    <wait-free-connection> <!-- 定义当 Pool 中所有 connection 都被占用时，处理连接请求的方法 -->
                        <enable-wait>true</enable-wait> <!-- 为 true 时，系统会等待，直到获得可用的 connection。为 false 时，系统会在用户请求到来时创建新的 connection，使用结束后不归还给 pool -->
                        <wait-time>400000</wait-time> <!-- 仅当 <enable-wait> 为 true 时有效。表示用户等待 connection 的时间 -->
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
    <application>  <!-- 指定 JEUS 启动时 deploy 的 application -->
        <absolute-path>C:\workspace\</absolute-path>
        <name>yourWebApp</name>
        <path>yourWebApp</path> <!-- 设置该 application 的 path -->
        <deployment-type>COMPONENT</deployment-type> <!-- 指定该 application 的 deploy 类型 -->
        <web-component>  <!-- 想对该 application 内的 web-component 进行特殊设置时使用 -->
            <deployment-target>  <!-- 指定要 deploy 该 web component 的 target -->
                <target>  <!-- 设置要 deploy 该 application 的 target -->
                    <engine-container-name>your-host_default</engine-container-name>
                </target>
            </deployment-target>
        </web-component>
        <deployment-target> <!--  指定该 application 将被 deploy 到的 target -->
            <all-targets/>
        </deployment-target>
        <classloading>ISOLATED</classloading> <!-- 选择该 application 使用的 classloading 方式。未指定时，使用 jeus.classloading system property 中设置的值 -->
        <class-ftp-unit>JAR</class-ftp-unit>  <!-- 设置将该 application 中包含的 EJB module 的 class 传输到 remote 时，是以 JAR file 整体传输，还是逐个 class 传输 -->
        <auto-deploy/>
    </application>
</jeus-system>
```
