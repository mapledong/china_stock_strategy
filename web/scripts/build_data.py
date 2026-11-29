#!/usr/bin/env python3
"""Export strategy results to web/data/strategies.json for the dashboard."""

from __future__ import annotations

import csv
import json
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RESULTS = ROOT / "results"
OUT = Path(__file__).resolve().parents[1] / "data" / "strategies.json"
NAV_DIR = Path(__file__).resolve().parents[1] / "data" / "nav"
DATA_VERSION = 30
SRC = ROOT / "src"
WEB_DIR = Path(__file__).resolve().parents[1]
INDEX_HTML = WEB_DIR / "index.html"
APP_JS = WEB_DIR / "js" / "app.js"

sys.path.insert(0, str(SRC))
sys.path.insert(0, str(ROOT))

STOCK_NAMES = {
    "300124": "汇川技术",
    "600153": "建发股份",
    "600196": "复星医药",
    "300308": "中际旭创",
    "600398": "海澜之家",
    "600873": "梅花生物",
    "300014": "亿纬锂能",
    "600208": "衢州发展",
    "601985": "中国核电",
    "300570": "太辰光",
    "688248": "南网科技",
    "300666": "江丰电子",
    "600655": "豫园股份",
}

STOCK_NAMES_EN = {
    "300124": "Inovance Technology",
    "600153": "C&D Inc.",
    "600196": "Fosun Pharma",
    "300308": "Zhongji Innolight",
    "600398": "Heilan Home",
    "600873": "Meihua Bio",
    "300014": "EVE Energy",
    "600208": "Quzhou Development",
    "601985": "China Nuclear Power",
    "300570": "Everbright Technology",
    "688248": "CSG Tech",
    "300666": "Konfoong Materials",
    "600655": "Yuyuan Inc.",
    "002241": "Goertek",
    "002371": "NAURA Technology",
    "002558": "Giant Network",
    "002624": "Perfect World",
    "300274": "Sungrow Power",
    "300750": "CATL",
    "600438": "Tongwei",
    "603501": "Will Semiconductor",
    "002841": "CVTE",
    "600031": "Sany Heavy Industry",
    "601012": "LONGi Green Energy",
    "002001": "Zhejiang NHU",
}

ETF_NAMES_EN = {
    "513050": "China Internet ETF",
    "159928": "Consumer ETF",
    "510230": "Financials ETF",
    "510880": "Dividend ETF",
    "512120": "Healthcare ETF",
    "512220": "TMT ETF",
    "562910": "Advanced Manufacturing ETF",
    "HYDRO_EQ": "Hydro Equal-Weight",
}

AH_PAIR_EN = {
    "XD中远海(601919/01919)": "COSCO Shipping (601919/01919)",
    "XD国泰海(601211/02611)": "Guotai Haitong (601211/02611)",
    "XD广深铁(601333/00525)": "Guang-Shen Railway (601333/00525)",
    "XD浙商银(601916/02016)": "CZBank (601916/02016)",
    "XD紫金矿(601899/02899)": "Zijin Mining (601899/02899)",
    "万  科Ａ(000002/02202)": "Vanke A (000002/02202)",
    "三一重工(600031/06031)": "Sany Heavy Industry (600031/06031)",
    "上海医药(601607/02607)": "Shanghai Pharma (601607/02607)",
    "中信证券(600030/06030)": "CITIC Securities (600030/06030)",
    "中创智领(601717/00564)": "Zhongchuang Zhiling (601717/00564)",
    "中国中免(601888/01880)": "China Tourism Duty Free (601888/01880)",
    "中国中铁(601390/00390)": "China Railway Group (601390/00390)",
    "中国太保(601601/02601)": "CPIC (601601/02601)",
    "中国平安(601318/02318)": "Ping An Insurance (601318/02318)",
    "中国石化(600028/00386)": "Sinopec (600028/00386)",
    "中国神华(601088/01088)": "China Shenhua (601088/01088)",
    "中国铁建(601186/01186)": "CRCC (601186/01186)",
    "中国银行(601988/03988)": "Bank of China (601988/03988)",
    "中联重科(000157/01157)": "Zoomlion (000157/01157)",
    "中集集团(000039/02039)": "CIMC (000039/02039)",
    "交通银行(601328/03328)": "Bank of Communications (601328/03328)",
    "亿华通-U(688339/02402)": "SinoHytec (688339/02402)",
    "兆易创新(603986/03986)": "GigaDevice (603986/03986)",
    "先导智能(300450/00470)": "Lead Intelligent (300450/00470)",
    "光大银行(601818/06818)": "Everbright Bank (601818/06818)",
    "农业银行(601288/01288)": "ABC (601288/01288)",
    "华泰证券(601688/06886)": "Huatai Securities (601688/06886)",
    "国恩股份(002768/02768)": "Guoen Co. (002768/02768)",
    "复星医药(600196/02196)": "Fosun Pharma (600196/02196)",
    "宁德时代(300750/03750)": "CATL (300750/03750)",
    "宁沪高速(600377/00177)": "Ninghu Expressway (600377/00177)",
    "山东墨龙(002490/00568)": "Shandong Molong (002490/00568)",
    "工商银行(601398/01398)": "ICBC (601398/01398)",
    "广发证券(000776/01776)": "GF Securities (000776/01776)",
    "康龙化成(300759/03759)": "Pharmaron (300759/03759)",
    "建设银行(601939/00939)": "CCB (601939/00939)",
    "恒瑞医药(600276/01276)": "Hengrui Medicine (600276/01276)",
    "招商银行(600036/03968)": "China Merchants Bank (600036/03968)",
    "比亚迪(002594/01211)": "BYD (002594/01211)",
    "民生银行(600016/01988)": "CMBC (600016/01988)",
    "泰格医药(300347/03347)": "Tigermed (300347/03347)",
    "洛阳钼业(603993/03993)": "CMOC (603993/03993)",
    "海信家电(000921/00921)": "Hisense Home Appliances (000921/00921)",
    "海尔智家(600690/06690)": "Haier Smart Home (600690/06690)",
    "海螺水泥(600585/00914)": "Conch Cement (600585/00914)",
    "深高速(600548/00548)": "Shenzhen Expressway (600548/00548)",
    "潍柴动力(000338/02338)": "Weichai Power (000338/02338)",
    "澜起科技(688008/06809)": "Montage Technology (688008/06809)",
    "百济神州(688235/06160)": "BeiGene (688235/06160)",
    "福耀玻璃(600660/03606)": "Fuyao Glass (600660/03606)",
    "美的集团(000333/00300)": "Midea Group (000333/00300)",
    "胜宏科技(300476/02476)": "Shengyi Technology (300476/02476)",
    "荣昌生物(688331/09995)": "RemeGen (688331/09995)",
    "药明康德(603259/02359)": "WuXi AppTec (603259/02359)",
    "赣锋锂业(002460/01772)": "Ganfeng Lithium (002460/01772)",
    "赤峰黄金(600988/06693)": "Chifeng Gold (600988/06693)",
    "邮储银行(601658/01658)": "PSBC (601658/01658)",
    "金风科技(002202/02208)": "Goldwind (002202/02208)",
    "青岛啤酒(600600/00168)": "Tsingtao Brewery (600600/00168)",
    "青岛银行(002948/03866)": "Bank of Qingdao (002948/03866)",
    "鞍钢股份(000898/00347)": "Ansteel (000898/00347)",
    "顺丰控股(002352/06936)": "SF Holding (002352/06936)",
    "马钢股份(600808/00323)": "Magang Steel (600808/00323)",
}

PAIR_NAMES_EN = {
    "512890": "CSI Div LowVol ETF",
    "159915": "ChiNext ETF",
    "510880": "Dividend ETF",
}

