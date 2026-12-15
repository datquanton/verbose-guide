// Builds CFA-Level-III-Variable-Mind-Map.pdf: the variables behind the formulas, as a radial map and one
// page per family. Each variable card answers: why is it defined this way, what exam wording trips you,
// and how to rebuild it if you blank. Then: same letter / different meaning, a phrase dictionary and a
// blank-out rescue kit.  usage: NODE_PATH=<folder holding node_modules with katex> node mind-maps/variables.js
const fs = require('fs'), path = require('path');
const katex = require('katex');
const { chromium } = require('playwright');
const KATEX_CSS = path.join(path.dirname(require.resolve('katex')), 'katex.min.css');
const OUT = path.resolve(__dirname, '..', 'CFA-Level-III-Variable-Mind-Map.pdf');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = s => s.split('$').map((p, i) => (i % 2 ? katex.renderToString(p, { throwOnError: true }) : esc(p))).join('');

// [symbol, name, why, trap, blank]
const FAMILIES = [
 { name: 'Risk and co-movement', c: '#257de0', vars: [
  ['$\\sigma$', 'Volatility', 'The square root of variance, so it is in % like returns and can sit beside them in a ratio.', 'The stem gives "volatility" but the formula needs variance (utility, ARCH, variance swaps): square it first.', 'Check the units: a formula that adds things to $\\sigma^2$ wants %².'],
  ['$\\sigma^2$', 'Variance', 'Variances of independent pieces add up, across assets (plus covariance terms) and across time. Volatilities do not.', 'The smoothing factor $(1+\\lambda)/(1-\\lambda)$ scales variance; the tax factor $(1-t)$ scales volatility.', '"Add in variance, report in volatility."'],
  ['$\\rho$', 'Correlation', 'Covariance rescaled to −1 … +1 so it has no units: $\\text{Cov} = \\rho\\,\\sigma_1\\sigma_2$.', 'Higher correlation is good for a bank\'s equity risk (minus sign) and widens a rebalancing band, but it is bad for diversification.', 'Plug in $\\rho = 1$ and $\\rho = 0$ and ask which answer makes sense.'],
  ['$\\beta$', 'Beta', 'Covariance with a reference ÷ the reference\'s variance: a regression slope.', 'To the market (Treynor, alpha), to the portfolio (MCTR), of the futures ($\\beta_f$), of the stock to the index (market-adjusted cost).', 'Ask "beta relative to what?" That reference\'s variance is the denominator.'],
  ['$TE$', 'Tracking error', 'The volatility of the difference $R_P - R_B$: how far apart you drift from the benchmark.', '"Active risk", "tracking risk" and "standard deviation of excess returns" all mean this. It is not $\\sigma_P - \\sigma_B$.', 'Two funds with the same volatility can still drift apart every month.'],
  ['$\\sigma_{down}$', 'Downside deviation', 'Counts only shortfalls below the target $r_T$, squared, divided by all $N$ periods.', '"Semi-standard deviation", "minimum acceptable return". Dividing by the bad months only overstates risk.', 'Every period happened, so every period is in $N$.'],
  ['$\\sigma_\\varepsilon$', 'Residual risk', '$\\sqrt{\\sigma_P^2 - \\beta^2\\sigma_M^2}$: the risk the market does not explain, the risk alpha is earned on.', '"Unsystematic risk", "standard error of the regression", "non-market risk".', 'Total variance = market part + leftover part.'],
  ['$\\eta$', 'Surprise (ARCH)', 'Last period\'s return minus what was expected; squared in the model so its sign disappears.', '"Good news calms markets" is wrong here: a rally and a crash of the same size give the same forecast.', 'Calm lowers volatility, not good news.'],
 ]},
 { name: 'Weights, leverage and preferences', c: '#f47230', vars: [
  ['$w_i,\\ W_i$', 'Portfolio vs benchmark weight', 'Allocation needs the bet $(w_i - W_i)$; selection isolates stock picking at the benchmark weight $W_i$.', 'Selection uses $W_i$, not $w_i$. Brinson-Fachler subtracts the total benchmark return $B$.', 'Selection asks: "if I had held the benchmark\'s weight, what did picking add?"'],
  ['$M = A/E$', 'Leverage multiplier', 'All the assets move but only equity absorbs it. The liability weight is $M - 1 = L/E$.', 'The stem gives the "equity capital ratio" $E/A$: invert it. Forgetting the $-1$ on liabilities.', 'Draw the balance sheet: assets 100, liabilities 90, equity 10.'],
  ['$V_B / V_E$', 'Borrowed ÷ equity', 'The spread $r_I - r_B$ is earned only on the borrowed money; your own money earns $r_I$.', 'Using borrowed ÷ assets, or an annual loan rate for a 90-day period.', 'Own money earns $r_I$; each borrowed unit adds $r_I - r_B$.'],
  ['$k$', 'Leverage (compound return)', 'Exposure ÷ own capital multiplies return and volatility; the drag $\\tfrac12(k\\sigma)^2$ grows with $k^2$.', '"Compound" or "geometric" return means include the drag; "arithmetic" means leave it out.', 'Compound ≈ arithmetic − ½ variance.'],
  ['$\\varphi$', 'Degree of integration', 'The weight on the integrated premium; $1 - \\varphi$ goes on the segmented one.', 'The stem gives the degree of segmentation 0.4, so $\\varphi$ = 0.6.', '$\\varphi$ = 1 is a fully global market: only $\\rho\\sigma$ is paid.'],
  ['$\\lambda$ (utility)', 'Risk aversion', 'The price of variance: $U = E(R) - 0.005\\,\\lambda\\sigma^2$, where 0.005 = ½ × 1/100 for % inputs.', 'Same letter as the smoothing weight. With decimal inputs the constant is 0.5.', 'Higher $\\lambda$ punishes risk more, so the safer mix wins.'],
  ['$\\lambda$ (smoothing)', 'Weight on last reported return', 'Stale appraisals carry the old number forward: $R_t = (1-\\lambda)r_t + \\lambda R_{t-1}$.', 'Putting $\\lambda$ on the true return; applying the variance factor to volatility.', '$\\lambda = 0$ must give reported = true.'],
  ['$t$ (tax)', 'Tax rate', 'The government shares gains and losses: return and volatility both × $(1-t)$; ranges ÷ $(1-t)$.', 'Same letter as time; a tax-exempt account takes no adjustment at all.', 'Taxes shrink risk, so the band can be wider.'],
 ]},
 { name: 'Rates, yields and spreads', c: '#00a383', vars: [
  ['$R_B$ vs $r_B$', 'Benchmark return vs borrowing rate', 'Performance chapters: $R_B$ is the benchmark. Leverage formula: $r_B$ is the cost of borrowing.', 'Same letters in two chapters.', 'Read the chapter heading before the letter.'],
  ['$i$', 'Inflation · interest rate · liability yield', 'Grinold-Kroner and Taylor: inflation. Forward rate: $i_P$, $i_B$ are interest rates. Bank duration: $\\Delta i$ is the move in liability yields.', 'Three meanings of one letter.', 'Ask what is moving: prices, deposits or loans?'],
  ['$r_f,\\ r_T$', 'Risk-free vs target return', 'Sharpe and Treynor subtract $r_f$; Sortino subtracts the target $r_T$.', '"Minimum acceptable return" (MAR) is $r_T$, not $r_f$.', 'Sortino measures shortfall against the client\'s own floor.'],
  ['$g$', 'Growth', 'Grinold-Kroner: real earnings growth, made nominal as $i + g$. Real estate: NOI growth.', 'Using nominal growth and adding inflation again.', 'Nominal = real + inflation, once.'],
  ['$\\Delta y$', 'Change in yield', 'Duration and convexity are derived with yields as decimals: 50 bp = 0.005.', '$(\\Delta y)^2$ with 0.5 instead of 0.005 gives an absurd convexity effect.', 'Convexity effects are small: tenths of a percent, not whole points.'],
  ['$s,\\ \\Delta s,\\ \\%\\Delta s$', 'Spread, change, relative change', 'Spreads move in proportion to their level, so DTS uses the relative move $\\%\\Delta s$.', '"Widen by 20%" is relative (use DTS); "widen by 20 bp" is absolute (use spread duration).', 'DTS × %Δs = SD × Δs: convert one into the other.'],
  ['$POD,\\ LGD$', 'Default probability, loss given default', 'Expected loss = POD × LGD; the spread roughly repays it.', 'The stem gives the recovery rate: LGD = 1 − recovery. 40% recovery → 60% LGD.', 'You lose what you do not recover.'],
  ['Cap rate', 'NOI ÷ value', 'Value = NOI ÷ cap rate, so a rising cap rate means a falling price.', 'Adding a cap-rate rise instead of subtracting it.', 'Same shape as Grinold-Kroner: income + growth + repricing.'],
 ]},
 { name: 'Sensitivities', c: '#c98500', vars: [
  ['MacDur', 'Macaulay duration', 'A weighted-average time to the cash flows, in years. A zero-coupon bond\'s equals its maturity.', 'Using it directly for a price change; it must become modified duration first.', 'It is a time: ask "when, on average, do I get paid?"'],
  ['ModDur', 'Modified duration', 'MacDur ÷ (1 + periodic yield): % price change for a 1.00 change in yield.', 'Dividing by the annual yield for a semi-annual bond.', 'Price change ≈ −ModDur × Δy.'],
  ['EffDur', 'Effective duration', 'Reprice with the curve shifted down and up: $(PV_- - PV_+)/(2\\,\\Delta\\text{Curve}\\,PV_0)$.', '"Callable", "embedded option", "MBS" mean effective duration. Forgetting the 2.', 'The gap spans two shifts: one down, one up.'],
  ['SD', 'Spread duration', 'Sensitivity to the spread only. For a floater it is large while rate duration is tiny (the coupon resets).', 'Using modified duration for a spread move, or spread duration for a rate move.', 'Match the duration to what moves.'],
  ['KRD', 'Key rate durations', 'Sensitivity to one point of the curve; they add up to effective duration.', 'Using one duration for a twist or steepening.', 'Each KRD meets its own rate change, then add.'],
  ['$C$', 'Convexity', 'The curve of the price line: $+\\tfrac12 C(\\Delta y)^2$ helps whichever way yields move. Callables can be negative.', 'Subtracting the convexity term when yields rise.', 'Convexity is insurance: it always adds for an option-free bond.'],
  ['BPV', 'Basis point value', 'MV × ModDur × 0.0001: money gained or lost per 1 bp.', 'Per 100 bp instead of per 1 bp; forgetting the CTD conversion factor for futures.', 'One basis point = 0.0001.'],
  ['DTS', 'Duration times spread', 'SD × spread: risk for a relative (%) move in spreads.', '"Spreads widen by 10% of their level" in the stem: use DTS.', 'A 400 bp bond moves about four times as many bp as a 100 bp bond.'],
 ]},
 { name: 'Prices and quotes', c: '#d6568f', vars: [
  ['$P_d,\\ P_0,\\ \\bar p,\\ P_n$', 'Decision, arrival, execution, end', 'Four stops on one line; each cost is a gap between two of them.', '"Previous close" is a distractor. "Released to the market" is arrival, not decision.', 'Filled shares take the stairs; unfilled shares take the lift.'],
  ['$S,\\ F$ (P/B)', 'Spot and forward', 'Quoted as price currency per one base unit. $F = S(1+i_P)/(1+i_B)$.', 'Bid vs offer: selling the base uses the bid. Points ÷ 10,000 for a four-decimal quote.', 'Ask what you do to the base currency.'],
  ['$X_L,\\ X_H,\\ c,\\ p$', 'Strikes and premiums', 'Low and high strikes; call and put premiums. A premium you pay raises the breakeven; one you receive lowers it.', '$p$ is the put premium here but $p_j$ is an execution price in trading.', 'Call spreads: $X_L$ + net. Put spreads: $X_H$ − net.'],
  ['$K$ or $X$', 'Variance strike', 'In volatility points ("strike 20"), squared in the payoff.', 'Vega notional vs variance notional: divide vega by $2K$.', 'The slope of $K^2$ is $2K$.'],
  ['$\\sigma_{realised},\\ \\sigma_{implied}$', 'Realised vs implied', 'Realised volatility settles the swap; implied prices the time left.', 'Averaging volatilities mid-life instead of variances.', 'Weight variances by time, then compare with $K^2$.'],
  ['Midquote', '(bid + ask) ÷ 2', 'The fair price before your trade; effective spread = 2 × |trade price − midquote|.', 'Forgetting the 2, or the buy-side sign on a sell.', 'It must compare with the quoted spread, which spans both sides.'],
 ]},
 { name: 'Time and counting', c: '#008a17', vars: [
  ['$t,\\ T$', 'Elapsed vs total time', 'Variance swaps blend by $t/T$; excess spread return earns $s \\times t$.', '$t$ is also a tax rate. A 6-month holding period means $t$ = 0.5.', 'Annual rate × fraction of the year.'],
  ['$CD,\\ D_i$', 'Days in period, day of the flow', 'Cash-flow weight $(CD - D_i)/CD$: the share of the period the money was invested.', 'Using $D_i/CD$, the time gone, instead of the time left.', 'A deposit on the last day counts for nothing.'],
  ['$N,\\ K$', 'Assets, factors', 'Pairs of assets: $N(N-1)/2$; factor covariances $K(K+1)/2$ include their own variances.', 'Counting A-with-B and B-with-A twice.', 'Handshakes: 4 people, 6 handshakes.'],
  ['$n$ periods', 'Number of observations', 'Sortino and downside deviation divide by all $n$; capture months are set by the benchmark.', 'Dividing by the down months only; sorting months by the manager.', 'The benchmark decides what kind of month it was.'],
  ['$BR$', 'Breadth', 'Independent bets a year; skill scales with $\\sqrt{BR}$.', 'Counting correlated bets as independent.', '400 bets → √400 = 20.'],
  ['252 / 21 · 360', 'Day counts', 'Annualise monthly volatility with $\\sqrt{252/21} = \\sqrt{12}$; money markets use days ÷ 360.', 'Multiplying volatility by 12 instead of √12.', 'Variance grows with time; volatility with √time.'],
 ]},
 { name: 'Skill and performance', c: '#7c3aed', vars: [
  ['$\\alpha$', 'Alpha', 'Return above what CAPM requires for the beta taken: $R_P - [R_f + \\beta(R_M - R_f)]$.', 'Active return $R_P - R_B$ is not alpha.', 'Alpha is measured against risk, not against a benchmark.'],
  ['$IC,\\ TC$', 'Skill per bet, constraint drag', 'Expected active return = $IC \\times \\sqrt{BR} \\times \\sigma_A \\times TC$; constraints push $TC$ below 1.', 'Forgetting $TC$ when the stem mentions long-only limits.', 'Tiny skill × many bets can still pay.'],
  ['$P = M + S + A$', 'Market, style, active', 'Splits the return: market $M$, style $S = B - M$, active $A = P - B$.', '$M$ here is a market return, not imports or a leverage multiplier.', 'Each layer is "what the benchmark beneath added".'],
  ['Ratios', 'Reward ÷ risk pairs', 'Sharpe: excess ÷ σ. Treynor: excess ÷ β. IR: active ÷ TE. Appraisal: α ÷ σε. Sortino: (R − r_T) ÷ σdown.', 'Pairing the wrong numerator with the wrong risk.', 'Total risk for a whole portfolio, beta for a slice, TE for a benchmark mandate.'],
  ['Capture', 'Upside / downside capture', 'Manager ÷ benchmark in months the benchmark rose (or fell).', 'Classifying months by the manager.', 'Above 1 up and below 1 down is the ideal.'],
  ['Type I · II', 'Hiring errors', 'Null hypothesis: no skill. Type I: hire or keep a manager without skill. Type II: miss or fire one with skill.', 'Swapping the two labels.', '"I = Included a dud; II = let the star go."'],
 ]},
];


