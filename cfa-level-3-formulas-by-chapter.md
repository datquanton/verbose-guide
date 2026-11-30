# CFA Level III — Formulas by Book and Chapter

> **Layout.** One section per textbook, one sub-section per chapter, in the order of CFA
> Institute's official 2027 outline. Each formula sits under the chapter your formula sheet
> assigns it to.
>
> **"Notes" column.** The section of the Study Notes that explains the formula, with its hook,
> exam cue and worked example.
>
> **Edition.** Your textbook files are the 2026 edition. Prep providers report the same chapters
> for 2027 in every book except Ethics.

# Book 1 — Asset Allocation

## Chapter 1 · Capital Market Expectations, Part 1: Framework and Macro Considerations

| Formula | Expression | Notes |
|---|---|---|
| Trend growth | Labour inputs + labour productivity | 3.1 |
| Labour inputs | Labour force growth + participation growth | 3.1 |
| Labour productivity | Capital deepening + total factor productivity growth | 3.1 |
| Equity market value | $V^e_t = GDP_t \times S^k_t \times PE_t$ | 3.1 |
| Equity return | $R_e \approx \%\Delta GDP + \%\Delta S^k + \%\Delta PE + \text{dividend yield}$ | 3.1 |
| Taylor rule | $i^{*} = r_{\text{neutral}} + \pi_e + 0.5(\hat{Y}_e - \hat{Y}_{\text{trend}}) + 0.5(\pi_e - \pi_{\text{target}})$ | 3.6 |
| Macro identity | $X - M = (S - I) + (T - G)$ | 3.7 |
| Policy mix → yield curve | Decision table, no formula | 3.7 |

## Chapter 2 · Capital Market Expectations, Part 2: Forecasting Asset Class Returns

| Formula | Expression | Notes |
|---|---|---|
| Grinold-Kroner | $E(R) \approx \dfrac{D}{P} - \Delta S + (i + g) + \Delta\!\left(\dfrac{P}{E}\right)$ | 3.2 |
| Equity premium blocks | Equity-vs-bills premium = term premium + equity-vs-bond premium | 3.3 |
| Singer-Terhaar, integrated | $RP_i = \rho_{i,M}\,\sigma_i\left(\dfrac{RP_M}{\sigma_M}\right)$ | 3.3 |
| Singer-Terhaar, segmented | $RP_i = \sigma_i \times \text{Sharpe}_{\text{segmented mkt}}$ | 3.3 |
| Singer-Terhaar, blend | $RP_i = \varphi\,RP_i^{\text{int}} + (1-\varphi)\,RP_i^{\text{seg}} + \text{illiquidity premium}$ | 3.3 |
| Expected return | $E(R_i) = R_f + RP_i$ | 3.3 |
| Fixed-income building blocks | Real rate + inflation, term, liquidity, credit and call premiums as they apply | 3.4 |
| Break-even inflation | $y_{\text{nominal}} - y_{\text{real}}$ | 3.4 |
| Real estate return | $E(R_{RE}) = \text{Cap rate} + \text{NOI growth} - \%\Delta\text{Cap rate}$ | 3.5 |
| Smoothed return | $R_t = (1-\lambda)\,r_t + \lambda\,R_{t-1}$ | 3.5 |
| True variance | $\operatorname{var}(r) = \dfrac{1+\lambda}{1-\lambda}\operatorname{var}(R)$ | 3.5 |
| Forward exchange rate | $F_{P/B} = S_{P/B}\times\dfrac{1 + i_{P}}{1 + i_{B}}$ | 3.8 |
| Currency reciprocal | If $f$ moves $x\%$ against $d$, $d$ moves $\dfrac{1}{1+x} - 1$ against $f$ | 3.8 |
| Dornbusch overshooting | Expected currency move = sum of rate, term, credit, equity and liquidity premium differentials | 3.8 |
| Volatility (ARCH) | $\sigma_t^2 = \gamma + \alpha\sigma_{t-1}^2 + \beta\eta_t^2$; long-run variance $= \dfrac{\gamma}{1-\alpha-\beta}$ | 3.9 |
| Covariance inputs, sample | $N$ variances + $\dfrac{N(N-1)}{2}$ covariances | 3.9 |
| Covariance inputs, factor model | $N \times K$ sensitivities + $\dfrac{K(K+1)}{2}$ factor (co)variances + $N$ residual variances | 3.9 |