ETF_STRATEGY = "6M skip 1M"
ETF_NAV_START = "2017-09-01"
AH_TOP_PCT = 0.10
DIVIDEND_CHINEXT_DIR = RESULTS / "dividend_chinext_momentum"
DIVIDEND_CHINEXT_STRATEGY = (
    "12M+Abs+6M fastExit + hysteresis 3% + Margin/M2 P80 veto (DivLowVol/ChiNext)"
)
PAIR_NAMES = {"512890": "红利低波ETF", "159915": "创业板ETF", "510880": "红利ETF"}
SLOT_STRATEGY = "daily_7x14_hold12_inc_ma60"
DAILY_EQUITY_FILE = RESULTS / "equity_incentive_daily_canonical_equity.csv"
DAILY_HOLDINGS_FILE = RESULTS / "equity_incentive_daily_canonical_holdings.csv"
DAILY_TRADES_FILE = RESULTS / "equity_incentive_daily_canonical_trades.csv"
DAILY_SIGNALS_FILE = RESULTS / "equity_incentive_daily_canonical_signals.csv"
DAILY_RECOMMENDATION_FILE = RESULTS / "equity_incentive_daily_canonical_recommendation.json"
DAILY_PRICE_DIR = ROOT / "data" / "raw" / "equity_incentive_events"
DAILY_PRICE_FALLBACK_DIR = ROOT / "data" / "raw" / "equity_incentive_optimized"
NAV_PLOT_START = "2017-09-01"
TUSHARE_EVENTS_FILE = ROOT / "data" / "raw" / "equity_incentive_tushare" / "tushare_equity_incentive_events.csv"
EQUITY_COST_BPS = 20.0
EQUITY_NEGATIVE_TERMS = (
    "解锁",
    "解除限售",
    "回购注销",
    "注销",
    "终止",
    "停止",
    "考核",
    "进展",
    "完成情况",
    "解除",
    "行权",
    "归属",
    "名单",
    "核查意见",
    "提示性公告",
)
INDEX_UNIVERSE_FILE = ROOT / "data" / "raw" / "equity_incentive_optimized" / "index_universe_hs300_zz500.csv"


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def daily_nav_rows(frame, strategy_col: str, bench_col: str) -> list[dict]:
    out = []
    for dt, row in frame.iterrows():
        out.append(
            {
                "date": dt.date().isoformat() if hasattr(dt, "date") else str(dt)[:10],
                strategy_col: float(row[strategy_col]),
                bench_col: float(row[bench_col]),
            }
        )
    return out


def _first_on_or_after(index, start: str):
    import pandas as pd

    start_ts = pd.Timestamp(start)
    eligible = index[index >= start_ts]
    if eligible.empty:
        raise ValueError(f"No dates on or after {start}")
    return eligible[0]


def _completed_month_end_signals(rebalance_dates, as_of):
    """Month-end signal dates that are fully complete (exclude incomplete current month)."""
    import pandas as pd

    as_of = pd.Timestamp(as_of)
    dates = pd.DatetimeIndex(rebalance_dates[rebalance_dates <= as_of])
    calendar_me = as_of + pd.offsets.MonthEnd(0)
    if as_of.normalize() < calendar_me.normalize():
        dates = dates[dates.to_period("M") < as_of.to_period("M")]
    return dates


def _last_executed_rebalance_date(prices_index, completed_signals, as_of):
    """Last next-session execution date for completed month-end signals."""
    import pandas as pd

    from qtlight.etf_momentum_rotation import _execution_date_after_signal

    as_of = pd.Timestamp(as_of)
    last_exec = None
    for signal_date in completed_signals:
        exec_date = _execution_date_after_signal(prices_index, signal_date)
        if exec_date is not None and exec_date <= as_of:
            last_exec = exec_date
    return last_exec


def _attach_symbol_names(items: list[dict], name_map: dict[str, str], en_map: dict[str, str]) -> list[dict]:
    for item in items:
        symbol = item.get("symbol")
        if symbol and symbol not in item.get("name", ""):
            item.setdefault("name", name_map.get(symbol, symbol))
        if symbol:
            item["name_en"] = en_map.get(symbol, item.get("name", symbol))
    return items


def _attach_pair_names(items: list[dict]) -> list[dict]:
    for item in items:
        pair = item.get("pair", "")
        item["pair_en"] = AH_PAIR_EN.get(pair, pair)
    return items


def _write_nav_bundle(strategy_key: str, strategy: dict) -> dict:
    import math

    nav = strategy.pop("nav")
    NAV_DIR.mkdir(parents=True, exist_ok=True)

    def _clean_nav(obj):
        if isinstance(obj, dict):
            return {k: _clean_nav(v) for k, v in obj.items()}
        if isinstance(obj, list):
            return [_clean_nav(v) for v in obj]
        if isinstance(obj, float) and (math.isnan(obj) or math.isinf(obj)):
            return None
        return obj

    nav_path = NAV_DIR / f"{strategy_key}.json"
    nav_path.write_text(json.dumps(_clean_nav(nav), ensure_ascii=False), encoding="utf-8")
    strategy["nav_src"] = f"nav/{strategy_key}.json"
    strategy["nav_points"] = len(nav)
    return strategy


def latest_holdings_by_date(rows: list[dict], date_key: str, group_keys: list[str]) -> tuple[str, list[dict]]:
    if not rows:
        return "", []
    latest_date = max(r[date_key] for r in rows)
    holdings = []
    for row in rows:
        if row[date_key] != latest_date:
            continue
        item = {k: row[k] for k in group_keys if k in row}
        if "weight" in item:
            item["weight"] = float(item["weight"])
        if "ah_premium" in item:
            item["ah_premium"] = float(item["ah_premium"])
        holdings.append(item)
    holdings.sort(key=lambda x: x.get("weight", 0), reverse=True)
    return latest_date, holdings


def _holding_keys(holdings: list[dict], key: str) -> set[str]:
    return {h[key] for h in holdings}


def _compare_holdings(current: list[dict], projected: list[dict], key: str) -> dict:
    current_keys = _holding_keys(current, key)
    projected_keys = _holding_keys(projected, key)
    return {
        "entries": [h for h in projected if h[key] not in current_keys],
        "exits": [h for h in current if h[key] not in projected_keys],
        "unchanged": projected_keys == current_keys and len(projected_keys) > 0,
    }


def _select_etf_at_date(prices, score, spec, date, prev_holdings: list[str], top_n: int) -> list[str]:
    from qtlight.etf_momentum_rotation import _select_with_hysteresis

    month_score = score.loc[date].dropna()
    if month_score.empty:
        return []

    eligible = month_score.index
    if spec.positive_momentum_filter:
        eligible = month_score[month_score > 0].index
    if spec.ma_filter is not None:
        moving_average = prices.rolling(spec.ma_filter).mean().loc[date]
        eligible = eligible.intersection(moving_average[moving_average < prices.loc[date]].index)

    if spec.min_switch_gap is not None:
        return _select_with_hysteresis(month_score, eligible, prev_holdings, top_n, spec.min_switch_gap)

    return list(month_score.loc[eligible].sort_values(ascending=False).head(top_n).index)


