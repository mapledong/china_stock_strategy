/* China Stock Strategies Dashboard */

const I18N = {
  zh: {
    brand: "中国股票策略",
    "hero.eyebrow": "量化研究",
    "hero.title": "中国股票策略仪表盘",
    "hero.subtitle": "复合策略、可转债与四套股票单策略：当前持仓、调仓提示与历史净值。",
    loading: "正在加载策略数据…",
    "strategies.composite.short": "复合策略",
    "strategies.etf.short": "ETF 轮动",
    "strategies.ah.short": "AH 折价",
    "strategies.dividend.short": "红利低波/创业板",
    "strategies.equity.short": "股权激励",
    "strategies.cb.short": "可转债",
    "footer.disclaimer": "仅供研究参考，不构成投资建议。历史回测不代表未来表现。",
    "common.rebalance": "最近调仓",
    "common.nextRebalance": "下次调仓",
    "common.monthEnd": "每月最后一个交易日",
    "common.monthEndNextDay": "次月首个交易日",
    "common.holdNow": "当前应持有",
    "common.performance": "历史表现",
    "common.holdings": "持仓明细",
    "common.rebalanceGuide": "如何调仓",
    "common.strategyNav": "策略净值",
    "common.benchmark": "基准",
    "common.cagr": "年化收益",
    "common.sharpe": "夏普比率",
    "common.maxDd": "最大回撤",
    "common.finalNav": "累计净值",
    "common.turnover": "年换手",
    "common.weight": "权重",
    "common.asset": "资产",
    "common.premium": "AH 溢价",
    "common.discount": "折价",
    "common.premiumLabel": "溢价",
    "common.cost": "交易成本",
    "common.bps": "bps",
    "common.updated": "数据更新",
    "common.holdingsAsOf": "持仓截至",
    "common.navPeriod": "净值区间",
    "common.projectedRebalance": "月底可能调仓",
    "common.projectedDesc": "按截至 {date} 的行情模拟月末信号；若名单变化，次月首个交易日等权执行。",
    "common.projectedUnchanged": "预计持仓名单不变（仅权重随涨跌自然漂移）。",
    "common.newEntry": "新增",
    "common.possibleExit": "可能退出",
    "common.targetWeight": "目标权重",
    "etf.actionTitle": "持有 6M skip-1M 动量排名前 2 的 ETF（权重随涨跌漂移）",
    "etf.actionDesc": "月末按 6 个月动量排名（跳过最近约 1 个月），取前 2 名；仅在名单变化时于次月首个交易日等权调仓，月内权重随价格自然漂移、不再平衡。",
    "etf.guide1.title": "每月末计算信号",
    "etf.guide1.desc": "在月末收盘后，对全部 ETF 计算 6 个月动量（不含最近约 1 个月），按得分从高到低排名。",
    "etf.guide2.title": "次交易日执行",
    "etf.guide2.desc": "T+1 按目标权重调仓，卖出跌出前 2 的 ETF，买入新进入前 2 的 ETF，等权分配。",
    "etf.guide3.title": "何时可能换仓",
    "etf.guide3.desc": "仅当月末排名前 2 的 ETF 名单发生变化时，次月首个交易日等权调仓；若名单不变，权重在月内随涨跌自然漂移，不再平衡。",
    "ah.actionTitle": "每月末持有 AH 溢价最低的前 10% A 股，等权",
    "ah.actionDesc": "在当月可交易的 AH 配对中，取溢价最低的前 10%（向上取整），等权配置 A 股。只数随股票池扩大。负溢价 = A 股折价，数值越低越便宜。",
    "ah.guide1.title": "每月末排名",
    "ah.guide1.desc": "计算 premium = A收盘价 / (H收盘价 × 汇率) − 1，按 premium 从低到高排序，取前 10%（向上取整）。",
    "ah.guide2.title": "次交易日调仓",
    "ah.guide2.desc": "在次月首个交易日执行，等权买入/卖出；若 A 股跌停则当日无法卖出，留现金等待。",
    "ah.guide3.title": "何时可能换仓",
    "ah.guide3.desc": "每月排名变化时替换：新进入前 10% 的 A 股买入，跌出前 10% 的卖出。关注 premium 变化——折价收窄或转溢价时可能被换出。",
    "dividend.actionTitle": "持有一只：红利低波 ETF 或 创业板 ETF（12M+绝对过滤+6M快退+滞后3%+两融/M2 P80否决）",
    "dividend.actionDesc": "在 512890 红利低波 ETF 与 159915 创业板 ETF 之间，月末按 12 个月动量选更强者（须 12M>0）；新标的需领先现持仓至少 3% 才换仓；若持有创业板但其 6M 已转负，则切回红利低波（或空仓）；若选中创业板但 A 股两融/M2 ≥2015年以来 P80，则禁止创业板、改持红利低波。次月首个交易日执行。",
    "dividend.guide1.title": "每月末计算信号",
    "dividend.guide1.desc": "比较两只 ETF 的 12 个月动量；换仓需领先 ≥3%。创业板 6M 转负或两融/M2≥2015年以来P80 时，切回红利低波。",
    "dividend.guide2.title": "次交易日执行",
    "dividend.guide2.desc": "若月末信号与当前持仓不同，次月首个交易日全仓切换；相同则继续持有，权重随价格漂移。",
    "dividend.guide3.title": "何时可能换仓",
    "dividend.guide3.desc": "12M 领先超过 3%、创业板 6M 快退，或两融/M2 拥挤否决时换仓；净值曲线自 2019 年起展示。",
    "dividend.holdingStats": "历史持仓占比",
    "dividend.marginTitle": "两融 / M2",
    "dividend.marginLevel": "当前水平",
    "dividend.marginPercentile": "历史分位",
    "dividend.marginP80": "P80 阈值",
    "dividend.marginVeto": "创业板否决",
    "dividend.marginVetoOn": "生效中",
    "dividend.marginVetoOff": "未触发",
    "dividend.marginChart": "两融/M2 历史（月末）",
    "dividend.marginAsOf": "截至",
    "dividend.marginSample": "分位样本",
    "equity.actionTitle": "日频槽位：14×7%，持有 12 个月；ESOP>MA200，激励>MA60，满员 MA200 下方换仓",
    "equity.actionDesc": "HS300+CSI500 可交易回测（2017-09 起展示）：日频 7%×14；CAGR ~19.6%，Sharpe ~0.90，最大回撤 ~-29%。",
    "equity.researchTitle": "研究依据",
    "equity.guide1.title": "事件样本怎么筛",
    "equity.guide1.desc": "Tushare/巨潮扫描公告；股权激励保留草案/预案/首次授予；员工持股仅「YYYY年/第N期员工持股计划（草案）」；剔除过户、持有人会议、法律意见等程序性公告。",
    "equity.guide2.title": "事件研究：持有期偏 9–12 个月",
    "equity.guide2.desc": "strict core 约 3,400 事件：12M 平均超额 ~+11.9%（t≈8.7），9M ~+9.7%（t≈8.5）。中位数超额仍为负，故用多槽分散而非单票重仓。",
    "cb.actionTitle": "双低中位数落到 20% 分位才买可转债 ETF",
    "cb.actionDesc": "每月末用过去 36 个月重算分位。连续两个月 ≤20% 分位，收盘买入 511380；连续两个月 ≥80% 分位，收盘卖出。中间仓位不动。",
    "cb.guide1.title": "每个交易日汇总全市场",
    "cb.guide1.desc": "价格中位数用当天有成交的转债。溢价和双低只用已经拿到转股价调整记录的转债，避免用过期的初始转股价把溢价算高。",
    "cb.guide2.title": "20% 买，80% 卖，连续两个月",
    "cb.guide2.desc": "分位数相对过去 36 个月末。连续两个月落在 20% 分位或更低才买入 511380，连续两个月达到 80% 分位或更高才卖出。中间不因为单月穿越而换仓，换仓成本 5bp。",
    "cb.guide3.title": "这一版是大择时",
    "cb.guide3.desc": "2019-07 至 2026-11 只有一笔：2024-09-30 买入，2025-10-31 卖出。这段可转债 ETF 涨了约 20%，回撤约 -6%，同期沪深300 ETF 涨了约 15%、回撤约 -16%。整段相对一直持有可转债 ETF，收益没有更高，差别主要是回撤更浅。",
    "cb.benchmark": "可投等权",
    "cb.etf": "转债ETF",
    "cb.variants": "同一套规则下的对照组合",
    "cb.yearly": "择时相对一直持有 511380 的分年收益",
    "cb.limitTitle": "正股涨停、转债没跟上",
    "cb.pass": "达到预设门槛",
    "cb.fail": "未达预设门槛",
    "equity.guide3.title": "日频回测结论（已上线规则）",
    "equity.guide3.desc": "在事件研究基础上，可交易回测选定：12 个月持有、ESOP>MA200、激励>MA60、满员才卖 MA200 下方腾位。2017-09 起约 CAGR 19.6%、Sharpe 0.90。具体调仓步骤见上方「如何调仓」。",
    "equity.eventStudy": "全 A 股事件研究（vs 沪深300）",
    "equity.eventStudyMeta": "Strict core · 同股同月首次 · {symbols} 只股票 · {events} 条事件",
    "equity.recommendedHold": "推荐",
    "equity.months": "个月",
    "equity.excessReturn": "平均超额",
    "equity.watchlist": "最新 eligible 候选（待纳入）",
    "equity.coreEvents": "核心事件",
    "equity.symbols": "涉及股票",
    "equity.staleNote": "",
    "equity.nextRebalance": "有合格事件信号的交易日",
    "equity.monthEndChanges": "本月调仓变动（月底信号）",
    "equity.monthEndDesc": "按截至 {date} 的持仓与信号，汇总本月已执行及剩余交易日待执行的纳入/剔除（日频策略，有信号即日执行）。",
    "equity.monthEndUnchanged": "本月暂无新增纳入或到期/换仓剔除。",
    "equity.toAdd": "新纳入",
    "equity.toRemove": "剔除",
    "equity.tradeDate": "执行日",
    "equity.tradeReason": "原因",
    "equity.reason.executed": "已执行",
    "equity.reason.pending": "待执行",
    "equity.reason.scheduled": "待到期",
    "equity.reason.esop": "员工持股",
    "equity.reason.equity_incentive": "股权激励",
    "equity.reason.expiry": "到期",
    "equity.reason.ma200_swap": "MA200换仓",
    "composite.actionTitle": "低换手复合：AH 50% + 红利低波/创业板 30% + 月频增量激励",
    "composite.actionDesc": "穿透 Top20；AH 季频持有缓冲且层内权重漂移，行业月频二选一，激励公告后首个可交易月纳入（9 个月，15% cap）。",
    "composite.top20": "组合 Top20 持仓（穿透权重）",
    "composite.sleeve": "层级",
    "composite.monthEndTitle": "月底调仓指引（分三层）",
    "composite.monthEndUnchanged": "三层均无强制调仓；重要持仓按规则继续持有。",
    "composite.monthEndDesc": "截至 {date} 的月末信号模拟；AH 仅 3/6/9/12 月调仓，其余月份持有缓冲。",
    "composite.sleeve.ah": "AH 折价层（50%）",
    "composite.sleeve.industry": "红利低波/创业板层（30%）",
    "composite.sleeve.incentive": "股权激励层（≤15%）",
    "composite.noChange": "本月无需调整",
    "composite.cash": "现金",
  },
  en: {
    brand: "China Stock Strategies",
    "hero.eyebrow": "Quantitative Research",
    "hero.title": "China Stock Strategy Dashboard",
    "hero.subtitle": "Composite, convertible bonds, and four equity sleeves — holdings, rebalance notes, and NAV history.",
    loading: "Loading strategy data…",
    "strategies.composite.short": "Composite",
    "strategies.etf.short": "ETF Rotation",
    "strategies.ah.short": "AH Discount",
    "strategies.dividend.short": "DivLowVol / ChiNext",
    "strategies.equity.short": "Equity Incentive",
    "strategies.cb.short": "Convertibles",
    "footer.disclaimer": "For research only. Not investment advice. Past performance does not guarantee future results.",
    "common.rebalance": "Last rebalance",
    "common.nextRebalance": "Next rebalance",
    "common.monthEnd": "Last trading day of month",
    "common.monthEndNextDay": "First trading day of next month",
    "common.holdNow": "Hold now",
    "common.performance": "Performance",
    "common.holdings": "Holdings",
    "common.rebalanceGuide": "How to rebalance",
    "common.strategyNav": "Strategy NAV",
    "common.benchmark": "Benchmark",
    "common.cagr": "CAGR",
    "common.sharpe": "Sharpe",
    "common.maxDd": "Max drawdown",
    "common.finalNav": "Final NAV",
    "common.turnover": "Turnover/yr",
    "common.weight": "Weight",
    "common.asset": "Asset",
    "common.premium": "AH premium",
    "common.discount": "Discount",
    "common.premiumLabel": "Premium",
    "common.cost": "Transaction cost",
    "common.bps": "bps",
    "common.updated": "Data updated",
    "common.holdingsAsOf": "Holdings as of",
    "common.navPeriod": "NAV period",
    "common.projectedRebalance": "Possible month-end rebalance",
    "common.projectedDesc": "Simulated month-end signal using data through {date}; equal-weight execution on the first trading day of next month if names change.",
    "common.projectedUnchanged": "Expected same names (weights keep drifting with prices).",
    "common.newEntry": "New",
    "common.possibleExit": "May exit",
    "common.targetWeight": "Target weight",
    "etf.actionTitle": "Hold top-2 ETFs (6M skip-1M momentum); weights drift intra-month",
    "etf.actionDesc": "Rank by 6-month momentum skipping the latest ~1 month at month-end; rebalance equal-weight only when the top-2 set changes on the next month's first trading day. Weights drift naturally within the month.",
    "etf.guide1.title": "Signal at month-end",
    "etf.guide1.desc": "After month-end close, compute 6-month momentum excluding the latest ~1 month for all ETFs, then rank by score.",
    "etf.guide2.title": "Execute T+1",
    "etf.guide2.desc": "Rebalance next trading day to target weights. Sell ETFs falling out of top 2; buy new entrants at equal weight.",
    "etf.guide3.title": "When holdings may change",
    "etf.guide3.desc": "Rebalance equal-weight only when the top-2 set changes at month-end; otherwise weights drift with daily returns and are not rebalanced intra-month.",
    "ah.actionTitle": "Each month-end, hold the lowest-premium 10% of AH A-shares, equal weight",
    "ah.actionDesc": "Among AH pairs tradable that month, hold the lowest premium ceil(10%), equal-weighted in the A-share. The count grows with the universe. Negative premium means the A-share is cheaper.",
    "ah.guide1.title": "Rank at month-end",
    "ah.guide1.desc": "Compute premium = A close / (H close × FX) − 1. Sort ascending and take the lowest ceil(10%).",
    "ah.guide2.title": "Rebalance next trading day",
    "ah.guide2.desc": "Execute on first trading day of next month at equal weight. If A-share limit-down, hold cash until sellable.",
    "ah.guide3.title": "When holdings may change",
    "ah.guide3.desc": "Monthly rerank replaces names entering or leaving the lowest 10%. A narrowing discount or a flip to premium can trigger an exit.",
    "dividend.actionTitle": "Hold one name: CSI Div LowVol or ChiNext (12M+Abs+6M exit+3% hysteresis+Margin/M2 P80 veto)",
    "dividend.actionDesc": "Between 512890 CSI Div LowVol ETF and 159915 ChiNext ETF, pick the stronger 12M momentum name if 12M>0; a switch needs >=3% 12M lead. If ChiNext's 6M turns negative, exit to Div LowVol (or cash). If ChiNext is selected but A-share Margin/M2 is at/above the fixed 2015+ P80, forbid ChiNext and hold Div LowVol. Execute on next month's first trading day.",
    "dividend.guide1.title": "Signal at month-end",
    "dividend.guide1.desc": "Compare 12M momentum with a 3% switch gap. ChiNext 6M fast-exit or Margin/M2 >= P80 forces a fall-back to Div LowVol when its 12M>0, else cash.",
    "dividend.guide2.title": "Execute T+1",
    "dividend.guide2.desc": "If the month-end signal differs from current holding, switch 100% on the first trading day of next month; otherwise hold and let weights drift.",
    "dividend.guide3.title": "When holdings may change",
    "dividend.guide3.desc": "Switch on 12M leadership (>=3%), ChiNext 6M fast-exit, or Margin/M2 crowding veto. Public NAV starts in 2019.",
    "dividend.holdingStats": "Historical holding mix",
    "dividend.marginTitle": "Margin / M2",
    "dividend.marginLevel": "Current level",
    "dividend.marginPercentile": "Hist. percentile",
    "dividend.marginP80": "P80 threshold",
    "dividend.marginVeto": "ChiNext veto",
    "dividend.marginVetoOn": "Active",
    "dividend.marginVetoOff": "Inactive",
    "dividend.marginChart": "Margin/M2 history (month-end)",
    "dividend.marginAsOf": "As of",
    "dividend.marginSample": "Percentile sample",
    "equity.actionTitle": "Daily slots: 14×7%, hold 12M; ESOP>MA200, incentive>MA60, MA200-below swap when full",
    "equity.actionDesc": "Tradable HS300+CSI500 backtest (display from 2017-09): daily 7%×14; ~19.6% CAGR, Sharpe ~0.90, max DD ~-29%.",
    "equity.researchTitle": "Research basis",
    "equity.guide1.title": "How events are filtered",
    "equity.guide1.desc": "Scan Tushare/cninfo announcements; keep equity-incentive drafts/plans/first grants; ESOP only 「YYYY/phase N employee stock plan (draft)」; drop procedural filings.",
    "equity.guide2.title": "Event study favors 9–12M holds",
    "equity.guide2.desc": "~3,400 strict-core events: 12M mean excess ~+11.9% (t≈8.7), 9M ~+9.7% (t≈8.5). Median excess stays negative — diversify across slots.",
    "cb.actionTitle": "Buy the convertible ETF only at the 20th percentile",
    "cb.actionDesc": "Each month-end, rank the double-low median on the prior 36 months. Buy 511380 after two straight months at or below the 20th percentile. Sell after two straight months at or above the 80th. Otherwise keep the position.",
    "cb.guide1.title": "Summarize the market each session",
    "cb.guide1.desc": "The price median uses every bond that traded. Premium and double-low use only bonds with a retrieved conversion-price history, so a stale initial price does not inflate the premium.",
    "cb.guide2.title": "20th to buy, 80th to sell, two months running",
    "cb.guide2.desc": "The percentile uses the prior 36 month-ends. Buy 511380 after two straight months at or below the 20th percentile, and sell after two straight months at or above the 80th. A one-month cross does not trade. A switch costs 5 bps.",
    "cb.guide3.title": "This version is a slow timing rule",
    "cb.guide3.desc": "From Jul 2019 to Nov 2026 there is one round trip: buy on 2024-09-30, sell on 2025-10-31. The convertible ETF rose about 20% with a drawdown near -6%. The CSI 300 ETF rose about 15% with a drawdown near -16% over that same hold. Versus always holding the convertible ETF, the rule does not add return; it mainly shortens the drawdown.",
    "cb.benchmark": "Investable EW",
    "cb.etf": "CB ETF",
    "cb.variants": "Pre-specified variants under the same cost model",
    "cb.yearly": "Timing versus buy-and-hold 511380, by year",
    "cb.limitTitle": "Stock limit-up, bond did not follow",
    "cb.pass": "Clears the pre-set bar",
    "cb.fail": "Misses the pre-set bar",
    "equity.guide3.title": "Daily backtest (live rules)",
    "equity.guide3.desc": "Tradable backtest settled on 12M hold, ESOP>MA200, incentive>MA60, sell MA200-below only when full. ~19.6% CAGR, Sharpe ~0.90 from 2017-09. See Rebalance guide above for the exact steps.",
    "equity.eventStudy": "All-A event study (vs CSI 300)",
    "equity.eventStudyMeta": "Strict core · first event per symbol-month · {symbols} stocks · {events} events",
    "equity.recommendedHold": "Best",
    "equity.months": "mo",
    "equity.excessReturn": "Mean excess",
    "equity.watchlist": "Latest eligible candidates",
    "equity.coreEvents": "Core events",
    "equity.symbols": "Symbols",
    "equity.staleNote": "",
    "equity.nextRebalance": "Trading days with eligible event signals",
    "equity.monthEndChanges": "This month's changes (month-end signal)",
    "equity.monthEndDesc": "Entries and exits executed or still scheduled this month through {date} (daily strategy — trades on signal days).",
    "equity.monthEndUnchanged": "No new entries or expiry/swap exits this month.",
    "equity.toAdd": "Add",
    "equity.toRemove": "Remove",
    "equity.tradeDate": "Date",
    "equity.tradeReason": "Reason",
    "equity.reason.executed": "Done",
    "equity.reason.pending": "Pending",
    "equity.reason.scheduled": "Due",
    "equity.reason.esop": "ESOP",
    "equity.reason.equity_incentive": "Equity incentive",
    "equity.reason.expiry": "Expiry",
    "equity.reason.ma200_swap": "MA200 swap",
    "composite.actionTitle": "Low-turnover composite: AH 50% + DivLowVol/ChiNext 30% + monthly incremental incentive",
    "composite.actionDesc": "Top 20 look-through; quarterly AH buffer with intra-sleeve drift, monthly industry rotation, incentive enters first tradable month (9M, 15% cap).",
    "composite.top20": "Top 20 holdings (look-through)",
    "composite.sleeve": "Sleeve",
    "composite.monthEndTitle": "Month-end rebalance guide (by sleeve)",
    "composite.monthEndUnchanged": "No required trades across sleeves; key holdings stay per rules.",
    "composite.monthEndDesc": "Month-end simulation as of {date}; AH trades only in Mar/Jun/Sep/Dec — hold buffer otherwise.",
    "composite.sleeve.ah": "AH discount (50%)",
    "composite.sleeve.industry": "DivLowVol/ChiNext (30%)",
    "composite.sleeve.incentive": "Equity incentive (≤15%)",
    "composite.noChange": "No change this month",
    "composite.cash": "Cash",
  },
};