## Chapter 3 · Overview of Asset Allocation

| Formula | Expression | Notes |
|---|---|---|
| Economic net worth | (Financial + extended assets) − (financial + extended liabilities) | 3.10 |

## Chapter 4 · Principles of Asset Allocation

| Formula | Expression | Notes |
|---|---|---|
| Utility | $U_m = E(R_m) - 0.005\,\lambda\,\sigma_m^2$ | 3.10 |
| Surplus | Market value of assets − present value of liabilities | 3.10 |
| Funding ratio | $\dfrac{MV(\text{assets})}{PV(\text{liabilities})}$ | 3.10 |
| Surplus utility | $U^{LR}_m = E(R_{s,m}) - 0.005\,\lambda\,\sigma^2_{s,m}$ | 3.10 |
| Surplus return | $R_{s} = \dfrac{\Delta A - \Delta L}{A_0}$ | 3.10 |
| Risk parity | $w_i \times \operatorname{Cov}(R_i, R_P) = \dfrac{1}{n}\,\sigma_P^2$ | 3.12 |
| Marginal contribution to risk | $MCTR_i = \beta_{i,P}\times\sigma_P$ | 3.12 |
| Absolute contribution to risk | $ACTR_i = w_i\times MCTR_i$ | 3.12 |
| Excess return to MCTR | $\dfrac{E(R_i)-R_f}{MCTR_i}$, equal across assets at the optimum | 3.12 |

## Chapter 5 · Asset Allocation with Real-World Constraints

| Formula | Expression | Notes |
|---|---|---|
| After-tax return | $r_{at} = r_{pt}\,(1-t)$ | 3.14 |
| After-tax volatility | $\sigma_{at} = \sigma_{pt}\,(1-t)$ | 3.14 |
| Tax-deferred account value | $V_{at} = V_{pt}\,(1-t_{\text{withdrawal}})$ | 3.14 |
| After-tax rebalancing range | $RR_{at} = \dfrac{RR_{pt}}{1-t}$ | 3.13 |
| Rebalancing corridors | Decision rule, no formula | 3.13 |
| Behavioural biases | Table of six biases and remedies | 3.15 |

# Book 2 — Portfolio Construction

## Chapter 1 · Overview of Equity Portfolio Management

| Formula | Expression | Notes |
|---|---|---|
| Concentration (HHI) | $HHI = \sum w_i^2$ | 5.1 |
| Effective number of stocks | $\dfrac{1}{HHI}$ | 5.1 |
| Excess return | $R_P - R_B$ | 5.1 |
| Tracking error | $\sigma\,(R_P - R_B)$ | 5.1 |

## Chapter 2 · Overview of Fixed-Income Portfolio Management