def compute_etf_state() -> dict:
    import pandas as pd

    from qtlight.etf_momentum_rotation import (
        ETF_NAMES,
        TOP_N,
        SPECS,
        _metrics,
        _month_end_selections,
        _monthly_rebalance_dates,
        _score,
        _simulate_drift_with_conditional_rebalance,
        get_hs300_index,
        load_prices,
        run_rotation,
    )

    spec = next(s for s in SPECS if s.name == ETF_STRATEGY)
    prices, _, _ = load_prices("tushare")
    returns = prices.pct_change(fill_method=None)
    score = _score(prices, returns, spec, volumes=None)
    rebalance_dates = _monthly_rebalance_dates(prices.index)
    top_n = spec.top_n if spec.top_n is not None else TOP_N
    selections = _month_end_selections(prices, score, spec, rebalance_dates, top_n)

    _, _, weight_history, _ = _simulate_drift_with_conditional_rebalance(
        prices, returns, selections, rebalance_dates, top_n, spec
    )
    equity, _, diagnostics = run_rotation(prices, spec)

    latest_date = weight_history.index.max()
    drift_row = weight_history.loc[latest_date]
    drift_holdings = []
    for symbol, weight in drift_row.items():
        if float(weight) < 1e-4:
            continue
        drift_holdings.append(
            {
                "symbol": symbol,
                "name": ETF_NAMES.get(symbol, symbol),
                "weight": float(weight),
            }
        )
    drift_holdings.sort(key=lambda x: x["weight"], reverse=True)

    completed_signals = _completed_month_end_signals(rebalance_dates, latest_date)
    last_signal_date = completed_signals.max() if len(completed_signals) else latest_date
    last_exec_date = _last_executed_rebalance_date(prices.index, completed_signals, latest_date)
    latest_rebalance = last_exec_date if last_exec_date is not None else last_signal_date
    prev_selected = selections.get(last_signal_date, []) if len(completed_signals) else []

    projected_symbols = _select_etf_at_date(
        prices, score, spec, latest_date, prev_selected, top_n
    )
    per_name = 1.0 / top_n if projected_symbols else 0.0
    projected_holdings = [
        {
            "symbol": symbol,
            "name": ETF_NAMES.get(symbol, symbol),
            "weight": per_name,
        }
        for symbol in projected_symbols
    ]

    cash_weight = max(0.0, 1.0 - sum(h["weight"] for h in drift_holdings))
    comparison = _compare_holdings(drift_holdings, projected_holdings, "symbol")

    diag = diagnostics.copy()
    strategy_returns = diag["strategy_return"]
    start_dt = _first_on_or_after(equity.index, ETF_NAV_START)
    window = equity.index >= start_dt

    strategy_nav = (equity / equity.loc[start_dt]).loc[window]
    hs300_close = get_hs300_index().reindex(equity.index).ffill()
    hs300_nav = (hs300_close / hs300_close.loc[start_dt]).loc[window]
    hs300_returns = hs300_close.pct_change(fill_method=None).fillna(0.0)

    daily = pd.DataFrame({"strategy_nav": strategy_nav, "hs300_nav": hs300_nav})
    nav_rows = daily_nav_rows(daily, "strategy_nav", "hs300_nav")

    metrics = _metrics(
        strategy_nav,
        strategy_returns.loc[window],
        diag["turnover"].loc[window],
        diag["exposure"].loc[window],
    )
    benchmark_metrics = _metrics(
        hs300_nav,
        hs300_returns.loc[window],
        pd.Series(0.0, index=hs300_nav.index),
        pd.Series(1.0, index=hs300_nav.index),
    )

    summary = json.loads((RESULTS / "etf_momentum_summary.json").read_text())

    _enrich_etf_holdings(drift_holdings)
    _enrich_etf_holdings(projected_holdings)
    _enrich_etf_holdings(comparison["entries"])
    _enrich_etf_holdings(comparison["exits"])

    return {
        "id": "etf",
        "featured_variant": ETF_STRATEGY,
        "execution_note": summary.get("execution_note", ""),
        "latest_rebalance": latest_rebalance.date().isoformat(),
        "holdings_as_of": latest_date.date().isoformat(),
        "holdings": drift_holdings,
        "cash_weight": cash_weight,
        "projected_month_end": {
            "signal_date": latest_date.date().isoformat(),
            "month": latest_date.strftime("%Y-%m"),
            "holdings": projected_holdings,
            "entries": comparison["entries"],
            "exits": comparison["exits"],
            "unchanged": comparison["unchanged"],
        },
        "metrics": {
            "cagr": metrics["cagr"],
            "sharpe": metrics["sharpe"],
            "max_drawdown": metrics["max_drawdown"],
            "final_nav": metrics["final_nav"],
            "turnover_per_year": metrics["turnover_per_year"],
        },
        "benchmark_metrics": {
            "cagr": benchmark_metrics["cagr"],
            "sharpe": benchmark_metrics["sharpe"],
            "max_drawdown": benchmark_metrics["max_drawdown"],
            "final_nav": benchmark_metrics["final_nav"],
        },
        "nav": nav_rows,
        "nav_start": start_dt.date().isoformat(),
        "cost_bps": summary["transaction_cost_bps"],
        "backtest_start": ETF_NAV_START,
        "backtest_end": latest_date.date().isoformat(),
        "universe": summary["universe"],
    }


def compute_ah_projection(current: list[dict], latest_date: str) -> dict:
    import math

    import pandas as pd

    premium = pd.read_csv(RESULTS / "ah_tushare_monthly_premium.csv")
    premium = premium.rename(columns={"Date": "date"})
    premium["date"] = pd.to_datetime(premium["date"])
    premium = premium.sort_values("date")
    signal_row = premium.iloc[-1]
    signal_date = signal_row["date"].date().isoformat()

    pairs = []
    for col in premium.columns:
        if col == "date":
            continue
        val = signal_row[col]
        if pd.isna(val):
            continue
        pairs.append((col, float(val)))
    pairs.sort(key=lambda x: x[1])
    top_n = max(1, math.ceil(len(pairs) * AH_TOP_PCT))
    top = pairs[:top_n]
    target_weight = 1.0 / len(top) if top else 0.0
    projected = [
        {
            "pair": pair,
            "weight": target_weight,
            "ah_premium": prem,
        }
        for pair, prem in top
    ]
    comparison = _compare_holdings(current, projected, "pair")
    _attach_pair_names(projected)
    _attach_pair_names(comparison["entries"])
    _attach_pair_names(comparison["exits"])
    return {
        "signal_date": signal_date,
        "holdings": projected,
        "entries": comparison["entries"],
        "exits": comparison["exits"],
        "unchanged": comparison["unchanged"],
    }


def build_ah() -> dict:
    import pandas as pd

    metrics = read_csv(RESULTS / "ah_tushare_metrics.csv")[0]
    holdings_rows = read_csv(RESULTS / "ah_tushare_holdings.csv")
    latest_date, holdings = latest_holdings_by_date(holdings_rows, "date", ["pair", "weight", "ah_premium"])
    nav_df = pd.read_csv(RESULTS / "ah_tushare_equity.csv", parse_dates=["date"]).set_index("date")
    strategy_col = "AH_low_premium_top10pct_tushare"
    bench_col = "CSI300_ETF_proxy"
    start_dt = nav_df.index[0]
    nav_df = nav_df.assign(
        **{
            strategy_col: nav_df[strategy_col] / nav_df[strategy_col].iloc[0],
            bench_col: nav_df[bench_col] / nav_df[bench_col].iloc[0],
        }
    )

    current = _attach_pair_names(
        [
            {
                "pair": h["pair"],
                "weight": h["weight"],
                "ah_premium": h["ah_premium"],
            }
            for h in holdings
        ]
    )

    # Holdings may still carry calendar ME labels from older exports; clip to NAV.
    nav_end = nav_df.index.max().date().isoformat()
    holdings_as_of = min(str(latest_date), nav_end)

    # Last completed month-end signal (exclude incomplete current month), then
    # approximate execution as the next NAV session after that signal.
    import pandas as pd

    holding_dates = sorted({str(r["date"]) for r in holdings_rows})
    as_of_ts = pd.Timestamp(nav_end)
    completed = [
        d
        for d in holding_dates
        if pd.Timestamp(d) <= as_of_ts
        and (
            pd.Timestamp(d).to_period("M") < as_of_ts.to_period("M")
            or as_of_ts.normalize() >= (as_of_ts + pd.offsets.MonthEnd(0)).normalize()
        )
    ]
    last_signal = completed[-1] if completed else holdings_as_of
    future_nav = nav_df.index[nav_df.index > pd.Timestamp(last_signal)]
    latest_rebalance = (
        future_nav[0].date().isoformat() if len(future_nav) else last_signal
    )

    projection = compute_ah_projection(current, holdings_as_of)
    # Provisional projection should cite data-as-of, not a future ME label.
    if projection.get("signal_date") and str(projection["signal_date"]) > holdings_as_of:
        projection["signal_date"] = holdings_as_of
    projection["month"] = pd.Timestamp(holdings_as_of).strftime("%Y-%m")

    return {
        "id": "ah",
        "latest_rebalance": latest_rebalance,
        "holdings_as_of": holdings_as_of,
        "holdings": current,
        "projected_month_end": projection,
        "metrics": {
            "cagr": float(metrics["cagr"]),
            "sharpe": float(metrics["sharpe"]),
            "max_drawdown": float(metrics["max_drawdown"]),
            "final_equity": float(metrics["final_equity"]),
            "turnover_per_year": float(metrics["turnover_per_year"]),
            "average_names": float(metrics["average_names"]),
        },
        "benchmark_metrics": {
            "cagr": float(metrics["benchmark_cagr"]),
            "sharpe": float(metrics["benchmark_sharpe"]),
            "max_drawdown": float(metrics["benchmark_max_drawdown"]),
        },
        "nav": daily_nav_rows(nav_df[[strategy_col, bench_col]], strategy_col, bench_col),
        "nav_start": start_dt.date().isoformat(),
        "cost_bps": float(metrics["trade_cost_bps"]),
        "universe_pairs": int(float(metrics["current_ah_pairs"])),
    }