// For each family: the modules it lives in, the one principle that makes its formulas work, the chain that
// connects them across the curriculum, and three active-assimilation drills.
const BIG = [
 { mods: 'Capital market expectations (forecasting volatility and covariances) · asset allocation (optimisation, risk budgeting) · institutional investors (bank equity risk) · currency management · performance evaluation · active equity (active risk)',
   idea: 'Almost every risk formula is the variance of a sum: $\\sigma^2(X \\pm Y) = \\sigma_X^2 + \\sigma_Y^2 \\pm 2\\rho\\,\\sigma_X\\sigma_Y$. Portfolio variance, return in your own currency, bank equity (a difference, so minus), tracking error (a difference) and rebalancing drift are all this one identity. Volatility is just its square root for reporting.',
   chain: ['Estimate the inputs: ARCH, de-smoothing, factor models', 'Build the covariance matrix', 'Optimise and budget risk: MCTR = $\\beta \\times \\sigma_P$', 'Hedge: the minimum-variance ratio is a beta', 'Judge the result: Sharpe, IR, Sortino'],
   drill: ['Write $\\sigma^2(X \\pm Y)$ from memory, then show which of the five formulas above each is a special case of: who is X, who is Y, which sign.', 'Move $\\rho$ from −1 to +1 and say aloud what happens to bank equity risk, to a rebalancing band and to a currency hedge ratio.', 'For each ratio, name the risk the investor cannot diversify away, and you have its denominator.'] },
 { mods: 'Asset allocation (utility, goals) · fixed income (leverage, repo) · institutional investors (banks and insurers) · capital market expectations (Singer-Terhaar) · active equity (130/30, leverage) · performance attribution',
   idea: 'A portfolio\'s result is a weighted sum, and leverage is only a weight above 1 on the assets, paid for by a negative weight on borrowing: $r_P = \\tfrac{A}{E}r_I - \\tfrac{B}{E}r_B$. The same weights give the duration and the risk of equity. Preferences ($\\lambda$, $\\varphi$) are weights too: they turn risk into return units, or blend two premiums.',
   chain: ['Choose weights with utility ($\\lambda$)', 'Finance them: leverage and repo ($V_B/V_E$)', 'Their risk: $D_E$ and $\\sigma_E$ with $M$ and $M - 1$', 'Blend premiums with $\\varphi$', 'Explain results with $w - W$'],
   drill: ['Rewrite the leveraged return as weights of 1.5 on assets and −0.5 on borrowing, then do the same for duration of equity.', 'Explain in one sentence why allocation and interaction use $w - W$ but selection uses $W$.', 'Set $\\varphi$ to 0 and to 1 and say which premium you get each time and why.'] },
 { mods: 'Capital market expectations (Taylor rule, policy mix, Grinold-Kroner, real estate, building blocks) · fixed income (return model, credit) · currency (forward rates) · derivatives (fed funds futures)',
   idea: 'Every expected return has the same shape: income + growth or roll + repricing − losses. Grinold-Kroner, the cap-rate model and the bond return model are the same recipe in three markets. Rates price everything through discounting; spreads repay expected loss plus a risk premium.',
   chain: ['Policy rate: Taylor rule', 'Curve shape: policy mix', 'Yields and spreads', 'Expected bond return: income, rolldown, $\\Delta y$, $\\Delta s$, losses', 'Currency: the rate gap sets the forward'],
   drill: ['Line up Grinold-Kroner, real estate and the bond return model in four columns: income, growth or roll, repricing, losses.', 'Say in one sentence why the higher-rate currency trades at a forward discount.', 'Convert a recovery rate, a relative spread move and a holding period into the inputs a formula needs.'] },
 { mods: 'Fixed-income overview · liability-driven investing · yield-curve strategies · credit strategies · swaps, forwards and futures · institutional investors (bank duration)',
   idea: 'A sensitivity is how much the price moves for a small move in one driver (duration for yields, spread duration for spreads, KRD for one point of the curve, beta for the market). Convexity is how that sensitivity itself bends. Price change ≈ −sensitivity × move + ½ × convexity × move². Hedging means matching sensitivities in money (BPV), then closing the gap with contracts.',
   chain: ['Measure: MacDur → ModDur → EffDur → BPV', 'Match a liability: immunization, BPV gap', 'Close the gap: futures (× CF) or swaps', 'Shape it on the curve: KRD, bullet vs barbell', 'Credit: spread duration and DTS'],
   drill: ['For one bond, work the price change for +100 bp and −100 bp with duration only, then with convexity, and explain why the two are not mirror images.', 'Turn a BPV gap into a number of futures and explain the CF in one sentence.', 'Name the driver behind each sensitivity: yield, spread, one key rate, market, volatility.'] },
 { mods: 'Trade strategy and execution · trading costs and electronic markets · option strategies · swaps, forwards and futures (variance swaps) · currency management',
   idea: 'Costs and payoffs are gaps between two prices, times a quantity, with the sign set by which side you are on: decision vs arrival vs execution vs end; strike vs final price; forward vs spot; realised vs implied; trade price vs midquote.',
   chain: ['Decide $P_d$', 'Arrive $P_0$', 'Execute $\\bar p$', 'End $P_n$', 'Every gap is a cost: delay, trading, opportunity'],
   drill: ['For each pair ($P_d/P_0$, $P_0/\\bar p$, $F/S$, $\\sigma/K$, trade/midquote), say who gains when the gap widens.', 'Rebuild all four vertical-spread breakevens from "a premium you pay raises the breakeven".', 'Redo the shortfall for a sell order and check every sign.'] },
 { mods: 'GIPS return calculations · performance evaluation (Sortino, capture, drawdown) · swaps and volatility (variance swaps, annualising) · capital market expectations (covariance inputs) · active equity (breadth)',
   idea: 'Time scales returns linearly but risk by its square root, because variance adds over independent periods. Weighting by time gives each item its share of the period (cash-flow weights, $t/T$ blends). Counting tells you how many things you must estimate, and how many independent bets your skill gets to work on.',
   chain: ['Sub-periods → time-weighted return', 'Flow timing → Modified Dietz weights', 'Elapsed time → variance swap value', 'Periods → annualised risk ($\\sqrt{12}$)', 'Independent bets → $\\sqrt{BR}$'],
   drill: ['Explain $\\sqrt{12}$, $\\sqrt{\\text{days}}$ and $\\sqrt{BR}$ with one and the same sentence.', 'Compute the weights of flows on day 1, 15 and 30 of a 30-day month and say what each means.', 'Count the inputs for 10 assets, then for 10 assets with 2 factors.'] },
 { mods: 'Portfolio performance evaluation · investment manager selection · active equity (fundamental law) · GIPS',
   idea: 'Performance = what you earned − what you would have earned anyway (the benchmark, or what CAPM requires), then divided by the right risk. Attribution splits that gap into decisions. Skill is estimated from noisy data, so hiring and firing are hypothesis tests that can fail in two ways.',
   chain: ['Measure the return: time-weighted', 'Set the "anyway": $P = M + S + A$', 'Attribute: allocation, selection, interaction', 'Adjust for risk: Sharpe, IR, $\\alpha$', 'Decide: capture, drawdown, Type I and II'],
   drill: ['For each ratio, write the "anyway" return it subtracts and the risk it divides by.', 'Invent one Type I and one Type II error from your own work and label them.', 'Explain why IR ≈ IC × √BR using a coin that lands heads 52% of the time.'] },
];
const ASSIM = [
 ['Blank-page recall', 'Close the map. From the centre, write the seven families and every variable you can. Open it, mark the gaps in red. Retrieval, not rereading, is what builds memory.', '5 min, start of each session'],
 ['Ask "why is this here?"', 'For each part of a formula, say why it is there: the 2 in effective duration, the −1 on liabilities, the square on the surprise. If you cannot, read that card\'s "Why".', 'Elaborative interrogation'],
 ['Teach it back', 'Explain one family page aloud to an imaginary junior (or Marco) in plain words, without symbols. Where you stumble is what you do not yet own.', 'Feynman technique, 3 min a family'],
 ['Rebuild, don\'t recall', 'Pick a formula and derive it with the six rescue moves: units, switch a variable off, say the sentence, sign from the story, draw, tiny numbers.', 'Generation effect'],
 ['Mix the families', 'Practise in mixed order: a bank-equity question, then a Sortino, then a forward quote. Mixing forces you to choose the right tool, as the exam does.', 'Interleaving'],
 ['Draw it', 'Turn each family\'s chain into a sketch: the four stops, the balance sheet, the bathtub, the handshake grid. Words + picture are remembered better than either alone.', 'Dual coding'],
 ['Keep a trap journal', 'Every time a "Trap" line catches you, write the stem\'s words and the fix in one line. Reread it the night before each mock.', 'Error log'],
 ['Space it 1-3-7', 'Revisit a family 1, 3 and 7 days after studying it, each time with blank-page recall first.', 'Spaced retrieval'],
];