| Formula | Expression | Notes |
|---|---|---|
| Modified duration | $\dfrac{\text{MacDur}}{1 + \text{yield per period}}$ | 4.2 |
| Money duration | $MV \times \text{ModDur}$ | 4.2 |
| Price value of a basis point | $MV \times \text{ModDur} \times 0.0001$ | 4.2 |
| Portfolio duration, convexity | Market-value-weighted averages | 4.2 |
| Effective duration | $\dfrac{PV_- - PV_+}{2\,\Delta\text{Curve}\,PV_0}$ | 4.2 |
| Effective convexity | $\dfrac{PV_- + PV_+ - 2PV_0}{(\Delta\text{Curve})^2\,PV_0}$ | 4.2 |
| Expected return | Yield income + rolldown + $E(\Delta P \mid \Delta y)$ + $E(\Delta P \mid \Delta s)$ − credit losses ± currency | 4.1 |
| Yield income | $\dfrac{\text{Annual coupon}}{\text{Price}}$ | 4.1 |
| Rolldown return | $\dfrac{P_{\text{end}} - P_0}{P_0}$ | 4.1 |
| Rolling yield | Yield income + rolldown return | 4.1 |
| Price change from yields | $-\text{ModDur}\cdot\Delta y + \tfrac12\,\text{Convexity}\cdot(\Delta y)^2$ | 4.1 |
| Price change from spreads | $-\text{SpreadDur}\cdot\Delta s + \tfrac12\,\text{SpreadCon}\cdot(\Delta s)^2$ | 4.1 |
| Foreign bond return | $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$ | 4.1 |
| Currency return | Unhedged $\dfrac{E(S) - S_0}{S_0}$; hedged $\dfrac{F - S_0}{S_0}$ | 4.1 |
| Leveraged return | $r_P = r_I + \dfrac{V_B}{V_E}\,(r_I - r_B)$ | 4.3 |
| Futures leverage | $\dfrac{\text{Notional} - \text{Margin}}{\text{Margin}}$ | 4.3 |
| Repo interest | $\text{Principal}\times r_{\text{repo}}\times\dfrac{\text{days}}{360}$ | 4.3 |
| Securities-lending rebate rate | Collateral earnings rate − securities lending rate | 4.3 |
| Cash-flow matching | Par of longest bond $= \dfrac{\text{Final liability}}{1 + \text{coupon rate}}$ | 4.4 |
| Convexity identity | $\dfrac{\text{MacDur}^2 + \text{MacDur} + \text{Dispersion}}{(1+\text{CF yield})^2}$ | 4.2 |

## Chapter 3 · Asset Allocation to Alternative Investments

| Formula | Expression | Notes |
|---|---|---|
| Unsmoothed return | $r_t = \dfrac{R_t - s\,R_{t-1}}{1 - s}$, where $s$ = serial correlation | 3.5 |
| Private-fund NAV | $NAV_t = NAV_{t-1}(1+G) + C_t - D_t$ | 8.3 |
| Capital calls | $C_t = RC_t\,(CC - PIC_t)$ | 8.3 |
| Distributions | $D_t = RD_t\,[NAV_{t-1}(1+G)]$ | 8.3 |

## Chapter 4 · An Overview of Private Wealth Management

Left out, because you removed private wealth from the notes. The official 2027 outline still
lists this chapter as tested. Its formulas are human capital, accrual-tax and deferred-tax future
values, and tax drag.

## Chapter 5 · Portfolio Management for Institutional Investors

| Formula | Expression | Notes |
|---|---|---|
| Funded ratio | $\dfrac{\text{Fair value of plan assets}}{PV(\text{DB obligations})}$ | 8.1 |
| Funded status | Plan assets − $PV$(DB obligations) | 8.1 |
| Constant-growth spending | $\text{Spending}_{t+1} = \text{Spending}_t\,(1+\text{inflation})$ | 8.1 |
| Market-value spending | $\text{Spending}_{t+1} = \text{spending rate}\times\text{average AUM}$ | 8.1 |
| Hybrid spending | $w\,(\text{constant growth}) + (1-w)\,(\text{market value})$ | 8.1 |
| Duration of equity | $D_E = \left(\dfrac{A}{E}\right) D_A - \left(\dfrac{A}{E} - 1\right) D_L\left(\dfrac{\Delta i}{\Delta y}\right)$ | 8.2 |
| Variance of equity | $\left(\dfrac{A}{E}\right)^2\sigma^2_{A} + \left(\dfrac{A}{E}-1\right)^2\sigma^2_{L} - 2\left(\dfrac{A}{E}\right)\left(\dfrac{A}{E}-1\right)\rho\,\sigma_{A}\,\sigma_{L}$ | 8.2 |
| Equity capital ratio | $\dfrac{E}{A}$ | 8.2 |

## Chapter 6 · Trading Costs and Electronic Markets

