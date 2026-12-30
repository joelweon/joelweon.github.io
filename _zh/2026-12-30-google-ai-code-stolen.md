---
layout: post
title: "连谷歌的 AI 代码也被偷了"
section: ai
tags:
- ai-news
- ai-security
- humanoid-robots
- ai-agents
---

以下是截至韩国时间2026年12月30日早晨挑选的消息。谷歌公开承认 AI 模型的代码被盗；韩国政府首次发布了人与人形机器人一起工作时的安全指南；韩国常用的聊天软件 KakaoTalk 里，新的 AI 助手开始测试。另外还有几条短消息：美国针对 AI 蒸馏的法律，以及 OpenAI 和 Anthropic 的动态。

**目录**

1. [谷歌两款 Gemini 4 模型的代码被盗](#gemini-code)
2. [不设围栏，怎样才能和人形机器人一起工作](#humanoid-guide)
3. [KakaoTalk 的 AI 助手“Hearts”开始测试](#kakao-hearts)
4. [短消息：蒸馏、Codex、Claude](#briefs)
5. [今天试一试：看看谁登录了你的 AI 账号](#try-today)
6. [相关股票](#stocks)
7. [今日术语：权重](#term)

---

<a id="gemini-code"></a>

## 1. 谷歌两款 Gemini 4 模型的代码被盗

**发生了什么？** 谷歌于12月29日（美国时间）公开了一起入侵事件。12月24日至25日之间，入侵者进入一个存放 Gemini 模型的云端测试环境，复制了 Gemini 4 Hydrogen 和 Gemini 4 Carbon 的代码。突破口是一个与员工登录凭证有关的漏洞。谷歌表示已切断访问，没有发现模型被篡改，也没有发现客户或用户数据被访问的迹象（[谷歌](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)）。

更值得关注的是还不清楚的部分。谷歌没有说明有多少代码外流（[ABC News](https://www.abc.net.au/news/2026-12-30/google-gemini-hack-stolen-code/107544416)）。其中是否包括模型最核心的“权重”，谷歌既没有证实，也没有否认（[CTOL](https://www.ctol.digital/news/google-gemini-4-hydrogen-carbon-code-theft-alphabet-sec-filing/)）。什么是权重，请看第7节。

### 对你意味着什么

- **IT 企业：** 这次被攻破的是测试环境，不是正式服务。如果你负责的测试环境里放着重要的代码或模型，请确认它的访问权限和登录凭证是否管得和正式环境一样严。
- **一般企业：** 从目前公布的内容看，使用 Gemini 的人不需要马上做什么。不过，大公司也可能因为一个账号出问题，所以不妨先检查自己的工作账号。方法见第5节。

---

<a id="humanoid-guide"></a>

## 2. 不设围栏，怎样才能和人形机器人一起工作

**发生了什么？** 韩国产业通商部和雇佣劳动部12月29日发布了《人形机器人安全指南》，对象是用双腿行走或靠轮子移动的人形机器人。内容包括防止跌倒和碰撞的方法、速度和力量限制、紧急停止，以及自查清单（[先驱经济](https://biz.heraldcorp.com/article/10982231)）。

在一般工业现场，只有完成风险评估和安全措施，并且评估认为没有剩余风险时，人和机器人才可以不设安全围栏一起工作。剩余风险较大的区域仍须隔离或限制出入（[产业通商部新闻稿](https://www.motir.go.kr/attach/down/e258a4a9a6760923ac9cd310f7a71e4c/26a7c941c4cdadda36b92b2317e3e63e)）。指南本身没有强制力。按照现行法律，人形机器人也不属于必须接受安全检查的工业机器人（[每日劳动新闻](https://www.labortoday.co.kr/news/articleView.html?idxno=238481)）。韩国政府计划明年1月举办企业说明会。

### 对你意味着什么

- **IT 企业：** 如果你做机器人软件，“能不能安全停下来”正变得和“活干得好不好”同样重要。不妨把有人靠近时减速、停止的动作列入测试项目。
- **一般企业：** 如果你的工作现场要引入机器人，别只看有没有围栏，可以要求看看风险评估的结果，再问清楚怎样紧急停止、什么时候培训。

---

<a id="kakao-hearts"></a>

## 3. KakaoTalk 的 AI 助手“Hearts”开始测试

**发生了什么？** Kakao 于12月29日开始对 AI 助手“Hearts”进行封闭测试，由收到邀请的部分用户先行试用。不需要另外安装应用，在 KakaoTalk 界面上用两根手指向下滑动就能唤出。正式上线计划在明年上半年（[首尔经济TV](https://www.sentv.co.kr/article/view/sentv202612290158)）。

用语音或文字提出要求，它就能总结未读消息、撰写回复、管理日程（[每日日报](https://www.m-i.kr/news/articleView.html?idxno=2036395)）。发送消息、转账等难以撤回的操作，执行前会先请用户确认。Kakao 表示，用来分析上下文的聊天内容会在分析结束后立即删除。让 AI 直接操作网页浏览器的功能，计划明年1月初先在“KakaoTalk 实验室”中开放（[Newsis](https://www.newsis.com/view/NISX20261229_0003927595)）。

### 对你意味着什么

- **IT 企业：** 值得注意的是，Kakao 没有让用户安装新应用，而是把 AI 放进了大家每天都在用的界面。对你正在做的服务，也可以先找找用户本来就常停留在哪个界面。
- **一般企业：** 如果你用 KakaoTalk 和客户沟通，AI 写的回复在对方看来就是你说的话。发送前，请亲自核对收件人、金额和日期这三项。

---

<a id="briefs"></a>

## 4. 短消息：蒸馏、Codex、Claude

<a id="distillation"></a>

### 美国要找出用“蒸馏”复制 AI 的企业

蒸馏是让一个 AI 学习另一个 AI 的回答的训练方法，许多公司都在合法使用。美国国会通过的出口管制法案针对的是其中一种情况：借助虚假账号等手段，暗中大规模复制美国的闭源模型。政府需要查找这类案例，并编制“AI 模型提取攻击者名单”。公布名称之前，会先向相关公司发出警告，并给予答复的机会。被提到最多的是中国公司，但法案没有点名任何一家公司（[TNW](https://thenextweb.com/news/us-chip-law-china-open-weight-ai-models-distillation-list)）。

这项法案目前还没有生效。特朗普总统表示不会签署，但会让它自行生效（[TNW](https://thenextweb.com/news/us-chip-law-china-open-weight-ai-models-distillation-list)）。如果到1月1日他仍未采取行动，法案将不经签署成为法律（[路透社](https://finance.yahoo.com/news/explainer-tougher-curbs-ai-chip-185447554.html)）。

<a id="codex-ios"></a>

### OpenAI：在浏览器里直接试用 iPhone 应用

在 Codex Cloud 里描述想做的应用，就可以在对话旁边显示的 iPhone 或 iPad 画面上直接点击试用。面向能够使用 Codex Cloud 的 ChatGPT Plus、Pro 和 Business 用户（[The Decoder](https://the-decoder.com/openais-codex-cloud-brings-live-previews-of-iphone-and-ipad-apps-to-your-browser/)）。要把做好的应用安装到 iPhone 上，仍然需要装有 Xcode 的 Mac（[TNW](https://thenextweb.com/news/openai-codex-cloud-iphone-apps-without-xcode)）。

<a id="claude-device"></a>

### Anthropic 移除 Claude 应用中的设备识别功能

Anthropic 被发现曾在 Claude 桌面应用中进行一项收集设备识别信息的测试，事先没有告知用户。测试从12月15日持续到27日，涉及使用桌面应用的个人套餐账号中的不到10%。公司解释说，目的是找出批量注册账号或转售使用权的人，测试没有读取聊天、文档或用户输入的内容。公司表示正在从桌面和手机应用中移除这段代码，并删除收集到的信息。如果你使用桌面应用，需要更新到最新版本才能清除残留的代码（[Engadget](https://www.engadget.com/2358950/anthropic-removes-device-fingerprinting-code-from-claude-apps/)）。

---

<a id="try-today"></a>

## 5. 今天试一试：看看谁登录了你的 AI 账号

10分钟就够。检查一个你最常用的 AI 服务，以及登录它时使用的账号（例如谷歌账号）。

1. 在账号设置的“安全”菜单里，打开已登录设备列表。各个服务的叫法不同，有的没有这项功能。
2. 把不认识的设备、以前用过的手机和公用电脑退出登录。
3. 如果两步验证没有打开，就把它打开。即使密码泄露，也能多一道阻挡。
4. 如果和其他网站用了相同的密码，就换成这个账号专用的密码。

如果是公司账号，更改设置前请先看负责部门的说明。发现不认识的设备时，也最好马上告诉他们。

---

<a id="stocks"></a>

## 6. 相关股票

以下只是介绍与消息相关的股票，并非买入或卖出建议。

| 股票 | 收盘价 | 涨跌幅 | 日期 | 相关消息 |
|---|---|---|---|---|
| Alphabet (GOOGL) | 285.55美元 | -1.59% | 12月29日（美国） | Gemini 代码被盗 |
| 现代汽车 (005380) | 318,000韩元 | +2.25% | 12月29日 | 人形机器人引入计划 |
| Kakao (035720) | 31,350韩元 | +1.95% | 12月29日 | Hearts 测试 |

来源：[CTOL](https://www.ctol.digital/news/google-gemini-4-hydrogen-carbon-code-theft-alphabet-sec-filing/)、[StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-29-2026)、[Pinpoint News](https://www.pinpointnews.co.kr/news/articleView.html?idxno=518855)、[Jobpost](https://www.job-post.co.kr/news/articleView.html?idxno=248424)

现代汽车计划从2028年起在美国工厂使用人形机器人“Atlas”（[TNW](https://thenextweb.com/news/south-korea-humanoid-robot-safety-guide-no-fences)）。股价涨跌的原因很多，不能直接归因于上述消息。同一天，韩国 KOSPI 指数上涨1.93%（[Special Times](https://www.specialtimes.co.kr/news/articleView.html?idxno=503641)），纳斯达克综合指数下跌0.61%（[StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-29-2026)）。

---

<a id="term"></a>

## 7. 今日术语：权重

**简单来说：** AI 在学习过程中一点点调整出来的大量数字。什么该看得多重，就记录在这些数字里（[斯坦福 HAI](https://hai.stanford.edu/ai-definitions/what-are-weights)）。

用餐厅来打比方，代码是厨房设备和烹饪步骤，权重则是主厨多年练出来的手感。只照搬设备，很难做出同样的味道；但如果连手感也一起带走，情况就不同了。大家之所以都在问谷歌的权重有没有外流，原因就在这里。