const CORE = ["Variance of a sum: risk adds up in variance.", "Results are weighted sums; leverage is a weight above 1.", "Income + growth or roll + repricing − losses.", "Price change ≈ −sensitivity × move + ½ × convexity × move².", "Every cost or payoff is a price gap × quantity, signed by side.", "Returns scale with time; risk with the square root of time.", "What you earned − what you would have anyway, ÷ the right risk."];
const COLLISIONS = [
 ['$\\lambda$', 'Risk aversion (utility)', 'Smoothing weight (appraisal returns)'],
 ['$p$', 'Put premium (options)', '$p_j$: execution price of fill $j$ (trading)'],
 ['$D$', 'Duration ($D_A$, $D_L$, $D_E$)', '$D_i$: day of a cash flow (Modified Dietz)'],
 ['$w$', 'Portfolio weight', '$w_i$: cash-flow weight (Modified Dietz)'],
 ['$i$', 'Inflation (Grinold-Kroner)', 'Interest rate (forward rate); liability yield (bank $\\Delta i$)'],
 ['$R_B$ / $r_B$', 'Benchmark return', 'Borrowing rate (leverage)'],
 ['$\\beta$', 'Beta to the market', 'To the portfolio (MCTR); of the futures; stock to index'],
 ['$S$', 'Spot exchange rate', 'Private saving (macro identity); $\\Delta S$ shares; portfolio value (futures)'],
 ['$C$', 'Convexity', '$C_{ij}$ covariance; $CF$ conversion factor; $c$ call premium'],
 ['$s$', 'Spread', '$s_j$: shares filled in fill $j$'],
 ['$T$', 'Time to expiry', 'Taxes (macro identity); $\\beta_T$ target beta'],
 ['$X$', 'Strike price', 'Exports (macro identity)'],
 ['$M$', 'Leverage multiplier $A/E$', 'Imports (macro identity); market return ($P = M + S + A$)'],
 ['$A$', 'Assets', 'Active return ($P = M + S + A$); allocation effect $A_i$'],
 ['$G$', 'Government spending', 'Growth rate of a private fund (NAV model)'],
 ['$F$', 'Forward or futures price', 'Factor return $F_k$'],
 ['$t$', 'Time', 'Tax rate'],
];