| Formula | Expression | Notes |
|---|---|---|
| Midquote | $\dfrac{\text{Bid} + \text{Ask}}{2}$ | 5.2 |
| Effective spread | Buy: $2\times(\text{trade price} - \text{midquote})$. Sell: reverse the bracket | 5.2 |
| Effective-spread cost | Trade size × (trade price − midquote) for a buy | 5.2 |
| VWAP cost | Trade size × (trade VWAP − benchmark VWAP) for a buy | 5.2 |

## Chapter 7 · Case Study in Portfolio Management: Institutional (SWF)

No formulas.

# Book 3 — Performance Measurement

## Chapter 1 · Portfolio Performance Evaluation

| Formula | Expression | Notes |
|---|---|---|
| Arithmetic excess return | $R - B$ | 7.2 |
| Geometric excess return | $\dfrac{R - B}{1 + B}$ | 7.2 |
| Factor-model attribution | $R - B = \sum_i(\beta_{P,i} - \beta_{B,i})F_i + \text{security selection}$ | 7.2 |
| Allocation (Brinson-Fachler) | $A_i = (w_i - W_i)(B_i - B)$ | 7.1 |
| Allocation (Brinson-Hood-Beebower) | $A_i = (w_i - W_i)\,B_i$ | 7.1 |
| Selection | $S_i = W_i\,(R_i - B_i)$ | 7.1 |
| Interaction | $I_i = (w_i - W_i)(R_i - B_i)$ | 7.1 |
| Return decomposition | $P = M + (B - M) + (P - B)$: market + style + active | 7.2 |
| Sharpe ratio | $\dfrac{R_P - R_f}{\sigma_P}$ | 7.3 |
| Treynor ratio | $\dfrac{R_P - R_f}{\beta_P}$ | 7.3 |
| Information ratio | $\dfrac{R_P - R_B}{\sigma_{R_P - R_B}}$ | 7.3 |
| Appraisal ratio | $\dfrac{\alpha}{\sigma_\varepsilon}$, with $\sigma_\varepsilon = \sqrt{\sigma_P^2 - \beta^2\sigma_M^2}$ | 7.3 |
| Alpha | $\alpha = R_P - \left[R_f + \beta_P (R_M - R_f)\right]$ | 7.3 |
| Sortino ratio | $\dfrac{R_P - r_T}{\sigma_{\text{down}}}$ | 7.3 |
| Downside deviation | $\sigma_{\text{down}} = \sqrt{\tfrac1N\sum \min(r_t - r_T,\,0)^2}$ | 7.3 |
| Upside / downside capture | $\dfrac{R_m}{R_B}$ in periods when $R_B \ge 0$ / when $R_B < 0$ | 7.4 |
| Capture ratio | $\dfrac{\text{Upside capture}}{\text{Downside capture}}$ | 7.4 |
| Maximum drawdown | $\min\left(\dfrac{V_t - V_{\text{peak}}}{V_{\text{peak}}},\,0\right)$ | 7.4 |

## Chapter 2 · Investment Manager Selection

| Formula | Expression | Notes |
|---|---|---|
| Symmetric fee | Base fee + share of performance | 7.6 |
| Fee with no downside exposure | Higher of the base fee, or base fee + share of positive performance | 7.6 |
| Capped fee | As above, up to the maximum fee | 7.6 |

## Chapter 3 · Overview of the Global Investment Performance Standards

| Formula | Expression | Notes |
|---|---|---|
| Time-weighted return | $r_{TWR} = (1+r_1)(1+r_2)\cdots(1+r_n) - 1$ | 7.8 |
| Modified Dietz | $\dfrac{V_1 - V_0 - CF}{V_0 + \sum_i CF_i\,w_i}$ | 7.8 |
| Cash-flow weight | $w_i = \dfrac{CD - D_i}{CD}$ | 7.8 |
| Modified IRR | $V_1 = \sum_i CF_i\,(1+r)^{w_i} + V_0\,(1+r)$ | 7.8 |
| Composite return, method 1 | Portfolio returns weighted by beginning values | 7.8 |
| Composite return, method 2 | Weighted by beginning values + weighted cash flows | 7.8 |
| Composite return, method 3 | Aggregate method: Modified Dietz on the whole composite | 7.8 |
| Dispersion, equal-weighted | $\sqrt{\tfrac1n\sum(r_i - \bar r)^2}$ | 7.8 |
| Dispersion, asset-weighted | $\sqrt{\sum w_i (r_i - \bar r_{aw})^2}$ | 7.8 |