const PAIR_NAMES_EN = {
  "512890": "CSI Div LowVol ETF",
  "159915": "ChiNext ETF",
  "510880": "Dividend ETF",
};

const ETF_NAMES_EN = {
  "513050": "China Internet ETF",
  "159928": "Consumer ETF",
  "510230": "Financials ETF",
  "510880": "Dividend ETF",
  "512120": "Healthcare ETF",
  "512220": "TMT ETF",
  "562910": "Advanced Manufacturing ETF",
  "HYDRO_EQ": "Hydro Equal-Weight",
};

const APP_VERSION = 30;

const STOCK_NAMES_EN = {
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
};

let lang = localStorage.getItem("lang") || "zh";
let theme = localStorage.getItem("theme") || "light";
let data = null;
let charts = {};
let chartsReady = {};
let activeStrategy = "composite";

const CHART_CONFIG = {
  composite: { canvasId: "chart-composite", strategyField: "strategy_nav", benchField: "hs300_nav" },
  etf: { canvasId: "chart-etf", strategyField: "strategy_nav", benchField: "hs300_nav" },
  ah: { canvasId: "chart-ah", strategyField: "AH_low_premium_top10pct_tushare", benchField: "CSI300_ETF_proxy" },
  dividend: { canvasId: "chart-dividend", strategyField: "strategy_nav", benchField: "hs300_nav" },
  equity: { canvasId: "chart-equity", strategyField: "strategy_nav", benchField: "hs300_nav" },
  cb: { canvasId: "chart-cb", strategyField: "strategy_nav", benchField: "benchmark_nav" },
};

