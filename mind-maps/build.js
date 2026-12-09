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
// A leaf: [name, content]; math goes between $...$. flow = true draws arrows between the leaves.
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
        ['Singer-Terhaar premium', '$\\varphi\\,\\rho\\,\\sigma\\,SR_{M} + (1-\\varphi)\\,\\sigma\\,SR + \\text{illiquidity}$'],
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
        ['Cash-flow weight', '$w_i = \\dfrac{CD - D_i}{CD}$'],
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
        ['VI A  Avoid or disclose conflicts', 'plain language, to clients and employer'],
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

// ---------- page pieces ----------
function leaves(c, blank, cols) {
  const [, , , flow, ls] = c;
  const rows = ls.map(([name, body]) =>
    `<div class="leaf"><span class="nm">${rich(name)}</span>${blank ? '<span class="rule"></span>' : `<span class="fx">${rich(body)}</span>`}</div>`);
  return `<div class="leaves c${cols}${flow ? ' flow' : ''}">${rows.join(flow && cols === 1 ? '<div class="dn">↓</div>' : '')}</div>`;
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
${mark(0, 16.67, '3mm')}${mark(1, 50, '3mm')}${mark(2, 83.33, '3mm')}${mark(3, 83.33, '27mm')}${mark(4, 50, '27mm')}${mark(5, 16.67, '27mm')}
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
function mapPage(b, blank) { return LAYOUT[b.layout](b, blank).replace('class="page ', `style="--book:${b.colour}" class="page map${blank ? ' blank' : ''} `); }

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
<li>Take its recall sheet and fill in every line from memory (6 minutes).</li>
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
<p>Six maps, one for each curriculum book, then six recall sheets in the same shapes with the formulas left blank. Book 5 has no formulas, so its staircase holds the Standards.</p>
<p class="fine">Scope: 2027 Level III core and Portfolio Management pathway. Private wealth formulas are not included. The exam is computer-based; scratch material is supplied by the test centre, so check its rules and do not plan on writing anything before the session starts. Personal study notes; check them against the official curriculum.</p>
</div></div></div>`;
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
.voyage { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: 1fr 27mm 1fr; column-gap: 8mm; row-gap: 2mm; }
.voyage .card { border-color: #9cc3e4; box-shadow: inset 0 0 0 1.2mm #f1f8fd; }
.sea { grid-row: 2; grid-column: 1 / 4; position: relative; display: grid; grid-template-columns: repeat(3, 1fr); column-gap: 8mm; background: #e4f1fa; border-radius: 3mm; }
.sea svg { position: absolute; inset: 0; width: 100%; height: 100%; } .sea path { fill: none; stroke: #a9cfea; stroke-width: .5; }
.sea .cell { position: relative; display: flex; align-items: center; gap: 3mm; padding: 0 3mm; }
.sea .arr { flex: none; font-size: 22pt; font-weight: bold; color: #1b6aa8; line-height: 1; }
.hop { position: absolute; font-size: 20pt; font-weight: bold; color: #1b6aa8; width: 8mm; text-align: center; line-height: 1; }
.hop.h1 { left: calc((100% - 16mm) / 3); top: 80%; } .hop.h2 { left: calc((100% - 16mm) / 3 * 2 + 8mm); top: 16%; }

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
.race { display: grid; grid-template-rows: 1fr 30mm 1fr; gap: 2mm; }
.row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; min-height: 0; }
.race .up .card { border-bottom: 1.2mm solid var(--c); } .race .down .card { border-top: 1.2mm solid var(--c); }
.track { position: relative; } .track svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.tar { fill: #4a4a47; } .infield { fill: #eef6ea; } .lane { fill: none; stroke: #fff; stroke-width: .35; stroke-dasharray: 3 2.4; }
.mk { position: absolute; transform: translate(-50%, -50%); width: 6mm; height: 6mm; border-radius: 50%; background: var(--c); color: #fff; font-weight: bold; font-size: 9pt; display: flex; align-items: center; justify-content: center; border: .5mm solid #fff; }
.infieldtext { position: absolute; left: 10mm; right: 10mm; top: 8.4mm; text-align: center; } .infieldtext .spine { font-size: 8pt; margin-top: .4mm; }

/* 4 control room */
.panel { display: grid; grid-template-columns: 1fr 23mm 1fr; grid-template-rows: auto 1fr; gap: 2mm 0; }
.bar { grid-column: 1 / 4; text-align: center; padding: 1.4mm 4mm; border-radius: 2.5mm; background: #2b2b2a; }
.bar .ttl { color: #fff; } .bar .ttl .nick { background: #ffb38a; color: #2b2b2a; } .bar .ttl small { color: #d6d5cf; } .bar .spine { color: #f0efec; font-size: 8.4pt; }
.bank { display: grid; grid-template-rows: repeat(3, 1fr); gap: 2mm; min-height: 0; }
.panel .card { border: .5mm solid #c9c8c2; border-radius: 2mm; background: #fcfcfa; }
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
.metro { display: grid; grid-template-columns: 1fr 60mm; grid-template-rows: 54mm 26mm 1fr; gap: 2mm 3mm; }
.line { display: grid; gap: 3mm; min-height: 0; grid-column: 1; } .line.eq { grid-template-columns: 1fr 1fr; } .line.bd { grid-template-columns: repeat(3, 1fr); grid-row: 3; }
.line.eq .card { border-bottom: 1.4mm solid #6d28d9; } .line.bd .card { border-top: 1.4mm solid #1d4ed8; }
.tracks { grid-column: 1; grid-row: 2; position: relative; } .tracks svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.l-eq, .l-bd { fill: none; stroke-width: 1.5; stroke-linecap: round; } .l-eq { stroke: #6d28d9; } .l-bd { stroke: #1d4ed8; }
.stn { fill: #fff; stroke-width: 1; } .sn { font-size: 3px; font-weight: bold; text-anchor: middle; fill: #191919; font-family: "DejaVu Sans", Arial, sans-serif; }
.maptext { position: absolute; left: 24mm; right: 14mm; top: 7.2mm; text-align: center; } .maptext .spine { font-size: 7.8pt; margin-top: .3mm; }
.ln { position: absolute; left: 0; font-size: 6.4pt; font-weight: bold; letter-spacing: .1em; background: #fff; padding-right: 1.5mm; } .ln.a { top: 5.4mm; color: #6d28d9; } .ln.b { bottom: 5.2mm; color: #1d4ed8; }
.terminus { grid-column: 2; grid-row: 1 / 4; border: .7mm solid #191919; border-radius: 4mm; display: flex; flex-direction: column; justify-content: center; }
.terminus .leaf { padding-top: 1.6mm; padding-bottom: 1.6mm; }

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
${BOOKS.map(b => mapPage(b, false)).join('\n')}
${BOOKS.map(b => mapPage(b, true)).join('\n')}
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
    document.querySelectorAll('.card, .floor').forEach(c => { if (c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1) out.push(c.closest('.page').querySelector('.ttl').textContent.slice(0, 30) + ' / ' + c.querySelector('.vb').textContent + ' +' + (c.scrollHeight - c.clientHeight) + 'px h, +' + (c.scrollWidth - c.clientWidth) + 'px w'); });
    document.querySelectorAll('.page').forEach((p, i) => { if (p.scrollHeight > p.clientHeight + 1) out.push('page ' + (i + 1) + ' overflows by ' + (p.scrollHeight - p.clientHeight) + 'px'); });
    document.querySelectorAll('.leaf .fx').forEach(f => { if (f.scrollWidth > f.clientWidth + 1) out.push('wide: ' + f.textContent.slice(0, 40)); });
    return out;
  });
  await page.pdf({ path: OUT, format: 'A4', landscape: true, printBackground: true, outline: true, tagged: true, preferCSSPageSize: true });
  await browser.close();
  fs.unlinkSync(tmp);
  console.log('pages:', 1 + BOOKS.length * 2, '| overflow:', over.length ? '\n  ' + over.join('\n  ') : 'none');
})();