# Book 4 — Derivatives and Risk Management

## Chapter 1 · Options Strategies

| Formula | Expression | Notes |
|---|---|---|
| Put-call parity | $S_0 + p_0 = c_0 + \dfrac{X}{(1+r)^T}$ | 6.1 |
| Put-call-forward parity | $\dfrac{F_0}{(1+r)^T} + p_0 = c_0 + \dfrac{X}{(1+r)^T}$ | 6.1 |
| Synthetic long forward | $c_0 - p_0 = \dfrac{F_0 - X}{(1+r)^T}$ | 6.1 |
| Option premium | Intrinsic value + time value | 6.1 |
| Profit at expiry | Value at expiry − initial cost | 6.2 |
| Annualised volatility | $\sigma_{\text{annual}} = \sigma_{\text{monthly}}\sqrt{\tfrac{252}{21}}$ | 6.3 |

| Strategy | Max gain | Max loss | Breakeven |
|---|---|---|---|
| Covered call | $X - S_0 + c$ | $S_0 - c$ | $S_0 - c$ |
| Protective put | Unlimited | $S_0 - X + p$ | $S_0 + p$ |
| Collar | $X_H - S_0 - p + c$ | $S_0 - X_L + p - c$ | $S_0 + p - c$ |
| Bull call spread | $X_H - X_L - (c_L - c_H)$ | $c_L - c_H$ | $X_L + (c_L - c_H)$ |
| Bull put spread | $p_H - p_L$ | $X_H - X_L - (p_H - p_L)$ | $X_H - (p_H - p_L)$ |
| Bear put spread | $X_H - X_L - (p_H - p_L)$ | $p_H - p_L$ | $X_H - (p_H - p_L)$ |
| Bear call spread | $c_L - c_H$ | $X_H - X_L - (c_L - c_H)$ | $X_L + (c_L - c_H)$ |
| Long straddle | Unlimited | $c + p$ | $X \pm (c + p)$ |

| Position | Delta | Gamma | Vega | Theta |
|---|---|---|---|---|
| Covered call | $1 - \Delta_c$ | − | − | + |
| Protective put | $1 + \Delta_p$ | + | + | − |

Notes sections 6.2 and 6.3 cover these two tables.

## Chapter 2 · Swaps, Forwards, and Futures Strategies

| Formula | Expression | Notes |
|---|---|---|
| Swap notional for a duration target | $N_S = \dfrac{MDUR_T - MDUR_P}{MDUR_S}\times MV_P$ | 4.6 |
| Money-market BPV | $\text{Face}\times\dfrac{\text{days}}{360}\times 0.0001$ | 4.6 |
| Eurodollar futures price | 100 − annualised yield | 6.5 |
| Principal invoice amount | $\dfrac{\text{Futures settlement price}}{100}\times CF\times\text{Contract size}$ | 4.6 |
| Delivery gain or loss | Principal invoice amount − bond purchase value | 4.6 |
| BPV hedge ratio | $\dfrac{BPV_T - BPV_P}{BPV_{CTD}}\times CF$ | 4.6 |
| Futures BPV | $BPV_F = \dfrac{BPV_{CTD}}{CF}$ | 4.6 |
| Currency futures needed | $\dfrac{\text{Required currency hedge}}{\text{Contract size}}$ | 6.7 |
| Equity futures needed | $N_f = \left(\dfrac{\beta_T - \beta_S}{\beta_{f}}\right)\times\dfrac{S}{F}$ | 6.4 |
| Effective beta | $\dfrac{\%\Delta\text{Portfolio value}}{\%\Delta\text{Index value}}$ | 6.4 |
| Variance swap settlement | $\text{Variance notional}\times(\sigma^2 - X^2)$, with variance notional $= \dfrac{\text{Vega notional}}{2X}$ | 6.6 |
| Variance swap value at time $t$ | $\dfrac{\text{Variance notional}\times(\sigma_t^2 - X^2)}{1 + r\times\frac{T-t}{T}}$ | 6.6 |
| Blended variance | $\sigma^2_t = \tfrac{t}{T}\,\sigma^2_{\text{realised}} + \tfrac{T-t}{T}\,\sigma^2_{\text{implied}}$ | 6.6 |
| Probability of a fed funds change | $\dfrac{\text{Implied rate} - \text{Current rate}}{\text{Size of target change}}$ | 6.5 |
| Fed funds futures price | 100 − implied fed funds rate | 6.5 |

