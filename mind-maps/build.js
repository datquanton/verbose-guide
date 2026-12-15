// Builds CFA-Level-III-Formula-Mind-Maps.pdf: a method page, one map per curriculum book, and a
// recall sheet for each map (same layout, formulas left blank).
// usage: NODE_PATH=<folder holding node_modules with katex> node mind-maps/build.js
// Needs the npm package `katex` and Playwright's Chromium.
const fs = require('fs');
const path = require('path');
const katex = require('katex');
const { chromium } = require('playwright');

const KATEX_CSS = path.join(path.dirname(require.resolve('katex')), 'katex.min.css');
const OUT = path.resolve(__dirname, '..', 'CFA-Level-III-Formula-Mind-Maps.pdf');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = s => s.split('$').map((p, i) => (i % 2 ? katex.renderToString(p, { throwOnError: true, output: 'html' }) : esc(p))).join('');

// Position colours: the same clock position has the same colour in every map.
const POS = ['#257de0', '#f47230', '#00a383', '#c98500', '#d6568f', '#008a17'];

// A card: [VERB, the question it answers, words in the stem that should trigger it, flow?, leaves]
// A leaf: [name, content]; math goes between $...$. A legend from KEYS (below) is added as a third item. flow = true draws arrows between the leaves.
const BOOKS = [
  { layout: 'voyage', nick: 'The Voyage', how: 'Snake through the ports: down the first column, up the second, down the third.', icons: ['🌦️', '🏷️', '🧭', '🗺️', '⚖️', '⚓'], tags: ['read the weather', 'price the cargo', 'check the compass', 'choose the route', 'balance the load', 'hold the course'], n: 1, title: 'Asset Allocation', colour: '#0f766e',
    spine: 'Forecast the world, price the assets, fix the risk numbers, pick the mix, see where the risk sits, keep it there.',
    cards: [
      ['FORECAST THE ECONOMY', 'What will growth and policy rates be?', 'trend growth · output gap · central bank · policy mix', false, [
        ['Trend growth', 'labour inputs + labour productivity'],
        ['Taylor rule', '$i^{*} = r_n + \\pi_e + \\tfrac12(\\hat Y_e - \\hat Y_{tr}) + \\tfrac12(\\pi_e - \\pi_{tgt})$'],
        ['Macro identity', '$X - M = (S - I) + (T - G)$'],
        ['Forward exchange rate', '$F = S \\times \\dfrac{1 + i_{price}}{1 + i_{base}}$']]],
      ['PRICE THE ASSETS', 'What should each asset class return?', 'dividend yield · buybacks · integration · cap rate', false, [
        ['Grinold-Kroner', '$\\dfrac{D}{P} - \\Delta S + (i + g) + \\Delta\\dfrac{P}{E}$'],
        ['Singer-Terhaar premium', '$\\varphi\\,\\rho\\,(\\sigma\\,SR_G) + (1-\\varphi)\\,(\\sigma\\,SR_G) + \\text{illiquidity}$'],
        ['Expected return', '$R_f$ + risk premium'],
        ['Real estate', 'cap rate + NOI growth − %Δ cap rate']]],
      ['FIX THE RISK NUMBERS', 'Can I trust the reported volatility?', 'appraisal-based · smoothed · serial correlation', true, [
        ['Smoothed return', '$R_t = (1-\\lambda)\\,r_t + \\lambda\\,R_{t-1}$'],
        ['True variance', '$\\text{var}(r) = \\dfrac{1+\\lambda}{1-\\lambda}\\,\\text{var}(R)$'],
        ['True volatility', 'take the square root of that factor'],
        ['Volatility clusters (ARCH)', '$\\sigma_t^2 = \\gamma + \\alpha\\sigma_{t-1}^2 + \\beta\\eta_t^2$']]],
      ['PICK THE MIX', 'Which allocation is best for this investor?', 'risk aversion · candidate allocations · liabilities', false, [
        ['Utility', '$U = E(R) - 0.005\\,\\lambda\\,\\sigma^2$  (inputs in %)'],
        ['Surplus return', '$\\dfrac{\\Delta A - \\Delta L}{A_0}$'],
        ['Funding ratio', '$\\dfrac{MV(\\text{assets})}{PV(\\text{liabilities})}$'],
        ['Risk parity', '$w_i\\,\\text{Cov}(R_i, R_P) = \\sigma_P^2 / n$']]],
      ['SEE WHERE THE RISK SITS', 'Is the risk budget optimal?', 'beta to the portfolio · contribution to risk', true, [
        ['Marginal contribution', '$MCTR_i = \\beta_{i,P} \\times \\sigma_P$'],
        ['Absolute contribution', '$ACTR_i = w_i \\times MCTR_i$   (they sum to $\\sigma_P$)'],
        ['Share of risk', '$w_i \\times \\beta_{i,P}$'],
        ['Optimal when', '$\\dfrac{E(R_i) - R_f}{MCTR_i}$ is equal for every asset']]],
      ['KEEP IT THERE', 'When do I rebalance?', 'corridor · taxable account · transaction costs', false, [
        ['After tax', '$r(1-t)$ and $\\sigma(1-t)$'],
        ['After-tax corridor', '$RR_{at} = \\dfrac{RR_{pt}}{1-t}$'],
        ['Wider band', 'higher costs, risk tolerance, correlation, illiquidity'],
        ['Narrower band', 'higher volatility']]],
    ] },
  { layout: 'tower', nick: 'The Tower', how: 'Built from the ground up: start at floor 1 and climb.', icons: ['🧱', '📏', '🧮', '🏗️', '🏦', '🧾'], tags: ['the foundation', 'the measuring tape', 'stack the storeys', 'the crane', 'the inspection', 'the bill'], n: 2, title: 'Portfolio Construction', colour: '#1d4ed8',
    spine: 'Shape the equity book, measure the bond, add up its return, lever it, check the institution can pay, count the cost of trading.',
    cards: [
      ['SHAPE THE EQUITY BOOK', 'How concentrated, how far from the benchmark?', 'weights of holdings · benchmark · tracking', false, [
        ['Concentration', '$HHI = \\sum w_i^2$'],
        ['Effective number of stocks', '$1 / HHI$'],
        ['Excess return', '$R_P - R_B$'],
        ['Tracking error', '$\\sigma(R_P - R_B)$']]],
      ['MEASURE THE BOND', 'How much does price move with yield?', 'Macaulay · basis point · embedded option', true, [
        ['Modified duration', '$\\dfrac{\\text{MacDur}}{1 + y}$'],
        ['Money duration', '$MV \\times \\text{ModDur}$'],
        ['Value of a basis point', '$MV \\times \\text{ModDur} \\times 0.0001$'],
        ['Effective duration (options)', '$\\dfrac{PV_- - PV_+}{2\\,\\Delta y\\,PV_0}$']]],
      ['ADD UP THE RETURN', 'What should the bond earn over the horizon?', 'coupon · price in one year · view on yields', true, [
        ['Yield income', 'annual coupon ÷ price'],
        ['+ Rolldown', '$(P_{end} - P_0) / P_0$   (the two make the rolling yield)'],
        ['+ Price change from the view', '$-D\\,\\Delta y + \\tfrac12\\,C\\,(\\Delta y)^2$'],
        ['− Credit losses ± currency', '$R_{DC} = (1+R_{FC})(1+R_{FX}) - 1$']]],
      ['LEVER IT', 'What does borrowing add?', 'repo · borrowed funds · margin', false, [
        ['Leveraged return', '$r_P = r_I + \\dfrac{V_B}{V_E}\\,(r_I - r_B)$'],
        ['Repo interest', 'principal × repo rate × days ÷ 360'],
        ['Futures leverage', '(notional − margin) ÷ margin'],
        ['Rebate rate', 'collateral earnings rate − lending fee']]],
      ['CAN THE INSTITUTION PAY?', 'Is it funded, and how rate-sensitive is it?', 'pension · endowment spending · bank · commitment', false, [
        ['Funded ratio', 'plan assets ÷ PV of obligations'],
        ['Hybrid spending', '$w$(last spending × (1 + inflation)) + $(1-w)$(rate × average AUM)'],
        ['Duration of equity', '$\\dfrac{A}{E}D_A - \\left(\\dfrac{A}{E} - 1\\right)D_L\\dfrac{\\Delta i}{\\Delta y}$'],
        ['Private fund NAV', '$NAV_{t-1}(1+G) + C_t - D_t$,  $C_t = RC_t(CC - PIC)$']]],
      ['COUNT THE TRADING COST', 'What did the trade cost against the quote?', 'bid · ask · VWAP', true, [
        ['Midquote', '(bid + ask) ÷ 2'],
        ['Effective spread (buy)', '2 × (trade price − midquote)'],
        ['Cost in money', 'trade size × (trade price − midquote)'],
        ['VWAP cost', 'trade size × (trade VWAP − market VWAP)']]],
    ] },
  { layout: 'race', nick: 'The Race', how: 'One lap, clockwise: along the top straight, back along the bottom.', icons: ['⏱️', '🆚', '🔍', '⚖️', '📉', '💰'], tags: ['the stopwatch', 'the rival lane', 'the replay', 'the judges', 'the crashes', 'the prize money'], n: 3, title: 'Performance Measurement', colour: '#be185d',
    spine: 'Measure the return, compare it with a benchmark, explain the gap, judge it against risk, look at the downside, set the fee.',
    cards: [
      ['MEASURE', 'What was the return, by the rules?', 'external cash flow · composite · GIPS', true, [
        ['Cash-flow weight', '$w_i$ = days left after the flow ÷ days in the period'],
        ['Modified Dietz', '$\\dfrac{V_1 - V_0 - CF}{V_0 + \\sum CF_i\\,w_i}$'],
        ['Time-weighted return', '$(1+r_1)(1+r_2)\\cdots(1+r_n) - 1$'],
        ['Composite', 'weight by beginning value; report dispersion']]],
      ['COMPARE', 'Against what, and how big is the gap?', 'benchmark return · market index · style', false, [
        ['Arithmetic excess', '$R - B$'],
        ['Geometric excess', '$\\dfrac{R - B}{1 + B}$'],
        ['Decomposition', '$P = M + S + A$'],
        ['Style and active', '$S = B - M$,  $A = P - B$']]],
      ['EXPLAIN THE GAP', 'Was it weighting or picking?', 'sector weights and returns for portfolio and benchmark', false, [
        ['Allocation', '$(w_i - W_i)(B_i - B)$'],
        ['Selection', '$W_i\\,(R_i - B_i)$'],
        ['Interaction', '$(w_i - W_i)(R_i - B_i)$'],
        ['The three sum to', '$R - B$   (BHB allocation uses $B_i$ alone)']]],
      ['JUDGE AGAINST RISK', 'Was the return worth the risk taken?', 'standard deviation · beta · tracking error · alpha', false, [
        ['Sharpe, Treynor', '$\\dfrac{R_P - R_f}{\\sigma_P}$,  $\\dfrac{R_P - R_f}{\\beta_P}$'],
        ['Information ratio', '$\\dfrac{R_P - R_B}{\\sigma(R_P - R_B)}$'],
        ['Appraisal ratio', '$\\dfrac{\\alpha}{\\sigma_\\varepsilon}$,  $\\alpha = R_P - [R_f + \\beta(R_M - R_f)]$'],
        ['Rule', 'always return ÷ risk; only the risk measure changes']]],
      ['LOOK AT THE DOWNSIDE', 'How bad were the bad periods?', 'target return · up and down markets · peak', false, [
        ['Sortino', '$\\dfrac{R_P - r_T}{\\sigma_{down}}$'],
        ['Capture', 'manager return ÷ benchmark return, in up and in down periods'],
        ['Capture ratio', 'upside capture ÷ downside capture'],
        ['Maximum drawdown', 'lowest $(V_t - V_{peak}) / V_{peak}$']]],
      ['SET THE FEE', 'How is the manager paid?', 'base fee · sharing rate · cap', false, [
        ['Symmetric', 'base + share of performance, up or down'],
        ['Bonus', 'the higher of base, or base + share of gains'],
        ['Capped', 'the bonus fee, limited to a maximum'],
        ['Check', 'who bears the downside, and is risk-taking encouraged?']]],
    ] },
  { layout: 'panel', nick: 'The Control Room', how: 'Two banks of switches: options down the left, overlays down the right.', icons: ['⚖️', '☂️', '🪜', '🎚️', '🌪️', '💱'], tags: ['the balance', 'the umbrella', 'the ladder', 'the dial', 'the storm gauge', 'the exchange booth'], n: 4, title: 'Derivatives and Risk Management', colour: '#c2410c',
    spine: 'Tie the options together, protect a stock, build a spread, change the exposure, trade volatility and rates, handle the currency.',
    cards: [
      ['TIE THE OPTIONS TOGETHER', 'How are the call, the put and the stock linked?', 'European options · same strike and expiry · synthetic', true, [
        ['Put-call parity', '$S_0 + p_0 = c_0 + \\dfrac{X}{(1+r)^T}$'],
        ['With a forward', '$\\dfrac{F_0}{(1+r)^T} + p_0 = c_0 + \\dfrac{X}{(1+r)^T}$'],
        ['Synthetic long forward', '$c_0 - p_0 = \\dfrac{F_0 - X}{(1+r)^T}$'],
        ['Any position', 'profit = value at expiry − initial cost']]],
      ['PROTECT A STOCK', 'What are the best case, worst case and breakeven?', 'owns the shares · sells a call · buys a put', false, [
        ['Covered call', 'max gain $X - S_0 + c$;  breakeven $S_0 - c$'],
        ['Protective put', 'max loss $S_0 - X + p$;  breakeven $S_0 + p$'],
        ['Collar', 'gain $X_H - S_0 - p + c$;  loss $S_0 - X_L + p - c$'],
        ['Collar breakeven', '$S_0 + p - c$']]],
      ['BUILD A SPREAD', 'How much can a two-option position make or lose?', 'two strikes · net premium · straddle', false, [
        ['Any vertical spread', 'max gain + max loss = $X_H - X_L$'],
        ['Paid a net premium', 'max loss = net premium'],
        ['Breakeven', 'call spread $X_L$ + net;  put spread $X_H$ − net'],
        ['Long straddle', 'breakeven $X \\pm (c + p)$']]],
      ['CHANGE THE EXPOSURE', 'How many contracts close the gap?', 'target beta · target duration · futures price', false, [
        ['One recipe', 'gap ÷ exposure of one contract'],
        ['Equity futures', '$\\dfrac{\\beta_T - \\beta_S}{\\beta_f} \\times \\dfrac{S}{F}$'],
        ['Bond futures', '$\\dfrac{BPV_T - BPV_P}{BPV_{CTD}} \\times CF$'],
        ['Swap notional', '$\\dfrac{MDUR_T - MDUR_P}{MDUR_S} \\times MV_P$']]],
      ['TRADE VOLATILITY AND RATES', 'What does the view on volatility or policy pay?', 'vega notional · strike · fed funds futures', false, [
        ['Variance swap payoff', '$N_{var}(\\sigma^2 - X^2)$,  $N_{var} = \\dfrac{\\text{vega notional}}{2X}$'],
        ['Annualise volatility', '$\\sigma_{monthly} \\times \\sqrt{252/21}$'],
        ['Probability of a rate move', '(implied rate − current rate) ÷ size of the move'],
        ['Swap direction', 'pay fixed gains when rates rise; receive fixed when they fall']]],
      ['HANDLE THE CURRENCY', 'What is the return and risk in my own currency?', 'foreign asset · hedge ratio · bid and offer', true, [
        ['Return', '$R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$'],
        ['Risk', '$\\sigma_{DC}^2 = \\sigma_{FC}^2 + \\sigma_{FX}^2 + 2\\rho\\,\\sigma_{FC}\\,\\sigma_{FX}$'],
        ['Hedge ratio', '$h = \\rho \\times \\dfrac{\\sigma_{DC}}{\\sigma_{FX}}$'],
        ['Forward quote', 'buying the base → offer side: spot + points']]],
    ] },
  { layout: 'stairs', nick: 'The Staircase', how: 'Each step is a wider duty: climb from yourself to the CFA name.', icons: ['🧍', '📈', '🤝', '🏢', '📝', '🎓'], tags: ['you', 'the market', 'the client', 'the firm', 'the work', 'the name'], n: 5, title: 'Ethical and Professional Standards', colour: '#b91c1c',
    spine: 'Start with yourself, then the markets, the client, the employer, the work and its conflicts, and last the CFA name.',
    cards: [
      ['I · YOURSELF', 'Did the person act with integrity and skill?', 'local law · gift · exaggeration · dishonest act', false, [
        ['A  Knowledge of the law', 'follow the stricter rule; leave, do not just stay silent'],
        ['B  Independence and objectivity', 'refuse gifts that could sway judgement'],
        ['C  Misrepresentation', 'no guarantees, no plagiarism, no omissions'],
        ['D  Misconduct · E  Competence', 'no dishonesty; have the skill for the task']]],
      ['II · THE MARKETS', 'Was the market kept fair?', 'insider · not yet announced · rumour · wash trades', false, [
        ['A  Material nonpublic information', 'do not act, do not pass it on'],
        ['Mosaic theory', 'public + non-material pieces are allowed'],
        ['B  Market manipulation', 'no false prices, volumes or rumours'],
        ['If you hold inside information', 'tell compliance, press for disclosure, wait']]],
      ['III · THE CLIENT', 'Was the client put first and treated fairly?', 'allocation · IPO · policy statement · track record', false, [
        ['A  Loyalty, prudence, care', 'client assets serve the client: best execution'],
        ['B  Fair dealing', 'allocate pro rata; tell all clients together'],
        ['C  Suitability', 'judge against the whole portfolio and the IPS'],
        ['D  Performance · E  Confidentiality', 'fair, complete record; keep client information private']]],
      ['IV · THE EMPLOYER', 'Was the employer harmed or kept in the dark?', 'resigning · side job · team member broke a rule', false, [
        ['A  Loyalty', 'no soliciting clients or taking records before leaving'],
        ['Allowed after leaving', 'skill, memory and public information'],
        ['B  Additional compensation', 'written consent before accepting'],
        ['C  Supervisors', 'adequate procedures; act at once on a breach']]],
      ['V and VI · THE WORK AND ITS CONFLICTS', 'Was the research sound and the conflict disclosed?', 'report · model change · owns the stock · referral', false, [
        ['V A  Diligence and reasonable basis', 'check sources, including third-party research'],
        ['V B  Communication · V C  Records', 'separate fact from opinion; keep the support'],
        ['VI A  Disclosure of conflicts', 'avoid them, or disclose in plain language to clients and employer'],
        ['VI B  Priority · VI C  Referral fees', 'client, then employer, then self; disclose fees']]],
      ['VII · THE CFA NAME', 'Was the program or the designation misused?', 'exam content · "CFA Level III" · complaint', true, [
        ['A  Conduct in the program', 'never reveal what was on an exam'],
        ['B  Reference to the designation', 'no partial designation; no claim of better results'],
        ['Disciplinary process', 'trigger → staff inquiry → designated officer'],
        ['Outcome', 'no action, cautionary letter, or sanction; a rejected sanction goes to a panel']]],
    ] },
  { layout: 'metro', nick: 'The Metro', how: 'Two lines, one terminus: ride the Equity line, then the Bond line, and both end at Trade it.', icons: ['🧭', '🛠️', '🔗', '📈', '💳', '🚉'], tags: ['Index station', 'Active station', 'Liability station', 'Curve station', 'Credit station', 'the terminus'], n: 6, title: 'Portfolio Management Pathway', colour: '#6d28d9',
    spine: 'Equity first: follow an index or a style, then build the active book. Bonds next: match a liability, play the curve, take credit. Then trade it.',
    cards: [
      ['EQUITY: INDEX AND STYLE', 'What drives the return of this approach?', 'replication · factor · style analysis', false, [
        ['Sector contribution', 'sector weight × sector return'],
        ['Growth at a price', '$PEG = \\dfrac{P/E}{g}$'],
        ['Information coefficient', 'correlation of forecasts with outcomes'],
        ['Style analysis', '$r_t = \\alpha + \\sum \\beta^s R^s_t + \\varepsilon_t$,  $\\sum\\beta^s = 1$']]],
      ['EQUITY: BUILD THE ACTIVE BOOK', 'How active is it, and what should that earn?', 'active weights · breadth · constraints · leverage', true, [
        ['Active share', '$\\tfrac12 \\sum |w_{P,i} - w_{B,i}|$'],
        ['Active risk', '$\\sigma(R_P - R_B)$'],
        ['Fundamental law', '$E(R_A) = IC \\times \\sqrt{BR} \\times \\sigma_A \\times TC$'],
        ['With leverage', '$R_g = kR_a - (k-1)R_d - \\tfrac12 (k\\sigma)^2$']]],
      ['BONDS: MATCH A LIABILITY', 'How many contracts close the duration gap?', 'liability · BPV · cheapest-to-deliver · immunize', true, [
        ['Duration ladder', 'Macaulay → modified → money → BPV'],
        ['Immunize', 'PV(A) ≥ PV(L), same duration, convexity just above'],
        ['Gap', 'liability BPV − asset BPV'],
        ['Futures needed', 'gap ÷ $\\dfrac{BPV_{CTD}}{CF}$;   swap: gap ÷ $\\dfrac{BPV_{swap}}{100}$']]],
      ['BONDS: PLAY THE CURVE', 'Which position wins under this rate view?', 'steepen · flatten · key rate durations · volatility', false, [
        ['Price change', '$-D\\,\\Delta y + \\tfrac12\\,C\\,(\\Delta y)^2$'],
        ['Non-parallel move', '$-\\sum KRD_k \\times \\Delta r_k$   (skip rates that do not move)'],
        ['Butterfly spread', '$-y_{short} + 2\\,y_{mid} - y_{long}$'],
        ['View → shape', 'steepen: bullet;  flatten or volatile: barbell']]],
      ['BONDS: TAKE CREDIT', 'What does spread risk cost and pay?', 'spread · default probability · spread duration · CDS', true, [
        ['What the spread repays', 'spread ≈ $POD \\times LGD$'],
        ['Risk', '$DTS$ = spread duration × spread'],
        ['Price effect', '$-DTS \\times \\%\\Delta s$   or   $-SD \\times \\Delta s$'],
        ['Excess spread return', '$s\\,t - SD\\,\\Delta s - t\\,POD\\,LGD$']]],
      ['TRADE IT', 'What did implementing the idea cost?', 'decision price · arrival price · unfilled shares', true, [
        ['Implementation shortfall', 'paper return − actual return'],
        ['Delay', 'filled × $(P_0 - P_d)$'],
        ['Trading', '$\\sum s_j p_j$ − filled × $P_0$'],
        ['Opportunity', 'unfilled × $(P_n - P_d)$,   then add fees']]],
    ] },
];