def compute_dividend_chinext_state() -> dict:
    import pandas as pd

    from qtlight.dividend_chinext_strategy import (
        PAIR_NAMES as STRATEGY_PAIR_NAMES,
        PAIR_NAMES_EN as STRATEGY_PAIR_NAMES_EN,
        STRATEGY_NAME,
        expanding_ratio_pctl_threshold,
        export_canonical_outputs,
        load_margin_m2_ratio,
        load_pair_prices,
        run_featured_strategy,
        select_at_date,
    )
    from qtlight.etf_momentum_rotation import (
        _metrics,
        _monthly_rebalance_dates,
    )

    # Refresh canonical result files used by the dashboard / composite sleeve.
    summary = export_canonical_outputs(refresh_prices=False)
    prices = load_pair_prices(refresh=False)
    equity, holdings, diagnostics = run_featured_strategy(prices)
    weight_history = diagnostics.attrs["weight_history"]

    latest_date = weight_history.index.max()
    drift_row = weight_history.loc[latest_date]
    drift_holdings = []
    for symbol, weight in drift_row.items():
        if float(weight) < 1e-4:
            continue
        drift_holdings.append(
            {
                "symbol": symbol,
                "name": STRATEGY_PAIR_NAMES.get(symbol, PAIR_NAMES.get(symbol, symbol)),
                "weight": float(weight),
            }
        )

    rebalance_dates = _monthly_rebalance_dates(prices.index)
    completed_signals = _completed_month_end_signals(rebalance_dates, latest_date)
    last_signal_date = completed_signals.max() if len(completed_signals) else latest_date
    last_exec_date = _last_executed_rebalance_date(prices.index, completed_signals, latest_date)
    latest_rebalance = last_exec_date if last_exec_date is not None else last_signal_date

    # Provisional month-end ranking from latest available day (not treated as completed).
    prev_symbol = None
    if drift_holdings:
        prev_symbol = str(drift_holdings[0]["symbol"])
    elif not holdings.empty:
        last_row = holdings.sort_values("date").iloc[-1]
        prev_symbol = str(last_row["symbol"])
    ratio_raw = load_margin_m2_ratio()
    ratio_pct = ratio_raw.reindex(prices.index).ffill()
    ratio_thr = expanding_ratio_pctl_threshold(ratio_pct)
    projected_symbols, _ = select_at_date(
        prices,
        latest_date,
        prev=prev_symbol,
        ratio_pct=ratio_pct,
        ratio_thr=ratio_thr,
        apply_ratio_veto=True,
    )
    projected_holdings = [
        {
            "symbol": symbol,
            "name": STRATEGY_PAIR_NAMES.get(symbol, PAIR_NAMES.get(symbol, symbol)),
            "weight": 1.0,
        }
        for symbol in projected_symbols
    ]
    comparison = _compare_holdings(drift_holdings, projected_holdings, "symbol")

    nav_start = summary["pair_best_metrics"]["start_date"]
    start_dt = _first_on_or_after(equity.index, nav_start)
    window = equity.index >= start_dt
    strategy_nav = (equity / equity.loc[start_dt]).loc[window]

    saved_nav = pd.read_csv(
        DIVIDEND_CHINEXT_DIR / "pair_best_strategy_daily_nav.csv",
        index_col=0,
        parse_dates=True,
    ).sort_index()
    hs300_nav = saved_nav["hs300_nav"].reindex(strategy_nav.index).ffill()
    if hs300_nav.isna().all() or float(hs300_nav.loc[start_dt]) == 0:
        hs300_nav = strategy_nav * 0 + 1.0
    else:
        hs300_nav = hs300_nav / hs300_nav.loc[start_dt]
    hs300_returns = hs300_nav.pct_change(fill_method=None).fillna(0.0)

    daily = pd.DataFrame({"strategy_nav": strategy_nav, "hs300_nav": hs300_nav})
    nav_rows = daily_nav_rows(daily, "strategy_nav", "hs300_nav")

    metrics = _metrics(
        strategy_nav,
        diagnostics["strategy_return"].loc[window],
        diagnostics["turnover"].loc[window],
        diagnostics["exposure"].loc[window],
    )
    benchmark_metrics = _metrics(
        hs300_nav,
        hs300_returns,
        pd.Series(0.0, index=hs300_nav.index),
        pd.Series(1.0, index=hs300_nav.index),
    )

    holding_stats = read_csv(DIVIDEND_CHINEXT_DIR / "pair_best_strategy_holding_distribution.csv")
    names = {**PAIR_NAMES, **STRATEGY_PAIR_NAMES}
    names_en = {**PAIR_NAMES_EN, **STRATEGY_PAIR_NAMES_EN}

    _attach_symbol_names(drift_holdings, names, names_en)
    _attach_symbol_names(projected_holdings, names, names_en)
    _attach_symbol_names(comparison["entries"], names, names_en)
    _attach_symbol_names(comparison["exits"], names, names_en)

    margin_m2 = _build_margin_m2_public_state(ratio_raw)

    return {
        "id": "dividend",
        "featured_variant": STRATEGY_NAME,
        "execution_note": summary.get("execution", ""),
        "latest_rebalance": latest_rebalance.date().isoformat(),
        "holdings_as_of": latest_date.date().isoformat(),
        "holdings": drift_holdings,
        "projected_month_end": {
            "signal_date": latest_date.date().isoformat(),
            "month": latest_date.strftime("%Y-%m"),
            "holdings": projected_holdings,
            "entries": comparison["entries"],
            "exits": comparison["exits"],
            "unchanged": comparison["unchanged"],
        },
        "metrics": {
            "cagr": metrics["cagr"],
            "sharpe": metrics["sharpe"],
            "max_drawdown": metrics["max_drawdown"],
            "final_nav": metrics["final_nav"],
            "turnover_per_year": metrics["turnover_per_year"],
        },
        "benchmark_metrics": {
            "cagr": benchmark_metrics["cagr"],
            "sharpe": benchmark_metrics["sharpe"],
            "max_drawdown": benchmark_metrics["max_drawdown"],
            "final_nav": benchmark_metrics["final_nav"],
        },
        "nav": nav_rows,
        "nav_start": start_dt.date().isoformat(),
        "cost_bps": 30.0,
        "backtest_start": nav_start,
        "backtest_end": latest_date.date().isoformat(),
        "universe": summary.get("pair_universe", STRATEGY_PAIR_NAMES),
        "holding_stats": [
            {
                "symbol": row["symbol"],
                "name": row["name"],
                "name_en": names_en.get(row["symbol"], row["name"]),
                "pct_months": float(row["pct_months"]),
            }
            for row in holding_stats
        ],
        "margin_m2": margin_m2,
    }