## Chapter 3 · Currency Management: An Introduction

| Formula | Expression | Notes |
|---|---|---|
| Domestic-currency return | $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$ | 6.7 |
| Domestic-currency variance | $\sigma^2_{DC} = \sigma^2_{FC} + \sigma^2_{FX} + 2\rho\,\sigma_{FC}\,\sigma_{FX}$ | 6.7 |
| Risk-free foreign asset | $\sigma_{DC} = \sigma_{FX}(1 + R_{FC})$ | 6.7 |
| Minimum-variance hedge ratio | $\dfrac{\operatorname{Cov}(R_{FX}, R_{DC})}{\operatorname{Var}(R_{FX})} = \rho\,\dfrac{\sigma_{DC}}{\sigma_{FX}}$ | 6.7 |
| Hedge notional | Foreign-currency value × hedge ratio | 6.7 |
| Roll yield, hedging choices | Decision rules, no formula | 6.7, 6.8 |

<div class="pagebreak"></div>

# Book 5 — Ethical and Professional Standards

No formulas. The chapters are the Code and Standards, guidance for Standards I–VII, the
application chapter and the Asset Manager Code. Use the ethics drill in the Study Pack.

# Book 6 — Portfolio Management Pathway

## Chapter 1 · Index-Based Equity Strategies

| Formula | Expression | Notes |
|---|---|---|
| Sector contribution to return | Sector weight × sector return, for the portfolio and for the benchmark | 5.3 |
| Replication methods | Decision table, no formula | 5.3 |

## Chapter 2 · Active Equity Investing: Strategies

| Formula | Expression | Notes |
|---|---|---|
| PEG ratio | $\dfrac{P/E}{g\,(\%)}$ | 5.4 |
| Information coefficient | Pearson: correlation of factor scores with next-period returns. Spearman: the same on ranks | 5.4 |
| Returns-based style analysis | $r_t = \alpha + \sum_s \beta^s R^s_t + \varepsilon_t$, with $\sum\beta^s = 1$ | 5.4 |

## Chapter 3 · Active Equity Investing: Portfolio Construction

| Formula | Expression | Notes |
|---|---|---|
| Active return, by holdings | $R_A = \sum_i \Delta W_i R_i$ | 5.5 |
| Active return, by factors | $R_A = \sum_k(\beta_{pk} - \beta_{bk})F_k + (\alpha + \varepsilon)$ | 5.5 |
| Turnover | $\dfrac{\min(\text{purchases},\ \text{sales})}{\text{average net assets}}$ | 5.7 |
| Fundamental law | $E(R_A) = IC \times \sqrt{BR} \times \sigma_{R_A} \times TC$ | 5.6 |
| Active share | $\tfrac12\sum_i \lvert w_{P,i} - w_{B,i}\rvert$ | 5.5 |
| Active risk | $\sigma_{R_A} = \sqrt{\dfrac{\sum_t R_{A,t}^2}{T-1}}$ | 5.5 |
| Active variance | $\sigma^2_{R_A} = \sigma^2\!\left(\sum_k(\beta_{pk}-\beta_{bk})F_k\right) + \sigma^2_\varepsilon$ | 5.5 |
| Portfolio variance | $V_p = \sum_i\sum_j x_i x_j C_{ij}$ | 5.5 |
| Contribution to variance | $CV_i = x_i\,C_{ip}$ | 5.5 |
| Active variance, by holdings | $AV_p = \sum_i\sum_j (x_i - b_i)(x_j - b_j)RC_{ij}$ | 5.5 |
| Contribution to active variance | $CAV_i = (x_i - b_i)\,RC_{ip}$ | 5.5 |
| Leveraged geometric return | $R_g = kR_a - (k-1)R_d - \tfrac12(k\sigma)^2$ | 5.7 |
| Gross exposure | Long + \|short\| | 5.7 |
| Net exposure | Long − \|short\| | 5.7 |