// Legends for the formulas whose letters are not obvious. Key: '<book>:<leaf name>'. Shown under the
// formula on the maps only (the recall sheets stay blank). A key that matches no leaf stops the build.
const KEYS = {
  '1:Taylor rule': '$i^{*}$ target policy rate · $r_n$ neutral real rate · $\\pi$ inflation: expected, target · $\\hat Y$ growth: expected, trend',
  '1:Macro identity': 'trade balance = private saving surplus + government surplus',
  '1:Forward exchange rate': '$S$ spot: price currency per 1 base · $i$ rate for the period, not per year',
  '1:Grinold-Kroner': '$D/P$ dividend yield · $\\Delta S$ % change in shares (buybacks make it negative) · $i$ inflation · $g$ real earnings growth · $\\Delta P/E$ repricing',
  '1:Singer-Terhaar premium': 'COMMON BLOCK in both: $\\sigma\\,SR_G$ = asset volatility × global Sharpe ratio. Integrated = $\\rho$ × block, segmented = 1 × block · $\\varphi$ integration, 0 to 1 · $\\rho$ correlation with the global market',
  '1:Smoothed return': '$R$ reported · $r$ true · $\\lambda$ weight on last period\'s reported return',
  '1:Volatility clusters (ARCH)': '$\\gamma$ constant · $\\sigma_{t-1}^2$ last period\'s variance · $\\eta_t$ this period\'s surprise',
  '1:Utility': '$\\lambda$ risk aversion · $\\sigma^2$ variance of the mix',
  '1:Surplus return': '$\\Delta A$, $\\Delta L$ change in assets and in liabilities · $A_0$ starting assets',
  '1:Risk parity': 'each of the $n$ assets adds an equal slice of variance',
  '1:Marginal contribution': '$\\beta_{i,P}$ beta of asset $i$ to the portfolio · $\\sigma_P$ portfolio volatility',
  '1:After-tax corridor': '$RR$ rebalancing range, after tax ($at$) and pre-tax ($pt$) · $t$ tax rate',

  '2:Effective duration (options)': '$PV_-$, $PV_+$ price if the curve shifts down, up by $\\Delta y$ · $PV_0$ price now',
  '2:+ Price change from the view': '$D$ modified duration · $C$ convexity · $\\Delta y$ expected yield change',
  '2:− Credit losses ± currency': '$R_{FC}$ return in the foreign currency · $R_{FX}$ % change of that currency',
  '2:Leveraged return': '$r_I$ return on the assets · $V_B$ borrowed · $V_E$ own equity · $r_B$ borrowing cost',
  '2:Duration of equity': '$A$ assets · $E$ equity · $D_A$, $D_L$ durations · $\\Delta i/\\Delta y$ move in liability yield per move in asset yield',
  '2:Private fund NAV': '$G$ growth · $C_t$ contributions · $D_t$ distributions · $RC_t$ contribution rate · $CC$ committed · $PIC$ paid in',

  '3:Modified Dietz': '$V_0$, $V_1$ start and end value · $CF$ external cash flows',
  '3:Decomposition': '$P$ portfolio · $M$ market index · $S$ style · $A$ active · $B$ benchmark',
  '3:Allocation': '$w_i$ portfolio weight · $W_i$ benchmark weight · $R_i$, $B_i$ sector return in the portfolio, in the benchmark · $B$ total benchmark',
  '3:Appraisal ratio': '$\\alpha$ return above what beta explains · $\\sigma_\\varepsilon$ volatility of the residual',
  '3:Sortino': '$r_T$ target return · $\\sigma_{down}$ deviation counting only returns below the target',

  '4:Put-call parity': '$S_0$ stock · $p_0$, $c_0$ put and call premium · $X$ strike · $r$ risk-free rate · $T$ years to expiry · $F_0$ forward price',
  '4:Covered call': '$X$ strike · $c$ call premium received · $p$ put premium paid · $X_H$, $X_L$ higher and lower strike',
  '4:Equity futures': '$\\beta_T$ target, $\\beta_S$ current, $\\beta_f$ futures beta · $S$ portfolio value · $F$ value of one contract',
  '4:Bond futures': '$BPV_T$ target, $BPV_P$ portfolio · $CTD$ cheapest-to-deliver bond · $CF$ its conversion factor',
  '4:Swap notional': '$MDUR$ modified duration of target, portfolio, swap · $MV_P$ portfolio value',
  '4:Variance swap payoff': '$\\sigma$ realised volatility · $X$ strike · $N_{var}$ variance notional · 252 trading days a year, 21 a month',
  '4:Risk': 'Risk $\\rho$: asset return ($FC$) vs currency move ($FX$) · Hedge ratio $\\rho$: your-currency return ($DC$) vs currency move',

  '6:Growth at a price': '$g$ expected earnings growth in %',
  '6:Style analysis': '$R^s_t$ return of each style index · $\\beta^s$ weight on that style',
  '6:Active share': '$w_{P,i}$, $w_{B,i}$ weight of stock $i$ in the portfolio, in the benchmark',
  '6:Fundamental law': '$IC$ forecast skill · $BR$ independent bets a year · $\\sigma_A$ active risk · $TC$ share of the view that reaches the portfolio',
  '6:With leverage': '$k$ leverage · $R_a$ asset return · $R_d$ borrowing cost · $\\sigma$ volatility',
  '6:Futures needed': '$CTD$ cheapest-to-deliver bond · $CF$ its conversion factor',
  '6:Price change': '$D$ duration · $C$ convexity · $\\Delta y$ yield change',
  '6:Non-parallel move': '$KRD_k$ duration to the rate at maturity $k$ · $\\Delta r_k$ change in that rate',
  '6:What the spread repays': '$POD$ probability of default · $LGD$ loss given default (share of value lost)',
  '6:Price effect': '$SD$ spread duration · $\\Delta s$ change in the spread · $\\%\\Delta s$ that change ÷ the spread',
  '6:Excess spread return': 'spread earned − loss if spreads widen − expected default loss · $s$ spread · $t$ years held',
  '6:Delay': '$P_d$ decision price · $P_0$ arrival price · $P_n$ closing price · $s_j p_j$ shares × price of each fill',
};
{ const seen = new Set();
  BOOKS.forEach(b => b.cards.forEach(c => c[4].forEach(l => { const k = b.n + ':' + l[0]; if (KEYS[k]) { l[2] = KEYS[k]; seen.add(k); } })));
  const miss = Object.keys(KEYS).filter(k => !seen.has(k)); if (miss.length) throw new Error('legend with no leaf: ' + miss.join(' | ')); }

