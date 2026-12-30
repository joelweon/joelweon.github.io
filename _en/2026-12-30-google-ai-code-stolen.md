---
layout: post
title: "Even Google Had Its AI Code Stolen"
section: ai
tags:
- ai-news
- ai-security
- humanoid-robots
- ai-agents
---

Here are the stories picked as of the morning of December 30, 2026 (KST). Google says someone stole code for its AI models. South Korea has issued its first safety guide for people working alongside humanoid robots. And a new AI assistant has begun testing inside KakaoTalk, the country's go-to messaging app. There are also short updates on a U.S. law aimed at AI distillation, and on OpenAI and Anthropic.

**Contents**

1. [Code for two Gemini 4 models stolen from Google](#gemini-code)
2. [What it takes to work beside a humanoid without a fence](#humanoid-guide)
3. [KakaoTalk's AI assistant Hearts enters testing](#kakao-hearts)
4. [In brief: Distillation, Codex and Claude](#briefs)
5. [Try this today: See who's signed in to your AI account](#try-today)
6. [Related stocks](#stocks)
7. [Term of the day: Weights](#term)

---

<a id="gemini-code"></a>

## 1. Code for two Gemini 4 models stolen from Google

**What happened?** Google disclosed a break-in on December 29 (U.S. time). Between December 24 and 25, an intruder got into a cloud testing environment that hosts Gemini models and copied code for Gemini 4 Hydrogen and Gemini 4 Carbon. The way in was a vulnerability involving an employee credential. Google says it has blocked the access and has seen no sign that the models were tampered with or that customer or user data was reached ([Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)).

What we don't know matters more. Google hasn't said how much code was taken ([ABC News](https://www.abc.net.au/news/2026-12-30/google-gemini-hack-stolen-code/107544416)). Nor has it confirmed or ruled out that the haul included the models' "weights," the most valuable part ([CTOL](https://www.ctol.digital/news/google-gemini-4-hydrogen-carbon-code-theft-alphabet-sec-filing/)). Section 7 explains what weights are.

### What it means for you

- **Tech companies:** The intruder got into a testing environment, not a live service. If a test environment you look after holds important code or models, check that its access rights and credentials are managed as strictly as in production.
- **Other businesses:** Based on what has been announced so far, using Gemini doesn't mean you need to do anything right away. Still, trouble can start with a single account even at a giant company, so your own work account is worth a look. Section 5 shows how.

---

<a id="humanoid-guide"></a>

## 2. What it takes to work beside a humanoid without a fence

**What happened?** On December 29, South Korea's industry and labor ministries released a safety guide for humanoid robots, covering human-shaped machines that walk on two legs or roll on wheels. It sets out ways to prevent falls and collisions, limits on speed and force, emergency stops, and a self-inspection checklist ([Herald Business](https://biz.heraldcorp.com/article/10982231)).

At ordinary industrial sites, people and robots can work together without a safety fence only after risk assessments and safety measures are complete and no remaining risk is found. Areas where significant risk remains must still be separated or have restricted access ([industry ministry press release](https://www.motir.go.kr/attach/down/e258a4a9a6760923ac9cd310f7a71e4c/26a7c941c4cdadda36b92b2317e3e63e)). The guide itself isn't binding. Under current law, humanoids also fall outside the category of industrial robots that must pass safety inspections ([Labor Today](https://www.labortoday.co.kr/news/articleView.html?idxno=238481)). The government plans a briefing for companies in January.

### What it means for you

- **Tech companies:** If you work on robot software, "Does it stop safely?" is becoming as important a requirement as "Does it do the job well?" Add slowing down and stopping when a person approaches to your test cases.
- **Other businesses:** If a robot is coming to your workplace, don't just look for a fence. Ask to see the results of the risk assessment, and ask how the emergency stop works and when training will be held.

---

<a id="kakao-hearts"></a>

## 3. KakaoTalk's AI assistant Hearts enters testing

**What happened?** On December 29, Kakao began a closed test of an AI assistant called Hearts, starting with a limited group of invited users. There's no separate app to install. Swiping down on the KakaoTalk screen with two fingers brings it up. The full launch is planned for the first half of next year ([Seoul Economic TV](https://www.sentv.co.kr/article/view/sentv202612290158)).

Ask by voice or text and it can summarize unread messages, write replies and manage your schedule ([Maeil Ilbo](https://www.m-i.kr/news/articleView.html?idxno=2036395)). For things that are hard to undo, such as sending a message or money, it asks for your confirmation first. Kakao says it deletes the chat content used to work out context as soon as the analysis is done. A feature that lets the AI operate a web browser directly is due to appear first in KakaoTalk's experimental "Lab" section in early January ([Newsis](https://www.newsis.com/view/NISX20261229_0003927595)).

### What it means for you

- **Tech companies:** What stands out is that Kakao put the AI on a screen people already use every day instead of asking them to install something new. For the service you work on, start by finding the screen where your users already spend their time.
- **Other businesses:** If you use KakaoTalk with clients, a reply written by AI still reads as your own words. Before you send it, check three things yourself: the recipient, the amount and the date.

---

<a id="briefs"></a>

## 4. In brief: Distillation, Codex and Claude

<a id="distillation"></a>

### The U.S. moves to identify who copies AI through "distillation"

Distillation is a training method in which one AI learns from another's answers. Many companies use it legally. An export control bill passed by the U.S. Congress goes after one kind: secretly copying closed American models on a huge scale, for example through fake accounts. The government must look for such cases and draw up an "AI Model Extraction Attackers List." Before any names go public, the companies get a warning and a chance to reply. Chinese companies are the ones mentioned most, but the bill names no company ([TNW](https://thenextweb.com/news/us-chip-law-china-open-weight-ai-models-distillation-list)).

It isn't law yet. President Trump said he would not sign the bill but would let it take effect ([TNW](https://thenextweb.com/news/us-chip-law-china-open-weight-ai-models-distillation-list)). If he takes no action by January 1, it becomes law without his signature ([Reuters](https://finance.yahoo.com/news/explainer-tougher-curbs-ai-chip-185447554.html)).

<a id="codex-ios"></a>

### OpenAI lets you try iPhone apps in the browser

Describe the app you want in Codex Cloud, and you can tap through it on an iPhone or iPad screen shown next to the chat. It's available to ChatGPT Plus, Pro and Business users with Codex Cloud access ([The Decoder](https://the-decoder.com/openais-codex-cloud-brings-live-previews-of-iphone-and-ipad-apps-to-your-browser/)). Installing the finished app on an iPhone still takes a Mac with Xcode ([TNW](https://thenextweb.com/news/openai-codex-cloud-iphone-apps-without-xcode)).

<a id="claude-device"></a>

### Anthropic removes a device check from its Claude apps

It has come to light that Anthropic ran a test in the Claude desktop app that collected device-identifying information without telling users in advance. It ran from December 15 to 27 on fewer than 10% of individual-plan accounts using the desktop app. The company says the aim was to catch people who create accounts in bulk or resell access, and that the test did not read chats, documents or anything users typed. It says it is taking the code out of its desktop and mobile apps and deleting the data it collected. If you use the desktop app, update to the latest version to clear the leftover code ([Engadget](https://www.engadget.com/2358950/anthropic-removes-device-fingerprinting-code-from-claude-apps/)).

---

<a id="try-today"></a>

## 5. Try this today: See who's signed in to your AI account

This takes about 10 minutes. Look at the AI service you use most, along with the account you use to sign in to it, such as a Google account.

1. Open the "security" menu in your account settings and find the list of signed-in devices. The name varies by service, and some don't have one.
2. Sign out any device you don't recognize, along with old phones and shared computers.
3. Turn on two-step verification if it's off. It adds another barrier even if your password leaks.
4. If you use the same password on other sites, change it to one used only for this account.

For a company account, check your IT team's guidance before changing any settings. If you spot a device you don't know, let them know right away.

---

<a id="stocks"></a>

## 6. Related stocks

This is an introduction to stocks related to the news, not a recommendation to buy or sell.

| Stock | Close | Change | Date | Related news |
|---|---|---|---|---|
| Alphabet (GOOGL) | $285.55 | -1.59% | December 29 (U.S.) | Gemini code theft |
| Hyundai Motor (005380) | 318,000 won | +2.25% | December 29 | Plans to use humanoids |
| Kakao (035720) | 31,350 won | +1.95% | December 29 | Hearts testing |

Sources: [CTOL](https://www.ctol.digital/news/google-gemini-4-hydrogen-carbon-code-theft-alphabet-sec-filing/), [StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-29-2026), [Pinpoint News](https://www.pinpointnews.co.kr/news/articleView.html?idxno=518855), [Jobpost](https://www.job-post.co.kr/news/articleView.html?idxno=248424)

Hyundai Motor plans to use its Atlas humanoid at a U.S. plant from 2028 ([TNW](https://thenextweb.com/news/south-korea-humanoid-robot-safety-guide-no-fences)). Share prices move for many reasons, so these changes can't be put down to the stories above. On the same day, the KOSPI rose 1.93% ([Special Times](https://www.specialtimes.co.kr/news/articleView.html?idxno=503641)) and the Nasdaq Composite fell 0.61% ([StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-29-2026)).

---

<a id="term"></a>

## 7. Term of the day: Weights

**In plain words:** The huge set of numbers an AI adjusts little by little as it trains. They hold what the AI has learned about how much importance to give to what ([Stanford HAI](https://hai.stanford.edu/ai-definitions/what-are-weights)).

Think of a restaurant. The code is the kitchen equipment and the order of the steps. The weights are the head chef's touch, built up over years of practice. Copying the kitchen alone won't get you the same flavor, but walking off with the chef's touch as well is another matter. That's why everyone wants to know whether the weights left Google too.