const PHRASES = [
 ['"volatility", "standard deviation"', '$\\sigma$', 'Square it for utility, ARCH or a variance swap.'],
 ['"annualised" with monthly data', '$\\times\\sqrt{12}$', 'Not × 12.'],
 ['"basis point"', '0.0001', '50 bp = 0.005 in a convexity term.'],
 ['"spreads widen by 20%"', '$\\%\\Delta s$, DTS', '"by 20 bp" is $\\Delta s$, spread duration.'],
 ['"degree of segmentation is 0.4"', '$\\varphi = 0.6$', 'The weight on the integrated premium.'],
 ['"equity capital ratio"', '$E/A$', 'Invert it for $M = A/E$.'],
 ['"recovery rate 40%"', 'LGD = 60%', 'You lose what you do not recover.'],
 ['"minimum acceptable return"', '$r_T$', 'Sortino\'s target, not $r_f$.'],
 ['"active risk", "tracking risk"', '$TE$', 'Volatility of $R_P - R_B$.'],
 ['"unsystematic risk", "standard error"', '$\\sigma_\\varepsilon$', 'Appraisal ratio denominator.'],
 ['"the PM decided" · "released to the market" · "cancelled"', '$P_d$ · $P_0$ · $P_n$', 'The four stops; the previous close is a distractor.'],
 ['"callable", "embedded option"', 'EffDur, EffCon', 'Reprice; convexity can be negative.'],
 ['"USD/EUR"', 'EUR is the base', 'Price currency per one euro.'],
 ['"sell euros forward" with USD/EUR', 'bid side', 'Selling the base uses the bid, spot and points alike.'],
 ['"vega notional"', '÷ $2K$', 'Gives the variance notional.'],
 ['"strike of 20" on a variance swap', '20 vol points', 'Squared: 400.'],
 ['"beta of the futures"', '$\\beta_f$', 'Denominator in the futures count.'],
 ['"the firm controls the cash flows"', 'money-weighted', 'Otherwise time-weighted.'],
 ['"six months", "90 days"', '$t$ = 0.5, days ÷ 360', 'Scale annual rates to the period.'],
 ['"compound", "geometric"', 'include the drag', '$-\\tfrac12(k\\sigma)^2$ for leverage.'],
];