// "Fun side": an origin story or surprising fact for the harder formulas, shared with the Formulas by
// Chapter sheet. [key '<book>:<leaf name>', title, text]. The leaf gets a star on the map; the notes
// fill the pages after the look-alikes. '<book>:' means no leaf. A key that matches no leaf stops the build.
const FUN = [
  ["1:Taylor rule", "Taylor rule", "John Taylor wrote it in 1993 to describe what the Fed had actually been doing since 1987, and it fitted strikingly well. Markets now use it to say a central bank is \"behind the curve\", as many said of the Fed in 2021–22. Read: Taylor, \"Discretion versus Policy Rules in Practice\" (1993)."],
  ["1:Grinold-Kroner", "Grinold-Kroner", "Published by Richard Grinold and Kenneth Kroner at Barclays Global Investors in 2002. $\\Delta S$ is the sleeper: US companies have often handed back more cash through buybacks than through dividends since the late 1990s, so the dividend yield alone understates the income."],
  ["1:Singer-Terhaar premium", "Singer-Terhaar", "From Brian Singer and Kevin Terhaar's 1997 monograph for CFA Institute's Research Foundation. The neat part: $\\sigma \\times$ global Sharpe sits in both halves, so integration only decides whether you multiply by $\\rho$. An island market is paid for all its risk; a plugged-in one only for the risk it shares with the world."],
  ["1:True variance", "True variance (de-smoothing)", "Getmansky, Lo and Makarov (2004) showed that funds holding illiquid assets report serially correlated returns, the fingerprint of smoothing; Cliff Asness later called it \"volatility laundering\". Madoff's almost-never-down returns were the extreme case. The factor drops out in one line: take the variance of both sides of the smoothing equation and solve."],
  ["1:Utility", "Utility", "The 0.005 is just ½ × 1/100, there because returns go in as % numbers; with decimals it becomes 0.5. $U$ is a certainty equivalent: the sure return you would accept instead of the risky mix."],
  ["1:Risk parity", "Risk parity", "Bridgewater built its All Weather portfolio on this idea in 1996. Its weak spot showed in 2022, when stocks and bonds fell together: equal risk only diversifies when the risks don't move as one. Read: Bridgewater, \"The All Weather Story\"."],
  ["2:Effective number of stocks", "Effective number of stocks", "1/HHI turns a concentration index into a count you can picture: HHI = 0.05 behaves like 20 equal-weighted stocks, however many names the portfolio holds. Competition authorities use the same index to judge mergers."],
  ["2:Leveraged return", "Leveraged return", "Orange County, California, 1994: its treasurer borrowed through reverse repos to buy more bonds, betting rates would stay low. Rates rose, $r_I$ fell below $r_B$, the leverage term turned negative, and the county lost more than USD 1.5 billion and filed for bankruptcy."],
  ["2:Duration of equity", "Duration of bank equity", "The US savings-and-loan crisis of the 1980s was this formula on a national scale: thrifts funded 30-year fixed-rate mortgages with short-term deposits, then rates soared. SVB repeated the pattern in 2023. With $A/E$ = 10, a 1% fall in assets wipes out 10% of equity."],
  ["2:Duration of equity", "Variance of bank equity", "Why the minus sign: the bank is long its assets and short its liabilities, so when they move together the losses cancel. It is the same reason any hedge works, and the same minus sign that makes falling correlation narrow a rebalancing band."],
  ["2:Private fund NAV", "Private-fund NAV", "This is the Takahashi-Alexander model, built at the Yale endowment to forecast capital calls and distributions for its private-equity programme, so that it would never become a forced seller. Read: Takahashi and Alexander, \"Illiquid Alternative Asset Fund Modeling\" (2002)."],
  ["2:Hybrid spending", "Hybrid spending rule", "Yale's own rule is a hybrid: about 80% of last year's spending grown with inflation, plus 20% of a target rate times market value. The idea goes back to James Tobin (1974): an endowment should treat today's and tomorrow's generations equally."],
  ["2:Effective spread (buy)", "Effective spread", "In Michael Lewis's \"Flash Boys\", a company spends hundreds of millions of dollars on a straighter fibre cable from Chicago to New Jersey to shave a few milliseconds, because whoever is fastest earns the spread and everyone else pays it."],
  ["3:Modified Dietz", "Modified Dietz", "Peter Dietz proposed it in 1966 for pension funds, when a true time-weighted return meant valuing the portfolio at every cash flow, which nobody could do by hand. The weight is a shortcut for \"how long was the money there?\""],
  ["3:Allocation", "Brinson attribution", "Brinson, Hood and Beebower's 1986 study found that asset allocation explained about 94% of the variation in pension funds' returns over time. It is endlessly misquoted as \"asset allocation explains 94% of returns\", which is a different claim."],
  ["3:Sharpe, Treynor", "Sharpe ratio", "William Sharpe called it the \"reward-to-variability ratio\" in 1966. The name \"Sharpe ratio\" stuck later, and he wrote it up under that name in 1994."],
  ["3:Sortino", "Sortino ratio", "Popularised by Frank Sortino (Sortino and van der Meer, \"Downside Risk\", 1991), because investors don't mind upside surprises. Divide by all $N$ periods: dividing only by the bad months makes the risk look worse than it is."],
  ["4:Put-call parity", "Put-call parity", "Options were already traded in Amsterdam in the 1680s: Joseph de la Vega's \"Confusion of Confusions\" (1688), the oldest book on stock trading, describes them. Parity is pure no-arbitrage: two packages with the same payoff must cost the same today."],
  ["4:Variance swap payoff", "Variance swaps", "Why divide vega notional by $2X$: the slope of $X^2$ is $2X$, so near the strike a 1-point move in volatility moves variance by about $2X$, and $N_{var}$ = vega ÷ $2X$ makes that worth about one vega notional. The VIX itself is computed from a strip of options that replicates a variance swap. For the short side's nightmare, read about \"Volmageddon\" (February 2018)."],
  ["4:Forward quote", "Carry trade and roll yield", "The forward premium puzzle (Fama, 1984): high-interest currencies have, on average, not fallen as much as the forward rate predicts. That is why the carry trade tends to pay, until it unwinds all at once, as in August 2024: \"picking up nickels in front of a steamroller\"."],
  ["6:Active share", "Active share", "Cremers and Petajisto (2009) coined it and found many \"active\" funds with active share below 60%: closet indexers charging active fees. The ½ is there because every overweight is paid for by an underweight, so each bet would otherwise be counted twice."],
  ["6:Fundamental law", "Fundamental law", "Richard Grinold, 1989. The fun is in the numbers: an IC of 0.05 sounds like noise, but with 400 independent bets $\\sqrt{400}$ = 20, so the information ratio is about 1.0. Skill per bet can be tiny if you have many bets and the transfer coefficient lets you act on them."],
  ["6:Immunize", "Immunization", "Frank Redington, a British actuary, coined \"immunization\" in 1952 for life insurers matching assets to policy promises. Seventy years later the 2022 UK pension crisis showed what happens when liability hedging is done with leverage."],
  ["6:Price change", "Convexity", "Convexity is why a barbell beats a bullet when yields move a lot, and why it isn't free: a barbell usually yields less than a bullet of the same duration. You pay for convexity the way you pay for insurance."],
  ["6:What the spread repays", "Spread ≈ POD × LGD", "The market's standard recovery assumption for senior unsecured debt in CDS pricing is 40%, so LGD is 60%: a 1.2% spread then implies roughly a 2% annual chance of default."],
  ["6:Risk", "DTS", "Introduced by Lehman Brothers researchers (Ben Dor, Dynkin and colleagues, 2007) after they saw that spreads move in proportion to their level: a 400 bp bond tends to widen about four times as many basis points as a 100 bp bond. So DTS, not duration alone, measures credit risk."],
  ["6:Implementation shortfall", "Implementation shortfall", "André Perold named it in 1988 by comparing a \"paper portfolio\", which trades instantly at the decision price, with the real one. The gap is everything trading really costs, including the trades you never made."],
  ["1:Trend growth", "Trend growth", "Why it adds up: output = hours worked × output per hour, and the growth rate of a product is roughly the sum of the growth rates. The same trick turns every \"multiply\" model in this chapter into an \"add\" model."],
  ["1:", "Equity market value", "Why these three: profits are GDP × the profit share, and market value is profits × P/E. Take growth rates and the product becomes a sum: GDP growth + change in profit share + change in P/E, plus the dividend yield you collect. Over the very long run only GDP can keep growing; a share of GDP and a P/E cannot rise forever."],
  ["1:Macro identity", "Macro identity", "Why it must hold: everything produced is consumed, invested, spent by government or exported net ($Y = C + I + G + X - M$), and every income is consumed, saved or taxed ($Y = C + S + T$). Set them equal and $C$ cancels. A trade deficit means someone at home is spending more than they earn."],
  ["1:Forward exchange rate", "Forward exchange rate", "Why the price currency's rate sits on top: start with one unit of the base currency. Either earn $i_B$ on it, or convert at $S$, earn $i_P$ and lock in converting back at $F$. No arbitrage makes both end in the same place: $F(1 + i_B) = S(1 + i_P)$. Hook: the rate on top belongs to the currency on top of the quote P/B."],
  ["1:Real estate", "Real estate return", "Why it looks like Grinold-Kroner: cap rate = NOI ÷ value, so value = NOI ÷ cap rate. Return is income (the cap rate) plus growth (NOI growth) plus repricing, and a rising cap rate means a falling value: hence the minus sign."],
  ["1:", "Break-even inflation", "Why it is not a pure forecast: the nominal bond also pays investors for bearing inflation risk, and the inflation-linked bond may carry a liquidity premium. So the gap is expected inflation plus an inflation risk premium, give or take liquidity. Read it as inflation priced in, not inflation expected."],
  ["1:Volatility clusters (ARCH)", "ARCH volatility", "Why $\\eta^2$ and not $\\eta$: a surprise of −3% and one of +3% both make tomorrow look riskier, so the shock is squared and its sign disappears. $\\alpha$ keeps the memory of yesterday's variance, which is why big days cluster. The long-run variance $\\gamma / (1 - \\alpha - \\beta)$ is where the forecast settles on average: surprises of typical size ($\\eta^2$ equal to the variance) keep it there, while a month with no surprise at all pulls it lower. It needs $\\alpha + \\beta < 1$."],
  ["1:", "Counting covariance inputs", "Why $N(N-1)/2$: each pair of assets needs one covariance, and A-with-B is the same as B-with-A. With 100 assets that is 100 + 4,950 = 5,050 numbers to estimate. A three-factor model needs 300 + 6 + 100 = 406. Fewer inputs, fewer estimation errors."],
  ["1:Surplus return", "Surplus return", "Why divide by assets and not by the surplus: the surplus can be tiny or negative, so a return on it would explode or flip sign. Assets give a stable base, and the numerator still captures what matters: assets have to beat the growth in liabilities."],
  ["1:Marginal contribution", "Marginal and absolute contribution", "Why beta to the portfolio: adding a little more of an asset changes portfolio risk in proportion to how it moves with the portfolio, not how volatile it is alone. Because the weighted betas add up to 1 ($\\sum w_i \\beta_{i,P} = 1$), the ACTRs add up exactly to $\\sigma_P$: risk splits into parts that sum to the whole."],
  ["1:After-tax corridor", "After-tax corridor", "Why divide by $(1 - t)$: the government absorbs $t$ of every gain and loss, so a pre-tax drift of $x$ is only $x(1 - t)$ of after-tax risk. To tolerate the same after-tax risk, the band can stretch to $x \\div (1 - t)$."],
  ["2:Concentration", "HHI", "Why square the weights: squaring makes big positions count far more than small ones. Equal weights across $N$ stocks give $N \\times (1/N)^2 = 1/N$, which is why $1/HHI$ reads as \"how many equal-weighted stocks this behaves like\"."],
  ["2:Tracking error", "Tracking error", "Why the volatility of the difference, not the difference of volatilities: two portfolios can have exactly the same volatility and still drift apart every month. Tracking error asks how far apart you move, which is what a benchmark-relative client cares about."],
  ["2:Value of a basis point", "Basis point value", "Why × 0.0001: one basis point is 0.01%, which is 0.0001 as a decimal. MV × modified duration is the money change for a yield move of 1.00, that is 100%, which never happens; 0.0001 scales it down to one basis point."],
  ["2:Effective duration (options)", "Effective duration", "Why the 2: the price gap $PV_- - PV_+$ spans a move down and a move up, two shifts in total. Dividing by $PV_0$ turns it into a percentage. You reprice the bond rather than use its cash flows because an embedded option changes the cash flows when rates move."],
  ["2:", "Effective convexity", "Why $PV_- + PV_+ - 2PV_0$: it is how far the average of the two shocked prices sits above today's price. On a straight line that gap is zero. A bond whose price curve bends upwards gains more when yields fall than it loses when they rise; a callable bond can bend the other way."],
  ["2:+ Rolldown", "Rolldown return", "Why a bond gains with no change in rates: on an upward-sloping curve, a 5-year bond is a 4-year bond a year later, and 4-year yields are lower, so its price rises. You earn that just by holding it while it rolls down the curve."],
  ["2:Futures leverage", "Futures leverage", "Why notional minus margin: the margin is your own money and the rest of the exposure is effectively borrowed. Margin of 5% of notional gives (100 − 5) ÷ 5 = 19 times borrowed money on top of your own."],
  ["2:Rebate rate", "Rebate rate", "Why a rebate: the borrower posts cash collateral; the lender invests it and hands back the interest minus a fee for the loan. For a stock everyone wants to short the fee is high, and the rebate can turn negative: the borrower then pays the lender on top of its own collateral."],
  ["2:", "Cash-flow matching", "Why divide by 1 + coupon: in its final year the longest bond pays its last coupon and its par together, so par × (1 + coupon) must equal the final liability. Then you work backwards year by year, counting the coupons each bond pays into earlier years."],
  ["2:", "Convexity identity", "Why dispersion appears: convexity is a weighted average of $t(t+1) = t^2 + t$, and the average of $t^2$ equals the average $t$ squared plus the variance of $t$. So two portfolios with the same duration differ in convexity only by how spread out their cash flows are: the barbell's extra convexity in one line."],
  ["3:Geometric excess", "Geometric excess return", "Why divide by $1 + B$: it compares ending wealth, $(1+R) \\div (1+B) - 1$, which simplifies to $(R - B) \\div (1 + B)$. Unlike $R - B$, it compounds neatly from period to period."],
  ["3:Sharpe, Treynor", "Treynor ratio", "Why beta and not volatility: for a portfolio that is one piece of a diversified whole, only the market risk it brings survives; its own diversifiable risk washes out. Use Treynor for a slice and Sharpe for the investor's whole portfolio."],
  ["3:Appraisal ratio", "Appraisal ratio", "Why $\\sigma_\\varepsilon$: alpha is earned by taking risk the market doesn't explain, so it is judged against exactly that risk. The square root strips the market's share out of total variance: $\\sigma_P^2 - \\beta^2\\sigma_M^2$ is what is left."],
  ["3:Time-weighted return", "Time-weighted return", "Why chain-link sub-periods: each sub-period return is earned on the money actually there, so a client's well- or badly-timed deposit can't flatter or punish the manager. That is why GIPS wants it: the manager is judged on the decisions the manager controls."],
  ["3:Cash-flow weight", "Cash-flow weight", "Why $CD - D_i$: money arriving on day $D_i$ was invested only for the remaining days of the period. A deposit early in the month counts almost fully; one on the last day hardly at all."],
  ["4:With a forward", "Put-call-forward parity", "Why $F_0 / (1+r)^T$ replaces $S_0$: holding the stock and holding a forward on it end in the same place, and the present value of the forward price is what the stock is worth today (ignoring dividends). Swap one for the other and parity still holds."],
  ["4:Synthetic long forward", "Synthetic long forward", "Why a long call plus a short put is a forward: at the same strike, at expiry you buy at $X$ whatever happens. Above $X$ you exercise the call; below it you are assigned on the put. That is a forward at price $X$, so it is worth the present value of $F_0 - X$."],
  ["4:Annualise volatility", "Annualising volatility", "Why a square root: variances of independent periods add up, so variance grows with time and volatility with the square root of time. A year's variance is 12 times a month's; its volatility is only $\\sqrt{12} \\approx 3.5$ times."],
  ["4:Bond futures", "BPV hedge ratio", "Why × CF: the futures price tracks the cheapest-to-deliver bond's price divided by its conversion factor, so one contract's BPV is $BPV_{CTD} \\div CF$. Dividing the BPV gap by that is the same as multiplying by CF."],
  ["4:Equity futures", "Equity futures needed", "Why $S / F$: $(\\beta_T - \\beta_S) \\times S$ is the beta-weighted money you need to add or remove, and each contract delivers $\\beta_f \\times F$ of it. Divide one by the other and you have the number of contracts."],
  ["4:Probability of a rate move", "Probability of a rate move", "Why a simple ratio: the futures-implied rate is a probability-weighted average of \"no change\" and \"change\". Implied = current + $p$ × size of the move, so $p$ = (implied − current) ÷ size."],
  ["4:", "Futures quoted as 100 − rate", "Why 100 minus the rate: so the contract behaves like a bond, with its price falling when rates rise. Traders can then apply the same instincts to rate futures as to bonds."],
  ["4:Variance swap payoff", "Blended variance", "Why blend variances, not volatilities: variance adds across time; volatility doesn't. Half a year at 12 and half at 20 gives a variance of 272, a volatility of about 16.5, above the 16 you get by averaging the volatilities."],
  ["4:Risk", "Domestic-currency variance", "Why it looks like a two-asset portfolio: the domestic return is roughly the asset return plus the currency return, a portfolio with weights of 1 and 1. So the variance is the two variances plus 2 × covariance. When the currency tends to rise as the asset falls ($\\rho < 0$), the currency is a natural hedge."],
  ["4:", "Risk-free foreign asset", "Why × $(1 + R_{FC})$: a foreign bill carries no risk in its own currency, so all the risk is the exchange rate, applied to the grown amount you convert home."],
  ["4:Hedge ratio", "Minimum-variance hedge ratio", "Why Cov ÷ Var: it is a regression slope, the beta of your domestic-currency return on the currency return. The hedge that removes the most variance offsets exactly that beta, so it can be more or less than 100%."],
  ["6:", "Active return by holdings", "Why only the active weights: the benchmark weights earn the benchmark return, which cancels in $R_P - R_B$. Only the bets, the overweights and underweights, can make or lose money against the benchmark."],
  ["6:With leverage", "Leveraged geometric return", "Why $-\\tfrac12(k\\sigma)^2$: compound return ≈ arithmetic return − ½ variance (volatility drag), and leverage multiplies volatility by $k$, so the drag grows with $k^2$. Push leverage far enough and the compound return falls even while the arithmetic return keeps rising."],
  ["6:", "Turnover", "Why the smaller of purchases and sales: new money coming in forces purchases that aren't really trading decisions. Taking the minimum counts only the money actually switched from one holding to another."],
  ["6:Butterfly spread", "Butterfly spread", "Why 2 on the middle: it measures curvature, how far the middle yield sits above the straight line between the wings. On a perfectly straight curve, 2 × middle = short + long and the butterfly is zero."],
  ["6:Non-parallel move", "Key rate duration", "Why they add up: shift every key rate by the same amount and you have a parallel shift, so the key rate durations sum to effective duration. Each one tells you where along the curve the risk lives."],
  ["6:Price effect", "Price change from DTS", "Why it equals $-SD \\times \\Delta s$: $DTS \\times \\%\\Delta s = SD \\times s \\times (\\Delta s \\div s) = SD \\times \\Delta s$. DTS just lets you think in proportional moves, which is how spreads actually behave."],
  ["6:Excess spread return", "Excess spread return", "Why three parts: you earn the spread for the time held ($s_0 \\times t$), gain or lose as the spread moves ($-$duration × $\\Delta s$), and expect to lose $t \\times POD \\times LGD$ to defaults. It is the shape of any bond return: income, price change, losses."],
  ["6:", "Bond value at risk", "Why $\\sqrt{\\text{days}}$: yield changes on independent days add in variance, so the move over $n$ days scales with $\\sqrt{n}$, the same root as annualising volatility. $z$ sets the confidence level, for example 1.65 for 95% one-tailed."],
  ["6:", "CDS upfront premium", "Why an upfront payment: CDS contracts pay standard coupons, such as 100 or 500 bp a year, so they can be traded and netted easily. If the fair spread differs, the gap is settled today as its present value: roughly the spread gap × spread duration."],
  ["6:", "Arrival cost", "Why Side = ±1: paying above arrival hurts a buyer and selling below it hurts a seller. Multiplying by +1 or −1 makes the cost positive in both cases, so buys and sells can be averaged together."],
  ["6:", "Market-adjusted cost", "Why subtract β × index cost: if the whole market rose while you were buying, part of your cost was just the market. Taking out the market's move, scaled by the stock's beta, leaves the part the trader is responsible for."],
  ["6:", "Extra cost of leverage", "Why $1 - 1/\\text{leverage}$: with leverage of 2 you put up half the exposure and borrow the other half, so $1 - 1/2$ = 50% of the exposure pays the borrowing cost."]
];
{ const leafOf = {};
  BOOKS.forEach(b => b.cards.forEach(c => c[4].forEach(l => { leafOf[b.n + ':' + l[0]] = [l, c[0]]; })));
  FUN.forEach(f => { if (/^\d:$/.test(f[0])) { f.push(''); return; }   // a note for the book, with no leaf on the map
    const hit = leafOf[f[0]]; if (!hit) throw new Error('fun note with no leaf: ' + f[0]); hit[0][3] = true; f.push(hit[1]); }); }