def _build_margin_m2_public_state(ratio_pct) -> dict:
    """Publish current A-share Margin/M2 level and 2015+ historical percentiles."""
    import pandas as pd

    from qtlight.dividend_chinext_strategy import RATIO_HISTORY_START, ratio_p80_threshold

    series = ratio_pct.dropna().sort_index()
    if series.empty:
        return {}
    hist = series.loc[series.index >= pd.Timestamp(RATIO_HISTORY_START)]
    if hist.empty:
        hist = series
    latest_date = hist.index.max()
    latest = float(hist.loc[latest_date])
    if isinstance(hist.loc[latest_date], pd.Series):
        latest = float(hist.loc[latest_date].iloc[-1])
    percentiles = {
        "p10": float(hist.quantile(0.10)),
        "p20": float(hist.quantile(0.20)),
        "p50": float(hist.quantile(0.50)),
        "p80": float(ratio_p80_threshold(series)),
        "p90": float(hist.quantile(0.90)),
    }
    rank = float((hist <= latest).mean())
    monthly = hist.resample("ME").last().dropna()
    history = [
        {"date": dt.date().isoformat(), "ratio_pct": float(val)}
        for dt, val in monthly.items()
    ]
    return {
        "as_of": latest_date.date().isoformat(),
        "ratio_pct": latest,
        "percentile_rank": rank,
        "percentiles": percentiles,
        "p80_threshold": percentiles["p80"],
        "veto_active": latest >= percentiles["p80"],
        "sample_start": hist.index.min().date().isoformat(),
        "history": history,
        "note_zh": "A股两融余额/M2（%）；分位基于2015年以来样本；≥P80时策略禁止持有创业板。",
        "note_en": "A-share Margin/M2 (%); percentiles use the 2015+ sample; >=P80 forbids ChiNext in the rotation.",
    }


def _enrich_etf_holdings(items: list[dict]) -> list[dict]:
    for item in items:
        item["name_en"] = ETF_NAMES_EN.get(item["symbol"], item.get("name", item["symbol"]))
    return items


def load_symbol_name_maps() -> tuple[dict[str, str], dict[str, str]]:
    zh = dict(STOCK_NAMES)
    en = dict(STOCK_NAMES_EN)
    if TUSHARE_EVENTS_FILE.exists():
        for row in read_csv(TUSHARE_EVENTS_FILE):
            symbol = str(row.get("symbol", "")).zfill(6)
            if not symbol or symbol == "000000":
                continue
            name = row.get("name") or symbol
            if symbol not in zh:
                zh[symbol] = name
            if symbol not in en:
                en[symbol] = name
    return zh, en


def compute_slot_equity_nav() -> tuple[list[dict], str]:
    import pandas as pd

    equity_df = pd.read_csv(DAILY_EQUITY_FILE, parse_dates=["date"])
    equity_df = equity_df.set_index("date").sort_index()
    start_dt = _first_on_or_after(equity_df.index, NAV_PLOT_START)
    window = equity_df.loc[start_dt:]

    strategy_col = SLOT_STRATEGY if SLOT_STRATEGY in window.columns else window.columns[0]
    bench_col = "沪深300" if "沪深300" in window.columns else "hs300"

    daily = pd.DataFrame(
        {
            "strategy_nav": window[strategy_col] / float(window[strategy_col].iloc[0]),
            "hs300_nav": window[bench_col] / float(window[bench_col].iloc[0]),
        }
    )
    nav_start = start_dt.date().isoformat()
    return daily_nav_rows(daily, "strategy_nav", "hs300_nav"), nav_start


def _load_symbol_daily_close(symbol: str) -> "pd.Series":
    import pandas as pd

    for directory in (DAILY_PRICE_DIR, DAILY_PRICE_FALLBACK_DIR):
        path = directory / f"stock_{symbol}_daily_qfq.csv"
        if not path.exists():
            continue
        frame = pd.read_csv(path, parse_dates=["日期"])
        if frame.empty:
            continue
        return frame.sort_values("日期").drop_duplicates("日期").set_index("日期")["收盘"].astype(float)
    raise FileNotFoundError(f"Missing daily qfq prices for {symbol}")


def compute_drifted_slot_weights(open_positions: list[dict], as_of: "pd.Timestamp") -> dict[str, float]:
    """Mark-to-market slot weights, normalized to book gross while preserving relative drift."""
    import pandas as pd

    close_cache: dict[str, pd.Series] = {}
    raw_values: dict[str, float] = {}
    as_of = pd.Timestamp(as_of)
    book_gross = float(sum(float(pos["weight"]) for pos in open_positions))

    for pos in open_positions:
        symbol = str(pos["symbol"]).zfill(6)
        entry_date = pd.Timestamp(pos["entry_date"])
        entry_weight = float(pos["weight"])
        if symbol not in close_cache:
            close_cache[symbol] = _load_symbol_daily_close(symbol)
        window = close_cache[symbol].loc[entry_date:as_of]
        if window.empty:
            raw_values[symbol] = entry_weight
            continue
        entry_px = float(window.iloc[0])
        mark_px = float(window.iloc[-1])
        if entry_px <= 0:
            raw_values[symbol] = entry_weight
        else:
            raw_values[symbol] = entry_weight * (mark_px / entry_px)

    total_raw = sum(raw_values.values())
    if total_raw <= 0 or book_gross <= 0:
        return raw_values
    scale = book_gross / total_raw
    return {symbol: value * scale for symbol, value in raw_values.items()}


def load_slot_holdings(recommendation: dict | None = None) -> tuple[str, list[dict], dict]:
    import pandas as pd

    recommendation = recommendation or json.loads(DAILY_RECOMMENDATION_FILE.read_text())
    zh, en = load_symbol_name_maps()
    as_of = pd.Timestamp(recommendation.get("as_of") or recommendation["full_sample_metrics"]["end_date"])
    open_positions = recommendation.get("open_positions") or []

    if open_positions:
        drifted = compute_drifted_slot_weights(open_positions, as_of)
        holdings = [
            {
                "symbol": symbol,
                "name": zh.get(symbol, symbol),
                "name_en": en.get(symbol, zh.get(symbol, symbol)),
                "weight": float(weight),
                "entry_weight": float(next(
                    pos["weight"] for pos in open_positions if str(pos["symbol"]).zfill(6) == symbol
                )),
            }
            for symbol, weight in drifted.items()
        ]
        holdings.sort(key=lambda item: item["weight"], reverse=True)
        gross_weight = float(sum(item["weight"] for item in holdings))
        return as_of.date().isoformat(), holdings, {
            "positions": len(holdings),
            "gross_weight": gross_weight,
            "book_gross_weight": float(sum(float(pos["weight"]) for pos in open_positions)),
        }

    holdings_df = pd.read_csv(DAILY_HOLDINGS_FILE)
    row = holdings_df.iloc[-1]
    latest_date = str(row["date"])[:10]
    raw_symbols = row.get("symbols")
    symbols = (
        [symbol.strip() for symbol in str(raw_symbols).split(",") if symbol.strip()]
        if pd.notna(raw_symbols) and str(raw_symbols).strip()
        else []
    )
    positions = int(row["positions"])
    gross_weight = float(row["gross_weight"])
    slot_weight = gross_weight / positions if positions > 0 else 0.07
    holdings = [
        {
            "symbol": symbol,
            "name": zh.get(symbol, symbol),
            "name_en": en.get(symbol, zh.get(symbol, symbol)),
            "weight": slot_weight,
        }
        for symbol in symbols
    ]
    return latest_date, holdings, {"positions": positions, "gross_weight": gross_weight}


def _mark_strict_core_events(events):
    from qtlight.equity_incentive_optimized_backtest import mark_core_events

    out = events.copy()
    if "title_clean" not in out.columns:
        out["title_clean"] = out["title"]
    return mark_core_events(out)


def _load_hs300_csi500_symbols() -> set[str]:
    rows = read_csv(INDEX_UNIVERSE_FILE)
    return {str(row["symbol"]).zfill(6) for row in rows if row.get("symbol")}