## Chapter 4 · Liability-Driven and Index-Based Strategies

| Formula | Expression | Notes |
|---|---|---|
| Macaulay duration | $\sum w_t\,t$, where $w_t$ = cash flow's share of present value | 4.2 |
| Dispersion | $\sum w_t\,(t - \text{MacDur})^2$ | 4.2 |
| Convexity | $\dfrac{\sum w_t\,t(t+1)}{(1+\text{CF yield})^2} = \dfrac{\text{MacDur}^2 + \text{MacDur} + \text{Dispersion}}{(1+\text{CF yield})^2}$ | 4.2 |
| Modified duration | $\dfrac{\text{MacDur}}{1 + \text{CF yield}}$ | 4.2 |
| Money duration | $MV \times \text{ModDur}$ | 4.2 |
| BPV | $MV \times \text{ModDur} \times 0.0001$ | 4.2 |
| Immunization conditions | Three conditions, no formula | 4.5 |
| Contingent immunization cushion | $PV(\text{assets}) - PV(\text{required})$ | 4.5 |
| Futures to close the gap | $N_f = \dfrac{BPV_{\text{liability}} - BPV_{\text{asset}}}{BPV_{\text{futures}}}$ | 4.6 |
| Futures BPV | $\dfrac{BPV_{CTD}}{CF_{CTD}}$ | 4.6 |
| Duration gap | Asset BPV − liability BPV | 4.6 |
| Swap notional to close the gap | $\dfrac{BPV_{\text{liability}} - BPV_{\text{asset}}}{BPV_{\text{swap}}/100}$ | 4.6 |
| Hedge balance | Asset BPV × Δyield + hedge BPV × Δyield = liability BPV × Δyield | 4.6 |

## Chapter 5 · Yield Curve Strategies

| Formula | Expression | Notes |
|---|---|---|
| Slope | $y_{\text{long}} - y_{\text{short}}$ | 4.7 |
| Butterfly spread | $-y_{\text{short}} + 2y_{\text{medium}} - y_{\text{long}}$ | 4.7 |
| Price change, % | $\%\Delta PV \approx -\text{ModDur}\,\Delta y + \tfrac12\,\text{Convexity}\,(\Delta y)^2$ | 4.7 |
| Price change, money | $\Delta PV = PV_0 \times \%\Delta PV$ | 4.7 |
| Repo carry | Coupon income ± rolldown − financing cost | 4.7 |
| Long futures return | %Δ futures price − margin cost | 4.7 |
| Receive-fixed swap return | (Swap rate − MRR) + %Δ swap mark-to-market | 4.7 |
| Key rate duration | $KRD_k = -\dfrac{1}{PV}\dfrac{\Delta PV}{\Delta r_k}$ | 4.7 |
| Bullet vs barbell, curve views | Decision table, no formula | 4.7 |

## Chapter 6 · Fixed-Income Active Management: Credit Strategies