// ---------- page pieces ----------
function leaves(c, blank, cols) {
  const [, , , flow, ls] = c;
  const wide = cols === 2;            // narrow columns: the legends go in one block across the card
  const rows = ls.map(([name, body, key, fun]) =>
    `<div class="leaf"><span class="nm">${rich(name)}${fun && !blank ? '<span class="star" title="see Fun side">★</span>' : ''}</span>${blank ? '<span class="rule"></span>' : `<span class="fx">${rich(body)}</span>${key && !wide ? `<span class="ky">${rich(key)}</span>` : ''}`}</div>`);
  const keyed = wide && !blank ? ls.filter(l => l[2]) : [];
  const block = keyed.length ? `<div class="ky wide">${keyed.map(([name, , key]) => `<span>${keyed.length > 1 ? `<b>${rich(name.replace(/^[+−] /, ''))}:</b> ` : ''}${rich(key)}</span>`).join('')}</div>` : '';
  return `<div class="leaves c${cols}${flow ? ' flow' : ''}">${rows.join(flow && cols === 1 ? '<div class="dn">↓</div>' : '')}${block}</div>`;
}
function head(b, c, i) {
  return `<header><span class="ic">${b.icons[i]}</span><span class="no">${i + 1}</span><span class="vb">${esc(c[0])}</span></header>
<p class="tag">${esc(b.tags[i])}</p><p class="q">${esc(c[1])}</p><p class="cue"><b>Stem says:</b> ${esc(c[2])}</p>`;
}
function card(b, i, blank, cols = 1, extra = '', style = '') {
  const c = b.cards[i];
  return `<section class="card k${i + 1} ${extra}" style="--c:${POS[i]};${style}">${head(b, c, i)}${leaves(c, blank, cols)}</section>`;
}
function titleBlock(b, blank) {
  const tag = blank ? 'h2' : 'h1';
  return `<${tag} class="ttl">Book ${b.n} · ${esc(b.title)}<span class="nick">${esc(b.nick)}</span>${blank ? '<small>recall sheet</small>' : ''}</${tag}>`;
}
const wave = (y, n = 30) => `M0 ${y} ` + Array.from({ length: n }, () => 'q 2.5 -2.2 5 0 t 5 0').join(' ');

const LAYOUT = {
  // Book 1: six ports joined by a snaking sea route
  voyage(b, bl) {
    const at = ['1/1', '3/1', '3/2', '1/2', '1/3', '3/3'];           // row/col of ports 1..6
    const ports = at.map((rc, i) => card(b, i, bl, 1, '', `grid-row:${rc.split('/')[0]};grid-column:${rc.split('/')[1]}`)).join('');
    return `<div class="page voyage">${ports}
<div class="sea"><svg viewBox="0 0 281 27" preserveAspectRatio="none"><path d="${wave(19)}" /><path d="${wave(24)}" /></svg>
<div class="cell"><span class="arr">↓</span><div>${titleBlock(b, bl)}</div></div>
<div class="cell"><span class="arr">↑</span><div><p class="spine">${esc(b.spine)}</p></div></div>
<div class="cell"><span class="arr">↓</span><div><p class="how">⛵ ${esc(b.how)} 🏝️</p></div></div></div>
<span class="hop h1">→</span><span class="hop h2">→</span></div>`;
  },
  // Book 2: six storeys, read from the ground up
  tower(b, bl) {
    const floors = [5, 4, 3, 2, 1, 0].map(i => {
      const c = b.cards[i];
      return `<section class="floor" style="--c:${POS[i]}"><div class="lab">${head(b, c, i)}</div>${leaves(c, bl, 4)}</section>`;
    }).join('');
    return `<div class="page tower"><div class="roof"><svg viewBox="0 0 281 20" preserveAspectRatio="none"><polygon points="0,20 140.5,1 281,20"/></svg>
<div class="rooftext">${titleBlock(b, bl)}<p class="spine">${esc(b.spine)}</p></div></div>
${floors}<div class="ground">▲ ${esc(b.how)}</div></div>`;
  },
  // Book 3: one clockwise lap of a track
  race(b, bl) {
    const top = [0, 1, 2].map(i => card(b, i, bl)).join(''), bottom = [5, 4, 3].map(i => card(b, i, bl)).join('');
    const mark = (i, x, y) => `<span class="mk" style="--c:${POS[i]};left:${x}%;top:${y}">${i + 1}</span>`;
    return `<div class="page race"><div class="row up">${top}</div>
<div class="track"><svg viewBox="0 0 281 30" preserveAspectRatio="none"><rect x="1.5" y="3" width="278" height="24" rx="12" class="tar"/><rect x="7" y="7.5" width="267" height="15" rx="7.5" class="infield"/><rect x="4.2" y="5.2" width="272.6" height="19.6" rx="9.8" class="lane"/></svg>
${mark(0, 16.67, '2.6mm')}${mark(1, 50, '2.6mm')}${mark(2, 83.33, '2.6mm')}${mark(3, 83.33, '23.4mm')}${mark(4, 50, '23.4mm')}${mark(5, 16.67, '23.4mm')}
<div class="infieldtext">${titleBlock(b, bl)}<p class="spine">🏁 ${esc(b.spine)}</p></div></div>
<div class="row down">${bottom}</div></div>`;
  },
  // Book 4: two banks of switches either side of a spine
  panel(b, bl) {
    const L = [0, 1, 2].map(i => card(b, i, bl, 2)).join(''), R = [3, 4, 5].map(i => card(b, i, bl, 2)).join('');
    return `<div class="page panel"><div class="bar">${titleBlock(b, bl)}<p class="spine">${esc(b.spine)}</p></div>
<div class="bank left">${L}</div>
<div class="cable"><span class="side">OPTIONS</span><i></i><i></i><i></i><span class="side">OVERLAYS</span><p class="how">${esc(b.how)}</p></div>
<div class="bank right">${R}</div></div>`;
  },
  // Book 5: six steps, each one taller
  stairs(b, bl) {
    const steps = b.cards.map((c, i) => card(b, i, bl, 1, 'step', `height:${112 + i * 15.5}mm`)).join('');
    return `<div class="page stairs"><div class="plaque">${titleBlock(b, bl)}<p class="spine">${esc(b.spine)}</p><p class="how">↗ ${esc(b.how)}</p></div>${steps}</div>`;
  },
  // Book 6: an Equity line and a Bond line that meet at one terminus
  metro(b, bl) {
    const eq = [0, 1].map(i => card(b, i, bl, 2)).join(''), bd = [2, 3, 4].map(i => card(b, i, bl)).join('');
    const st = (x, y, i) => `<circle cx="${x}" cy="${y}" r="2.4" class="stn" style="stroke:${POS[i]}"/><text x="${x}" y="${y + 1.25}" class="sn">${i + 1}</text>`;
    return `<div class="page metro"><div class="line eq">${eq}</div>
<div class="tracks"><svg viewBox="0 0 218 26" preserveAspectRatio="none"><path d="M3 4 H206 q8 0 12 7" class="l-eq"/><path d="M3 22 H206 q8 0 12 -7" class="l-bd"/>
${st(54.5, 4, 0)}${st(163.5, 4, 1)}${st(36.3, 22, 2)}${st(109, 22, 3)}${st(181.7, 22, 4)}</svg>
<div class="maptext">${titleBlock(b, bl)}<p class="spine">${esc(b.spine)}</p></div><span class="ln a">EQUITY LINE</span><span class="ln b">BOND LINE</span></div>
<div class="line bd">${bd}</div>${card(b, 5, bl, 1, 'terminus')}</div>`;
  },
};
// Each formula on the maps in plain words, for the "In words" page after each map. Key: '<book>:<leaf name>'.
// A leaf with no entry is already in words and is shown as it is. A key that matches no leaf stops the build.
const WORDS = {
 "1:Taylor rule": "Target policy rate = neutral real rate + expected inflation + ½ × (expected growth − trend growth) + ½ × (expected inflation − inflation target).",
 "1:Macro identity": "Exports − imports = (private saving − investment) + (taxes − government spending).",
 "1:Forward exchange rate": "Forward = spot × (1 + price currency's rate) ÷ (1 + base currency's rate).",
 "1:Grinold-Kroner": "Expected equity return ≈ dividend yield − % change in shares + (inflation + real earnings growth) + % change in P/E.",
 "1:Singer-Terhaar premium": "Premium = integration × correlation × (volatility × global Sharpe) + (1 − integration) × (volatility × global Sharpe) + illiquidity premium.",
 "1:Expected return": "Expected return = risk-free rate + risk premium.",
 "1:Smoothed return": "Reported return = (1 − smoothing weight) × true return + smoothing weight × last reported return.",
 "1:True variance": "True variance = (1 + smoothing weight) ÷ (1 − smoothing weight) × reported variance.",
 "1:Volatility clusters (ARCH)": "Next variance = constant + weight × last variance + weight × last surprise squared.",
 "1:Utility": "Utility = expected return − 0.005 × risk aversion × variance (returns in %).",
 "1:Surplus return": "Surplus return = (change in assets − change in liabilities) ÷ starting assets.",
 "1:Funding ratio": "Funding ratio = market value of assets ÷ present value of liabilities.",
 "1:Risk parity": "Each weight × covariance with the portfolio = portfolio variance ÷ number of assets.",
 "1:Marginal contribution": "Marginal contribution = beta to the portfolio × portfolio volatility.",
 "1:Absolute contribution": "Absolute contribution = weight × marginal contribution; together they add up to portfolio volatility.",
 "1:Share of risk": "Share of total risk = weight × beta to the portfolio.",
 "1:Optimal when": "Optimal when (expected return − risk-free rate) ÷ marginal contribution is the same for every asset.",
 "1:After tax": "After-tax return = return × (1 − tax rate); after-tax volatility = volatility × (1 − tax rate).",
 "1:After-tax corridor": "Taxable range = tax-exempt range ÷ (1 − tax rate).",
 "2:Concentration": "Concentration = sum of every weight squared.",
 "2:Effective number of stocks": "Effective number of stocks = 1 ÷ concentration.",
 "2:Excess return": "Excess return = portfolio return − benchmark return.",
 "2:Tracking error": "Tracking error = standard deviation of (portfolio return − benchmark return).",
 "2:Modified duration": "Modified duration = Macaulay duration ÷ (1 + yield per period).",
 "2:Money duration": "Money duration = market value × modified duration.",
 "2:Value of a basis point": "BPV = market value × modified duration × 0.0001.",
 "2:Effective duration (options)": "Effective duration = (price if rates fall − price if rates rise) ÷ (2 × shift × price today).",
 "2:+ Rolldown": "Rolldown = (price at the horizon on an unchanged curve − price today) ÷ price today.",
 "2:+ Price change from the view": "Price change ≈ −duration × change in yield + ½ × convexity × change in yield².",
 "2:− Credit losses ± currency": "Return in your currency = (1 + foreign return) × (1 + currency change) − 1.",
 "2:Leveraged return": "Return on equity = asset return + (borrowed ÷ equity) × (asset return − borrowing rate).",
 "2:Hybrid spending": "Spending = weight × last spending grown with inflation + (1 − weight) × spending rate × average assets.",
 "2:Duration of equity": "Duration of equity = (assets ÷ equity) × asset duration − (assets ÷ equity − 1) × liability duration × liability yield move per asset yield move.",
 "2:Private fund NAV": "NAV = last NAV × (1 + growth) + capital called − distributions; capital called = call rate × (committed − paid in).",
 "3:Modified Dietz": "Return = (end − start − client money in) ÷ (start + each flow × share of the period it was invested).",
 "3:Time-weighted return": "Time-weighted return = (1 + sub-period 1) × (1 + sub-period 2) × … − 1.",
 "3:Arithmetic excess": "Arithmetic excess = portfolio return − benchmark return.",
 "3:Geometric excess": "Geometric excess = (portfolio − benchmark) ÷ (1 + benchmark).",
 "3:Decomposition": "Portfolio return = market + style + active.",
 "3:Style and active": "Style = style benchmark − market; active = portfolio − style benchmark.",
 "3:Allocation": "Allocation = (portfolio weight − benchmark weight) × (sector benchmark return − total benchmark return).",
 "3:Selection": "Selection = benchmark weight × (portfolio sector return − benchmark sector return).",
 "3:Interaction": "Interaction = (portfolio weight − benchmark weight) × (portfolio sector return − benchmark sector return).",
 "3:The three sum to": "Allocation + selection + interaction = portfolio return − benchmark return.",
 "3:Sharpe, Treynor": "Sharpe = (return − risk-free) ÷ volatility; Treynor = (return − risk-free) ÷ beta.",
 "3:Information ratio": "Information ratio = (portfolio − benchmark) ÷ tracking error.",
 "3:Appraisal ratio": "Appraisal ratio = alpha ÷ residual volatility; alpha = return − [risk-free + beta × (market − risk-free)].",
 "3:Sortino": "Sortino = (return − target) ÷ downside deviation.",
 "3:Maximum drawdown": "Maximum drawdown = the worst (value − previous peak) ÷ previous peak.",
 "4:Put-call parity": "Stock + put = call + present value of the strike.",
 "4:With a forward": "Present value of the forward + put = call + present value of the strike.",
 "4:Synthetic long forward": "Call − put = present value of (forward − strike).",
 "4:Covered call": "Max gain = strike − stock price + call premium; breakeven = stock price − call premium.",
 "4:Protective put": "Max loss = stock price − strike + put premium; breakeven = stock price + put premium.",
 "4:Collar": "Max gain = high strike − stock price − put + call; max loss = stock price − low strike + put − call.",
 "4:Collar breakeven": "Breakeven = stock price + put premium − call premium.",
 "4:Any vertical spread": "Max gain + max loss = high strike − low strike.",
 "4:Breakeven": "Call spread: low strike + net premium. Put spread: high strike − net premium.",
 "4:Long straddle": "Breakevens = strike ± (call premium + put premium).",
 "4:Equity futures": "Contracts = (target beta − current beta) ÷ futures beta × portfolio value ÷ value of one contract.",
 "4:Bond futures": "Contracts = (target BPV − portfolio BPV) ÷ BPV of the cheapest-to-deliver × conversion factor.",
 "4:Swap notional": "Swap notional = (target duration − current duration) ÷ swap duration × portfolio value.",
 "4:Variance swap payoff": "Payoff = variance notional × (realised volatility² − strike²); variance notional = vega notional ÷ (2 × strike).",
 "4:Annualise volatility": "Annual volatility = monthly volatility × square root of 12.",
 "4:Return": "Return in your currency = (1 + foreign return) × (1 + currency change) − 1.",
 "4:Risk": "Variance in your currency = foreign variance + currency variance + 2 × correlation × the two volatilities.",
 "4:Hedge ratio": "Hedge ratio = correlation × home-currency volatility ÷ currency volatility.",
 "6:Growth at a price": "PEG = P/E ÷ growth rate in %.",
 "6:Style analysis": "Fund return = alpha + sum of (style exposure × style return) + noise; exposures add up to 1.",
 "6:Active share": "Active share = ½ × sum of |portfolio weight − benchmark weight|.",
 "6:Active risk": "Active risk = standard deviation of (portfolio − benchmark).",
 "6:Fundamental law": "Expected active return = skill per bet × square root of number of bets × active risk × transfer coefficient.",
 "6:With leverage": "Compound return = leverage × return − (leverage − 1) × borrowing cost − ½ × (leverage × volatility)².",
 "6:Futures needed": "Futures = gap ÷ (CTD BPV ÷ conversion factor); swap notional = gap ÷ (swap BPV ÷ 100).",
 "6:Price change": "Price change ≈ −duration × yield change + ½ × convexity × yield change².",
 "6:Non-parallel move": "Price change ≈ −sum of (each key rate duration × its own rate change).",
 "6:Butterfly spread": "Butterfly = −short yield + 2 × middle yield − long yield.",
 "6:What the spread repays": "Spread ≈ probability of default × loss given default.",
 "6:Price effect": "Price effect = −DTS × % change in spread, or −spread duration × change in spread.",
 "6:Excess spread return": "Excess spread return = spread × time − spread duration × spread change − time × probability of default × loss given default.",
 "6:Delay": "Delay = shares filled × (arrival price − decision price).",
 "6:Trading": "Trading = what was paid − shares filled × arrival price.",
 "6:Opportunity": "Opportunity = shares not filled × (end price − decision price); then add fees."
};
{ const names = new Set(); BOOKS.forEach(b => b.cards.forEach(c => c[4].forEach(l => names.add(b.n + ':' + l[0]))));
  const bad = Object.keys(WORDS).filter(k => !names.has(k)); if (bad.length) throw new Error('words with no leaf: ' + bad.join(' | ')); }
