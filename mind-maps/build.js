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
  { n: 1, title: 'Asset Allocation', colour: '#0f766e',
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
  { n: 2, title: 'Portfolio Construction', colour: '#1d4ed8',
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
  { n: 3, title: 'Performance Measurement', colour: '#be185d',
    spine: 'Measure the return, compare it with a benchmark, explain the gap, judge it against risk, look at the downside, set the fee.',
    cards: [
      ['MEASURE', 'What was the return, by the rules?', 'external cash flow · composite · GIPS', true, [
        ['Cash-flow weight', '$w_i = \\dfrac{CD - D_i}{CD}$'],
        ['Modified Dietz', '$\\dfrac{V_1 - V_0 - CF}{V_0 + \\sum CF_i\\,w_i}$'],
        ['Time-weighted return', '$(1+r_1)(1+r_2)\\cdots(1+r_n) - 1$'],
        ['Composite', 'weight portfolios by beginning value; report dispersion']]],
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
  { n: 4, title: 'Derivatives and Risk Management', colour: '#c2410c',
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
  { n: 5, title: 'Ethical and Professional Standards', colour: '#b91c1c',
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
  { n: 6, title: 'Portfolio Management Pathway', colour: '#6d28d9',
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
function card(c, i, blank) {
  const [verb, q, cue, flow, leaves] = c;
  const rows = leaves.map(([name, body]) =>
    `<div class="leaf"><span class="nm">${rich(name)}</span>${blank ? '<span class="rule"></span>' : `<span class="fx">${rich(body)}</span>`}</div>`).join(flow ? '<div class="dn">↓</div>' : '');
  return `<section class="card p${i}" style="--c:${POS[i]}"><header><span class="no">${i + 1}</span><span class="vb">${esc(verb)}</span></header>
<p class="q">${esc(q)}</p><p class="cue"><b>Stem says:</b> ${esc(cue)}</p><div class="leaves${flow ? ' flow' : ''}">${rows}</div></section>`;
}
function mapPage(b, blank) {
  const chips = b.cards.map((c, i) => `<span class="chip" style="--c:${POS[i]}"><i>${i + 1}</i>${esc(c[0].toLowerCase().replace(/^./, m => m.toUpperCase()))}</span>`).join('<span class="ar">→</span>');
  const top = [0, 1, 2].map(i => card(b.cards[i], i, blank)).join('');
  const bottom = [5, 4, 3].map(i => card(b.cards[i], i, blank)).join('');
  const h = blank ? `<h2 class="hub-t">Book ${b.n} · ${esc(b.title)} <small>recall sheet: fill in every line from memory, then check</small></h2>`
                  : `<h1 class="hub-t">Book ${b.n} · ${esc(b.title)}</h1>`;
  return `<div class="page map${blank ? ' blank' : ''}" style="--book:${b.colour}">
<div class="row">${top}</div>
<div class="hub">${h}<p class="spine">${esc(b.spine)}</p><p class="chips">${chips}</p><p class="clock">Read clockwise: 1, 2, 3 across the top, then 4, 5, 6 back along the bottom.</p></div>
<div class="row">${bottom}</div></div>`;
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
<li><b>Branch.</b> Each map has six branches in the order a manager would do the work. Say the map's one sentence in your head and stop at the branch the question is about.</li>
<li><b>Flow.</b> Write the branch's chain on your scratch material, top to bottom, before touching the numbers. Where a card has arrows, each line feeds the next.</li>
</ol>
<h3>Every map has the same shape</h3>
<p>Three branches across the top, three along the bottom, read clockwise from the top left. The same position has the same colour in every map. That gives you two extra cues: where on the page a formula sits, and what colour it is.</p>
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
<p>Six maps, one for each curriculum book, followed by six recall sheets with the formulas left blank. Book 5 has no formulas, so its map holds the Standards in the order they widen: yourself, the markets, the client, the employer, the work, the CFA name.</p>
<p class="fine">Scope: 2027 Level III core and Portfolio Management pathway. Private wealth formulas are not included. The exam is computer-based; scratch material is supplied by the test centre, so check its rules and do not plan on writing anything before the session starts. Personal study notes; check them against the official curriculum.</p>
</div></div></div>`;
}

const CSS = `
@page { size: A4 landscape; margin: 8mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "DejaVu Sans", Arial, sans-serif; font-size: 8.6pt; line-height: 1.32; color: #191919; }
.page { height: 193mm; break-after: page; overflow: hidden; }
.page:last-child { break-after: auto; }
.map { display: grid; grid-template-rows: 1fr auto 1fr; gap: 2.6mm; }
.row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; min-height: 0; }
.card { border: 1px solid #d6d5cf; border-radius: 3mm; padding: 2.2mm 3mm 2mm; overflow: hidden; background: #fff; }
.row:first-child .card { border-bottom: 1.2mm solid var(--c); }
.row:last-child .card { border-top: 1.2mm solid var(--c); }
.card header { display: flex; align-items: center; gap: 2mm; }
.no { flex: none; width: 5.6mm; height: 5.6mm; border-radius: 50%; background: var(--c); color: #fff; font-weight: bold; font-size: 9.4pt; display: inline-flex; align-items: center; justify-content: center; }
.vb { font-weight: bold; font-size: 9.8pt; letter-spacing: .02em; }
.q { margin: 1.2mm 0 0; font-size: 9pt; font-style: italic; color: #333; }
.cue { margin: .8mm 0 1.6mm; font-size: 7.6pt; color: #6b6a66; }
.cue b { color: #52514e; }
.leaf { display: block; padding: .9mm 0 .9mm 2.6mm; border-left: .7mm solid color-mix(in srgb, var(--c) 35%, #fff); }
.leaf .nm { display: block; font-weight: bold; font-size: 8.2pt; color: #333; }
.leaf .fx { display: block; margin-top: .5mm; font-size: 9pt; }
.leaf .katex { font-size: 1.04em; }
.leaves.flow .leaf { border-left-color: var(--c); }
.dn { height: 2.5mm; line-height: 2.5mm; padding-left: 1.3mm; font-size: 8pt; color: var(--c); font-weight: bold; }
.rule { display: block; height: 6.2mm; border-bottom: .3mm solid #b9b8b1; }
.hub { border-radius: 3mm; background: color-mix(in srgb, var(--book) 9%, #fff); border: 1px solid color-mix(in srgb, var(--book) 45%, #fff); padding: 1.8mm 4mm 1.6mm; text-align: center; }
.hub-t { margin: 0; font-size: 13.5pt; color: var(--book); }
.hub-t small { font-size: 7.4pt; font-weight: normal; color: #52514e; margin-left: 2mm; }
.spine { margin: .6mm 0 1mm; font-size: 9.2pt; font-weight: bold; }
.chips { margin: 0; font-size: 7.8pt; }
.chip { white-space: nowrap; } .chip i { display: inline-block; width: 3.6mm; height: 3.6mm; line-height: 3.6mm; border-radius: 50%; background: var(--c); color: #fff; font-style: normal; font-weight: bold; font-size: 6.4pt; text-align: center; margin-right: 1mm; }
.ar { color: #8a8983; margin: 0 1.2mm; }
.clock { margin: .8mm 0 0; font-size: 7pt; color: #6b6a66; }
.method { font-size: 9.9pt; line-height: 1.45; padding: 2mm 4mm; }
.method h1 { font-size: 17pt; margin: 0 0 3mm; border-bottom: .6mm solid #334155; padding-bottom: 1.5mm; }
.method h1 small { font-size: 9.5pt; font-weight: normal; color: #52514e; margin-left: 2mm; }
.method .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 9mm; }
.method h3 { font-size: 11.2pt; margin: 4mm 0 1.2mm; color: #334155; }
.method p { margin: 0 0 1.4mm; } .method ol { margin: 0 0 1mm; padding-left: 5mm; } .method li { margin: .8mm 0; }
.method table { border-collapse: collapse; width: 100%; margin: 1mm 0 1mm; }
.method td { border-bottom: 1px solid #e1e0d9; padding: 1.1mm 2mm 1.1mm 0; vertical-align: top; }
.method td:first-child { font-weight: bold; width: 46%; }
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
  const page = await browser.newPage();
  await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'print' });
  const over = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('.card').forEach(c => { if (c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1) out.push(c.closest('.page').querySelector('.hub-t').textContent.slice(0, 30) + ' / ' + c.querySelector('.vb').textContent + ' +' + (c.scrollHeight - c.clientHeight) + 'px h, +' + (c.scrollWidth - c.clientWidth) + 'px w'); });
    document.querySelectorAll('.page').forEach((p, i) => { if (p.scrollHeight > p.clientHeight + 1) out.push('page ' + (i + 1) + ' overflows by ' + (p.scrollHeight - p.clientHeight) + 'px'); });
    document.querySelectorAll('.leaf .fx').forEach(f => { if (f.scrollWidth > f.clientWidth + 1) out.push('wide: ' + f.textContent.slice(0, 40)); });
    return out;
  });
  await page.pdf({ path: OUT, format: 'A4', landscape: true, printBackground: true, outline: true, tagged: true, preferCSSPageSize: true });
  await browser.close();
  fs.unlinkSync(tmp);
  console.log('pages:', 1 + BOOKS.length * 2, '| overflow:', over.length ? '\n  ' + over.join('\n  ') : 'none');
})();