def load_recent_core_events(current_symbols: set[str]) -> tuple[str, list[dict]]:
    import pandas as pd

    events = pd.read_csv(TUSHARE_EVENTS_FILE)
    events = _mark_strict_core_events(events)
    core = events[events["is_core_event"]].copy()
    core["announcement_time"] = pd.to_datetime(core["announcement_time"], errors="coerce")
    core = core.dropna(subset=["announcement_time"])
    core["symbol"] = core["symbol"].astype(str).str.zfill(6)
    core["event_month"] = core["announcement_time"].dt.to_period("M").dt.to_timestamp("M")
    core = core.sort_values(["announcement_time", "symbol"])
    core = core.groupby(["symbol", "event_month"], as_index=False).head(1)
    core = core[core["symbol"].isin(_load_hs300_csi500_symbols())]
    pending = core[~core["symbol"].isin(current_symbols)].copy()
    if pending.empty:
        return "", []

    watchlist_month = pending["event_month"].max().date().isoformat()
    recent = pending[pending["event_month"] >= pending["event_month"].max() - pd.DateOffset(months=2)]
    recent = recent.sort_values("announcement_time", ascending=False).head(20)

    zh, en = load_symbol_name_maps()
    watchlist = []
    for _, row in recent.iterrows():
        symbol = str(row["symbol"]).zfill(6)
        watchlist.append(
            {
                "symbol": symbol,
                "name": row.get("name") or zh.get(symbol, symbol),
                "name_en": en.get(symbol, row.get("name", symbol)),
                "announcement_time": pd.Timestamp(row["announcement_time"]).date().isoformat(),
                "title": row.get("title_clean") or row.get("title", ""),
            }
        )
    return watchlist_month, watchlist


def compute_equity_month_end_projection(recommendation: dict) -> dict:
    import pandas as pd

    if not DAILY_TRADES_FILE.exists() or not DAILY_SIGNALS_FILE.exists():
        return {}

    trade_log = pd.read_csv(DAILY_TRADES_FILE, parse_dates=["date"])
    signals = pd.read_csv(
        DAILY_SIGNALS_FILE,
        parse_dates=["entry_date", "exit_date", "announcement_time"],
    )
    equity_df = pd.read_csv(DAILY_EQUITY_FILE, parse_dates=["date"])
    calendar = pd.DatetimeIndex(equity_df["date"].sort_values())
    as_of = pd.Timestamp(recommendation.get("as_of") or recommendation["full_sample_metrics"]["end_date"])
    slot_weight = float(recommendation["position_sizing"]["initial_weight_per_new_event"])
    zh, en = load_symbol_name_maps()
    open_positions = recommendation.get("open_positions", [])
    drifted_weights = compute_drifted_slot_weights(open_positions, as_of) if open_positions else {}
    return _build_equity_month_end_projection(
        as_of,
        calendar,
        trade_log,
        open_positions,
        signals,
        slot_weight,
        zh,
        en,
        drifted_weights=drifted_weights,
    )


def _equity_change_row(
    symbol: str,
    weight: float,
    zh: dict[str, str],
    en: dict[str, str],
    *,
    reason: str = "",
    trade_date: str = "",
    status: str = "held",
) -> dict:
    return {
        "symbol": symbol,
        "name": zh.get(symbol, symbol),
        "name_en": en.get(symbol, zh.get(symbol, symbol)),
        "weight": weight,
        "reason": reason,
        "trade_date": trade_date,
        "status": status,
    }


def _build_equity_month_end_projection(
    as_of: pd.Timestamp,
    calendar: pd.DatetimeIndex,
    trade_log: pd.DataFrame,
    open_positions: list[dict],
    signals: pd.DataFrame,
    slot_weight: float,
    zh: dict[str, str],
    en: dict[str, str],
    *,
    drifted_weights: dict[str, float] | None = None,
) -> dict:
    import pandas as pd

    if calendar.empty or (not open_positions and trade_log.empty):
        return {}

    month_start = as_of.replace(day=1)
    month_end = month_start + pd.offsets.MonthEnd(0)
    month_days = calendar[(calendar >= month_start) & (calendar <= month_end)]
    if month_days.empty:
        return {}
    signal_date = month_days[-1]

    if trade_log.empty:
        trade_log = pd.DataFrame(columns=["date", "action", "symbol", "weight", "reason", "event_kind"])
    else:
        trade_log = trade_log.copy()
        trade_log["date"] = pd.to_datetime(trade_log["date"])

    month_trades = trade_log[(trade_log["date"] >= month_start) & (trade_log["date"] <= signal_date)]
    current_symbols = {str(pos["symbol"]).zfill(6) for pos in open_positions}

    entry_rows: list[dict] = []
    exit_rows: list[dict] = []
    seen_entry: set[str] = set()
    seen_exit: set[str] = set()

    for _, row in month_trades[month_trades["action"] == "entry"].iterrows():
        symbol = str(row["symbol"]).zfill(6)
        if symbol in seen_entry:
            continue
        seen_entry.add(symbol)
        entry_rows.append(
            _equity_change_row(
                symbol,
                float(row["weight"]),
                zh,
                en,
                reason=str(row.get("reason", "")),
                trade_date=pd.Timestamp(row["date"]).date().isoformat(),
                status="executed",
            )
        )

    for _, row in month_trades[month_trades["action"] == "exit"].iterrows():
        symbol = str(row["symbol"]).zfill(6)
        if symbol in seen_exit:
            continue
        seen_exit.add(symbol)
        exit_rows.append(
            _equity_change_row(
                symbol,
                float(row["weight"]),
                zh,
                en,
                reason=str(row.get("reason", "")),
                trade_date=pd.Timestamp(row["date"]).date().isoformat(),
                status="executed",
            )
        )

    if not signals.empty:
        pending = signals.copy()
        pending["entry_date"] = pd.to_datetime(pending["entry_date"])
        pending = pending[
            (pending["entry_date"] > as_of)
            & (pending["entry_date"] <= signal_date)
            & (~pending["symbol"].astype(str).str.zfill(6).isin(current_symbols))
        ]
        for _, row in pending.iterrows():
            symbol = str(row["symbol"]).zfill(6)
            if symbol in seen_entry:
                continue
            seen_entry.add(symbol)
            entry_rows.append(
                _equity_change_row(
                    symbol,
                    slot_weight,
                    zh,
                    en,
                    reason=f"pending_{row['event_kind']}",
                    trade_date=pd.Timestamp(row["entry_date"]).date().isoformat(),
                    status="pending",
                )
            )

    drifted_weights = drifted_weights or {}

    for pos in open_positions:
        exit_day = pd.Timestamp(pos["exit_date"])
        if exit_day <= as_of or exit_day > signal_date:
            continue
        symbol = str(pos["symbol"]).zfill(6)
        if symbol in seen_exit:
            continue
        seen_exit.add(symbol)
        exit_rows.append(
            _equity_change_row(
                symbol,
                float(drifted_weights.get(symbol, pos["weight"])),
                zh,
                en,
                reason="expiry",
                trade_date=exit_day.date().isoformat(),
                status="scheduled",
            )
        )

    projected_symbols = set(current_symbols)
    for row in exit_rows:
        if row["status"] == "scheduled":
            projected_symbols.discard(row["symbol"])
    for row in entry_rows:
        if row["status"] == "pending":
            projected_symbols.add(row["symbol"])

    open_by_symbol = {str(pos["symbol"]).zfill(6): pos for pos in open_positions}
    projected_holdings = [
        _equity_change_row(
            symbol,
            float(
                drifted_weights.get(symbol, open_by_symbol.get(symbol, {}).get("weight", slot_weight))
                if symbol in current_symbols
                else slot_weight
            ),
            zh,
            en,
        )
        for symbol in sorted(projected_symbols)
    ]

    return {
        "signal_date": signal_date.date().isoformat(),
        "month": month_start.strftime("%Y-%m"),
        "as_of": as_of.date().isoformat(),
        "holdings": projected_holdings,
        "entries": entry_rows,
        "exits": exit_rows,
        "unchanged": not entry_rows and not exit_rows,
    }