function t(key) {
  return I18N[lang][key] || key;
}

function pct(v, digits = 1) {
  return `${(v * 100).toFixed(digits)}%`;
}

function fmtNav(v) {
  return v.toFixed(2);
}

function fmtDate(d) {
  if (!d) return "—";
  return d.slice(0, 10);
}

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function isMobileLayout() {
  return window.matchMedia("(max-width: 768px)").matches;
}

function decimateNav(nav, maxPoints = 520) {
  if (!nav?.length || nav.length <= maxPoints) return nav;
  const step = Math.ceil(nav.length / maxPoints);
  const out = [nav[0]];
  for (let i = step; i < nav.length; i += step) out.push(nav[i]);
  const last = nav[nav.length - 1];
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}

function tableWrap(tableHtml) {
  const hint =
    lang === "zh" ? "表格较宽时可左右滑动" : "Swipe horizontally if the table is wider than the screen";
  return `<p class="table-scroll-hint">${hint}</p><div class="table-wrap">${tableHtml}</div>`;
}

/** Base path for static hosting (GitHub Pages project sites, subfolders). */
function webRoot() {
  const path = window.location.pathname;
  if (path.endsWith("/")) return path;
  const last = path.split("/").pop() || "";
  if (last.includes(".")) return path.slice(0, path.lastIndexOf("/") + 1);
  return `${path}/`;
}

function dataUrl(relativePath) {
  return `${webRoot()}${relativePath.replace(/^\//, "")}`;
}

function displaySymbolLabel(strategyKey, item) {
  const zhName = item.name || item.symbol;
  let enName = item.name_en;
  if (!enName && strategyKey === "etf") enName = ETF_NAMES_EN[item.symbol];
  if (!enName && strategyKey === "dividend") enName = PAIR_NAMES_EN[item.symbol];
  if (!enName && strategyKey === "equity") enName = STOCK_NAMES_EN[item.symbol];
  const label = lang === "zh" ? zhName : enName || zhName;
  return item.symbol ? `${item.symbol} ${label}` : label;
}

function displayPairLabel(item) {
  return lang === "zh" ? item.pair : item.pair_en || item.pair;
}

function displayNameOnly(strategyKey, item) {
  return displaySymbolLabel(strategyKey, item).replace(/^\d{6}\s*/, "");
}

function destroyAllCharts() {
  Object.keys(charts).forEach((id) => {
    charts[id]?.destroy();
    delete charts[id];
  });
  chartsReady = {};
}

async function loadStrategyNav(key) {
  const strategy = data?.strategies?.[key];
  if (!strategy) return null;
  if (strategy.nav) return strategy.nav;
  if (!strategy.nav_src) return null;
  const res = await fetch(dataUrl(`data/${strategy.nav_src}?v=${APP_VERSION}`));
  if (!res.ok) throw new Error(`Failed to load ${strategy.nav_src}`);
  strategy.nav = await res.json();
  return strategy.nav;
}

async function loadAllNav() {
  const keys = data.strategy_order || Object.keys(data.strategies);
  await Promise.all(keys.map((key) => loadStrategyNav(key)));
}

function initChartFor(key) {
  const cfg = CHART_CONFIG[key];
  const strategy = data?.strategies?.[key];
  if (!cfg || !strategy?.nav?.length || chartsReady[key]) return;
  renderChart(cfg.canvasId, strategy.nav, key, cfg.strategyField, cfg.benchField);
  if (key === "dividend") renderMarginM2Chart(strategy.margin_m2);
  chartsReady[key] = true;
}

function renderPanelSafe(key, renderFn) {
  const el = document.getElementById(`panel-${key}`);
  if (!el) return;
  const strategy = data?.strategies?.[key];
  if (!strategy) {
    el.innerHTML = `<p class="note-text">${lang === "zh" ? "策略数据缺失，请运行 build_data.py 重新生成。" : "Strategy data missing. Re-run build_data.py."}</p>`;
    return;
  }
  try {
    renderFn(strategy);
  } catch (err) {
    console.error(`render ${key}`, err);
    el.innerHTML = `<p class="note-text">${lang === "zh" ? "渲染失败：" : "Render error: "}${err.message}</p>`;
  }
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☾" : "☀";
  let meta = document.querySelector('meta[name="theme-color"][data-dynamic="true"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.setAttribute("data-dynamic", "true");
    document.head.appendChild(meta);
  }
  meta.content = theme === "dark" ? "#000000" : "#f5f5f7";
}