function wordsPage(b) {
  const card = (c, i) => `<section class="wc" style="--c:${POS[i]}"><header><span class="ic">${b.icons[i]}</span><span class="no">${i + 1}</span><span class="vb">${esc(c[0])}</span></header>
<ul>${c[4].map(l => `<li><b>${rich(l[0].replace(/^[+−] /, ''))}</b> ${WORDS[b.n + ':' + l[0]] ? esc(WORDS[b.n + ':' + l[0]]) : rich(l[1])}</li>`).join('')}</ul></section>`;
  return `<div class="page extra words" style="--book:${b.colour}"><h1>Book ${b.n} · ${esc(b.title)} in words <small>${esc(b.nick)}: every formula on the map, with names instead of letters</small></h1><div class="wgrid">${b.cards.map(card).join('')}</div></div>`;
}
function mapPage(b, level) {          // 0 = the map, 1 = formulas blank, 2 = only the scene is left
  const cls = ['', ' blank', ' blank blank2'][level];
  const label = ['', 'recall sheet, level 1: write the formulas', 'recall sheet, level 2: name each branch, then write its formulas'][level];
  return LAYOUT[b.layout](b, level > 0).replace('class="page ', `style="--book:${b.colour}" class="page map${cls} `).replace('<small>recall sheet</small>', `<small>${label}</small>`);
}

const PATTERNS = [
  ['Gap ÷ one contract', 'every hedge: beta, duration, currency'],
  ['Return ÷ risk', 'every ratio: only the risk measure changes'],
  ['Weight × price of risk', 'every contribution: risk, variance, return'],
  ['−Duration × Δ + ½ Convexity × Δ²', 'every bond price change: yield or spread'],
  ['Portfolio − benchmark', 'everything "active": return, weight, risk'],
  ['(1 + a)(1 + b) − 1', 'every return that compounds: currency, linking periods'],
  ['Yield + growth + repricing', 'every long-run return: equities, property'],
  ['What you planned − what you got', 'every cost: shortfall, spread, slippage'],
];
function methodPage() {
  return `<div class="page method">
<h1>CFA Level III formula mind maps <small>and how to make them come back in the exam</small></h1>
<div class="cols">
<div>
<h3>Why the mind goes blank</h3>
<p>The formula is usually still in memory. What is missing is the path to it. Under pressure you cannot find where it lives, so you need a fixed route from the words of the question to the formula. These maps give every formula an address.</p>
<h3>The route: stem → book → branch → flow</h3>
<ol>
<li><b>Stem.</b> Underline the nouns in the question: "beta to the portfolio", "arrival price", "conversion factor". Each map lists the stem words that point to a branch.</li>
<li><b>Book.</b> Decide which of the six maps you are in.</li>
<li><b>Branch.</b> Each map has six branches in the order a manager would do the work. Walk through the scene in your head and stop at the object the question is about.</li>
<li><b>Flow.</b> Write the branch's chain on your scratch material, top to bottom, before touching the numbers. Where a card has arrows, each line feeds the next.</li>
</ol>
<h3>Each book is a different place</h3>
<p>Memory holds on to places and pictures better than to lists. So each book has its own scene and its own shape on the page, and each branch is one object in that scene.</p>
<table class="scenes">${BOOKS.map(b => `<tr><td><span class="ic">${b.icons[0]}</span>Book ${b.n}: ${esc(b.nick)}</td><td>${esc(b.how)}</td></tr>`).join('')}</table>
<h3>The 10-minute daily drill</h3>
<ol>
<li>Pick one book. Without looking, say its sentence and name the six branches (1 minute).</li>
<li>Take its level 1 recall sheet and fill in every line from memory (6 minutes). When that is easy, move to level 2.</li>
<li>Check against the map. Mark each miss (3 minutes).</li>
<li>Next day, redo only the missed branches first. Revisit the whole book after 3 days, then after 7.</li>
</ol>
</div>
<div>
<h3>Rebuild, do not recite</h3>
<p>Most of the formulas are one of eight patterns. If a formula will not come, ask which pattern it must be and rebuild it.</p>
<table>${PATTERNS.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>
<h3>In the exam, when you are stuck</h3>
<ol>
<li>Stop calculating. Write the branch name.</li>
<li>Write the first line of its flow. The next line usually follows.</li>
<li>If it does not, pick the pattern from the table and check the units: a return must come out in percent, a number of contracts must have no units.</li>
<li>Still stuck after a minute: write what you have, flag the question and move on. Marks are given for method.</li>
</ol>
<h3>What is in this pack</h3>
<p>An atlas of the 36 objects, six walks to read aloud, the six maps (each formula map followed by the same map in plain words), a stem decoder, six worked stems, the eight formula families, a page of look-alikes, two pages of 2×2 decision grids and the Fun side pages (a ★ on a map points to one). Then the practice sheets: a route drill, and two levels of recall sheets in the same shapes as the maps. Book 5 has no formulas, so its staircase holds the Standards.</p>
<p class="fine">Scope: 2027 Level III core and Portfolio Management pathway. Private wealth formulas are not included. The exam is computer-based; scratch material is supplied by the test centre, so check its rules and do not plan on writing anything before the session starts. Personal study notes; check them against the official curriculum.</p>
</div></div></div>`;
}

// Words in a question stem -> where to go -> the first line to write.
function decoderPage(blank) {
  const rows = [];
  BOOKS.forEach(b => b.cards.forEach((c, i) => rows.push(
    blank ? `<tr style="--c:#b9b8b1;--book:#191919"><td class="st">${esc(c[2])}</td><td class="go"></td><td class="fl"></td></tr>`
      : `<tr style="--c:${POS[i]};--book:${b.colour}"><td class="st">${esc(c[2])}</td><td class="go"><span class="ic">${b.icons[i]}</span><b>${b.n}.${i + 1}</b> ${esc(b.nick.replace('The ', ''))} · ${esc(b.tags[i])}</td><td class="fl"><b>${rich(c[4][0][0])}:</b> ${rich(c[4][0][1])}</td></tr>`)));
  if (blank) { let seed = 20270; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;   // fixed shuffle, so the order gives nothing away
    for (let i = rows.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [rows[i], rows[j]] = [rows[j], rows[i]]; } }
  const half = Math.ceil(rows.length / 2), tbl = r => `<table><thead><tr><th>If the stem says</th><th>Go to</th><th>Write this first</th></tr></thead><tbody>${r.join('')}</tbody></table>`;
  return `<div class="page extra decoder${blank ? ' drill' : ''}"><h1>${blank ? 'Route drill' : 'Stem decoder'} <small>${blank ? 'the stems are shuffled: write where each one sends you and the first line you would write' : 'from the words in the question to the first line on your scratch paper'}</small></h1>
<div class="cols">${tbl(rows.slice(0, half))}${tbl(rows.slice(half))}</div></div>`;
}

// Formulas that are easy to swap, and the one thing that tells them apart.
const TWINS = [
  ['Marginal vs absolute contribution to risk', 'Marginal is per unit: beta × portfolio volatility. Absolute is what you hold: weight × marginal.', 'Weight appears only in the absolute one.'],
  ['Brinson-Fachler vs Brinson-Hood-Beebower allocation', 'Fachler: $(w - W)(B_i - B)$. Hood-Beebower: $(w - W)\\,B_i$.', 'Fachler subtracts the total benchmark, so an overweight pays only if the sector beat it.'],
  ['Selection vs interaction', 'Selection: $W(R_i - B_i)$. Interaction: $(w - W)(R_i - B_i)$.', 'Selection uses the benchmark weight. Interaction uses the weight difference.'],
  ['Sharpe, Treynor, information, appraisal', 'All are return ÷ risk. Risk is total volatility, beta, tracking error, residual volatility.', 'Over the risk-free rate for the first two, over the benchmark for the third, alpha for the fourth.'],
  ['Arithmetic vs geometric excess return', '$R - B$   vs   $(R - B) / (1 + B)$.', 'Geometric divides by what the benchmark grew to.'],
  ['Time-weighted vs money-weighted return', 'Time-weighted links sub-period returns. Money-weighted is one rate that fits all the cash flows.', 'Who controls the cash flows? Client: time-weighted. Manager: money-weighted.'],
  ['Delay vs trading vs opportunity cost', 'Delay: filled × $(P_0 - P_d)$. Trading: fills against $P_0$. Opportunity: unfilled × $(P_n - P_d)$.', 'Delay and trading use shares filled. Opportunity uses shares not filled.'],
  ['Effective vs quoted spread', 'Effective: 2 × (trade price − midquote). Quoted: ask − bid.', 'Effective uses the price you actually got.'],
  ['Pay-fixed vs receive-fixed swap', 'Receive fixed acts like owning a bond. Pay fixed acts like being short one.', 'Receive fixed gains when rates fall. Pay fixed gains when rates rise.'],
  ['Bid vs offer on a currency quote', 'Giving the base currency: bid, the lower number. Getting it: offer, the higher number.', 'Forward points come from the same side as the spot rate.'],
  ['Bullet vs barbell', 'Same duration. The barbell has more convexity and usually less yield.', 'Steepening or calm rates: bullet. Flattening or volatile rates: barbell.'],
  ['Covered call vs protective put breakeven', 'Covered call: $S_0 - c$. Protective put: $S_0 + p$.', 'A premium you receive lowers the breakeven. One you pay raises it.'],
  ['Call spread vs put spread (same direction)', 'Bull call: pay a net premium, breakeven $X_L$ + net. Bull put: receive one, breakeven $X_H$ − net.', 'Max gain + max loss always equals the gap between the strikes.'],
  ['Variance factor vs volatility factor', 'True variance = reported × $(1+\\lambda)/(1-\\lambda)$.', 'For volatility take the square root of the factor.'],
  ['Macaulay, modified, effective duration', 'Macaulay is a time in years. Modified = Macaulay ÷ (1 + y). Effective reprices the bond.', 'Embedded option in the stem: effective.'],
  ['Funded ratio vs funded status', 'Ratio: assets ÷ liabilities. Status: assets − liabilities.', 'A ratio has no units. A status is money.'],
  ['Spread duration vs duration times spread', 'Spread duration for a move in basis points. DTS = spread duration × spread for a move in percent of the spread.', '"Spreads widen by 10%" in the stem: use DTS.'],
  ['Active share vs active risk', 'Active share: ½ Σ |weight differences|. Active risk: volatility of active returns.', 'Active share needs no returns at all.'],
];
function twinsPage() {
  const cell = t => `<div class="twin"><h4>${esc(t[0])}</h4><p>${rich(t[1])}</p><p class="tell"><b>Tell them apart:</b> ${rich(t[2])}</p></div>`;
  return `<div class="page extra twins"><h1>Look-alikes <small>formulas that get swapped under pressure, and the one thing that separates them</small></h1><div class="grid">${TWINS.map(cell).join('')}</div></div>`;
}

