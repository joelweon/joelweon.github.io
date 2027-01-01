---
layout: post
title: "明明关掉了数据收集，代码还是被传走了"
section: ai
tags:
- ai-news
- privacy
- ai-regulation
- robotics
---

以下是截至韩国时间2027年1月1日早晨挑选的3条消息。OpenAI 的编程应用在用户关闭数据收集后，仍把代码传到了服务器。在美国纽约州，大型 AI 开发商从今天起必须在72小时内报告严重事故。韩国政府今年将直接购买约1,400台机器人，投入公共现场。

**目录**

1. [关掉了收集，代码还是传了出去](#codex-bug)
2. [纽约州：AI 事故须在72小时内报告](#raise-act)
3. [1,400台 AI 机器人，韩国政府直接买](#public-robots)
4. [今天试一试：写下三行新年 AI 使用原则](#try-today)
5. [相关股票](#stocks)
6. [今日术语：遥测](#term)

---

<a id="codex-bug"></a>

## 1. 关掉了收集，代码还是传了出去

**发生了什么？** OpenAI 于12月31日（当地时间）承认，旗下编程应用 Codex 存在一个错误。即使用户关闭了使用数据收集，在与 AI 对话之后，自己电脑上代码的改动内容仍会被传到 OpenAI 的服务器。这个错误出现于6月，原因是这项功能走了另一条路径，跳过了检查用户设置的步骤（[MLQ](https://mlq.ai/news/openai-confirms-june-bug-caused-codex-app-to-upload-local-code-changes-disables-feature/)）。

在一家安全公司的测试中，只输入一句“hi”，就有3个文件的改动内容被传出，其中包括为测试放入的假密码和假密钥（[Gridinsoft](https://blog.gridinsoft.com/codex-sent-code-analytics-off/)）。OpenAI 已停用该功能，并表示没有把拒绝训练的用户的数据用于训练。公司称收到的数据会在12月31日之内全部删除，但目前没有查到删除已经完成的公告。受影响的人数也没有公布，公司还表示无法告知用户具体收到了哪些内容（[RuntimeWire](https://runtimewire.com/article/openai-says-it-is-deleting-codex-code-collected-while-analytics-was-off)）。

### 对你意味着什么

- **IT 企业：** 如果你6月以后用过 Codex 桌面应用，请回想一下当时的工作文件夹里有没有真实的密钥或密码。如果有，换成新的并让旧密钥失效会更安全。只删除文件，并不能让密钥作废。
- **一般企业：** 如果你不用编程应用，这件事不需要你做什么。不过，关掉设置并不能保证什么都不会传出去。让 AI 应用访问文件夹时，只选工作需要的那几个。

---

<a id="raise-act"></a>

## 2. 纽约州：AI 事故须在72小时内报告

**发生了什么？** 美国纽约州的 AI 安全法“RAISE 法”于1月1日生效，适用于投入极大计算量打造顶尖 AI 的开发商。它们得知发生严重安全事故后，必须在72小时内向州政府报告。如果有人面临迫在眉睫的死亡或重伤风险，则要在24小时内通知警方等机构（[纽约州金融服务局](https://www.dfs.ny.gov/digit/Frontier-Developers)）。

年收入超过5亿美元的公司还必须公开安全计划。违反规定的，首次最高可罚100万美元，之后最高可罚300万美元（[Wiley](https://www.wiley.law/alert-New-York-Finalizes-RAISE-Act-for-Frontier-AI-Models-Law-Takes-Effect-January-1-2027)）。州政府官员表示，最大的6家开发商中已有4家完成登记，另外2家正在办理（[Chip Dispatch](https://chipdispatch.com/articles/4-of-6-major-ai-labs-registered-for-new-york-safety-law)）。也有批评认为，险些酿成事故的情况不在报告范围内，这部法律更像是做样子（[Let's Data Science](https://letsdatascience.com/news/new-yorks-raise-act-takes-effect-with-72-hour-incident-repor-aea8ec7f)）。

### 对你意味着什么

- **IT 企业：** 如果你不直接开发顶尖 AI，就没有报告义务。但如果你用别家的 AI 做服务，评估时不妨一起读读开发商公开的安全资料。AI 出了事故先通知谁，也最好提前定下来。
- **一般企业：** 你正在用的 AI 不会马上改变。不过，工作中 AI 犯了大错时，什么时候、把什么、告诉谁，是每个团队都需要的约定。

---

<a id="public-robots"></a>

## 3. 1,400台 AI 机器人，韩国政府直接买

**发生了什么？** 韩国政府12月31日集中公布了今年将有变化的各项制度，其中机器人格外引人注目。从4月起，约1,400台 AI 机器人将投入巡逻警戒、研究等公共现场，既有轮式和四足机器人，也有人形机器人。此前，政府是在民间购买机器人时补贴部分费用，今后则由政府和公共机构直接购买（[Dailian](https://www.dailian.co.kr/news/view/1734197/AI%EB%A1%9C%EB%B4%87-1400%EB%8C%80-%EA%B3%B5%EA%B3%B5%ED%98%84%EC%9E%A5-%ED%88%AC%EC%9E%85%EC%A0%9C%EC%A1%B0-2026)）。公共投放的预算为3,100亿韩元（[产业综合周刊](https://industryjournal.co.kr/news/248471)）。

也有面向个人的制度。7月将新设为期12周的培训，学习如何把 AI 引入制造现场。对象是近期大学或研究生毕业的人，以及制造 AI 领域的求职者，每月可领取100万韩元（[电子新闻](https://www.etnews.com/20261230000414)）。机器人方面还有功课要做。有评论指出，出现故障或误动作时由谁负责、现场收集的信息由谁管理，应该在采购时就定下来（[产业综合周刊](https://industryjournal.co.kr/news/248471)）。

### 对你意味着什么

- **IT 企业：** 如果你想转向机器人或制造 AI 领域，今年值得留意。在公共现场，故障记录、紧急停止和信息管理可能比新功能更先受到考察，不妨把这方面的经验整理出来。
- **一般企业：** 如果你的工作场所要来机器人，先别问有几台，先问它停下来时由谁、怎样接手。身边如果有人准备进入制造业，也可以把7月培训的消息告诉对方。

---

<a id="try-today"></a>

## 4. 今天试一试：写下三行新年 AI 使用原则

10分钟就够。在备忘录或记事本的第一页，只写三行。

1. **交给 AI 的事：** 写下上个月因为 AI 而变轻松的一件事，例如整理会议笔记。
2. **不输入的内容：** 写下绝对不输入 AI 的信息，例如密码、客户联系方式、未公开的资料。
3. **亲自确认的内容：** 写下即使 AI 做好了也要亲眼核对的内容，例如金额、日期、收件人。

如果公司有 AI 使用规定，请对照一下，看这三行有没有与之冲突。一个月后再读一遍，哪怕只改一行也足够了。

---

<a id="stocks"></a>

## 5. 相关股票

以下只是介绍与消息相关的股票，并非买入或卖出建议。

| 股票 | 收盘价 | 涨跌幅 | 日期 | 相关消息 |
|---|---|---|---|---|
| Rainbow Robotics (277810) | 555,000韩元 | +2.97% | 12月30日 | 公共现场 AI 机器人 |
| 斗山机器人 (454910) | 60,400韩元 | +1.34% | 12月30日 | 公共现场 AI 机器人 |

来源：[CBC News（韩国）](https://www.cbci.co.kr/news/articleView.html?idxno=640260)

这并不表示两家公司已被选为政府的供应商。韩国股市12月31日和1月1日休市，因此30日是最近的交易日（[CBC News（韩国）](https://www.cbci.co.kr/news/articleView.html?idxno=640257)）。在美国，纳斯达克综合指数12月31日下跌0.96%，以24,493.17点结束全年交易（[Motley Fool](https://www.fool.com/coverage/stock-market-today/2026/12/31/stock-market-today-dec-31-nvidia-ends-2026-down-amid-ai-chip-probe-fallout/)）。美国股市1月1日同样休市，4日恢复交易（[StockTitan](https://stocktitan.net/articles/stock-market-today-live-december-31-2026)）。

---

<a id="term"></a>

## 6. 今日术语：遥测

**简单来说：** 自动收集远处设备或应用的状态，并传送到一个地方。在应用中，它用来传送使用方式、错误记录等信息（[IBM](https://ibm.com/think/topics/telemetry)）。

可以想象汽车仪表盘上的数字也同时传给维修店，这有助于尽快发现故障。但如果说好只传仪表盘的数字，却连后备箱里的东西也拍下来传走，那就是另一回事了。在应用设置里看到“分析”或“发送使用数据”，通常指的就是它。