function applyI18n() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function renderActionCard(strategyKey, holdings, rebalanceDate, titleKey, descKey, holdingsAsOf, nextRebalanceHtml) {
  const compact = holdings.length >= 8;
  const holdingsClass = compact ? "action-holdings compact" : "action-holdings";
  const chipClass = compact ? "action-chip compact" : "action-chip";
  const chips = holdings
    .map((h) => {
      const label =
        strategyKey === "ah"
          ? displayPairLabel(h)
          : compact
            ? displayNameOnly(strategyKey, h)
            : displaySymbolLabel(strategyKey, h);
      return `<div class="${chipClass}"><span>${label}</span><span class="weight">${pct(h.weight, 1)}</span></div>`;
    })
    .join("");

  const asOfLine = holdingsAsOf
    ? `<span>${t("common.holdingsAsOf")}: <strong>${fmtDate(holdingsAsOf)}</strong></span>`
    : "";
  const nextLine =
    nextRebalanceHtml ||
    `<span>${t("common.nextRebalance")}: <strong>${t("common.monthEnd")}</strong> → ${t("common.monthEndNextDay")}</span>`;

  return `
    <div class="action-card">
      <div class="action-card-label">${t("common.holdNow")}</div>
      <h2>${t(titleKey)}</h2>
      <p>${t(descKey)}</p>
      <div class="${holdingsClass}">${chips}</div>
      <div class="action-meta">
        ${asOfLine}
        <span>${t("common.rebalance")}: <strong>${fmtDate(rebalanceDate)}</strong></span>
        ${nextLine}
      </div>
    </div>`;
}

function equityReasonLabel(reason, status) {
  const statusKey = status ? `equity.reason.${status}` : null;
  const statusText = statusKey && I18N[lang][statusKey] ? I18N[lang][statusKey] : status || "";
  let reasonText = reason || "";
  if (reason === "expiry") reasonText = t("equity.reason.expiry");
  else if (reason === "ma200_swap") reasonText = t("equity.reason.ma200_swap");
  else if (reason === "esop" || reason === "pending_esop") reasonText = t("equity.reason.esop");
  else if (reason === "equity_incentive" || reason === "pending_equity_incentive")
    reasonText = t("equity.reason.equity_incentive");
  else if (reason === "month_end_ma200" || reason === "pending_month_end_ma200")
    reasonText = lang === "zh" ? "月末MA200纳入" : "Month-end MA200 entry";
  else if (reason === "monthly_incremental" || reason === "pending_monthly_incremental")
    reasonText = lang === "zh" ? "月频增量纳入" : "Monthly incremental entry";
  if (statusText && reasonText && statusText !== reasonText) return `${reasonText} · ${statusText}`;
  return reasonText || statusText || "—";
}

function equityDisplayName(h) {
  if (lang === "zh") return h.name || h.symbol || "—";
  return h.name_en || STOCK_NAMES_EN[h.symbol] || h.name || h.symbol || "—";
}

function renderEquityChangeRows(rows) {
  if (!rows?.length) {
    return `<p class="note-text">—</p>`;
  }
  return tableWrap(`<table>
      <thead><tr><th>${t("common.asset")}</th><th>${t("common.weight")}</th><th>${t("equity.tradeDate")}</th><th>${t("equity.tradeReason")}</th></tr></thead>
      <tbody>
        ${rows
          .map(
            (h) => `
          <tr class="row-highlight">
            <td><span class="symbol-badge">${h.symbol}</span>${equityDisplayName(h)}</td>
            <td>${pct(h.weight, 0)}</td>
            <td>${h.trade_date || "—"}</td>
            <td>${equityReasonLabel(h.reason, h.status)}</td>
          </tr>`
          )
          .join("")}
      </tbody>
    </table>`);
}

function renderEquityMonthEndSection(projection) {
  if (!projection) return "";
  const desc = projection.unchanged
    ? t("equity.monthEndUnchanged")
    : t("equity.monthEndDesc").replace("{date}", fmtDate(projection.signal_date));
  const monthLabel = projection.month || fmtDate(projection.signal_date).slice(0, 7);
  return `
    <div class="card projection-card">
      <div class="card-header">
        <h3 class="card-title">${t("equity.monthEndChanges")}</h3>
        <span class="card-subtitle">${monthLabel}</span>
      </div>
      <p class="note-text">${desc}</p>
      <div class="grid-2" style="margin-top:12px">
        <div>
          <h4 class="card-subtitle">${t("equity.toAdd")}</h4>
          ${renderEquityChangeRows(projection.entries)}
        </div>
        <div>
          <h4 class="card-subtitle">${t("equity.toRemove")}</h4>
          ${renderEquityChangeRows(projection.exits)}
        </div>
      </div>
    </div>`;
}

function renderProjectionSection(strategyKey, projection) {
  if (!projection || !projection.holdings?.length) return "";

  const desc = projection.unchanged
    ? t("common.projectedUnchanged")
    : t("common.projectedDesc").replace("{date}", fmtDate(projection.signal_date));

  const changeTags =
    !projection.unchanged && (projection.entries?.length || projection.exits?.length)
      ? `<div class="projection-changes">
          ${(projection.entries || [])
            .map(
              (h) =>
                `<span class="change-tag entry">${t("common.newEntry")}: ${
                  strategyKey === "ah" ? displayPairLabel(h) : displayNameOnly(strategyKey, h)
                }</span>`
            )
            .join("")}
          ${(projection.exits || [])
            .map(
              (h) =>
                `<span class="change-tag exit">${t("common.possibleExit")}: ${
                  strategyKey === "ah" ? displayPairLabel(h) : displayNameOnly(strategyKey, h)
                }</span>`
            )
            .join("")}
        </div>`
      : "";

  const rows = projection.holdings
    .map((h) => {
      const isEntry = (projection.entries || []).some((e) =>
        strategyKey === "ah" ? e.pair === h.pair : e.symbol === h.symbol
      );
      const assetCell =
        strategyKey === "ah"
          ? displayPairLabel(h)
          : `<span class="symbol-badge">${h.symbol}</span>${lang === "zh" ? h.name || h.symbol : h.name_en || h.name || h.symbol}`;
      const premiumCell =
        strategyKey === "ah" && h.ah_premium != null
          ? `<span class="premium-tag ${h.ah_premium < 0 ? "discount" : "premium"}">${
              h.ah_premium < 0 ? t("common.discount") : t("common.premiumLabel")
            } ${pct(Math.abs(h.ah_premium), 1)}</span>`
          : "—";
      return `
        <tr class="${isEntry ? "row-highlight" : ""}">
          <td>${assetCell}${isEntry ? ` <span class="change-tag inline entry">${t("common.newEntry")}</span>` : ""}</td>
          <td>${pct(h.weight, 1)}</td>
          ${strategyKey === "ah" ? `<td>${premiumCell}</td>` : `<td><div class="weight-bar-wrap"><div class="weight-bar"><div class="weight-bar-fill" style="width:${h.weight * 100}%"></div></div></div></td>`}
        </tr>`;
    })
    .join("");

  const headExtra = strategyKey === "ah" ? `<th>${t("common.premium")}</th>` : `<th></th>`;

  return `
    <div class="card projection-card">
      <div class="card-header">
        <h3 class="card-title">${t("common.projectedRebalance")}</h3>
        <span class="card-subtitle">${fmtDate(projection.signal_date)}</span>
      </div>
      <p class="note-text">${desc}</p>
      ${changeTags}
      ${tableWrap(`<table>
          <thead><tr><th>${t("common.asset")}</th><th>${t("common.targetWeight")}</th>${headExtra}</tr></thead>
          <tbody>${rows}</tbody>
        </table>`)}
    </div>`;
}

function renderMetrics(metrics, benchmarkMetrics, navKey, benchKey) {
  const items = [
    { label: t("common.cagr"), value: pct(metrics.cagr), cls: metrics.cagr >= 0 ? "positive" : "negative" },
    { label: t("common.sharpe"), value: metrics.sharpe.toFixed(2) },
    { label: t("common.maxDd"), value: pct(metrics.max_drawdown ?? metrics.max_dd), cls: "negative" },
    {
      label: t("common.finalNav"),
      value: fmtNav(metrics.final_nav ?? metrics.final_equity),
    },
  ];
  if (metrics.turnover_per_year != null) {
    items.push({ label: t("common.turnover"), value: metrics.turnover_per_year.toFixed(1) + "×" });
  }

  const grid = items
    .slice(0, 4)
    .map(
      (m) => `
      <div class="metric">
        <div class="metric-value ${m.cls || ""}">${m.value}</div>
        <div class="metric-label">${m.label}</div>
      </div>`
    )
    .join("");

  const benchNote =
    benchmarkMetrics &&
    `<p class="card-subtitle" style="margin-top:12px">${t("common.benchmark")}: CAGR ${pct(benchmarkMetrics.cagr)}${
      benchmarkMetrics.sharpe != null ? `, Sharpe ${benchmarkMetrics.sharpe.toFixed(2)}` : ""
    }${benchmarkMetrics.excess_cagr != null ? ` · ${lang === "zh" ? "超额" : "Excess"} ${pct(benchmarkMetrics.excess_cagr ?? metrics.excess_cagr)}` : metrics.excess_cagr != null ? ` · ${lang === "zh" ? "超额" : "Excess"} ${pct(metrics.excess_cagr)}` : ""}</p>`;

  return `<div class="metrics-grid">${grid}</div>${benchNote || ""}`;
}

function navPeriodLabel(s) {
  if (!s.nav_start || !s.nav?.length) return "";
  const end = s.nav[s.nav.length - 1].date;
  return `${t("common.navPeriod")}: ${fmtDate(s.nav_start)} – ${fmtDate(end)} · ${lang === "zh" ? "日度" : "daily"}`;
}

function renderSlotRules(s) {
  const rules = lang === "zh" ? s.rules_zh || [] : s.rules_en || s.rules_zh || [];
  if (!rules.length) return renderGuide("equity");
  return `<ol class="guide-steps">${rules.map((rule) => `<li><span>${rule}</span></li>`).join("")}</ol>`;
}