| Formula | Expression | Notes |
|---|---|---|
| Spread and default | $\text{Spread} \approx POD\times LGD$ | 4.8 |
| Yield spread | Credit YTM − benchmark YTM | 4.8 |
| G-spread | Credit YTM − interpolated government YTM | 4.8 |
| I-spread | Credit YTM − swap rate | 4.8 |
| Asset swap spread | Bond coupon − swap rate | 4.8 |
| Portfolio OAS | $\sum \dfrac{MV_i}{MV}\times OAS_i$ | 4.8 |
| Floating-rate note price | Discount coupons of $\dfrac{(MRR + QM)\times FV}{m}$ at $\dfrac{MRR + DM}{m}$ per period | 4.8 |
| FRN effective rate duration | $\dfrac{PV_- - PV_+}{2\,\Delta MRR\,PV_0}$ | 4.8 |
| FRN effective spread duration | $\dfrac{PV_- - PV_+}{2\,\Delta DM\,PV_0}$ | 4.8 |
| Duration times spread | $DTS = \text{Spread duration}\times\text{Spread}$ | 4.8 |
| Portfolio DTS | $\sum \dfrac{MV_i}{MV}\times DTS_i$ | 4.8 |
| Price change from DTS | $-DTS\times\%\Delta\text{Spread}$ | 4.8 |
| Price change from spreads | $-\text{EffSpreadDur}\,\Delta s + \tfrac12\,\text{EffSpreadCon}\,(\Delta s)^2$ | 4.8 |
| Effective spread duration | $\dfrac{PV_- - PV_+}{2\,\Delta s\,PV_0}$ | 4.8 |
| Effective spread convexity | $\dfrac{PV_- + PV_+ - 2PV_0}{(\Delta s)^2\,PV_0}$ | 4.8 |
| Excess spread return | $(s_0 \times t) - (\text{EffSpreadDur}\times\Delta s) - (t \times POD \times LGD)$ | 4.8 |
| Bond value at risk | $MV\times\text{ModDur}\times\Delta YTM$, with $\Delta YTM = \sigma_{\text{daily}}\sqrt{\text{days}}\times z$ | 4.8 |
| CDS upfront premium | (CDS spread − fixed coupon) × EffSpreadDur, paid by the protection buyer | 4.8 |
| CDS price | 1 − upfront premium, per 1 of notional | 4.8 |
| CDS gain from a spread move | Δspread × EffSpreadDur × notional, to the protection buyer when spreads widen | 4.8 |

## Chapter 7 · Trade Strategy and Execution

| Formula | Expression | Notes |
|---|---|---|
| Implementation shortfall | Paper return − actual return | 5.8 |
| Paper return | $(P_n - P_d)\,S$ | 5.8 |
| Actual return | $\left(\sum s_j\right)P_n - \sum s_j p_j - \text{Fees}$ | 5.8 |
| Delay cost | $\left(\sum s_j\right)(P_0 - P_d)$ | 5.8 |
| Trading cost | $\sum s_j p_j - \left(\sum s_j\right)P_0$ | 5.8 |
| Execution cost | Delay cost + trading cost $= \sum s_j p_j - \left(\sum s_j\right)P_d$ | 5.8 |
| Opportunity cost | $\left(S - \sum s_j\right)(P_n - P_d)$ | 5.8 |
| Arrival cost, bp | $\text{Side}\times\dfrac{\bar P - P_0}{P_0}\times 10^4$ | 5.9 |
| VWAP, TWAP or close cost, bp | The same, with the benchmark price in place of $P_0$ | 5.9 |
| Added value | Arrival cost − estimated pre-trade cost | 5.9 |
| Market-adjusted cost | Arrival cost − β × index cost | 5.9 |
| Index cost, bp | $\text{Side}\times\dfrac{\text{Index VWAP} - \text{Index arrival price}}{\text{Index arrival price}}\times 10^4$ | 5.9 |

## Chapter 8 · Case Study in Portfolio Management: Institutional (Endowment)

| Formula | Expression | Notes |
|---|---|---|
| Total levered cost | Unlevered cost + extra cost of leverage | 6.4 |
| Extra cost of leverage, ETF | $\left(1 - \dfrac{1}{\text{leverage factor}}\right)\times$ borrowing cost | 6.4 |
| Extra cost of leverage, futures or swaps | $\left(1 - \dfrac{1}{\text{leverage factor}}\right)\times$ opportunity cost | 6.4 |
