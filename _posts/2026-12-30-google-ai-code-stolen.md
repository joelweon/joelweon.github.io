---
layout: post
title: "구글도 AI 코드를 도둑맞았대요"
section: ai
tags:
- ai-news
- ai-security
- humanoid-robots
- ai-agents
---

2026년 12월 30일 아침 기준으로 고른 소식입니다. 구글은 AI 모델의 코드를 도난당했다고 밝혔고, 우리 정부는 사람과 휴머노이드 로봇이 함께 일할 때의 안전 지침을 처음 내놨습니다. 카카오톡에서는 새 AI 비서가 시험 운영에 들어갔습니다. AI 증류를 겨냥한 미국 법, 오픈AI와 Anthropic 소식도 짧게 전합니다.

**목차**

1. [구글, 제미나이 4 모델 두 종의 코드 도난](#gemini-code)
2. [휴머노이드와 울타리 없이 일하려면](#humanoid-guide)
3. [카카오톡 AI 비서 '하츠', 시험 운영 시작](#kakao-hearts)
4. [짧은 소식: 증류, 코덱스, Claude](#briefs)
5. [오늘 해볼 일: 내 AI 계정에 누가 들어와 있는지 보기](#try-today)
6. [관련 주가](#stocks)
7. [오늘의 용어: 가중치](#term)

---

<a id="gemini-code"></a>

## 1. 구글, 제미나이 4 모델 두 종의 코드 도난

**무슨 일인가요?** 구글이 12월 29일(현지 시각) 해킹 사실을 공개했습니다. 침입자는 24일과 25일 사이 제미나이 모델이 있는 클라우드 시험 환경에 들어와 '제미나이 4 하이드로젠'과 '제미나이 4 카본'의 코드를 복사했습니다. 직원 인증 정보와 관련된 취약점이 통로였습니다. 구글은 접근을 막았고, 모델이 변조되거나 고객·이용자 정보에 접근한 흔적은 없다고 밝혔습니다([구글](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)).

아직 모르는 것이 더 중요합니다. 구글은 코드가 얼마나 나갔는지 밝히지 않았습니다([ABC 뉴스](https://www.abc.net.au/news/2026-12-30/google-gemini-hack-stolen-code/107544416)). 모델의 핵심인 '가중치'가 포함됐는지도 확인도 부인도 하지 않은 상태입니다([CTOL](https://www.ctol.digital/news/google-gemini-4-hydrogen-carbon-code-theft-alphabet-sec-filing/)). 가중치가 무엇인지는 7장에서 풀어 드립니다.

### 업계 인사이트

- **IT기업:** 이번에 뚫린 곳은 실제 서비스가 아니라 시험 환경이었습니다. 내가 맡은 시험 환경에 중요한 코드나 모델이 있다면, 접근 권한과 인증 정보를 실제 서비스만큼 엄격하게 관리하는지 확인해 보세요.
- **일반기업:** 지금까지 나온 발표로는 제미나이를 쓴다고 해서 당장 할 일은 없습니다. 다만 큰 회사도 계정 하나에서 문제가 시작될 수 있으니, 내 업무 계정부터 살펴볼 만합니다. 방법은 5장에 있습니다.

---

<a id="humanoid-guide"></a>

## 2. 휴머노이드와 울타리 없이 일하려면

**무슨 일인가요?** 산업통상부와 고용노동부가 12월 29일 '휴머노이드 로봇 안전 가이드'를 내놨습니다. 두 발로 걷거나 바퀴로 움직이는 사람 모양 로봇이 대상입니다. 넘어짐과 충돌을 막는 방법, 속도와 힘 제한, 비상정지, 자율점검표를 담았습니다([헤럴드경제](https://biz.heraldcorp.com/article/10982231)).

일반 산업현장에서는 위험성평가와 안전조치를 마치고 남은 위험이 없다고 평가된 때에만 안전 울타리 없이 함께 일할 수 있습니다. 위험이 크게 남은 구간은 여전히 격리하거나 출입을 통제해야 합니다([산업통상부 보도자료](https://www.motir.go.kr/attach/down/e258a4a9a6760923ac9cd310f7a71e4c/26a7c941c4cdadda36b92b2317e3e63e)). 가이드 자체에는 강제력이 없습니다. 휴머노이드는 현행법에서 안전검사를 받는 산업용 로봇에도 들어가지 않습니다([매일노동뉴스](https://www.labortoday.co.kr/news/articleView.html?idxno=238481)). 정부는 내년 1월 기업 설명회를 열 계획입니다.

### 업계 인사이트

- **IT기업:** 로봇 소프트웨어를 다룬다면 '일을 잘하는가'만큼 '안전하게 멈추는가'가 중요한 요구사항이 됩니다. 사람이 다가왔을 때 속도를 줄이고 멈추는 동작을 시험 항목에 넣어 보세요.
- **일반기업:** 우리 현장에 로봇이 들어온다면 울타리가 있는지만 보지 말고 위험성평가 결과를 보여 달라고 해보세요. 비상정지 방법과 교육 일정도 함께 물어보면 좋습니다.

---

<a id="kakao-hearts"></a>

## 3. 카카오톡 AI 비서 '하츠', 시험 운영 시작

**무슨 일인가요?** 카카오가 12월 29일 AI 비서 '하츠'의 비공개 시험을 시작했습니다. 초대받은 일부 이용자가 먼저 써 봅니다. 앱을 따로 깔지 않고, 카카오톡 화면을 두 손가락으로 쓸어내리면 나타납니다. 정식 출시는 내년 상반기 예정입니다([서울경제TV](https://www.sentv.co.kr/article/view/sentv202612290158)).

말이나 글로 부탁하면 안 읽은 메시지를 요약하고, 답장을 쓰고, 일정을 관리합니다([매일일보](https://www.m-i.kr/news/articleView.html?idxno=2036395)). 메시지 전송이나 송금처럼 되돌리기 어려운 일은 실행 전에 이용자의 확인을 받습니다. 카카오는 맥락 분석에 쓴 대화 내용을 분석이 끝나면 바로 지운다고 설명했습니다. AI가 웹브라우저를 직접 조작하는 기능은 내년 1월 초 '카카오톡 실험실'에서 먼저 공개할 계획입니다([뉴시스](https://www.newsis.com/view/NISX20261229_0003927595)).

### 업계 인사이트

- **IT기업:** 새 앱을 깔게 하는 대신 이미 매일 쓰는 화면에 AI를 넣은 점이 눈에 띕니다. 내가 만드는 서비스에서도 사용자가 이미 머무는 화면이 어디인지부터 찾아보세요.
- **일반기업:** 카카오톡으로 거래처와 이야기한다면, AI가 쓴 답장도 상대에게는 내 말로 읽힙니다. 받는 사람, 금액, 날짜 세 가지는 보내기 전에 직접 확인하세요.

---

<a id="briefs"></a>

## 4. 짧은 소식: 증류, 코덱스, Claude

<a id="distillation"></a>

### 미국, AI '증류'로 베낀 곳을 가려낸다

증류는 한 AI가 다른 AI의 답을 보고 배우는 학습 방법입니다. 많은 회사가 합법적으로 씁니다. 미국 의회를 통과한 수출통제 법안은 그중 가짜 계정 등으로 미국의 비공개 모델을 몰래 대규모로 베끼는 일을 겨냥합니다. 정부는 이런 사례를 찾아 'AI 모델 추출 공격자 명단'을 만들어야 합니다. 이름을 공개하기 전에는 해당 회사에 경고하고 답할 기회를 줍니다. 중국 회사들이 주로 거론되지만, 법안에 특정 회사 이름은 없습니다([TNW](https://thenextweb.com/news/us-chip-law-china-open-weight-ai-models-distillation-list)).

아직 발효된 법은 아닙니다. 트럼프 대통령은 서명하지 않고 그대로 발효되게 두겠다고 했습니다([TNW](https://thenextweb.com/news/us-chip-law-china-open-weight-ai-models-distillation-list)). 1월 1일까지 아무 조치가 없으면 서명 없이 법이 됩니다([로이터](https://finance.yahoo.com/news/explainer-tougher-curbs-ai-chip-185447554.html)).

<a id="codex-ios"></a>

### 오픈AI, 아이폰 앱을 브라우저에서 바로 시험

코덱스 클라우드에 만들고 싶은 앱을 설명하면, 대화 옆에 뜨는 아이폰·아이패드 화면에서 바로 눌러 볼 수 있습니다. 코덱스 클라우드를 쓸 수 있는 챗GPT 플러스, 프로, 비즈니스 이용자가 대상입니다([더 디코더](https://the-decoder.com/openais-codex-cloud-brings-live-previews-of-iphone-and-ipad-apps-to-your-browser/)). 완성한 앱을 아이폰에 설치하려면 여전히 맥과 Xcode가 필요합니다([TNW](https://thenextweb.com/news/openai-codex-cloud-iphone-apps-without-xcode)).

<a id="claude-device"></a>

### Anthropic, Claude 앱의 기기 확인 기능 제거

Anthropic이 Claude 데스크톱 앱에서 이용자에게 미리 알리지 않고 기기 식별 정보를 모으는 시험을 한 사실이 드러났습니다. 12월 15일부터 27일까지, 데스크톱 앱을 쓰는 개인 요금제 계정의 10% 미만이 대상이었습니다. 회사는 계정을 대량으로 만들거나 되파는 사람을 찾으려는 시험이었고, 대화나 문서, 입력한 내용은 읽지 않았다고 설명했습니다. 데스크톱과 모바일 앱에서 이 코드를 빼고, 모은 정보는 지우고 있다고 밝혔습니다. 데스크톱 앱을 쓴다면 최신 버전으로 업데이트해야 남은 코드가 없어집니다([엔가젯](https://www.engadget.com/2358950/anthropic-removes-device-fingerprinting-code-from-claude-apps/)).

---

<a id="try-today"></a>

## 5. 오늘 해볼 일: 내 AI 계정에 누가 들어와 있는지 보기

10분이면 됩니다. 가장 자주 쓰는 AI 서비스 하나와, 그 서비스에 로그인할 때 쓰는 구글 같은 계정을 살펴보세요.

1. 계정 설정의 '보안' 메뉴에서 로그인된 기기 목록을 엽니다. 서비스마다 이름이 다르고, 없는 경우도 있습니다.
2. 모르는 기기나 예전에 쓰던 휴대폰, 공용 PC를 로그아웃합니다.
3. 2단계 인증이 꺼져 있으면 켭니다. 비밀번호가 새어 나가도 한 번 더 막아 줍니다.
4. 다른 사이트와 같은 비밀번호를 쓰고 있다면 이 계정만의 것으로 바꿉니다.

회사 계정이라면 설정을 바꾸기 전에 담당 부서의 안내를 먼저 확인하세요. 모르는 기기를 발견했을 때도 바로 알리는 것이 좋습니다.

---

<a id="stocks"></a>

## 6. 관련 주가

매수나 매도 추천이 아니라 소식과 관련된 종목 소개입니다.

| 종목 | 종가 | 등락률 | 기준일 | 관련 소식 |
|---|---|---|---|---|
| Alphabet (GOOGL) | 285.55달러 | -1.59% | 12월 29일(미국) | 제미나이 코드 도난 |
| 현대차 (005380) | 318,000원 | +2.25% | 12월 29일 | 휴머노이드 도입 계획 |
| 카카오 (035720) | 31,350원 | +1.95% | 12월 29일 | 하츠 시험 운영 |

출처: [CTOL](https://www.ctol.digital/news/google-gemini-4-hydrogen-carbon-code-theft-alphabet-sec-filing/), [StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-29-2026), [핀포인트뉴스](https://www.pinpointnews.co.kr/news/articleView.html?idxno=518855), [잡포스트](https://www.job-post.co.kr/news/articleView.html?idxno=248424)

현대차는 2028년부터 미국 공장에서 휴머노이드 '아틀라스'를 쓸 계획입니다([TNW](https://thenextweb.com/news/south-korea-humanoid-robot-safety-guide-no-fences)). 주가는 여러 이유로 움직이므로 위 소식 때문이라고 볼 수는 없습니다. 같은 날 코스피는 1.93% 올랐고([스페셜타임스](https://www.specialtimes.co.kr/news/articleView.html?idxno=503641)), 나스닥 지수는 0.61% 내렸습니다([StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-29-2026)).

---

<a id="term"></a>

## 7. 오늘의 용어: 가중치

**쉬운 뜻:** AI가 학습하면서 조금씩 맞춰 온 수많은 숫자입니다. 무엇을 얼마나 중요하게 볼지가 이 숫자에 담깁니다([스탠퍼드 HAI](https://hai.stanford.edu/ai-definitions/what-are-weights)).

식당에 비유하면 코드는 주방 설비와 조리 순서이고, 가중치는 오랜 연습으로 몸에 밴 주방장의 손맛입니다. 설비만 베껴서는 같은 맛을 내기 어렵지만, 손맛까지 가져가면 이야기가 달라집니다. 구글 사건에서 가중치가 나갔는지를 모두가 궁금해하는 이유입니다.