const RESCUE = [
 ['1 · Units first', 'Ask what unit the answer must have, then make the formula deliver it. Duration is years, BPV is money, a ratio has no units, variance is %².', 'BPV must be money per bp: MV × ModDur × 0.0001 is the only way to get there.'],
 ['2 · Switch a variable off', 'Set one input to an extreme where you know the answer: $\\rho$ = 1 or 0, $\\lambda$ = 0, $\\varphi$ = 1, $t$ = 0, $k$ = 1. The formula must collapse to it.', 'Smoothing with $\\lambda$ = 0 must give reported = true, so $(1-\\lambda)$ sits on the true return.'],
 ['3 · Say the sentence', 'Most formulas are one sentence: return = gain ÷ money at work; ratio = reward ÷ risk; premium = risk × price of risk; contracts = gap ÷ what one contract does.', 'Equity futures: beta gap × portfolio value ÷ (futures beta × contract value).'],
 ['4 · Get the sign from the story', 'Ask who loses when the price moves. Spread widening hurts a bond holder; convexity always helps; a seller loses when the price falls.', 'Implementation shortfall on a sell: every cost is measured downwards.'],
 ['5 · Draw the picture', 'A timeline (shortfall), a balance sheet (bank equity), a bathtub (ARCH long run), a grid (covariance inputs), a number line (curve trades).', 'Balance sheet 100 / 90 / 10: equity moves 10 times as much as assets.'],
 ['6 · Test tiny numbers', 'Work it with 1 share, 1%, 2 assets or 1 period. If your formula breaks on the toy case, it is wrong.', '2 assets → 1 covariance, so the pairs formula must give $2 \\times 1 / 2 = 1$.'],
];