// The common logic questions as 2x2 grids, shared with the Formulas by Chapter sheet:
// [book, notes section, title, question, row axis, column axis, [rows], [cols], [[cell, cell], [cell, cell]], hook]; cell = [headline, why].
const GRIDS = [
  [1, "3.7", "Policy mix → yield curve", "What shape will the curve take?", "Fiscal policy", "Monetary policy", ["Loose", "Tight"], ["Loose", "Tight"], [[["Steep curve", "Low short rates; deficits and inflation push the long end up."], ["High rates, flat curve", "The central bank lifts the short end; deficits keep the long end high."]], [["Moderately steep curve", "Low short rates, but little pressure on the long end."], ["Inverted curve", "High short rates while weak growth and low inflation pull long yields down."]]], "Monetary policy moves the short end; fiscal policy and inflation move the long end."],
  [1, "3.13", "How wide should the rebalancing band be?", "Weigh what trading costs against what drift costs.", "Cost of rebalancing", "Cost of drifting", ["Low: cheap, liquid, tax-exempt", "High: costly, illiquid, taxable"], ["Low: high risk tolerance, high correlation, low volatility", "High: low risk tolerance, low correlation, high volatility"], [[["Middle", "Cheap to trade, but little need: judge which side is stronger."], ["Narrowest band", "Trading is cheap and drift is dangerous."]], [["Widest band", "Trading is costly and drift does little harm. Taxable: range ÷ (1 − t)."], ["Middle", "A real trade-off: costs push wider, risk pushes narrower."]]], "\"TRiCk widens, Vol narrows\": transaction costs, risk tolerance and correlation widen; volatility narrows."],
  [1, "3.10", "Surplus and rate moves", "Hedging ratio = BPV of assets ÷ BPV of liabilities. What happens to the surplus?", "Hedging ratio", "Rates", ["Below 1", "Above 1"], ["Fall", "Rise"], [[["Surplus falls", "Liabilities gain more value than the assets."], ["Surplus rises", "Liabilities lose more value than the assets."]], [["Surplus rises", "Assets gain more value than the liabilities."], ["Surplus falls", "Assets lose more value than the liabilities."]]], "Below 1, falling rates hurt. A ratio of 1 leaves the surplus immune to small parallel moves."],
  [6, "4.6", "Change duration with an overlay", "Which derivative position moves duration the way you want?", "You want duration to", "Using", ["Go up", "Go down"], ["Bond futures", "Interest rate swaps"], [[["Buy futures", "Contracts = BPV gap ÷ futures BPV, where futures BPV = BPV of the CTD ÷ CF."], ["Receive fixed", "Acts like owning a bond. Notional = BPV gap ÷ swap BPV per unit of notional."]], [["Sell futures", "Same formula; the BPV gap is negative."], ["Pay fixed", "Acts like being short a bond."]]], "Receive fixed = long a bond, gains when rates fall. Pay fixed = short a bond, gains when rates rise."],
  [6, "4.7", "Bullet or barbell?", "Same duration: which structure fits your views?", "Curve view", "Rate volatility view", ["Flattening", "Steepening"], ["Volatility up", "Volatility down"], [[["Barbell, with conviction", "Both views want convexity and the long end."], ["Mixed", "The curve view says barbell, but you pay for convexity you don't expect to need. Size by the stronger view."]], [["Mixed", "The curve view says bullet, the volatility view says barbell. Size by the stronger view."], ["Bullet, with conviction", "Both views favour giving up convexity for yield."]]], "Same duration: the barbell has more convexity and usually less yield. Stable upward-sloping curve: ride it. Parallel fall: extend duration."],
  [6, "4.7", "Slope and curvature trades", "Which bonds do you buy and sell?", "Your view is on", "You expect it to", ["Slope = long − short yield", "Butterfly = −short + 2 × middle − long"], ["Rise", "Fall"], [[["Steepener", "Buy the short end, sell the long end, duration-neutral."], ["Flattener", "Buy the long end, sell the short end, duration-neutral."]], [["Buy the wings, sell the body", "The middle cheapens relative to the wings."], ["Buy the body, sell the wings", "The middle richens relative to the wings."]]], "Buy the part of the curve whose yield you expect to fall relative to the rest; sell the part you expect to cheapen."],
  [6, "5.5", "Active share vs active risk", "What kind of active manager is this?", "Active share", "Active risk", ["Low", "High"], ["Low", "High"], [[["Closet indexer", "Index-like portfolio, active fees."], ["Factor bets", "Holdings close to the benchmark, but large sector or factor tilts."]], [["Diversified stock picker", "Many stock bets that partly cancel."], ["Concentrated stock picker", "A few large, distinct bets."]]], "Active share measures the holdings difference; active risk measures the return difference."],
  [6, "5.9", "Which way to trade the order?", "Match the execution method to urgency and liquidity.", "Urgency", "Order size relative to liquidity", ["Low", "High"], ["Small, liquid stock", "Large, illiquid stock"], [[["Scheduled algorithm (VWAP, TWAP)", "Trade along with the volume to keep impact low."], ["Liquidity-seeking algorithm, dark pools, high-touch broker", "Hunt patiently for hidden liquidity."]], [["Arrival-price (implementation shortfall) algorithm", "Alpha decays fast: trade early and accept some impact."], ["Broker risk trade (principal)", "Certainty of execution now, at a higher explicit cost."]]], "Patience buys lower market impact; urgency buys certainty of execution."],
  [4, "6.2", "Options for a direction and a volatility view", "Buy premium or sell it?", "Direction", "Volatility view", ["Bullish", "Bearish"], ["Volatility to rise: own options", "Volatility to fall: sell options"], [[["Buy calls · bull call spread", "Pay a premium."], ["Sell puts · bull put spread · covered call", "Collect a premium."]], [["Buy puts · bear put spread", "Pay a premium."], ["Sell calls · bear call spread", "Collect a premium."]]], "No direction view: a big move expected → long straddle; stable now but volatility rising later → calendar spread."],
  [4, "6.2", "The four vertical spreads", "Which legs, which premium, which breakeven?", "Direction", "Built with", ["Bullish", "Bearish"], ["Calls", "Puts"], [[["Bull call: long $X_L$, short $X_H$", "Pay the net premium. Breakeven = $X_L$ + net."], ["Bull put: long $X_L$, short $X_H$", "Receive the net premium. Breakeven = $X_H$ − net."]], [["Bear call: short $X_L$, long $X_H$", "Receive the net premium. Breakeven = $X_L$ + net."], ["Bear put: long $X_H$, short $X_L$", "Pay the net premium. Breakeven = $X_H$ − net."]]], "Call spreads break even at the low strike + net premium; put spreads at the high strike − net premium. Max gain + max loss = the gap between the strikes."],
  [4, "6.7", "Roll yield on a currency forward", "Do you earn or pay to roll the forward?", "You", "The foreign currency trades at a forward", ["Sell it forward (hedging a foreign asset)", "Buy it forward"], ["Premium: its interest rate is lower", "Discount: its interest rate is higher"], [[["Positive roll yield", "You sell forward above spot."], ["Negative roll yield", "You sell below spot: hedging a high-yield currency costs carry."]], [["Negative roll yield", "You buy forward above spot."], ["Positive roll yield", "You buy forward below spot."]]], "The higher-rate currency trades at a forward discount."],
  [3, "7.6", "Type I and Type II errors", "Hiring and firing managers.", "The manager", "You", ["Has skill", "Has no skill"], ["Hire or keep", "Don't hire, or fire"], [[["Right call", ""], ["Type II error", "You let the star go."]], [["Type I error", "You included a dud."], ["Right call", ""]]], "\"I = Included a dud; II = let the star go.\""]
];
function gridPages() {
  const one = ([n, sec, title, q, ra, ca, rows, cols, cells, hook]) => {
    const b = BOOKS.find(k => k.n === n);
    const td = c => `<td><b>${rich(c[0])}</b>${c[1] ? `<span>${rich(c[1])}</span>` : ''}</td>`;
    return `<div class="g2" style="--book:${b.colour}"><h4>${esc(title)} <small>notes ${sec}</small></h4><p class="gq">${esc(q)}</p>
<table><tr><th class="ax"><span>${esc(ra)} ↓</span><span>${esc(ca)} →</span></th><th>${esc(cols[0])}</th><th>${esc(cols[1])}</th></tr>
${rows.map((r, i) => `<tr><th>${esc(r)}</th>${td(cells[i][0])}${td(cells[i][1])}</tr>`).join('')}</table><p class="gh"><b>Hook:</b> ${rich(hook)}</p></div>`;
  };
  const page = (list, i) => `<div class="page extra grids"><h1>Decision grids <small>part ${i + 1} of 2: read the row, read the column, the cell is the answer</small></h1><div class="grid">${list.map(one).join('')}</div></div>`;
  return page(GRIDS.slice(0, 6), 0) + '\n' + page(GRIDS.slice(6), 1);
}

// Which notes go on which Fun side page: [book, first, last + 1] slices, in the order of FUN.
const FUN_PAGES = [[[1, 0, 12]], [[1, 12, 17], [2, 0, 8]], [[2, 8, 17], [3, 0, 4]], [[3, 4, 9], [4, 0, 8]], [[4, 8, 14], [6, 0, 7]], [[6, 7, 19]]];
function funPages() {
  const byBook = n => FUN.filter(f => f[0].startsWith(n + ':'));
  { const used = FUN_PAGES.flat().reduce((a, [, x, y]) => a + y - x, 0);   // every note placed exactly once
    if (used !== FUN.length || FUN_PAGES.flat().some(([n, , y]) => y > byBook(n).length)) throw new Error('FUN_PAGES does not cover FUN: ' + used + ' of ' + FUN.length); }
  const note = f => `<div class="fn"><h4>${esc(f[1])}${f[3] ? ` <small>${esc(f[3].charAt(0) + f[3].slice(1).toLowerCase())}</small>` : ''}</h4><p>${rich(f[2])}</p></div>`;
  const group = ([n, x, y]) => { const b = BOOKS.find(k => k.n === n);
    return `<div class="fg" style="--book:${b.colour}"><h3><span class="ic">${b.icons[0]}</span>Book ${n} · ${esc(b.nick)}${x ? ' <small>continued</small>' : ''}</h3>${byBook(n).slice(x, y).map(note).join('')}</div>`; };
  return FUN_PAGES.map((pg, i) => `<div class="page extra fun"><h1>Fun side <small>part ${i + 1} of ${FUN_PAGES.length}: where the harder formulas came from, and why each part is there · ★ on a map points here</small></h1><div class="cols">${pg.map(group).join('')}</div></div>`).join('\n');
}

// One short walk through each scene. Read it aloud once a day for a week.
const STORIES = {
  1: 'You are a captain planning a crossing. First you **read the weather**: trend growth and what the central bank will do. Then you **price the cargo**: what each asset should earn. Before leaving you **check the compass**, because smoothed numbers lie about risk. You **choose the route** with the highest utility, **balance the load** so no single asset carries too much of the risk, and once at sea you **hold the course** inside a corridor.',
  2: 'You are putting up a tower. The **foundation** is the equity book: how concentrated, how far from the benchmark. You take out the **measuring tape** and find how far a bond moves for one basis point. You **stack the storeys** of its return one on another, bring in the **crane** of leverage, call the **inspection** to see whether the institution can pay what it owes, and at the top you are handed **the bill** for trading.',
  3: 'It is race day. The **stopwatch** gives the return by the rules. You look across at the **rival lane**, the benchmark. The **replay** shows where the gap came from: weighting or picking. The **judges** divide return by risk. Then you count **the crashes**, the bad periods. Last comes **the prize money**: how the manager is paid.',
  4: 'You sit in a control room with two banks of switches. On the left, options: a **balance** that ties call, put and stock together, an **umbrella** over a stock you own, and a **ladder** of two strikes. On the right, overlays: a **dial** that sets beta or duration with a number of contracts, a **storm gauge** for volatility and rates, and an **exchange booth** for everything in another currency.',
  5: 'You climb a staircase and each step is a wider duty. First **you**: honest and competent. Then **the market**, which you keep fair. Then **the client**, who comes first. Then **the firm** that employs you. Then **the work** itself, done with care and with conflicts disclosed. At the top is **the name**: the CFA program and the designation.',
  6: 'You ride the metro. The Equity line has two stops: **Index station**, where you follow a benchmark or a style, and **Active station**, where you build the bets. You change to the Bond line: **Liability station** to match what is owed, **Curve station** to take a view on rates, **Credit station** to be paid for default risk. Both lines end at **the terminus**, where the trade is done and its cost is counted.',
};
function storiesPage() {
  const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  return `<div class="page extra stories"><h1>Six walks <small>read one aloud each day; the bold words are the six branches, in order</small></h1><div class="grid">
${BOOKS.map(b => `<div class="story" style="--book:${b.colour}"><h4><span class="ic">${b.icons[0]}</span>Book ${b.n} · ${esc(b.nick)} <small>${esc(b.title)}</small></h4><p>${md(STORIES[b.n])}</p></div>`).join('')}</div></div>`;
}

// The 36 objects on one page.
function atlasPage() {
  const cell = b => `<div class="scene" style="--book:${b.colour}"><h4>Book ${b.n} · ${esc(b.title)}<span class="nick">${esc(b.nick)}</span></h4>
<ol>${b.cards.map((c, i) => `<li style="--c:${POS[i]}"><span class="ic">${b.icons[i]}</span><b>${esc(b.tags[i])}</b><span class="vb2">${esc(c[0].toLowerCase())}</span></li>`).join('')}</ol><p>${esc(b.how)}</p></div>`;
  return `<div class="page extra atlas"><h1>The atlas <small>six places, six objects in each: if you can recite this page, you can find every formula</small></h1><div class="grid">${BOOKS.map(cell).join('')}</div>
<div class="plan"><h3>A two-week rotation, about ten minutes a day</h3><table><tr>
<th>Days 1 to 6</th><td>One book a day, in order. Read its walk aloud, study its map for two minutes, then fill in its level 1 recall sheet. Mark the misses.</td></tr><tr>
<th>Day 7</th><td>Cover the right-hand columns of the stem decoder and do the route drill. Read the look-alikes once.</td></tr><tr>
<th>Days 8 to 13</th><td>One book a day again, now on the level 2 sheet: name the six objects first, then write the formulas. Redo yesterday's misses before starting.</td></tr><tr>
<th>Day 14</th><td>Write this atlas from memory on a blank page: six places, six objects each. Then one worked stem per book without looking at the flow.</td></tr></table></div></div>`;
}