def load_tushare_event_study() -> dict:
    import pandas as pd

    scope_suffix = "_symbol_month_first"
    summary_df = pd.read_csv(RESULTS / "equity_incentive_tushare_event_study_summary.csv")
    strict = summary_df[
        summary_df["sample_scope"].str.endswith(scope_suffix)
        & (summary_df["event_definition"] == "strict_core")
    ].sort_values("horizon_months")

    best_df = pd.read_csv(RESULTS / "equity_incentive_tushare_best_horizons.csv")
    best_row = best_df[
        (best_df["sample_scope"].str.endswith("_symbol_month_first"))
        & (best_df["event_definition"] == "strict_core")
    ].iloc[0]

    count_df = pd.read_csv(RESULTS / "equity_incentive_tushare_event_count_compare.csv")
    tushare_row = count_df[count_df["source"].str.startswith("tushare")].iloc[0]

    horizons = strict.to_dict(orient="records")
    if not any(int(row["horizon_months"]) == 9 for row in horizons):
        horizons.append(
            {
                "horizon_months": 9,
                "events": None,
                "unique_symbols": int(strict["unique_symbols"].max()),
                "mean_excess_return": float(best_row["best_by_t_stat_excess"]),
                "excess_t_stat": float(best_row["best_by_t_stat_value"]),
                "excess_win_rate": None,
            }
        )
    horizons = sorted(horizons, key=lambda row: int(row["horizon_months"]))
    display = [row for row in horizons if int(row["horizon_months"]) in (1, 3, 6, 9, 12)]

    return {
        "source": "tushare_anns_d",
        "universe_zh": "全 A 股（Tushare 逐股遍历 2014–今）",
        "universe_en": "All A-shares (Tushare per-stock scan, 2014–present)",
        "benchmark_zh": "沪深300",
        "benchmark_en": "CSI 300",
        "event_definition": "strict_core",
        "core_events": int(tushare_row["strict_core_events"]),
        "core_symbols": int(tushare_row["unique_core_symbols"]),
        "best_holding_months": int(best_row["best_by_t_stat_months"]),
        "alt_holding_months": 6,
        "horizons": display,
    }


def build_equity() -> dict:
    import pandas as pd

    recommendation = json.loads(DAILY_RECOMMENDATION_FILE.read_text())
    display_metrics = recommendation.get("display_metrics", recommendation["recommended_strategy"])
    tushare_event_study = load_tushare_event_study()

    latest_date, holdings, slot_meta = load_slot_holdings(recommendation)
    current_symbols = {h["symbol"] for h in holdings}
    watchlist_month, watchlist = load_recent_core_events(current_symbols)

    nav_rows, nav_start = compute_slot_equity_nav()
    rec = recommendation["recommended_strategy"]
    sizing = recommendation["position_sizing"]
    projected_month_end = compute_equity_month_end_projection(recommendation)

    return {
        "id": "equity",
        "featured_variant": rec.get("name", SLOT_STRATEGY),
        "execution_note": "Daily event-driven entries at 7% per slot; displayed weights drift with prices since entry (no intra-hold rebalance).",
        "latest_rebalance": latest_date,
        "holdings_as_of": latest_date,
        "holdings": holdings,
        "slot_meta": {
            "positions": slot_meta["positions"],
            "max_slots": int(sizing["max_concurrent_slots"]),
            "slot_weight": float(sizing["initial_weight_per_new_event"]),
            "gross_weight": slot_meta["gross_weight"],
            "book_gross_weight": slot_meta.get("book_gross_weight"),
            "hold_months": int(rec["hold_months"]),
            "replacement": "ma200_swap",
            "universe": rec["universe"],
            "esop_requires_ma200": bool(rec.get("esop_requires_ma200", True)),
            "incentive_ma_window": rec.get("incentive_ma_window"),
            "avg_positions": float(rec.get("avg_positions", 0)),
        },
        "rules_zh": recommendation.get("rules_zh", []),
        "rules_en": [
            "Events: equity incentive strict core; ESOP draft titles only.",
            "ESOP entry: first tradable day close after announcement, close > MA200; skip limit-up days.",
            "Equity incentive entry: first tradable day close after announcement, close > MA60; skip limit-up days.",
            "Hold 12 months; 7% per slot, max 14; when full, sell MA200-below holdings (worst first) to fund new names; idle cash stays cash.",
            "Costs: 20 bps one-way.",
        ],
        "watchlist": watchlist,
        "watchlist_month": watchlist_month,
        "projected_month_end": projected_month_end,
        "metrics": {
            "cagr": float(display_metrics["cagr"]),
            "sharpe": float(display_metrics["sharpe"]),
            "max_drawdown": float(display_metrics["max_drawdown"]),
            "final_nav": float(display_metrics["final_nav"]),
            "turnover_per_year": float(rec.get("turnover_per_year", 0)),
            "excess_cagr": float(display_metrics.get("excess_cagr", 0)),
        },
        "benchmark_metrics": {
            "cagr": float(display_metrics.get("benchmark_cagr", 0)),
            "sharpe": None,
            "max_drawdown": None,
            "final_nav": None,
        },
        "event_study": tushare_event_study["horizons"],
        "event_study_meta": {
            key: tushare_event_study[key]
            for key in (
                "source",
                "universe_zh",
                "universe_en",
                "benchmark_zh",
                "benchmark_en",
                "event_definition",
                "core_events",
                "core_symbols",
                "best_holding_months",
                "alt_holding_months",
            )
        },
        "core_events": tushare_event_study["core_events"],
        "core_symbols": tushare_event_study["core_symbols"],
        "nav": nav_rows,
        "nav_start": nav_start,
        "backtest_start": NAV_PLOT_START,
        "backtest_end": recommendation.get("full_sample_metrics", {}).get("end_date", nav_start)[:10],
        "cost_bps": EQUITY_COST_BPS,
    }


def _cb_band_position(signals):
    """20th-percentile buy / 80th-percentile sell, two month-ends in a row."""
    position = 0
    cheap_streak = 0
    rich_streak = 0
    weights = {}
    trades = []
    for date, row in signals.dropna(subset=["median_double_low_pct"]).sort_index().iterrows():
        percentile = float(row["median_double_low_pct"])
        cheap_streak = cheap_streak + 1 if percentile <= 0.20 else 0
        rich_streak = rich_streak + 1 if percentile >= 0.80 else 0
        previous = position
        if cheap_streak >= 2:
            position = 1
        if rich_streak >= 2:
            position = 0
        weights[date] = position
        if position != previous:
            trades.append(
                {
                    "date": date.date().isoformat(),
                    "side": "buy" if position == 1 else "sell",
                    "percentile": percentile,
                }
            )
    return weights, trades