// ---------------------------------------------------------------- layout
function hub() {
  const W = 1062, H = 676, cx = 531, cy = 362, rx = 338, ry = 238, bw = 244, bh = 172;
  const pos = FAMILIES.map((f, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / FAMILIES.length; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  const lines = pos.map(([x, y], k) => `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${FAMILIES[k].c}" stroke-width="3" stroke-linecap="round" opacity=".55"/>`).join('');
  const boxes = FAMILIES.map((f, k) => { const [x, y] = pos[k];
    return `<div class="hb" style="left:${x - bw / 2}px;top:${y - bh / 2}px;width:${bw}px;height:${bh}px;--c:${f.c}"><h3>${k + 1} · ${esc(f.name)}</h3><div class="chips">${f.vars.map(v => `<span>${rich(v[0])}</span>`).join('')}</div><div class="core1">${esc(CORE[k])}</div><p>pages ${2 * k + 2}–${2 * k + 3}</p></div>`; }).join('');
  return `<div class="page hub"><h1>The variables behind the formulas <small>seven families · each card: why it is defined this way, the exam-wording trap, and how to rebuild it if you blank</small></h1>
<div class="stage" style="width:${W}px;height:${H}px"><svg width="${W}" height="${H}">${lines}</svg>
<div class="core" style="left:${cx - 92}px;top:${cy - 62}px"><b>Variables</b><span>Know what each letter <i>is</i>,<br>and the formula rebuilds itself</span></div>${boxes}</div></div>`;
}
function family(f, k) {
  const card = v => `<div class="vc"><div class="vh"><span class="sy">${rich(v[0])}</span><span class="vn">${esc(v[1])}</span></div>
<p><b class="w">Why</b> ${rich(v[2])}</p><p><b class="t">Trap</b> ${rich(v[3])}</p><p><b class="r">Blank?</b> ${rich(v[4])}</p></div>`;
  return `<div class="page fam" style="--c:${f.c}"><h1><span class="no">${k + 1}</span>${esc(f.name)} <small>why · the exam-wording trap · if you blank</small></h1><div class="grid">${f.vars.map(card).join('')}</div></div>`;
}
function bigPage(f, k) {
  const b = BIG[k];
  const chain = b.chain.map(c => `<div class="st"><span>${rich(c)}</span></div>`).join('<div class="ar">→</div>');
  return `<div class="page big" style="--c:${f.c}"><h1><span class="no">${k + 1}</span>${esc(f.name)}: the big picture <small>why these formulas work · how they connect to the modules · how to make them stick</small></h1>
<p class="mods"><b>Where it lives:</b> ${esc(b.mods)}</p>
<div class="idea"><h3>Why the formulas work</h3><p>${rich(b.idea)}</p></div>
<h3 class="ch">How it connects across the curriculum</h3><div class="chain">${chain}</div>
<h3 class="ch">Active assimilation drills</h3><ol class="dr">${b.drill.map(d => `<li>${rich(d)}</li>`).join('')}</ol></div>`;
}
function assimilation() {
  return `<div class="page extra"><h1>Active assimilation <small>how to make this map stick, instead of rereading it</small></h1><div class="ag">
${ASSIM.map((a, i) => `<div class="ac"><h3><span>${i + 1}</span>${esc(a[0])}</h3><p>${rich(a[1])}</p><p class="tag">${esc(a[2])}</p></div>`).join('')}</div>
<p class="foot2"><b>A 20-minute session:</b> blank-page recall of one family (5) → read its cards, asking "why is this here?" (5) → teach the big picture aloud (3) → do its three drills (5) → one line in the trap journal (2).</p></div>`;
}
function collisions() {
  return `<div class="page extra"><h1>Same letter, different meaning <small>the exam reuses letters across chapters; read the chapter before the letter</small></h1>
<table class="tb"><tr><th>Letter</th><th>Most common meaning</th><th>Also means</th></tr>${COLLISIONS.map(r => `<tr><td class="big">${rich(r[0])}</td><td>${rich(r[1])}</td><td>${rich(r[2])}</td></tr>`).join('')}</table></div>`;
}
function phrases() {
  return `<div class="page extra"><h1>Exam wording → the variable it means <small>the language traps, translated</small></h1>
<table class="tb"><tr><th>When the stem says</th><th>It means</th><th>Watch out</th></tr>${PHRASES.map(r => `<tr><td>${rich(r[0])}</td><td class="big2">${rich(r[1])}</td><td>${rich(r[2])}</td></tr>`).join('')}</table></div>`;
}
function rescue() {
  return `<div class="page extra"><h1>If you blank out completely <small>six moves that rebuild a formula from what you do remember</small></h1><div class="rk">
${RESCUE.map(r => `<div class="rc"><h3>${esc(r[0])}</h3><p>${rich(r[1])}</p><p class="ex"><b>Example:</b> ${rich(r[2])}</p></div>`).join('')}</div>
<p class="foot2">In a constructed-response answer, write the general shape and show every step even if you are unsure of one input: graders give method marks.</p></div>`;
}

const CSS = `
@page { size: A4 landscape; margin: 8mm; }
body { margin: 0; font-family: "DejaVu Sans", Arial, sans-serif; color: #1b1b1b; }
.page { width: 281mm; height: 193mm; page-break-after: always; overflow: hidden; position: relative; }
h1 { font-size: 15pt; margin: 0 0 2.5mm; border-bottom: .6mm solid #334155; padding-bottom: 1.4mm; display: flex; align-items: center; gap: 2mm; }
h1 small { font-size: 8.6pt; font-weight: normal; color: #52514e; margin-left: 2mm; }
.katex { font-size: 1.02em; }
/* hub */
.stage { position: relative; margin: 0 auto; } .stage svg { position: absolute; left: 0; top: 0; }
.core { position: absolute; width: 184px; height: 124px; border-radius: 50%; background: #1f2937; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.core b { font-size: 17pt; } .core span { font-size: 7.6pt; margin-top: 4px; color: #d1d5db; line-height: 1.35; }
.hb { position: absolute; box-sizing: border-box; background: #fff; border: 1.6px solid var(--c); border-top: 7px solid var(--c); border-radius: 10px; padding: 6px 9px; }
.hb h3 { margin: 0 0 5px; font-size: 9.6pt; color: var(--c); } .hb p { margin: 4px 0 0; font-size: 7pt; color: #8a8983; position: absolute; bottom: 5px; right: 9px; }
.chips { display: flex; flex-wrap: wrap; gap: 4px; } .chips > span { background: color-mix(in srgb, var(--c) 12%, #fff); border-radius: 5px; padding: 1px 5px; font-size: 9.6pt; } .core1 { margin-top: 7px; font-size: 8.4pt; line-height: 1.35; color: #1f2937; font-style: italic; border-top: 1px dashed color-mix(in srgb, var(--c) 45%, #fff); padding-top: 5px; }
/* family pages */
.fam h1 { color: var(--c); border-bottom-color: var(--c); } .no { display: inline-grid; place-items: center; width: 8mm; height: 8mm; border-radius: 50%; background: var(--c); color: #fff; font-size: 11pt; }
.fam .grid { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; gap: 2.4mm; height: 174mm; }
.vc { border: 1px solid color-mix(in srgb, var(--c) 40%, #fff); border-top: 1.2mm solid var(--c); border-radius: 0 0 2.5mm 2.5mm; padding: 1.6mm 2.4mm; background: color-mix(in srgb, var(--c) 3%, #fff); font-size: 8.5pt; line-height: 1.38; overflow: hidden; }
.vh { display: flex; align-items: baseline; gap: 2mm; margin-bottom: 1.2mm; } .sy { font-size: 11.5pt; color: var(--c); font-weight: bold; } .vn { font-weight: bold; font-size: 8.4pt; }
.vc p { margin: 0 0 1.1mm; } .vc b { display: inline-block; font-size: 6.6pt; text-transform: uppercase; letter-spacing: .04em; padding: 0 1.2mm; border-radius: 1mm; margin-right: 1mm; color: #fff; }
b.w { background: #475569; } b.t { background: #b42323; } b.r { background: #0a7a2f; }
/* big picture */
.big h1 { color: var(--c); border-bottom-color: var(--c); }
.mods { font-size: 10pt; color: #374151; margin: 0 0 3mm; } .idea { background: color-mix(in srgb, var(--c) 7%, #fff); border-left: 1.6mm solid var(--c); border-radius: 0 3mm 3mm 0; padding: 2mm 5mm 3mm; }
.idea h3 { margin: 0 0 1.4mm; color: var(--c); font-size: 11.5pt; } .idea p { margin: 0; font-size: 12pt; line-height: 1.6; }
.ch { font-size: 12.5pt; color: #334155; margin: 7mm 0 3mm; }
.chain { display: flex; align-items: stretch; gap: 1.5mm; } .st { flex: 1; border: 1.4px solid var(--c); border-radius: 2.5mm; padding: 2mm 2.5mm; font-size: 10.4pt; line-height: 1.4; background: #fff; display: flex; align-items: center; } .ar { align-self: center; color: var(--c); font-size: 15pt; }
.dr { margin: 0; padding-left: 6mm; font-size: 11.6pt; line-height: 1.55; } .dr li { margin: 2.4mm 0; }
/* assimilation */
.ag { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin-top: 2mm; }
.ac { border-top: 1.4mm solid #7c3aed; background: #f7f3ff; border-radius: 0 0 3mm 3mm; padding: 2.2mm 3.4mm; font-size: 9pt; line-height: 1.42; }
.ac h3 { margin: 0 0 1.4mm; font-size: 10.6pt; color: #5b21b6; display: flex; align-items: center; gap: 1.6mm; } .ac h3 span { display: inline-grid; place-items: center; width: 5.5mm; height: 5.5mm; border-radius: 50%; background: #7c3aed; color: #fff; font-size: 8pt; }
.ac p { margin: 0 0 1.2mm; } .ac .tag { font-size: 7.8pt; color: #7c3aed; font-style: italic; }
/* tables */
.tb { border-collapse: collapse; width: 100%; font-size: 8.8pt; } .tb th { text-align: left; border-bottom: .5mm solid #334155; padding: 1.2mm 2mm; font-size: 8pt; text-transform: uppercase; letter-spacing: .04em; color: #52514e; }
.tb td { border-bottom: 1px solid #e5e7eb; padding: 1.15mm 2mm; vertical-align: middle; } .tb .big { font-size: 12pt; width: 14%; color: #7c3aed; } .tb .big2 { width: 20%; font-weight: bold; color: #1757ac; }
/* rescue */
.rk { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: 3mm; }
.rc { border-top: 1.6mm solid #0a7a2f; background: #f0faf3; border-radius: 0 0 3mm 3mm; padding: 2.6mm 4mm 3mm; font-size: 9.6pt; line-height: 1.45; }
.rc h3 { margin: 0 0 1.6mm; font-size: 11.5pt; color: #0a7a2f; } .rc p { margin: 0 0 1.6mm; } .rc .ex { font-size: 8.8pt; color: #374151; background: #fff; border-radius: 2mm; padding: 1.4mm 2.4mm; }
.foot2 { margin-top: 6mm; font-size: 10pt; background: #fdf6e3; border-left: 1.2mm solid #d99a1e; padding: 2mm 4mm; }
`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>CFA Level III Variable Mind Map</title>
<link rel="stylesheet" href="file://${KATEX_CSS}"><style>${CSS}</style></head><body>
${hub()}
${FAMILIES.map((f, k) => family(f, k) + bigPage(f, k)).join('\n')}
${collisions()}
${phrases()}
${rescue()}
${assimilation()}
</body></html>`;

module.exports = { FAMILIES, BIG, CORE, COLLISIONS, PHRASES, RESCUE, ASSIM };   // also read by tools that write the map into the formula sheet
if (require.main === module) (async () => {
  const tmp = path.join(__dirname, '.variables.html'); fs.writeFileSync(tmp, html);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1062, height: 730 } });
  await p.goto('file://' + tmp, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.emulateMedia({ media: 'print' });
  const over = await p.evaluate(() => {
    const o = [];
    document.querySelectorAll('.vc, .hb, .page').forEach(e => { if (e.scrollHeight > e.clientHeight + 1) o.push((e.querySelector('.vn, h3, h1') || e).textContent.slice(0, 40) + ' +' + (e.scrollHeight - e.clientHeight) + 'px'); });
    return o;
  });
  await p.pdf({ path: OUT, format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true });
  await b.close(); fs.unlinkSync(tmp);
  console.log('pages:', 1 + 2 * FAMILIES.length + 4, '| overflow:', over.length ? '\n  ' + over.join('\n  ') : 'none');
})();