function slotMetaLabel(s) {
  const meta = s.slot_meta;
  if (!meta) return "";
  const replacement = meta.replacement === "skip" ? (lang === "zh" ? "满员跳过" : "skip when full") : meta.replacement;
  const universe =
    meta.universe === "hs300_csi500"
      ? lang === "zh"
        ? "HS300+CSI500"
        : "HS300 + CSI 500"
      : meta.universe;
  const gross = lang === "zh" ? `gross ${pct(meta.gross_weight, 1)} · 权重随价格漂移` : `gross ${pct(meta.gross_weight, 1)} · weights drift with prices`;
  return lang === "zh"
    ? `${meta.max_slots} 槽 · 单槽目标 ${pct(meta.slot_weight, 0)} · ${gross} · 持有 ${meta.hold_months} 个月 · ${replacement} · ${universe}`
    : `${meta.max_slots} slots · target ${pct(meta.slot_weight, 0)} each · ${gross} · ${meta.hold_months}M hold · ${replacement} · ${universe}`;
}

function renderGuide(prefix) {
  return `
    <ol class="guide-steps">
      <li><strong>${t(`${prefix}.guide1.title`)}</strong><span>${t(`${prefix}.guide1.desc`)}</span></li>
      <li><strong>${t(`${prefix}.guide2.title`)}</strong><span>${t(`${prefix}.guide2.desc`)}</span></li>
      <li><strong>${t(`${prefix}.guide3.title`)}</strong><span>${t(`${prefix}.guide3.desc`)}</span></li>
    </ol>`;
}