def build_cb() -> dict:
    import math

    import pandas as pd

    summary_path = RESULTS / "cb_fund_valuation" / "summary.json"
    signal_path = RESULTS / "cb_fund_valuation" / "month_end_signals.csv"
    etf_path = ROOT / "data" / "raw" / "cb" / "etf_511380_ak.csv"
    if not summary_path.exists() or not signal_path.exists() or not etf_path.exists():
        raise FileNotFoundError(
            "Convertible-fund valuation tracker is missing. "
            "Run src/qtlight/cb_fund_valuation_research.py first."
        )
    summary = json.loads(summary_path.read_text(encoding="utf-8"))
    latest = summary["latest"]
    signals = pd.read_csv(signal_path, parse_dates=["date"]).set_index("date").sort_index()
    etf_frame = pd.read_csv(etf_path)
    etf = pd.Series(
        pd.to_numeric(etf_frame["收盘"], errors="coerce").to_numpy(),
        index=pd.to_datetime(etf_frame["日期"]),
    ).dropna().sort_index()
    etf = etf[~etf.index.duplicated(keep="last")]
    weights, trades = _cb_band_position(signals)
    weight_on = pd.Series(weights).sort_index()
    dates = etf.index[etf.index >= etf.index[0]]
    returns = etf.pct_change()
    weight = 0.0
    nav = 1.0
    hold = 1.0
    rows = []
    for day in dates:
        day_return = float(returns.loc[day]) if day in returns.index and pd.notna(returns.loc[day]) else 0.0
        nav *= 1 + weight * day_return
        hold *= 1 + day_return
        if day in weight_on.index:
            new_weight = float(weight_on.loc[day])
            nav *= 1 - abs(new_weight - weight) * 0.0005
            weight = new_weight
        rows.append(
            {
                "date": day.date().isoformat(),
                "strategy_nav": nav,
                "benchmark_nav": hold,
            }
        )

    def _cagr(series_end: float, years: float) -> float:
        return series_end ** (1 / years) - 1 if years > 0 else float("nan")

    years = (dates[-1] - dates[0]).days / 365.25
    strategy_nav = pd.Series([row["strategy_nav"] for row in rows], index=dates)
    bench_nav = pd.Series([row["benchmark_nav"] for row in rows], index=dates)
    strategy_ret = strategy_nav.pct_change().dropna()
    bench_ret = bench_nav.pct_change().dropna()
    excess = strategy_ret - bench_ret.reindex(strategy_ret.index).fillna(0.0)

    def _sharpe(ret: pd.Series) -> float:
        if ret.std() == 0 or len(ret) < 2:
            return float("nan")
        return float(ret.mean() / ret.std() * math.sqrt(252))

    def _mdd(series: pd.Series) -> float:
        return float((series / series.cummax() - 1).min())

    def _year_return(series: pd.Series, year: int) -> float | None:
        chunk = series[series.index.year == year]
        if len(chunk) < 40:
            return None
        prior = series[series.index < chunk.index[0]]
        base = float(prior.iloc[-1]) if len(prior) else float(chunk.iloc[0])
        return float(chunk.iloc[-1] / base - 1)

    yearly = []
    for year in sorted(set(dates.year)):
        strategy_year = _year_return(strategy_nav, year)
        bench_year = _year_return(bench_nav, year)
        if strategy_year is None or bench_year is None:
            continue
        yearly.append(
            {
                "year": int(year),
                "strategy": strategy_year,
                "benchmark": bench_year,
                "excess": strategy_year - bench_year,
            }
        )
    current_weight = float(weight_on.iloc[-1]) if len(weight_on) else 0.0
    if current_weight >= 1:
        holdings = [{"symbol": "511380", "name": "可转债ETF", "name_en": "CB ETF", "weight": 1.0}]
    else:
        holdings = [{"symbol": "CASH", "name": "现金", "name_en": "Cash", "weight": 1.0}]
    last_trade = trades[-1]["date"] + (" 买入" if trades[-1]["side"] == "buy" else " 卖出") if trades else ""
    return {
        "id": "cb",
        "featured_variant": "double_low_p20_p80_36m",
        "latest_rebalance": trades[-1]["date"] if trades else latest["signal_date"],
        "holdings_as_of": latest["date"],
        "nav_start": dates[0].date().isoformat(),
        "backtest_end": dates[-1].date().isoformat(),
        "cost_bps": 5,
        "holdings": holdings,
        "snapshot": latest,
        "position": current_weight,
        "last_trade": last_trade,
        "trades": trades,
        "quintiles": summary["quintiles"],
        "yearly": yearly,
        "metrics": {
            "cagr": _cagr(float(strategy_nav.iloc[-1]), years),
            "sharpe": _sharpe(strategy_ret),
            "max_drawdown": _mdd(strategy_nav),
            "final_nav": float(strategy_nav.iloc[-1]),
            "excess_cagr": _cagr(float(strategy_nav.iloc[-1]), years) - _cagr(float(bench_nav.iloc[-1]), years),
            "ir": float(excess.mean() / excess.std() * math.sqrt(252)) if excess.std() else None,
            "year_hit_rate": (
                sum(1 for row in yearly if row["excess"] > 0) / len(yearly) if yearly else None
            ),
        },
        "benchmark_metrics": {
            "cagr": _cagr(float(bench_nav.iloc[-1]), years),
            "sharpe": _sharpe(bench_ret),
            "max_drawdown": _mdd(bench_nav),
            "name": "一直持有可转债ETF",
            "name_en": "Buy and hold CB ETF",
        },
        "note_zh": (
            "规则：双低中位数相对过去 36 个月末，连续两个月 ≤20% 分位买入 511380，"
            "连续两个月 ≥80% 分位卖出，中间不动。"
            "2019-07 以来只有一笔，2024-09-30 买、2025-10-31 卖。"
            "这笔持有可转债 ETF 约 +20%、最大回撤约 -6%；同期沪深300 ETF 约 +15%、最大回撤约 -16%。"
            "相对一直持有可转债 ETF，整段收益没有更高，主要是回撤更浅。当前为空仓。"
        ),
        "note_en": (
            "Rule: versus the prior 36 month-ends of the double-low median, buy 511380 after two straight months at or below the 20th percentile, "
            "and sell after two straight months at or above the 80th. Otherwise keep the position. "
            "Since Jul 2019 there is one round trip, bought 2024-09-30 and sold 2025-10-31. "
            "That hold made about +20% in the convertible ETF with a drawdown near -6%, versus about +15% and -16% for the CSI 300 ETF. "
            "Versus always holding the convertible ETF, the rule does not add return; it mainly shortens the drawdown. The book is in cash."
        ),
        "nav": rows,
    }


def build_composite() -> dict:
    from qtlight.china_composite_dashboard import compute_composite_state
    from qtlight.china_layered_composite_low_turnover import _load_monthly_premium_cache

    zh, en = load_symbol_name_maps()
    premium = _load_monthly_premium_cache()
    div_state = compute_dividend_chinext_state()
    return compute_composite_state(zh, en, AH_PAIR_EN, div_state, premium)


def sync_web_asset_version(version: int) -> None:
    """Keep index.html query strings and app.js APP_VERSION aligned with data_version."""
    import re

    index = INDEX_HTML.read_text(encoding="utf-8")
    index = re.sub(r"(css/styles\.css\?v=)\d+", rf"\g<1>{version}", index)
    index = re.sub(r"(js/app\.js\?v=)\d+", rf"\g<1>{version}", index)
    INDEX_HTML.write_text(index, encoding="utf-8")

    app_js = APP_JS.read_text(encoding="utf-8")
    app_js, count = re.subn(r"const APP_VERSION = \d+;", f"const APP_VERSION = {version};", app_js, count=1)
    if count != 1:
        raise RuntimeError("Could not update APP_VERSION in web/js/app.js")
    APP_JS.write_text(app_js, encoding="utf-8")
    print(f"  synced web asset cache bust -> v{version}")


def main() -> None:
    import math

    def _sanitize(obj):
        if isinstance(obj, dict):
            return {k: _sanitize(v) for k, v in obj.items()}
        if isinstance(obj, list):
            return [_sanitize(v) for v in obj]
        if isinstance(obj, float) and (math.isnan(obj) or math.isinf(obj)):
            return None
        return obj

    builders = {
        "composite": build_composite,
        "etf": compute_etf_state,
        "ah": build_ah,
        "dividend": compute_dividend_chinext_state,
        "equity": build_equity,
        "cb": build_cb,
    }
    strategies = {}
    for key, builder in builders.items():
        strategies[key] = _write_nav_bundle(key, _sanitize(builder()))

    payload = _sanitize(
        {
            "data_version": DATA_VERSION,
            "generated_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
            "strategy_order": list(builders.keys()),
            "strategies": strategies,
        }
    )
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {OUT} (v{DATA_VERSION})")
    sync_web_asset_version(DATA_VERSION)
    for key in builders:
        print(f"  nav/{key}.json -> {strategies[key]['nav_points']} points")


if __name__ == "__main__":
    main()