// The route in action on six stems. Words between ** are the cues.
const WORKED = [
  [1, 4, 'An endowment holds **30%** in global equity. The asset\'s **beta to the portfolio** is 1.5 and **portfolio volatility** is 10%. Determine its share of total risk.',
    ['Marginal = 1.5 × 10% = 15%', 'Absolute = 0.30 × 15% = 4.5%', 'Share = 4.5% ÷ 10% = 45%'], '45% of the risk from 30% of the money.'],
  [2, 2, 'A bond pays an **annual coupon** of 4.5% and trades at 98.00. With an unchanged curve its **price in one year** is 98.60. Duration is 6.2, convexity 50. The manager **expects yields to rise** 30 bp and credit losses of 0.10%.',
    ['Yield income = 4.5 ÷ 98 = 4.59%', '+ Rolldown = 0.60 ÷ 98 = 0.61%', '+ Price change = −6.2 × 0.30% + ½ × 50 × (0.30%)² = −1.84%', '− Credit losses 0.10%'], 'Expected return ≈ 3.27%.'],
  [3, 2, 'Banks: **portfolio weight** 60% and return 10%; **benchmark weight** 50% and return 8%. The total benchmark returned 7%. Calculate the three effects for banks.',
    ['Allocation = (0.60 − 0.50) × (8% − 7%) = 0.10%', 'Selection = 0.50 × (10% − 8%) = 1.00%', 'Interaction = (0.60 − 0.50) × (10% − 8%) = 0.20%'], 'Banks added 1.30%, mostly from picking.'],
  [4, 1, 'A fund **owns shares** trading at 50. It **buys a 45 put** for 1.80 and **sells a 56 call** for 1.10. Calculate the maximum gain, maximum loss and breakeven.',
    ['Net premium paid = 1.80 − 1.10 = 0.70', 'Max gain = 56 − 50 − 0.70 = 5.30', 'Max loss = 50 − 45 + 0.70 = 5.70', 'Breakeven = 50 + 0.70 = 50.70'], 'A collar: 5.30 up, 5.70 down, breakeven 50.70.'],
  [5, 5, 'A candidate writes in a study chat: "No actual questions, but **derivatives were weighted heavily** and one item set **matched the swaps example**." Determine whether a Standard was violated.',
    ['Which step? The CFA name: Standard VII', 'VII(A) Conduct in the program', 'Saying what was emphasised reveals exam content'], 'Violation. He could share only what CFA Institute publishes.'],
  [6, 5, 'A manager decides to buy 50,000 shares at a **decision price** of 40.00. The order **arrives** at 40.20. 35,000 shares are filled for 1,417,000 in total. The stock closes at 41.00, **15,000 are unfilled**, and fees are 700.',
    ['Delay = 35,000 × (40.20 − 40.00) = 7,000', 'Trading = 1,417,000 − 35,000 × 40.20 = 10,000', 'Opportunity = 15,000 × (41.00 − 40.00) = 15,000', '+ Fees 700'], 'Shortfall = 32,700, or 163.5 bp of the 2,000,000 paper trade.'],
];
function workedPage() {
  const md = (t, c) => esc(t).replace(/\*\*(.+?)\*\*/g, `<mark style="--c:${c}">$1</mark>`);
  const cell = ([n, i, stem, flow, ans]) => { const b = BOOKS[n - 1];
    return `<div class="wk" style="--c:${POS[i]};--book:${b.colour}"><p class="stem">${md(stem, POS[i])}</p>
<p class="route"><span class="ic">${b.icons[i]}</span><b>Book ${b.n} · ${esc(b.nick)}</b> → ${i + 1} ${esc(b.tags[i])} → ${esc(b.cards[i][0].toLowerCase())}</p>
<div class="leaves flow">${flow.map(f => `<div class="leaf"><span class="fx">${esc(f)}</span></div>`).join('<div class="dn">↓</div>')}</div><p class="ans">${esc(ans)}</p></div>`; };
  return `<div class="page extra worked"><h1>The route in action <small>underline the cues, name the place, write the flow, then calculate</small></h1><div class="grid">${WORKED.map(cell).join('')}</div></div>`;
}