function renderChart(canvasId, nav, strategyKey, navField, benchField) {
  const mobile = isMobileLayout();
  const plotNav = decimateNav(nav, mobile ? 360 : 720);
  const labels = plotNav.map((d) => d.date);
  const stratData = plotNav.map((d) => d[navField]);
  const benchData = plotNav.map((d) => d[benchField]);
  const hasEtf = plotNav.some((d) => d.etf_nav != null);
  const etfData = hasEtf ? plotNav.map((d) => (d.etf_nav == null ? null : d.etf_nav)) : null;

  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  if (charts[canvasId]) charts[canvasId].destroy();

  const wrap = ctx.parentElement;
  wrap?.querySelector(".chart-legend")?.remove();

  const accent = cssVar("--accent") || "#0071e3";
  const accentSoft = cssVar("--accent-soft") || "rgba(0, 113, 227, 0.08)";
  const benchColor = cssVar("--chart-bench") || "#aeaeb2";
  const gridColor = cssVar("--chart-grid") || "rgba(0,0,0,0.05)";
  const tickColor = cssVar("--text-tertiary") || "#86868b";
  const tooltipBg = cssVar("--tooltip-bg") || "rgba(255,255,255,0.96)";
  const tooltipText = cssVar("--tooltip-text") || "#1d1d1f";
  const tooltipBorder = cssVar("--tooltip-border") || "rgba(0,0,0,0.08)";
  const tickSize = mobile ? 10 : 11;
  const stratLabel = t("common.strategyNav");
  const benchMeta = data?.strategies?.[strategyKey]?.benchmark_metrics;
  const benchLabel =
    strategyKey === "cb"
      ? lang === "zh"
        ? benchMeta?.name || t("cb.benchmark")
        : benchMeta?.name_en || t("cb.benchmark")
      : t("common.benchmark");
  const etfLabel = t("cb.etf");

  charts[canvasId] = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: stratLabel,
          data: stratData,
          borderColor: accent,
          backgroundColor: accentSoft,
          borderWidth: mobile ? 2.5 : 2,
          pointRadius: 0,
          pointHitRadius: mobile ? 12 : 8,
          tension: 0.2,
          fill: true,
        },
        {
          label: benchLabel,
          data: benchData,
          borderColor: benchColor,
          borderWidth: mobile ? 2 : 1.5,
          pointRadius: 0,
          pointHitRadius: mobile ? 12 : 8,
          tension: 0.2,
          borderDash: [4, 4],
          spanGaps: true,
        },
        ...(etfData
          ? [
              {
                label: etfLabel,
                data: etfData,
                borderColor: "#34c759",
                borderWidth: mobile ? 2 : 1.5,
                pointRadius: 0,
                pointHitRadius: mobile ? 12 : 8,
                tension: 0.2,
                borderDash: [2, 3],
                spanGaps: true,
              },
            ]
          : []),
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: "index" },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: tooltipBg,
          titleColor: tooltipText,
          bodyColor: tooltipText,
          borderColor: tooltipBorder,
          borderWidth: 1,
          padding: mobile ? 10 : 12,
          cornerRadius: 10,
          displayColors: true,
          boxWidth: 8,
          boxHeight: 8,
          callbacks: {
            title: (items) => (items[0]?.label ? fmtDate(items[0].label) : ""),
            label: (item) => `${item.dataset.label}: ${item.parsed.y.toFixed(2)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            maxTicksLimit: mobile ? 4 : 6,
            maxRotation: 0,
            autoSkipPadding: mobile ? 12 : 8,
            color: tickColor,
            font: { size: tickSize },
          },
        },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: tickColor,
            font: { size: tickSize },
            maxTicksLimit: mobile ? 5 : 7,
          },
        },
      },
    },
  });

  wrap?.insertAdjacentHTML(
    "beforeend",
    `<div class="chart-legend" aria-hidden="true">
      <span class="legend-item"><span class="legend-dot" style="background:${accent}"></span>${stratLabel}</span>
      <span class="legend-item"><span class="legend-dot" style="background:${benchColor}"></span>${benchLabel}</span>
      ${etfData ? `<span class="legend-item"><span class="legend-dot" style="background:#34c759"></span>${etfLabel}</span>` : ""}
    </div>`
  );
}

function renderCompositeSleeveRebalance(sleeveKey, projection) {
  if (!projection) return "";
  const titleKey = `composite.sleeve.${sleeveKey}`;
  const note = lang === "zh" ? projection.note_zh : projection.note_en;

  if (projection.unchanged) {
    return `
      <div class="sleeve-rebalance">
        <h4 class="card-subtitle">${t(titleKey)}</h4>
        <p class="note-text">${note || t("composite.noChange")}</p>
      </div>`;
  }

  if (sleeveKey === "incentive") {
    return `
      <div class="sleeve-rebalance">
        <h4 class="card-subtitle">${t(titleKey)}</h4>
        <p class="note-text">${note || ""}</p>
        <div class="grid-2" style="margin-top:8px">
          <div>
            <h5 class="card-subtitle">${t("equity.toAdd")}</h5>
            ${renderEquityChangeRows(projection.entries)}
          </div>
          <div>
            <h5 class="card-subtitle">${t("equity.toRemove")}</h5>
            ${renderEquityChangeRows(projection.exits)}
          </div>
        </div>
      </div>`;
  }

  const entries = projection.entries || [];
  const exits = projection.exits || [];
  const entryTags = entries
    .map((h) => {
      const label =
        sleeveKey === "ah"
          ? displayPairLabel(h)
          : displaySymbolLabel("dividend", h);
      return `<span class="change-tag entry">${t("common.newEntry")}: ${label}</span>`;
    })
    .join("");
  const exitTags = exits
    .map((h) => {
      const label =
        sleeveKey === "ah"
          ? displayPairLabel(h)
          : displaySymbolLabel("dividend", h);
      return `<span class="change-tag exit">${t("common.possibleExit")}: ${label}</span>`;
    })
    .join("");

  return `
    <div class="sleeve-rebalance">
      <h4 class="card-subtitle">${t(titleKey)}</h4>
      <p class="note-text">${note || ""}</p>
      <div class="projection-changes">${entryTags}${exitTags}</div>
    </div>`;
}

function renderCompositeMonthEndSection(projection) {
  if (!projection) return "";
  const desc = projection.unchanged
    ? t("composite.monthEndUnchanged")
    : t("composite.monthEndDesc").replace("{date}", fmtDate(projection.signal_date));
  const monthLabel = projection.month || fmtDate(projection.signal_date).slice(0, 7);
  return `
    <div class="card projection-card">
      <div class="card-header">
        <h3 class="card-title">${t("composite.monthEndTitle")}</h3>
        <span class="card-subtitle">${monthLabel}</span>
      </div>
      <p class="note-text">${desc}</p>
      <div class="sleeve-rebalance-grid">
        ${renderCompositeSleeveRebalance("ah", projection.ah)}
        ${renderCompositeSleeveRebalance("industry", projection.industry)}
        ${renderCompositeSleeveRebalance("incentive", projection.incentive)}
      </div>
    </div>`;
}

function renderCompositePanel(s) {
  const el = document.getElementById("panel-composite");
  const sw = s.sleeve_weights || {};
  const sleeveMeta =
    lang === "zh"
      ? `AH ${pct(sw.ah || 0.5, 0)} · 行业 ${pct(sw.industry || 0.3, 0)} · 激励 cap ${pct(sw.incentive_cap || 0.15, 0)} · 激励 gross ${pct(s.sleeves?.incentive?.gross_weight || 0, 0)}`
      : `AH ${pct(sw.ah || 0.5, 0)} · Industry ${pct(sw.industry || 0.3, 0)} · Incentive cap ${pct(sw.incentive_cap || 0.15, 0)} · gross ${pct(s.sleeves?.incentive?.gross_weight || 0, 0)}`;
  const ahDriftNote =
    lang === "zh"
      ? s.sleeves?.ah?.weight_note_zh || "AH 层内权重随价格漂移"
      : s.sleeves?.ah?.weight_note_en || "AH sleeve weights drift with prices";

  const top20Rows = (s.holdings || [])
    .map((h) => {
      const sleeve = lang === "zh" ? h.sleeve_zh : h.sleeve_en;
      const asset =
        h.sleeve === "ah"
          ? `${displayPairLabel(h)} <span class="symbol-badge">${h.symbol}</span>`
          : `<span class="symbol-badge">${h.symbol}</span>${lang === "zh" ? h.name : h.name_en || STOCK_NAMES_EN[h.symbol] || h.name}`;
      const premCell =
        h.ah_premium != null
          ? `<span class="premium-tag ${h.ah_premium < 0 ? "discount" : "premium"}">${
              h.ah_premium < 0 ? t("common.discount") : t("common.premiumLabel")
            } ${pct(Math.abs(h.ah_premium), 1)}</span>`
          : "—";
      return `
        <tr>
          <td><span class="sleeve-tag">${sleeve}</span></td>
          <td>${asset}</td>
          <td>${pct(h.weight, 1)}</td>
          <td>${premCell}</td>
        </tr>`;
    })
    .join("");

  const cashRow =
    s.cash_weight > 0.001
      ? `<tr><td>—</td><td>${t("composite.cash")}</td><td>${pct(s.cash_weight, 1)}</td><td>—</td></tr>`
      : "";

  el.innerHTML = `
    <div class="action-card">
      <div class="action-card-label">${t("common.holdNow")}</div>
      <h2>${t("composite.actionTitle")}</h2>
      <p>${t("composite.actionDesc")}</p>
      <p class="note-text">${sleeveMeta}</p>
      <p class="note-text">${ahDriftNote}</p>
      <div class="action-meta">
        <span>${t("common.holdingsAsOf")}: <strong>${fmtDate(s.holdings_as_of)}</strong></span>
        <span>${t("common.rebalance")}: <strong>${fmtDate(s.latest_rebalance)}</strong></span>
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${t("common.performance")}</h3>
          <span class="card-subtitle">${s.featured_variant || "low_turnover"}</span>
        </div>
        ${renderMetrics(s.metrics, s.benchmark_metrics)}
        <p class="card-subtitle">${t("common.cost")}: ${s.cost_bps} ${t("common.bps")}</p>
      </div>
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.rebalanceGuide")}</h3></div>
        ${renderSlotRules(s)}
      </div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${t("common.performance")} · NAV</h3>
        <span class="card-subtitle">${navPeriodLabel(s)}</span>
      </div>
      <div class="chart-wrap"><canvas id="chart-composite"></canvas></div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${t("composite.top20")}</h3>
        <span class="card-subtitle">${t("common.holdingsAsOf")} ${fmtDate(s.holdings_as_of)} · ${s.holdings_all_count || s.holdings?.length || 0} ${lang === "zh" ? "只穿透持仓" : "look-through names"} · ${lang === "zh" ? "含漂移" : "drifted"}</span>
      </div>
      ${tableWrap(`<table>
          <thead><tr><th>${t("composite.sleeve")}</th><th>${t("common.asset")}</th><th>${t("common.weight")}</th><th>${t("common.premium")}</th></tr></thead>
          <tbody>${top20Rows}${cashRow}</tbody>
        </table>`)}
    </div>
    ${renderCompositeMonthEndSection(s.projected_month_end)}`;
}

function renderEtfPanel(s) {
  const el = document.getElementById("panel-etf");
  el.innerHTML = `
    ${renderActionCard("etf", s.holdings, s.latest_rebalance, "etf.actionTitle", "etf.actionDesc", s.holdings_as_of)}
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${t("common.performance")}</h3>
          <span class="card-subtitle">${s.featured_variant}</span>
        </div>
        ${renderMetrics(s.metrics, s.benchmark_metrics)}
        <p class="card-subtitle">${t("common.cost")}: ${s.cost_bps} ${t("common.bps")}</p>
      </div>
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.rebalanceGuide")}</h3></div>
        ${renderGuide("etf")}
      </div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${t("common.performance")} · NAV</h3>
        <span class="card-subtitle">${navPeriodLabel(s)}</span>
      </div>
      <div class="chart-wrap"><canvas id="chart-etf"></canvas></div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${t("common.holdings")}</h3>
        <span class="card-subtitle">${t("common.holdingsAsOf")} ${fmtDate(s.holdings_as_of)} · ${lang === "zh" ? "月内漂移权重" : "drifted weights"}</span>
      </div>
      ${tableWrap(`<table>
          <thead><tr><th>${t("common.asset")}</th><th>${t("common.weight")}</th><th></th></tr></thead>
          <tbody>
            ${s.holdings
              .map(
                (h) => `
              <tr>
                <td><span class="symbol-badge">${h.symbol}</span>${lang === "zh" ? h.name : h.name_en || ETF_NAMES_EN[h.symbol] || h.name}</td>
                <td>${pct(h.weight, 1)}</td>
                <td><div class="weight-bar-wrap"><div class="weight-bar"><div class="weight-bar-fill" style="width:${h.weight * 100}%"></div></div></div></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>`)}
    </div>
    ${renderProjectionSection("etf", s.projected_month_end)}`;
}

function renderAhPanel(s) {
  const el = document.getElementById("panel-ah");
  el.innerHTML = `
    ${renderActionCard("ah", s.holdings, s.latest_rebalance, "ah.actionTitle", "ah.actionDesc", s.holdings_as_of)}
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.performance")}</h3></div>
        ${renderMetrics(s.metrics, s.benchmark_metrics)}
        <p class="card-subtitle">${t("common.cost")}: ${s.cost_bps} ${t("common.bps")} · ~${s.universe_pairs} AH pairs</p>
      </div>
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.rebalanceGuide")}</h3></div>
        ${renderGuide("ah")}
      </div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">NAV</h3>
        <span class="card-subtitle">${navPeriodLabel(s)}</span>
      </div>
      <div class="chart-wrap"><canvas id="chart-ah"></canvas></div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${t("common.holdings")}</h3>
        <span class="card-subtitle">${t("common.holdingsAsOf")} ${fmtDate(s.holdings_as_of)} · ${lang === "zh" ? "月内漂移权重" : "drifted weights"}</span>
      </div>
      ${tableWrap(`<table>
          <thead><tr><th>${t("common.asset")}</th><th>${t("common.weight")}</th><th>${t("common.premium")}</th></tr></thead>
          <tbody>
            ${s.holdings
              .map((h) => {
                const prem = h.ah_premium;
                const cls = prem < 0 ? "discount" : "premium";
                const label = prem < 0 ? t("common.discount") : t("common.premiumLabel");
                return `
              <tr>
                <td>${displayPairLabel(h)}</td>
                <td>${pct(h.weight, 1)}</td>
                <td><span class="premium-tag ${cls}">${label} ${pct(Math.abs(prem), 1)}</span></td>
              </tr>`;
              })
              .join("")}
          </tbody>
        </table>`)}
    </div>
    ${renderProjectionSection("ah", s.projected_month_end)}`;
}

function fmtRatioPct(v, digits = 3) {
  if (v == null || Number.isNaN(v)) return "—";
  return `${Number(v).toFixed(digits)}%`;
}

function renderMarginM2Section(m) {
  if (m == null || m.ratio_pct == null) return "";
  const vetoOn = !!m.veto_active;
  const note = lang === "zh" ? m.note_zh : m.note_en;
  const sample = `${fmtDate(m.sample_start)} – ${fmtDate(m.as_of)}`;
  return `
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${t("dividend.marginTitle")}</h3>
        <span class="card-subtitle">${t("dividend.marginAsOf")} ${fmtDate(m.as_of)}</span>
      </div>
      <div class="metrics-grid">
        <div class="metric">
          <div class="metric-value">${fmtRatioPct(m.ratio_pct)}</div>
          <div class="metric-label">${t("dividend.marginLevel")}</div>
        </div>
        <div class="metric">
          <div class="metric-value">${m.percentile_rank != null ? `P${Math.round(m.percentile_rank * 100)}` : "—"}</div>
          <div class="metric-label">${t("dividend.marginPercentile")}</div>
        </div>
        <div class="metric">
          <div class="metric-value">${fmtRatioPct(m.p80_threshold)}</div>
          <div class="metric-label">${t("dividend.marginP80")}</div>
        </div>
        <div class="metric">
          <div class="metric-value ${vetoOn ? "negative" : "positive"}">${vetoOn ? t("dividend.marginVetoOn") : t("dividend.marginVetoOff")}</div>
          <div class="metric-label">${t("dividend.marginVeto")}</div>
        </div>
      </div>
      <p class="card-subtitle" style="margin-top:12px">${t("dividend.marginSample")}: ${sample}</p>
      ${note ? `<p class="card-subtitle">${note}</p>` : ""}
      <div class="card-header" style="margin-top:16px">
        <h3 class="card-title" style="font-size:15px">${t("dividend.marginChart")}</h3>
      </div>
      <div class="chart-wrap"><canvas id="chart-dividend-margin-m2"></canvas></div>
    </div>`;
}

function renderMarginM2Chart(m) {
  const canvasId = "chart-dividend-margin-m2";
  const ctx = document.getElementById(canvasId);
  if (!ctx || !m?.history?.length) return;
  if (charts[canvasId]) charts[canvasId].destroy();

  const mobile = isMobileLayout();
  const labels = m.history.map((d) => d.date);
  const values = m.history.map((d) => d.ratio_pct);
  const p20 = m.percentiles?.p20;
  const p50 = m.percentiles?.p50;
  const p80 = m.p80_threshold ?? m.percentiles?.p80;
  const accent = cssVar("--accent") || "#0071e3";
  const accentSoft = cssVar("--accent-soft") || "rgba(0, 113, 227, 0.08)";
  const gridColor = cssVar("--chart-grid") || "rgba(0,0,0,0.05)";
  const tickColor = cssVar("--text-tertiary") || "#86868b";
  const tooltipBg = cssVar("--tooltip-bg") || "rgba(255,255,255,0.96)";
  const tooltipText = cssVar("--tooltip-text") || "#1d1d1f";
  const tooltipBorder = cssVar("--tooltip-border") || "rgba(0,0,0,0.08)";
  const band = (val, label, color, dash) =>
    val == null
      ? null
      : {
          label,
          data: labels.map(() => val),
          borderColor: color,
          borderWidth: 1.25,
          pointRadius: 0,
          borderDash: dash,
          tension: 0,
        };
  const datasets = [
    {
      label: t("dividend.marginTitle"),
      data: values,
      borderColor: accent,
      backgroundColor: accentSoft,
      borderWidth: mobile ? 2.5 : 2,
      pointRadius: 0,
      pointHitRadius: mobile ? 12 : 8,
      tension: 0.2,
      fill: true,
    },
    band(p20, "P20", "#aeaeb2", [2, 3]),
    band(p50, "P50", "#86868b", [4, 4]),
    band(p80, "P80", "#ff3b30", [6, 3]),
  ].filter(Boolean);

  charts[canvasId] = new Chart(ctx, {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          display: true,
          position: "bottom",
          labels: { boxWidth: 10, font: { size: mobile ? 10 : 11 }, color: tickColor },
        },
        tooltip: {
          backgroundColor: tooltipBg,
          titleColor: tooltipText,
          bodyColor: tooltipText,
          borderColor: tooltipBorder,
          borderWidth: 1,
          callbacks: {
            label(ctx) {
              const v = ctx.parsed.y;
              return `${ctx.dataset.label}: ${v == null ? "—" : fmtRatioPct(v)}`;
            },
          },
        },
      },
      scales: {
        x: {
          ticks: {
            maxTicksLimit: mobile ? 5 : 8,
            color: tickColor,
            font: { size: mobile ? 10 : 11 },
          },
          grid: { color: gridColor },
        },
        y: {
          ticks: {
            color: tickColor,
            font: { size: mobile ? 10 : 11 },
            callback: (v) => fmtRatioPct(v, 2),
          },
          grid: { color: gridColor },
        },
      },
    },
  });
}

