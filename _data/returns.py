#!/usr/bin/env python3
"""복리 계산기(compound/index.html)의 과거 수익률 표를 새로 만든다: python3 _data/returns.py → _data/returns.json
Yahoo Finance 일별 시세를 받는다. 배당을 다시 투자한 값(수정 종가, 코스피 지수만 배당 제외)이고, 거래 통화 기준이라 환율은 빠져 있다.
Jekyll 은 _data 의 .py 를 읽지도 발행하지도 않는다."""
import json, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone, timedelta
from pathlib import Path

YEARS = [5, 10, 20]
# (묶음, 시세 기호, 이름, 덧붙이는 말). 묶음 안에서는 위에 있는 것이 먼저 보인다. 묶음의 순서는 compound/index.html 의 table() 에서 정한다
# 맨 처음은 S&P 500 으로 둔다 (compound/index.html 의 경고 문구가 첫 항목을 쓴다)
ITEMS = [
    ("index", "^SP500TR", "S&P 500", "미국 대형주 500개"),
    ("index", "QQQ", "나스닥 100", "QQQ ETF 기준"),
    ("index", "^KS11", "코스피", "배당 제외"),
    ("index", "069500.KS", "코스피 200", "KODEX 200 ETF 기준"),
    ("index", "VT", "전 세계 주식", "VT ETF 기준"),
    ("stock", "AAPL", "애플", "미국"),
    ("stock", "MSFT", "마이크로소프트", "미국"),
    ("stock", "NVDA", "엔비디아", "미국"),
    ("stock", "GOOGL", "알파벳(구글)", "미국"),
    ("stock", "AMZN", "아마존", "미국"),
    ("stock", "BRK-B", "버크셔 해서웨이", "미국"),
    ("stock", "KO", "코카콜라", "미국"),
    ("stock", "005930.KS", "삼성전자", "한국"),
    ("stock", "000660.KS", "SK하이닉스", "한국"),
    ("stock", "005380.KS", "현대차", "한국"),
    ("lever", "TQQQ", "TQQQ", "나스닥 100 하루 3배"),
    ("lever", "QLD", "QLD", "나스닥 100 하루 2배"),
    ("lever", "TECL", "TECL", "미국 기술주 하루 3배"),
    ("lever", "SOXL", "SOXL", "미국 반도체 하루 3배"),
]


def prices(symbol):
    """[(날짜, 수정 종가)] 오래된 것부터"""
    q = urllib.parse.urlencode({"period1": 0, "period2": int(time.time()), "interval": "1d", "events": "div,split"})
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(symbol)}?{q}"
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60) as r:
        d = json.load(r)["chart"]["result"][0]
    shift = d["meta"]["gmtoffset"]
    close = d["indicators"]["adjclose"][0]["adjclose"]
    return [(datetime.fromtimestamp(t + shift, timezone.utc).date(), p) for t, p in zip(d["timestamp"], close) if p]


def stats(rows, end, years):
    """years 년 전 마지막 종가부터 end 까지 [연평균 수익률 %, 최대 하락폭 %, 몇 배가 됐는지]. 상장 전이면 None"""
    start = end.replace(year=end.year - years, day=28 if (end.month, end.day) == (2, 29) else end.day)
    before = [i for i, (d, _) in enumerate(rows) if d <= start]
    if not before:
        return None
    span = rows[before[-1]:]
    peak, fall = 0, 0
    for _, p in span:
        peak = max(peak, p)
        fall = min(fall, p / peak - 1)
    times = span[-1][1] / span[0][1]
    return [round((times ** (1 / years) - 1) * 100, 1), round(fall * 100), round(times, 3)]


def main():
    symbols = [s for _, s, _, _ in ITEMS]
    with ThreadPoolExecutor(5) as pool:
        data = dict(zip(symbols, pool.map(prices, symbols)))
    # 모든 종목의 마감이 끝난 날로 맞춘다. 어제까지만 써서 장중 값이 섞이지 않게 한다
    today = datetime.now(timezone.utc).date()
    end = min(max(d for d, _ in rows if d < today) for rows in data.values())
    items = []
    for group, symbol, name, note in ITEMS:
        rows = [r for r in data[symbol] if r[0] <= end]
        items.append({"group": group, "name": name, "note": note,
                      "r": {str(y): stats(rows, end, y) for y in YEARS}})
        print(f"{symbol:10} {rows[0][0]}~{rows[-1][0]}", items[-1]["r"])
    out = Path(__file__).with_name("returns.json")
    out.write_text(json.dumps({"asof": end.isoformat(), "items": items}, ensure_ascii=False, indent=1) + "\n")
    print("기준일", end, "→", out)


if __name__ == "__main__":
    main()