// The eight patterns and the formulas that belong to each.
const FAMILIES = [
  ['Gap ÷ one contract', 'A hedge is a missing amount divided by what one contract supplies.', ['Equity futures for a target beta', 'Bond futures for a target BPV', 'Swap notional for a target duration', 'Futures to close a liability gap', 'Currency futures for a hedge']],
  ['Return ÷ risk', 'Every performance ratio. Only the risk in the denominator changes.', ['Sharpe: total volatility', 'Treynor: beta', 'Information ratio: tracking error', 'Appraisal ratio: residual risk', 'Sortino: downside deviation', 'Excess return ÷ marginal risk']],
  ['Weight × price of risk', 'What a holding contributes is how much you hold times what one unit does.', ['Absolute contribution to risk', 'Contribution to variance', 'Sector contribution to return', 'Portfolio duration and DTS', 'Brinson effects']],
  ['−Duration × Δ + ½ Convexity × Δ²', 'Every bond price change, whatever moved.', ['Price change from yields', 'Price change from spreads', 'Key rate durations, one term per rate', 'Effective duration: the same, measured by repricing']],
  ['Portfolio − benchmark', 'Anything called "active" or "excess" is a difference from the benchmark.', ['Excess return', 'Active weights and active share', 'Active risk and tracking error', 'Overweight and underweight in key rate durations']],
  ['(1 + a)(1 + b) − 1', 'Returns that follow one another multiply.', ['Return in your own currency', 'Time-weighted return across periods', 'Forward rate: spot × ratio of (1 + rates)', 'Geometric excess: divide by (1 + B)']],
  ['Yield + growth + repricing', 'A long-run return is what you are paid, plus how it grows, plus the change in price.', ['Grinold-Kroner', 'Property: cap rate + NOI growth − change in cap rate', 'Bond: rolling yield + price change', 'Equity return from GDP growth']],
  ['What you planned − what you got', 'A cost is a gap between a reference price and the price achieved.', ['Implementation shortfall', 'Delay, trading and opportunity cost', 'Effective spread against the midquote', 'VWAP and arrival cost', 'Market-adjusted cost']],
];
function familiesPage() {
  return `<div class="page extra families"><h1>Eight families <small>when a formula will not come, decide which family it must belong to and rebuild it</small></h1><div class="grid">
${FAMILIES.map(([a, b, m], i) => `<div class="fam" style="--c:${POS[i % 6]}"><h4><span class="no">${i + 1}</span>${esc(a)}</h4><p>${esc(b)}</p><ul>${m.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></div>`;
}

const CSS = `
@page { size: A4 landscape; margin: 8mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "DejaVu Sans", Arial, sans-serif; font-size: 8.6pt; line-height: 1.32; color: #191919; }
.page { height: 193mm; break-after: page; overflow: hidden; position: relative; }
.page:last-child { break-after: auto; }
/* shared card */
.card, .floor { border: 1px solid #d6d5cf; border-radius: 3mm; padding: 2mm 3mm; overflow: hidden; background: #fff; }
header { display: flex; align-items: center; gap: 1.6mm; }
.ic { font-family: "Noto Color Emoji", sans-serif; font-size: 12pt; line-height: 1; }
.no { flex: none; width: 5.2mm; height: 5.2mm; border-radius: 50%; background: var(--c); color: #fff; font-weight: bold; font-size: 9pt; display: inline-flex; align-items: center; justify-content: center; }
.vb { font-weight: bold; font-size: 9.6pt; letter-spacing: .02em; }
.tag { margin: .6mm 0 0; font-size: 7.6pt; font-weight: bold; letter-spacing: .08em; text-transform: uppercase; color: var(--c); }
.q { margin: .6mm 0 0; font-size: 8.8pt; font-style: italic; color: #333; }
.cue { margin: .6mm 0 1.4mm; font-size: 7.4pt; color: #6b6a66; } .cue b { color: #52514e; }
.leaf { display: block; padding: .8mm 0 .8mm 2.4mm; border-left: .7mm solid color-mix(in srgb, var(--c) 35%, #fff); }
.leaf .nm { display: block; font-weight: bold; font-size: 8pt; color: #333; }
.leaf .fx { display: block; margin-top: .4mm; font-size: 8.8pt; }
.leaf .katex { font-size: 1.04em; }
.ky { display: block; margin-top: .5mm; font-size: 7.1pt; line-height: 1.28; color: #5f5e5a; } .ky .katex { font-size: 1em; color: #191919; }
.ky.wide { grid-column: 1 / -1; margin-top: .2mm; padding: .8mm 2mm; border-radius: 1.2mm; background: color-mix(in srgb, var(--c) 7%, #fff); } .ky.wide > span { display: block; } .ky.wide b { color: #333; }
.leaves.flow .leaf { border-left-color: var(--c); }
.dn { height: 2.4mm; line-height: 2.4mm; padding-left: 1.2mm; font-size: 8pt; color: var(--c); font-weight: bold; }
.leaves.c2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2mm 4mm; align-content: start; }
.leaves.c4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; align-content: center; }
.leaves.c2.flow .leaf + .leaf .nm::before, .leaves.c4.flow .leaf + .leaf .nm::before { content: "→ "; color: var(--c); }
.rule { display: block; height: 6mm; border-bottom: .3mm solid #b9b8b1; }
.ttl { margin: 0; font-size: 13pt; color: var(--book); line-height: 1.15; }
.ttl .nick { display: inline-block; margin-left: 2.5mm; padding: .3mm 2.4mm; border-radius: 3mm; background: var(--book); color: #fff; font-size: 9.4pt; vertical-align: 1px; }
.ttl small { font-size: 7.6pt; font-weight: normal; color: #52514e; margin-left: 2mm; }
.spine { margin: .8mm 0 0; font-size: 8.8pt; font-weight: bold; }
.how { margin: .8mm 0 0; font-size: 7.6pt; color: #52514e; }

/* 1 voyage */
.voyage { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: 1fr 20mm 1fr; column-gap: 8mm; row-gap: 2mm; }
.voyage .card { border-color: #9cc3e4; box-shadow: inset 0 0 0 1.2mm #f1f8fd; }
.sea { grid-row: 2; grid-column: 1 / 4; position: relative; display: grid; grid-template-columns: repeat(3, 1fr); column-gap: 8mm; background: #e4f1fa; border-radius: 3mm; }
.sea svg { position: absolute; inset: 0; width: 100%; height: 100%; } .sea path { fill: none; stroke: #a9cfea; stroke-width: .5; }
.sea .cell { position: relative; display: flex; align-items: center; gap: 3mm; padding: 0 3mm; }
.sea .arr { flex: none; font-size: 22pt; font-weight: bold; color: #1b6aa8; line-height: 1; }
.hop { position: absolute; font-size: 20pt; font-weight: bold; color: #1b6aa8; width: 8mm; text-align: center; line-height: 1; }
.hop.h1 { left: calc((100% - 16mm) / 3); top: 80%; } .hop.h2 { left: calc((100% - 16mm) / 3 * 2 + 8mm); top: 16%; }

.voyage .card { padding: 1.6mm 3mm; } .voyage .leaf { padding-top: .5mm; padding-bottom: .5mm; } .voyage .cue { margin-bottom: 1mm; }

/* 2 tower */
.tower { display: flex; flex-direction: column; gap: 1.2mm; }
.roof { position: relative; height: 20mm; flex: none; }
.roof svg { position: absolute; inset: 0; width: 100%; height: 100%; } .roof polygon { fill: color-mix(in srgb, var(--book) 10%, #fff); stroke: var(--book); stroke-width: .5; }
.rooftext { position: absolute; left: 0; right: 0; bottom: 1.2mm; text-align: center; } .rooftext .spine { font-size: 8.2pt; }
.floor { flex: 1; display: grid; grid-template-columns: 66mm 1fr; gap: 4mm; align-items: center; border-left: 3.2mm solid var(--c); border-radius: 1.5mm; padding: 1mm 3mm; min-height: 0;
  background: repeating-linear-gradient(90deg, #fff 0 34mm, #fafaf7 34mm 34.4mm); }
.floor .q { font-size: 8pt; } .floor .cue { font-size: 6.9pt; margin-bottom: 0; } .floor .tag { font-size: 7pt; }
.floor .leaf .fx { font-size: 8.4pt; } .floor .leaf .nm { font-size: 7.6pt; }
.ground { flex: none; height: 5.4mm; border-top: 1mm solid #8a8983; font-size: 7.6pt; color: #52514e; padding-top: .6mm; text-align: center; }

/* 3 race */
.race { display: grid; grid-template-rows: 1fr 26mm 1fr; gap: 2mm; }
.row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; min-height: 0; }
.race .up .card { border-bottom: 1.2mm solid var(--c); } .race .down .card { border-top: 1.2mm solid var(--c); }
.track { position: relative; } .track svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.tar { fill: #4a4a47; } .infield { fill: #eef6ea; } .lane { fill: none; stroke: #fff; stroke-width: .35; stroke-dasharray: 3 2.4; }
.mk { position: absolute; transform: translate(-50%, -50%); width: 6mm; height: 6mm; border-radius: 50%; background: var(--c); color: #fff; font-weight: bold; font-size: 9pt; display: flex; align-items: center; justify-content: center; border: .5mm solid #fff; }
.infieldtext { position: absolute; left: 10mm; right: 10mm; top: 7.4mm; text-align: center; } .infieldtext .spine { font-size: 8pt; margin-top: .4mm; }

/* 4 control room */
.panel { display: grid; grid-template-columns: 1fr 23mm 1fr; grid-template-rows: auto 1fr; gap: 2mm 0; }
.bar { grid-column: 1 / 4; text-align: center; padding: 1.4mm 4mm; border-radius: 2.5mm; background: #2b2b2a; }
.bar .ttl { color: #fff; } .bar .ttl .nick { background: #ffb38a; color: #2b2b2a; } .bar .ttl small { color: #d6d5cf; } .bar .spine { color: #f0efec; font-size: 8.4pt; }
.bank { display: flex; flex-direction: column; gap: 1.5mm; min-height: 0; } .bank .card { flex: 1 1 auto; }
.panel .card { border: .5mm solid #c9c8c2; border-radius: 2mm; background: #fcfcfa; padding: 1.5mm 3mm; } .panel .cue { margin-bottom: 1mm; } .panel .leaves.c2 { gap: .6mm 4mm; } .panel .leaf { padding-top: .5mm; padding-bottom: .5mm; } .panel .ky.wide { padding: .5mm 2mm; }
.panel .no { box-shadow: 0 0 0 .6mm #fff, 0 0 0 1mm var(--c); }
.cable { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: space-around; }
.cable::before { content: ""; position: absolute; top: 2mm; bottom: 2mm; left: 50%; width: 1.4mm; margin-left: -.7mm; background: #2b2b2a; border-radius: 1mm; }
.cable i { position: relative; width: 23mm; height: 1.1mm; background: linear-gradient(90deg, #2b2b2a, #c2410c, #2b2b2a); }
.cable .side { position: relative; background: #fff; font-size: 7pt; font-weight: bold; letter-spacing: .12em; writing-mode: vertical-rl; padding: 1.5mm 0; color: #c2410c; display: none; }
.cable .how { position: absolute; top: 50%; left: 50%; width: 60mm; transform: translate(-50%, -50%) rotate(-90deg); text-align: center; background: #fff; padding: .6mm 2mm; margin: 0; font-size: 7pt; display: none; }

/* 5 staircase */
.stairs { display: flex; align-items: flex-end; gap: 2mm; }
.stairs .step { flex: 1; min-width: 0; border-top: 2.2mm solid var(--c); border-radius: 2mm 2mm 0 0; padding: 1.6mm 2.2mm; }
.stairs .vb { font-size: 8.6pt; } .stairs header { align-items: flex-start; flex-wrap: wrap; } .stairs .q { font-size: 8.2pt; } .stairs .cue { font-size: 7pt; }
.stairs .leaf .nm { font-size: 7.6pt; } .stairs .leaf .fx { font-size: 8pt; }
.plaque { position: absolute; left: 0; top: 0; width: 150mm; padding: 3mm 4mm; border-radius: 3mm; background: color-mix(in srgb, var(--book) 7%, #fff); border: 1px solid color-mix(in srgb, var(--book) 40%, #fff); }
.plaque .ttl { font-size: 14pt; }

/* 6 metro */
.metro { display: grid; grid-template-columns: 1fr 60mm; grid-template-rows: 65mm 26mm 1fr; gap: 2mm 3mm; }
.line { display: grid; gap: 3mm; min-height: 0; grid-column: 1; } .line.eq { grid-template-columns: 1fr 1fr; } .line.bd { grid-template-columns: repeat(3, 1fr); grid-row: 3; }
.line.eq .card { border-bottom: 1.4mm solid #6d28d9; } .line.bd .card { border-top: 1.4mm solid #1d4ed8; }
.tracks { grid-column: 1; grid-row: 2; position: relative; } .tracks svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.l-eq, .l-bd { fill: none; stroke-width: 1.5; stroke-linecap: round; } .l-eq { stroke: #6d28d9; } .l-bd { stroke: #1d4ed8; }
.stn { fill: #fff; stroke-width: 1; } .sn { font-size: 3px; font-weight: bold; text-anchor: middle; fill: #191919; font-family: "DejaVu Sans", Arial, sans-serif; }
.maptext { position: absolute; left: 24mm; right: 14mm; top: 7.2mm; text-align: center; } .maptext .spine { font-size: 7.8pt; margin-top: .3mm; }
.ln { position: absolute; left: 0; font-size: 6.4pt; font-weight: bold; letter-spacing: .1em; background: #fff; padding-right: 1.5mm; } .ln.a { top: 5.4mm; color: #6d28d9; } .ln.b { bottom: 5.2mm; color: #1d4ed8; }
.terminus { grid-column: 2; grid-row: 1 / 4; border: .7mm solid #191919; border-radius: 4mm; display: flex; flex-direction: column; justify-content: center; }
.terminus .leaf { padding-top: 1.6mm; padding-bottom: 1.6mm; }

/* level 2: only the scene is left */
.blank2 .vb, .blank2 .tag, .blank2 .q, .blank2 .cue, .blank2 .nm, .blank2 .spine { visibility: hidden; }
.blank2 .leaf .nm { height: 1.2mm; }
/* extra pages */
.extra { padding: 0 3mm; }
.extra h1 { font-size: 16pt; margin: 0 0 2.5mm; border-bottom: .6mm solid #334155; padding-bottom: 1.5mm; }
.extra h1 small { font-size: 9pt; font-weight: normal; color: #52514e; margin-left: 2mm; }
.decoder .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
.decoder table { border-collapse: collapse; width: 100%; font-size: 7.3pt; line-height: 1.25; }
.decoder th { text-align: left; font-size: 6.8pt; letter-spacing: .06em; text-transform: uppercase; color: #52514e; border-bottom: .4mm solid #8a8983; padding: 0 1.5mm 1mm 0; }
.decoder td { border-bottom: 1px solid #e1e0d9; padding: 1.05mm 1.5mm 1.05mm 0; vertical-align: middle; }
.decoder .st { width: 31%; font-style: italic; } .decoder .go { width: 27%; border-left: 1mm solid var(--c); padding-left: 1.5mm; } .decoder .go b { color: var(--book); }
.decoder .go .ic { font-size: 9pt; margin-right: 1mm; } .decoder .katex { font-size: 1em; }
.twins .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm 6mm; }
.twin { border-left: 1mm solid #334155; padding: .5mm 0 .5mm 2.6mm; font-size: 8.8pt; line-height: 1.34; }
.twin h4 { margin: 0 0 .7mm; font-size: 9.9pt; } .twin p { margin: 0 0 .5mm; } .twin .tell { color: #8a3b10; } .twin .katex { font-size: 1em; }
.stories .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm 8mm; }
.story { border-top: 1.4mm solid var(--book); background: color-mix(in srgb, var(--book) 5%, #fff); border-radius: 0 0 3mm 3mm; padding: 2.6mm 5mm 3.4mm; font-size: 10.2pt; line-height: 1.5; }
.story h4 { margin: 0 0 1.6mm; font-size: 12.5pt; color: var(--book); } .story h4 small { font-size: 8.4pt; font-weight: normal; color: #52514e; margin-left: 1.5mm; } .story h4 .ic { margin-right: 1.5mm; }
.story p { margin: 0; } .story b { color: var(--book); }
.star { color: #c98500; font-size: .8em; margin-left: .8mm; vertical-align: .15em; }
.fun .cols { columns: 3; column-gap: 6mm; column-fill: auto; height: 172mm; }
.fg { break-inside: auto; } .fg h3 { break-after: avoid; margin: 0 0 1.4mm; font-size: 10.4pt; color: var(--book); border-bottom: .4mm solid var(--book); padding-bottom: .6mm; } .fg h3 .ic { margin-right: 1.4mm; } .fg h3 small { font-weight: normal; font-size: 7.6pt; color: #8a8983; margin-left: 1.4mm; }
.fn { break-inside: avoid; border-left: 1mm solid #d99a1e; background: #fdf6e3; border-radius: 0 2mm 2mm 0; padding: 1.3mm 2.6mm 1.5mm; margin: 0 0 2.4mm; font-size: 8.3pt; line-height: 1.38; color: #3d2a08; }
.fn h4 { margin: 0 0 .6mm; font-size: 9.2pt; color: #8a5208; } .fn h4 small { font-weight: normal; font-size: 7pt; color: #8a8983; margin-left: 1mm; letter-spacing: .03em; }
.fn p { margin: 0; } .fn .katex { font-size: 1em; }
.grids .grid { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: 1fr 1fr; gap: 4mm 5mm; height: 176mm; }
.g2 { border-top: 1.4mm solid var(--book); background: color-mix(in srgb, var(--book) 4%, #fff); border-radius: 0 0 2.5mm 2.5mm; padding: 1.8mm 2.6mm 2mm; display: flex; flex-direction: column; }
.g2 h4 { margin: 0; font-size: 10pt; color: var(--book); } .g2 h4 small { font-weight: normal; font-size: 7pt; color: #8a8983; margin-left: 1mm; }
.g2 .gq { margin: .4mm 0 1.4mm; font-size: 7.6pt; color: #52514e; font-style: italic; }
.g2 table { border-collapse: collapse; width: 100%; table-layout: fixed; flex: 1; }
.g2 th, .g2 td { border: .3mm solid color-mix(in srgb, var(--book) 30%, #fff); padding: 1mm 1.4mm; vertical-align: top; font-size: 7.3pt; line-height: 1.3; }
.g2 th { background: color-mix(in srgb, var(--book) 12%, #fff); text-align: left; font-weight: bold; color: #333; }
.g2 tr > th:first-child { width: 24%; }
.g2 th.ax { font-weight: normal; font-size: 6.6pt; color: #52514e; } .g2 th.ax span { display: block; }
.g2 td { background: #fff; } .g2 td b { display: block; color: var(--book); font-size: 7.8pt; margin-bottom: .4mm; } .g2 td span { color: #444; }
.g2 .gh { margin: 1.2mm 0 0; font-size: 7.2pt; color: #8a3b10; line-height: 1.3; } .g2 .katex { font-size: 1em; }
.words h1 { color: var(--book); border-bottom-color: var(--book); }
.wgrid { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: 1fr 1fr; gap: 3mm 4mm; height: 170mm; }
.wc { border: 1px solid color-mix(in srgb, var(--c) 45%, #fff); border-top: 1.4mm solid var(--c); border-radius: 0 0 2.5mm 2.5mm; padding: 1.6mm 3mm; background: color-mix(in srgb, var(--c) 4%, #fff); overflow: hidden; }
.wc header { display: flex; align-items: center; gap: 1.6mm; margin-bottom: 1.4mm; } .wc .ic { font-size: 11pt; } .wc .vb { font-weight: bold; font-size: 9.6pt; color: var(--c); letter-spacing: .03em; }
.wc .no { display: inline-grid; place-items: center; width: 4.6mm; height: 4.6mm; border-radius: 50%; background: var(--c); color: #fff; font-size: 7.6pt; font-weight: bold; }
.wc ul { list-style: none; margin: 0; padding: 0; } .wc li { font-size: 9.1pt; line-height: 1.37; margin: 0 0 1.6mm; padding-left: 2mm; border-left: .5mm solid color-mix(in srgb, var(--c) 40%, #fff); }
.wc li b { display: block; color: #1f2937; font-size: 9.1pt; } .wc .katex { font-size: 1em; }
/* atlas */
.atlas .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm 5mm; }
.scene { border: 1px solid color-mix(in srgb, var(--book) 45%, #fff); border-top: 1.6mm solid var(--book); border-radius: 0 0 3mm 3mm; padding: 2.4mm 4mm 2.6mm; background: color-mix(in srgb, var(--book) 4%, #fff); }
.scene h4 { margin: 0 0 1.4mm; font-size: 10.6pt; color: var(--book); } .scene .nick { display: inline-block; margin-left: 2mm; padding: .2mm 2.2mm; border-radius: 3mm; background: var(--book); color: #fff; font-size: 8.4pt; }
.scene ol { list-style: none; margin: 0; padding: 0; counter-reset: n; } .scene li { counter-increment: n; display: flex; align-items: baseline; gap: 1.6mm; padding: .9mm 0; border-bottom: 1px dotted #d6d5cf; font-size: 9.4pt; }
.scene li::before { content: counter(n); flex: none; width: 4.6mm; height: 4.6mm; border-radius: 50%; background: var(--c); color: #fff; font-size: 7.6pt; font-weight: bold; text-align: center; line-height: 4.6mm; }
.scene li .ic { font-size: 11pt; } .scene .vb2 { color: #52514e; font-size: 8pt; margin-left: auto; text-align: right; }
.scene p { margin: 1.6mm 0 0; font-size: 7.8pt; color: #52514e; }
.plan { margin-top: 4mm; border-top: .5mm solid #334155; padding-top: 2mm; }
.plan h3 { margin: 0 0 1.2mm; font-size: 10.4pt; color: #334155; }
.plan table { border-collapse: collapse; width: 100%; font-size: 8.8pt; } .plan th { text-align: left; white-space: nowrap; padding: 1mm 4mm 1mm 0; vertical-align: top; width: 1%; } .plan td { padding: 1mm 0; border-bottom: 1px solid #e1e0d9; }
/* worked stems */
.worked .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.4mm 5mm; }
.wk { border: 1px solid #d6d5cf; border-top: 1.4mm solid var(--book); border-radius: 0 0 3mm 3mm; padding: 2.2mm 3.4mm; font-size: 8.5pt; }
.wk .stem { margin: 0 0 1.4mm; font-style: italic; line-height: 1.42; } .wk mark { background: none; font-weight: bold; font-style: normal; border-bottom: .6mm solid var(--c); color: inherit; }
.wk .route { margin: 0 0 1.4mm; font-size: 8pt; color: #333; background: color-mix(in srgb, var(--book) 8%, #fff); border-radius: 1.5mm; padding: .8mm 2mm; } .wk .route b { color: var(--book); } .wk .route .ic { font-size: 10pt; margin-right: 1.2mm; }
.wk .leaf .fx { font-size: 8.3pt; } .wk .ans { margin: 1.4mm 0 0; font-weight: bold; }
/* families */
.families .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9mm 6mm; margin-top: 3mm; }
.fam { border-left: 1.2mm solid var(--c); padding: 1mm 0 1mm 3.4mm; font-size: 10.4pt; line-height: 1.42; }
.fam h4 { margin: 0 0 1.4mm; font-size: 11.6pt; display: flex; align-items: center; gap: 1.6mm; } .fam .no { width: 4.8mm; height: 4.8mm; font-size: 8pt; }
.fam p { margin: 0 0 1.2mm; color: #52514e; } .fam ul { margin: 0; padding-left: 4mm; } .fam li { margin: .7mm 0; }
/* route drill */
.drill td { height: 9.4mm; } .drill .go, .drill .fl { border-bottom: .3mm solid #b9b8b1; }
/* method page */
.method { font-size: 8.6pt; line-height: 1.36; padding: 0 4mm; }
.method h1 { font-size: 16pt; margin: 0 0 2mm; border-bottom: .6mm solid #334155; padding-bottom: 1.5mm; }
.method h1 small { font-size: 9.5pt; font-weight: normal; color: #52514e; margin-left: 2mm; }
.method .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 9mm; }
.method h3 { font-size: 10pt; margin: 2.4mm 0 .8mm; color: #334155; }
.method p { margin: 0 0 1.4mm; } .method ol { margin: 0 0 1mm; padding-left: 5mm; } .method li { margin: .8mm 0; }
.method table { border-collapse: collapse; width: 100%; margin: 1mm 0 1mm; }
.method td { border-bottom: 1px solid #e1e0d9; padding: .7mm 2mm .7mm 0; vertical-align: top; }
.method td:first-child { font-weight: bold; width: 46%; }
.method .scenes td:first-child { width: 34%; } .method .scenes .ic { font-size: 11pt; margin-right: 1.5mm; }
.fine { font-size: 8pt; color: #6b6a66; margin-top: 2mm !important; }
`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>CFA Level III Formula Mind Maps</title>
<link rel="stylesheet" href="file://${KATEX_CSS}"><style>${CSS}</style></head><body>
${methodPage()}
${atlasPage()}
${storiesPage()}
${BOOKS.map(b => mapPage(b, 0) + (b.n === 5 ? '' : '\n' + wordsPage(b))).join('\n')}
${decoderPage(false)}
${workedPage()}
${familiesPage()}
${twinsPage()}
${gridPages()}
${funPages()}
${decoderPage(true)}
${BOOKS.map(b => mapPage(b, 1)).join('\n')}
${BOOKS.map(b => mapPage(b, 2)).join('\n')}
</body></html>`;

(async () => {
  const tmp = path.join(__dirname, '.mind-maps.html');
  fs.writeFileSync(tmp, html);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1062, height: 730 } });   // 281mm x 193mm, the printable area
  await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'print' });
  const over = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('.wc').forEach(c => { if (c.scrollHeight > c.clientHeight + 1) out.push('words page: ' + c.querySelector('.vb').textContent + ' +' + (c.scrollHeight - c.clientHeight) + 'px'); });
    document.querySelectorAll('.card, .floor').forEach(c => { if (c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1) out.push(c.closest('.page').querySelector('.ttl').textContent.slice(0, 30) + ' / ' + c.querySelector('.vb').textContent + ' +' + (c.scrollHeight - c.clientHeight) + 'px h, +' + (c.scrollWidth - c.clientWidth) + 'px w'); });
    document.querySelectorAll('.page').forEach((p, i) => { if (p.scrollHeight > p.clientHeight + 1) out.push('page ' + (i + 1) + ' overflows by ' + (p.scrollHeight - p.clientHeight) + 'px'); });
    document.querySelectorAll('.fun .cols').forEach(c => { if (c.scrollWidth > c.clientWidth + 1) out.push('fun page spills into a 4th column'); });
    document.querySelectorAll('.leaf .fx').forEach(f => { if (f.scrollWidth > f.clientWidth + 1) out.push('wide: ' + f.textContent.slice(0, 40)); });
    return out;
  });
  await page.pdf({ path: OUT, format: 'A4', landscape: true, printBackground: true, outline: true, tagged: true, preferCSSPageSize: true });
  await browser.close();
  fs.unlinkSync(tmp);
  require('child_process').execFileSync('python3', ['-I', path.join(__dirname, 'bookmarks.py'), OUT], { stdio: 'inherit' });
  console.log('pages:', 10 + FUN_PAGES.length + BOOKS.length * 3 + 5, '| overflow:', over.length ? '\n  ' + over.join('\n  ') : 'none');
})();