function renderDividendPanel(s) {
  const stats =
    s.holding_stats
      ?.map((h) => `${lang === "zh" ? h.name : h.name_en || PAIR_NAMES_EN[h.symbol] || h.name} ${h.pct_months.toFixed(0)}%`)
      .join(" · ") || "";

  const el = document.getElementById("panel-dividend");
  el.innerHTML = `
    ${renderActionCard("dividend", s.holdings, s.latest_rebalance, "dividend.actionTitle", "dividend.actionDesc", s.holdings_as_of)}
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${t("common.performance")}</h3>
          <span class="card-subtitle">${s.featured_variant}</span>
        </div>
        ${renderMetrics(s.metrics, s.benchmark_metrics)}
        <p class="card-subtitle">${t("common.cost")}: ${s.cost_bps} ${t("common.bps")}</p>
        ${stats ? `<p class="card-subtitle">${t("dividend.holdingStats")}: ${stats}</p>` : ""}
      </div>
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.rebalanceGuide")}</h3></div>
        ${renderGuide("dividend")}
      </div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${t("common.performance")} · NAV</h3>
        <span class="card-subtitle">${navPeriodLabel(s)}</span>
      </div>
      <div class="chart-wrap"><canvas id="chart-dividend"></canvas></div>
    </div>
    ${renderMarginM2Section(s.margin_m2)}
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${t("common.holdings")}</h3>
        <span class="card-subtitle">${t("common.holdingsAsOf")} ${fmtDate(s.holdings_as_of)}</span>
      </div>
      ${tableWrap(`<table>
          <thead><tr><th>${t("common.asset")}</th><th>${t("common.weight")}</th><th></th></tr></thead>
          <tbody>
            ${s.holdings
              .map(
                (h) => `
              <tr>
                <td><span class="symbol-badge">${h.symbol}</span>${lang === "zh" ? h.name : h.name_en || PAIR_NAMES_EN[h.symbol] || h.name}</td>
                <td>${pct(h.weight, 1)}</td>
                <td><div class="weight-bar-wrap"><div class="weight-bar"><div class="weight-bar-fill" style="width:${h.weight * 100}%"></div></div></div></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>`)}
    </div>
    ${renderProjectionSection("dividend", s.projected_month_end)}`;
}

function renderEquityPanel(s) {
  const meta = s.event_study_meta || {};
  const bestMonths = meta.best_holding_months || 9;
  const metaLabel = t("equity.eventStudyMeta")
    .replace("{symbols}", meta.core_symbols ?? s.core_symbols ?? "—")
    .replace("{events}", meta.core_events ?? s.core_events ?? "—");

  const horizons = (s.event_study || [])
    .map((h) => {
      const months = h.horizon_months;
      const recommended = months === bestMonths;
      return `
    <div class="horizon-card${recommended ? " recommended" : ""}">
      <div class="period">${months}${t("equity.months")}${recommended ? ` · ${t("equity.recommendedHold")}` : ""}</div>
      <div class="alpha">+${pct(h.mean_excess_return, 1)}</div>
      <div class="tstat">t = ${h.excess_t_stat.toFixed(1)}</div>
    </div>`;
    })
    .join("");

  const watchlistRows =
    s.watchlist && s.watchlist.length
      ? s.watchlist
          .map(
            (w) => `
        <tr>
          <td><span class="symbol-badge">${w.symbol}</span>${lang === "zh" ? w.name : w.name_en || STOCK_NAMES_EN[w.symbol] || w.name}</td>
          <td>${w.announcement_time}</td>
          <td class="cell-title">${w.title}</td>
        </tr>`
          )
          .join("")
      : "";

  const el = document.getElementById("panel-equity");
  el.innerHTML = `
    ${renderActionCard(
      "equity",
      s.holdings,
      s.latest_rebalance,
      "equity.actionTitle",
      "equity.actionDesc",
      s.holdings_as_of,
      `<span>${t("common.nextRebalance")}: <strong>${t("equity.nextRebalance")}</strong></span>`
    )}
    ${s.slot_meta ? `<p class="note-text">${slotMetaLabel(s)}</p>` : ""}
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.performance")}</h3></div>
        ${renderMetrics(s.metrics, s.benchmark_metrics)}
        <p class="card-subtitle">${t("equity.coreEvents")}: ${s.core_events} · ${t("equity.symbols")}: ${s.core_symbols}</p>
      </div>
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("equity.eventStudy")}</h3></div>
        <p class="card-subtitle">${metaLabel}</p>
        <div class="horizon-grid">${horizons}</div>
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.rebalanceGuide")}</h3></div>
        ${renderSlotRules(s)}
      </div>
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.holdings")}</h3></div>
        ${tableWrap(`<table>
            <thead><tr><th>${t("common.asset")}</th><th>${t("common.weight")}</th></tr></thead>
            <tbody>
              ${s.holdings
                .map(
                  (h) => `
                <tr>
                  <td><span class="symbol-badge">${h.symbol}</span>${lang === "zh" ? h.name : h.name_en || STOCK_NAMES_EN[h.symbol] || h.name}</td>
                  <td>${pct(h.weight, 0)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>`)}
      </div>
    </div>
    ${renderEquityMonthEndSection(s.projected_month_end)}
    <div class="card" style="margin-top:16px">
      <div class="card-header"><h3 class="card-title">${t("equity.researchTitle")}</h3></div>
      ${renderGuide("equity")}
    </div>
    ${
      watchlistRows
        ? `
    <div class="card" style="margin-top:20px">
      <div class="card-header">
        <h3 class="card-title">${t("equity.watchlist")}</h3>
        <span class="card-subtitle">${s.watchlist_month}</span>
      </div>
      ${tableWrap(`<table>
          <thead><tr><th>${t("common.asset")}</th><th>${lang === "zh" ? "公告日" : "Announced"}</th><th>${lang === "zh" ? "公告标题" : "Title"}</th></tr></thead>
          <tbody>${watchlistRows}</tbody>
        </table>`)}
    </div>`
        : ""
    }
    <div class="card" style="margin-top:20px">
      <div class="card-header">
        <h3 class="card-title">NAV</h3>
        <span class="card-subtitle">${navPeriodLabel(s)}</span>
      </div>
      <div class="chart-wrap"><canvas id="chart-equity"></canvas></div>
    </div>`;
}

const CB_VARIANT_LABELS = {
  zh: {
    investable_ew: "可投等权",
    double_low: "双低 Top20",
    double_low_buffer: "双低缓冲",
    double_low_mom: "双低去弱动量",
    low_price: "低价",
    low_premium: "低溢价",
    amend: "下修博弈",
    equity_like_mom: "偏股动量",
    discount: "转股折价",
    double_low_cost20: "双低 20bp",
  },
  en: {
    investable_ew: "Investable EW",
    double_low: "Double-low top 20",
    double_low_buffer: "Double-low buffer",
    double_low_mom: "Double-low ex weak momentum",
    low_price: "Low price",
    low_premium: "Low premium",
    amend: "Reset-clause",
    equity_like_mom: "Equity-like momentum",
    discount: "Conversion discount",
    double_low_cost20: "Double-low 20 bps",
  },
};

function cbVariantName(name) {
  return (CB_VARIANT_LABELS[lang] || CB_VARIANT_LABELS.zh)[name] || name;
}

function fmtPctOrDash(value, digits = 1) {
  return value == null || Number.isNaN(Number(value)) ? "—" : pct(Number(value), digits);
}

function fmtNumOrDash(value, digits = 2) {
  return value == null || Number.isNaN(Number(value)) ? "—" : Number(value).toFixed(digits);
}

function renderCbVerdict(s) {
  const items = [
    { label: lang === "zh" ? "双低绝对收益" : "Double-low absolute", ok: s.verdict?.absolute },
    { label: lang === "zh" ? "双低超额" : "Double-low excess", ok: s.verdict?.excess },
    { label: lang === "zh" ? "涨停滞后绝对" : "Limit-up absolute", ok: s.limit_up_verdict?.absolute },
    { label: lang === "zh" ? "涨停滞后超额" : "Limit-up excess", ok: s.limit_up_verdict?.excess },
  ];
  return `<div class="projection-changes" style="margin-bottom:16px">
    ${items
      .map(
        (item) =>
          `<span class="change-tag ${item.ok ? "entry" : "exit"}">${item.label}: ${item.ok ? t("cb.pass") : t("cb.fail")}</span>`
      )
      .join("")}
  </div>
  <p class="note-text">${s.data_detail || ""}</p>`;
}

function renderCbHoldingsTable(rows) {
  if (!rows?.length) return `<p class="note-text">—</p>`;
  return tableWrap(`<table>
    <thead><tr>
      <th>${t("common.asset")}</th>
      <th>${lang === "zh" ? "正股" : "Stock"}</th>
      <th>${t("common.weight")}</th>
      <th>${lang === "zh" ? "价格" : "Price"}</th>
      <th>${lang === "zh" ? "溢价" : "Premium"}</th>
      <th>${lang === "zh" ? "双低" : "Double-low"}</th>
      <th>${lang === "zh" ? "余额(亿)" : "Remain (¥100m)"}</th>
    </tr></thead>
    <tbody>
      ${rows
        .map(
          (h) => `<tr>
            <td><span class="symbol-badge">${h.symbol}</span>${lang === "zh" ? h.name : h.name_en || h.name}</td>
            <td>${h.stk_name || "—"}</td>
            <td>${pct(h.weight, 1)}</td>
            <td>${fmtNumOrDash(h.close, 2)}</td>
            <td>${fmtPctOrDash(h.premium, 1)}</td>
            <td>${fmtNumOrDash(h.double_low, 1)}</td>
            <td>${fmtNumOrDash(h.remain_yi, 2)}</td>
          </tr>`
        )
        .join("")}
    </tbody>
  </table>`);
}

function renderCbPanel(s) {
  const el = document.getElementById("panel-cb");
  const snap = s.snapshot || {};
  const factorName = {
    median_price: lang === "zh" ? "价格中位数" : "Median price",
    median_premium: lang === "zh" ? "溢价中位数" : "Median premium",
    median_double_low: lang === "zh" ? "双低中位数" : "Median double-low",
  };
  const quintileRows = (s.quintiles || [])
    .map(
      (row) => `<tr>
        <td>${factorName[row.factor] || row.factor}</td>
        <td>Q${row.quintile}</td>
        <td>${row.n}</td>
        <td>${fmtPctOrDash(row.mean_63d, 2)}</td>
      </tr>`
    )
    .join("");
  el.innerHTML = `
    ${renderActionCard("cb", s.holdings || [], s.latest_rebalance, "cb.actionTitle", "cb.actionDesc", s.holdings_as_of)}
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${lang === "zh" ? "当前估值" : "Valuation now"}</h3>
        <span class="card-subtitle">${fmtDate(snap.date)} · ${lang === "zh" ? "价格样本" : "price names"} ${snap.n_price ?? "—"} · ${lang === "zh" ? "溢价样本" : "premium names"} ${snap.n_premium ?? "—"}</span>
      </div>
      <div class="metrics-grid">
        <div class="metric"><div class="metric-value">${fmtNumOrDash(snap.median_price, 1)}</div><div class="metric-label">${lang === "zh" ? "价格中位数" : "Median price"}</div></div>
        <div class="metric"><div class="metric-value">${fmtNumOrDash(snap.mean_price, 1)}</div><div class="metric-label">${lang === "zh" ? "价格平均数" : "Mean price"}</div></div>
        <div class="metric"><div class="metric-value">${fmtPctOrDash(snap.median_premium, 1)}</div><div class="metric-label">${lang === "zh" ? "溢价中位数" : "Median premium"}</div></div>
        <div class="metric"><div class="metric-value">${fmtPctOrDash(snap.mean_premium, 1)}</div><div class="metric-label">${lang === "zh" ? "溢价平均数" : "Mean premium"}</div></div>
      </div>
      <p class="note-text">${lang === "zh"
        ? `双低中位数 ${fmtNumOrDash(snap.median_double_low, 1)}，过去 36 个月的 ${fmtPctOrDash(snap.double_low_percentile, 0)} 分位（越高越贵）。当前仓位 ${fmtPctOrDash(s.position, 0)}。上一笔 ${s.last_trade || "—"}。`
        : `Median double-low ${fmtNumOrDash(snap.median_double_low, 1)} is at the ${fmtPctOrDash(snap.double_low_percentile, 0)} percentile of the prior 36 months (higher means richer). Current weight ${fmtPctOrDash(s.position, 0)}. Last trade ${s.last_trade || "—"}.`}</p>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${t("common.performance")}</h3>
          <span class="card-subtitle">${lang === "zh" ? "20% 分位买入 / 80% 分位卖出" : "Buy at the 20th, sell at the 80th"}</span>
        </div>
        ${renderMetrics(s.metrics, s.benchmark_metrics)}
        <p class="card-subtitle">IR ${fmtNumOrDash(s.metrics?.ir, 2)} · ${lang === "zh" ? "分年超额胜率" : "Positive-excess years"} ${fmtPctOrDash(s.metrics?.year_hit_rate, 0)} · ${t("common.cost")}: ${s.cost_bps} ${t("common.bps")}</p>
        <p class="note-text">${s.note_zh && lang === "zh" ? s.note_zh : s.note_en || ""}</p>
      </div>
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t("common.rebalanceGuide")}</h3></div>
        ${renderGuide("cb")}
      </div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${lang === "zh" ? "择时净值 vs 一直持有" : "Timing NAV vs buy and hold"}</h3>
        <span class="card-subtitle">${navPeriodLabel(s)}</span>
      </div>
      <div class="chart-wrap"><canvas id="chart-cb"></canvas></div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div class="card-header">
        <h3 class="card-title">${lang === "zh" ? "便宜档之后 63 个交易日的 ETF 收益" : "ETF return over the next 63 sessions"}</h3>
        <span class="card-subtitle">${lang === "zh" ? "Q1 最便宜，Q5 最贵。分档只用当时已有的历史。" : "Q1 is cheapest, Q5 is richest. Buckets use only history available at the time."}</span>
      </div>
      ${tableWrap(`<table>
        <thead><tr>
          <th>${lang === "zh" ? "指标" : "Measure"}</th>
          <th>${lang === "zh" ? "分档" : "Bucket"}</th>
          <th>N</th>
          <th>${lang === "zh" ? "平均收益" : "Mean return"}</th>
        </tr></thead>
        <tbody>${quintileRows}</tbody>
      </table>`)}
    </div>
    <div class="card">
      <div class="card-header"><h3 class="card-title">${t("cb.yearly")}</h3></div>
      ${tableWrap(`<table>
        <thead><tr>
          <th>${lang === "zh" ? "年份" : "Year"}</th>
          <th>${lang === "zh" ? "择时" : "Timing"}</th>
          <th>${lang === "zh" ? "一直持有" : "Buy and hold"}</th>
          <th>${lang === "zh" ? "超额" : "Excess"}</th>
        </tr></thead>
        <tbody>
          ${(s.yearly || []).map((row) => `<tr>
            <td>${row.year}</td>
            <td>${fmtPctOrDash(row.strategy, 1)}</td>
            <td>${fmtPctOrDash(row.benchmark, 1)}</td>
            <td>${fmtPctOrDash(row.excess, 1)}</td>
          </tr>`).join("")}
        </tbody>
      </table>`)}
    </div>`;
}


function renderAll() {
  if (!data) return;
  destroyAllCharts();
  renderPanelSafe("composite", renderCompositePanel);
  renderPanelSafe("etf", renderEtfPanel);
  renderPanelSafe("ah", renderAhPanel);
  renderPanelSafe("dividend", renderDividendPanel);
  renderPanelSafe("equity", renderEquityPanel);
  renderPanelSafe("cb", renderCbPanel);
  document.getElementById("data-timestamp").textContent = `${t("common.updated")}: ${data.generated_at}`;
  initChartFor(activeStrategy);
}

function switchStrategy(key) {
  activeStrategy = key;
  document.querySelectorAll(".segment-btn").forEach((btn) => {
    const active = btn.dataset.strategy === key;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active);
  });
  document.querySelectorAll(".strategy-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${key}`);
  });
  initChartFor(key);
}

async function init() {
  applyTheme();
  applyI18n();

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", theme);
    applyTheme();
    renderAll();
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      localStorage.setItem("lang", lang);
      applyI18n();
      renderAll();
    });
  });

  document.querySelectorAll(".segment-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchStrategy(btn.dataset.strategy));
  });

  try {
    const res = await fetch(dataUrl(`data/strategies.json?v=${APP_VERSION}`));
    if (!res.ok) throw new Error(`strategies.json HTTP ${res.status}`);
    data = await res.json();
    await loadAllNav();
    document.getElementById("loading").classList.add("hidden");
    document.getElementById("panels").classList.remove("hidden");
    renderAll();
  } catch (err) {
    document.getElementById("loading").textContent =
      lang === "zh" ? "加载失败，请通过本地服务器打开。" : "Failed to load data. Serve via local HTTP server.";
    console.error(err);
  }
}

document.addEventListener("DOMContentLoaded", init);

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (!data) return;
    destroyAllCharts();
    chartsReady = {};
    initChartFor(activeStrategy);
  }, 180);
});
