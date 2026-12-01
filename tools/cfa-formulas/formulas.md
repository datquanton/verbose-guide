# Book 1 — Asset Allocation

## Chapter 1 · Capital Market Expectations, Part 1: Framework and Macro Considerations

| Formula | Expression |
| --- | --- |
| Trend growth | Labour inputs + labour productivity |
| Labour inputs | Labour force growth + participation growth |
| Labour productivity | Capital deepening + total factor productivity growth |
| Equity market value | $V^e_t = GDP_t \times S^k_t \times PE_t$ |
| Equity return | $R_e \approx \%\Delta GDP + \%\Delta S^k + \%\Delta PE + \text{dividend yield}$ |
| Taylor rule | $i^{*} = r_{\text{neutral}} + \pi_e + 0.5(\hat{Y}_e - \hat{Y}_{\text{trend}}) + 0.5(\pi_e - \pi_{\text{target}})$ |
| Macro identity | $X - M = (S - I) + (T - G)$ |
| Policy mix → yield curve | Decision table, no formula |

## Chapter 2 · Capital Market Expectations, Part 2: Forecasting Asset Class Returns

| Formula | Expression |
| --- | --- |
| Grinold-Kroner | $E(R) \approx \dfrac{D}{P} - \Delta S + (i + g) + \Delta\!\left(\dfrac{P}{E}\right)$ |
| Equity premium blocks | Equity-vs-bills premium = term premium + equity-vs-bond premium |
| Singer-Terhaar, integrated | $RP_i = \rho_{i,M}\,\sigma_i\left(\dfrac{RP_M}{\sigma_M}\right)$ |
| Singer-Terhaar, segmented | $RP_i = \sigma_i \times \text{Sharpe}_{\text{segmented mkt}}$ |
| Singer-Terhaar, blend | $RP_i = \varphi\,RP_i^{\text{int}} + (1-\varphi)\,RP_i^{\text{seg}} + \text{illiquidity premium}$ |
| Expected return | $E(R_i) = R_f + RP_i$ |
| Fixed-income building blocks | Real rate + inflation, term, liquidity, credit and call premiums as they apply |
| Break-even inflation | $y_{\text{nominal}} - y_{\text{real}}$ |
| Real estate return | $E(R_{RE}) = \text{Cap rate} + \text{NOI growth} - \%\Delta\text{Cap rate}$ |
| Smoothed return | $R_t = (1-\lambda)\,r_t + \lambda\,R_{t-1}$ |
| True variance | $\operatorname{var}(r) = \dfrac{1+\lambda}{1-\lambda}\operatorname{var}(R)$ |
| Forward exchange rate | $F_{P/B} = S_{P/B}\times\dfrac{1 + i_{P}}{1 + i_{B}}$ |
| Currency reciprocal | If $f$ moves $x\%$ against $d$, $d$ moves $\dfrac{1}{1+x} - 1$ against $f$ |
| Dornbusch overshooting | Expected currency move = sum of rate, term, credit, equity and liquidity premium differentials |
| Volatility (ARCH) | $\sigma_t^2 = \gamma + \alpha\sigma_{t-1}^2 + \beta\eta_t^2$; long-run variance $= \dfrac{\gamma}{1-\alpha-\beta}$ |
| Covariance inputs, sample | $N$ variances + $\dfrac{N(N-1)}{2}$ covariances |
| Covariance inputs, factor model | $N \times K$ sensitivities + $\dfrac{K(K+1)}{2}$ factor (co)variances + $N$ residual variances |

## Chapter 3 · Overview of Asset Allocation

| Formula | Expression |
| --- | --- |
| Economic net worth | (Financial + extended assets) − (financial + extended liabilities) |

## Chapter 4 · Principles of Asset Allocation

| Formula | Expression |
| --- | --- |
| Utility | $U_m = E(R_m) - 0.005\,\lambda\,\sigma_m^2$ |
| Surplus | Market value of assets − present value of liabilities |
| Funding ratio | $\dfrac{MV(\text{assets})}{PV(\text{liabilities})}$ |
| Surplus utility | $U^{LR}_m = E(R_{s,m}) - 0.005\,\lambda\,\sigma^2_{s,m}$ |
| Surplus return | $R_{s} = \dfrac{\Delta A - \Delta L}{A_0}$ |
| Risk parity | $w_i \times \operatorname{Cov}(R_i, R_P) = \dfrac{1}{n}\,\sigma_P^2$ |
| Marginal contribution to risk | $MCTR_i = \beta_{i,P}\times\sigma_P$ |
| Absolute contribution to risk | $ACTR_i = w_i\times MCTR_i$ |
| Excess return to MCTR | $\dfrac{E(R_i)-R_f}{MCTR_i}$, equal across assets at the optimum |

## Chapter 5 · Asset Allocation with Real-World Constraints

| Formula | Expression |
| --- | --- |
| After-tax return | $r_{at} = r_{pt}\,(1-t)$ |
| After-tax volatility | $\sigma_{at} = \sigma_{pt}\,(1-t)$ |
| Tax-deferred account value | $V_{at} = V_{pt}\,(1-t_{\text{withdrawal}})$ |
| After-tax rebalancing range | $RR_{at} = \dfrac{RR_{pt}}{1-t}$ |
| Rebalancing corridors | Decision rule, no formula |
| Behavioural biases | Table of six biases and remedies |

# Book 2 — Portfolio Construction

## Chapter 1 · Overview of Equity Portfolio Management

| Formula | Expression |
| --- | --- |
| Concentration (HHI) | $HHI = \sum w_i^2$ |
| Effective number of stocks | $\dfrac{1}{HHI}$ |
| Excess return | $R_P - R_B$ |
| Tracking error | $\sigma\,(R_P - R_B)$ |

## Chapter 2 · Overview of Fixed-Income Portfolio Management

| Formula | Expression |
| --- | --- |
| Modified duration | $\dfrac{\text{MacDur}}{1 + \text{yield per period}}$ |
| Money duration | $MV \times \text{ModDur}$ |
| Price value of a basis point | $MV \times \text{ModDur} \times 0.0001$ |
| Portfolio duration, convexity | Market-value-weighted averages |
| Effective duration | $\dfrac{PV_- - PV_+}{2\,\Delta\text{Curve}\,PV_0}$ |
| Effective convexity | $\dfrac{PV_- + PV_+ - 2PV_0}{(\Delta\text{Curve})^2\,PV_0}$ |
| Expected return | Yield income + rolldown + $E(\Delta P \mid \Delta y)$ + $E(\Delta P \mid \Delta s)$ − credit losses ± currency |
| Yield income | $\dfrac{\text{Annual coupon}}{\text{Price}}$ |
| Rolldown return | $\dfrac{P_{\text{end}} - P_0}{P_0}$ |
| Rolling yield | Yield income + rolldown return |
| Price change from yields | $-\text{ModDur}\cdot\Delta y + \tfrac12\,\text{Convexity}\cdot(\Delta y)^2$ |
| Price change from spreads | $-\text{SpreadDur}\cdot\Delta s + \tfrac12\,\text{SpreadCon}\cdot(\Delta s)^2$ |
| Foreign bond return | $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$ |
| Currency return | Unhedged $\dfrac{E(S) - S_0}{S_0}$; hedged $\dfrac{F - S_0}{S_0}$ |
| Leveraged return | $r_P = r_I + \dfrac{V_B}{V_E}\,(r_I - r_B)$ |
| Futures leverage | $\dfrac{\text{Notional} - \text{Margin}}{\text{Margin}}$ |
| Repo interest | $\text{Principal}\times r_{\text{repo}}\times\dfrac{\text{days}}{360}$ |
| Securities-lending rebate rate | Collateral earnings rate − securities lending rate |
| Cash-flow matching | Par of longest bond $= \dfrac{\text{Final liability}}{1 + \text{coupon rate}}$ |
| Convexity identity | $\dfrac{\text{MacDur}^2 + \text{MacDur} + \text{Dispersion}}{(1+\text{CF yield})^2}$ |

## Chapter 3 · Asset Allocation to Alternative Investments

| Formula | Expression |
| --- | --- |
| Unsmoothed return | $r_t = \dfrac{R_t - s\,R_{t-1}}{1 - s}$, where $s$ = serial correlation |
| Private-fund NAV | $NAV_t = NAV_{t-1}(1+G) + C_t - D_t$ |
| Capital calls | $C_t = RC_t\,(CC - PIC_t)$ |
| Distributions | $D_t = RD_t\,[NAV_{t-1}(1+G)]$ |

## Chapter 4 · An Overview of Private Wealth Management

@note private-wealth

## Chapter 5 · Portfolio Management for Institutional Investors

| Formula | Expression |
| --- | --- |
| Funded ratio | $\dfrac{\text{Fair value of plan assets}}{PV(\text{DB obligations})}$ |
| Funded status | Plan assets − $PV$(DB obligations) |
| Constant-growth spending | $\text{Spending}_{t+1} = \text{Spending}_t\,(1+\text{inflation})$ |
| Market-value spending | $\text{Spending}_{t+1} = \text{spending rate}\times\text{average AUM}$ |
| Hybrid spending | $w\,(\text{constant growth}) + (1-w)\,(\text{market value})$ |
| Duration of equity | $D_E = \left(\dfrac{A}{E}\right) D_A - \left(\dfrac{A}{E} - 1\right) D_L\left(\dfrac{\Delta i}{\Delta y}\right)$ |
| Variance of equity | $\left(\dfrac{A}{E}\right)^2\sigma^2_{A} + \left(\dfrac{A}{E}-1\right)^2\sigma^2_{L} - 2\left(\dfrac{A}{E}\right)\left(\dfrac{A}{E}-1\right)\rho\,\sigma_{A}\,\sigma_{L}$ |
| Equity capital ratio | $\dfrac{E}{A}$ |

## Chapter 6 · Trading Costs and Electronic Markets

| Formula | Expression |
| --- | --- |
| Midquote | $\dfrac{\text{Bid} + \text{Ask}}{2}$ |
| Effective spread | Buy: $2\times(\text{trade price} - \text{midquote})$. Sell: reverse the bracket |
| Effective-spread cost | Trade size × (trade price − midquote) for a buy |
| VWAP cost | Trade size × (trade VWAP − benchmark VWAP) for a buy |

## Chapter 7 · Case Study in Portfolio Management: Institutional (SWF)

@note none

# Book 3 — Performance Measurement

## Chapter 1 · Portfolio Performance Evaluation

| Formula | Expression |
| --- | --- |
| Arithmetic excess return | $R - B$ |
| Geometric excess return | $\dfrac{R - B}{1 + B}$ |
| Factor-model attribution | $R - B = \sum_i(\beta_{P,i} - \beta_{B,i})F_i + \text{security selection}$ |
| Allocation (Brinson-Fachler) | $A_i = (w_i - W_i)(B_i - B)$ |
| Allocation (Brinson-Hood-Beebower) | $A_i = (w_i - W_i)\,B_i$ |
| Selection | $S_i = W_i\,(R_i - B_i)$ |
| Interaction | $I_i = (w_i - W_i)(R_i - B_i)$ |
| Return decomposition | $P = M + (B - M) + (P - B)$: market + style + active |
| Sharpe ratio | $\dfrac{R_P - R_f}{\sigma_P}$ |
| Treynor ratio | $\dfrac{R_P - R_f}{\beta_P}$ |
| Information ratio | $\dfrac{R_P - R_B}{\sigma_{R_P - R_B}}$ |
| Appraisal ratio | $\dfrac{\alpha}{\sigma_\varepsilon}$, with $\sigma_\varepsilon = \sqrt{\sigma_P^2 - \beta^2\sigma_M^2}$ |
| Alpha | $\alpha = R_P - \left[R_f + \beta_P (R_M - R_f)\right]$ |
| Sortino ratio | $\dfrac{R_P - r_T}{\sigma_{\text{down}}}$ |
| Downside deviation | $\sigma_{\text{down}} = \sqrt{\tfrac1N\sum \min(r_t - r_T,\,0)^2}$ |
| Upside / downside capture | $\dfrac{R_m}{R_B}$ in periods when $R_B \ge 0$ / when $R_B < 0$ |
| Capture ratio | $\dfrac{\text{Upside capture}}{\text{Downside capture}}$ |
| Maximum drawdown | $\min\left(\dfrac{V_t - V_{\text{peak}}}{V_{\text{peak}}},\,0\right)$ |

## Chapter 2 · Investment Manager Selection

| Formula | Expression |
| --- | --- |
| Symmetric fee | Base fee + share of performance |
| Fee with no downside exposure | Higher of the base fee, or base fee + share of positive performance |
| Capped fee | As above, up to the maximum fee |

## Chapter 3 · Overview of the Global Investment Performance Standards

| Formula | Expression |
| --- | --- |
| Time-weighted return | $r_{TWR} = (1+r_1)(1+r_2)\cdots(1+r_n) - 1$ |
| Modified Dietz | $\dfrac{V_1 - V_0 - CF}{V_0 + \sum_i CF_i\,w_i}$ |
| Cash-flow weight | $w_i = \dfrac{CD - D_i}{CD}$ |
| Modified IRR | $V_1 = \sum_i CF_i\,(1+r)^{w_i} + V_0\,(1+r)$ |
| Composite return, method 1 | Portfolio returns weighted by beginning values |
| Composite return, method 2 | Weighted by beginning values + weighted cash flows |
| Composite return, method 3 | Aggregate method: Modified Dietz on the whole composite |
| Dispersion, equal-weighted | $\sqrt{\tfrac1n\sum(r_i - \bar r)^2}$ |
| Dispersion, asset-weighted | $\sqrt{\sum w_i (r_i - \bar r_{aw})^2}$ |

# Book 4 — Derivatives and Risk Management

## Chapter 1 · Options Strategies

| Formula | Expression |
| --- | --- |
| Put-call parity | $S_0 + p_0 = c_0 + \dfrac{X}{(1+r)^T}$ |
| Put-call-forward parity | $\dfrac{F_0}{(1+r)^T} + p_0 = c_0 + \dfrac{X}{(1+r)^T}$ |
| Synthetic long forward | $c_0 - p_0 = \dfrac{F_0 - X}{(1+r)^T}$ |
| Option premium | Intrinsic value + time value |
| Profit at expiry | Value at expiry − initial cost |
| Annualised volatility | $\sigma_{\text{annual}} = \sigma_{\text{monthly}}\sqrt{\tfrac{252}{21}}$ |

| Strategy | Max gain | Max loss | Breakeven |
| --- | --- | --- | --- |
| Covered call | $X - S_0 + c$ | $S_0 - c$ | $S_0 - c$ |
| Protective put | Unlimited | $S_0 - X + p$ | $S_0 + p$ |
| Collar | $X_H - S_0 - p + c$ | $S_0 - X_L + p - c$ | $S_0 + p - c$ |
| Bull call spread | $X_H - X_L - (c_L - c_H)$ | $c_L - c_H$ | $X_L + (c_L - c_H)$ |
| Bull put spread | $p_H - p_L$ | $X_H - X_L - (p_H - p_L)$ | $X_H - (p_H - p_L)$ |
| Bear put spread | $X_H - X_L - (p_H - p_L)$ | $p_H - p_L$ | $X_H - (p_H - p_L)$ |
| Bear call spread | $c_L - c_H$ | $X_H - X_L - (c_L - c_H)$ | $X_L + (c_L - c_H)$ |
| Long straddle | Unlimited | $c + p$ | $X \pm (c + p)$ |

| Position | Delta | Gamma | Vega | Theta |
| --- | --- | --- | --- | --- |
| Covered call | $1 - \Delta_c$ | − | − | + |
| Protective put | $1 + \Delta_p$ | + | + | − |

## Chapter 2 · Swaps, Forwards, and Futures Strategies

| Formula | Expression |
| --- | --- |
| Swap notional for a duration target | $N_S = \dfrac{MDUR_T - MDUR_P}{MDUR_S}\times MV_P$ |
| Money-market BPV | $\text{Face}\times\dfrac{\text{days}}{360}\times 0.0001$ |
| Eurodollar futures price | 100 − annualised yield |
| Principal invoice amount | $\dfrac{\text{Futures settlement price}}{100}\times CF\times\text{Contract size}$ |
| Delivery gain or loss | Principal invoice amount − bond purchase value |
| BPV hedge ratio | $\dfrac{BPV_T - BPV_P}{BPV_{CTD}}\times CF$ |
| Futures BPV | $BPV_F = \dfrac{BPV_{CTD}}{CF}$ |
| Currency futures needed | $\dfrac{\text{Required currency hedge}}{\text{Contract size}}$ |
| Equity futures needed | $N_f = \left(\dfrac{\beta_T - \beta_S}{\beta_{f}}\right)\times\dfrac{S}{F}$ |
| Effective beta | $\dfrac{\%\Delta\text{Portfolio value}}{\%\Delta\text{Index value}}$ |
| Variance swap settlement | $\text{Variance notional}\times(\sigma^2 - X^2)$, with variance notional $= \dfrac{\text{Vega notional}}{2X}$ |
| Variance swap value at time $t$ | $\dfrac{\text{Variance notional}\times(\sigma_t^2 - X^2)}{1 + r\times\frac{T-t}{T}}$ |
| Blended variance | $\sigma^2_t = \tfrac{t}{T}\,\sigma^2_{\text{realised}} + \tfrac{T-t}{T}\,\sigma^2_{\text{implied}}$ |
| Probability of a fed funds change | $\dfrac{\text{Implied rate} - \text{Current rate}}{\text{Size of target change}}$ |
| Fed funds futures price | 100 − implied fed funds rate |

## Chapter 3 · Currency Management: An Introduction

| Formula | Expression |
| --- | --- |
| Domestic-currency return | $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$ |
| Domestic-currency variance | $\sigma^2_{DC} = \sigma^2_{FC} + \sigma^2_{FX} + 2\rho\,\sigma_{FC}\,\sigma_{FX}$ |
| Risk-free foreign asset | $\sigma_{DC} = \sigma_{FX}(1 + R_{FC})$ |
| Minimum-variance hedge ratio | $\dfrac{\operatorname{Cov}(R_{FX}, R_{DC})}{\operatorname{Var}(R_{FX})} = \rho\,\dfrac{\sigma_{DC}}{\sigma_{FX}}$ |
| Hedge notional | Foreign-currency value × hedge ratio |
| Roll yield, hedging choices | Decision rules, no formula |

# Book 5 — Ethical and Professional Standards

@note ethics

# Book 6 — Portfolio Management Pathway

## Chapter 1 · Index-Based Equity Strategies

| Formula | Expression |
| --- | --- |
| Sector contribution to return | Sector weight × sector return, for the portfolio and for the benchmark |
| Replication methods | Decision table, no formula |

## Chapter 2 · Active Equity Investing: Strategies

| Formula | Expression |
| --- | --- |
| PEG ratio | $\dfrac{P/E}{g\,(\%)}$ |
| Information coefficient | Pearson: correlation of factor scores with next-period returns. Spearman: the same on ranks |
| Returns-based style analysis | $r_t = \alpha + \sum_s \beta^s R^s_t + \varepsilon_t$, with $\sum\beta^s = 1$ |

## Chapter 3 · Active Equity Investing: Portfolio Construction

| Formula | Expression |
| --- | --- |
| Active return, by holdings | $R_A = \sum_i \Delta W_i R_i$ |
| Active return, by factors | $R_A = \sum_k(\beta_{pk} - \beta_{bk})F_k + (\alpha + \varepsilon)$ |
| Turnover | $\dfrac{\min(\text{purchases},\ \text{sales})}{\text{average net assets}}$ |
| Fundamental law | $E(R_A) = IC \times \sqrt{BR} \times \sigma_{R_A} \times TC$ |
| Active share | $\tfrac12\sum_i \lvert w_{P,i} - w_{B,i}\rvert$ |
| Active risk | $\sigma_{R_A} = \sqrt{\dfrac{\sum_t R_{A,t}^2}{T-1}}$ |
| Active variance | $\sigma^2_{R_A} = \sigma^2\!\left(\sum_k(\beta_{pk}-\beta_{bk})F_k\right) + \sigma^2_\varepsilon$ |
| Portfolio variance | $V_p = \sum_i\sum_j x_i x_j C_{ij}$ |
| Contribution to variance | $CV_i = x_i\,C_{ip}$ |
| Active variance, by holdings | $AV_p = \sum_i\sum_j (x_i - b_i)(x_j - b_j)RC_{ij}$ |
| Contribution to active variance | $CAV_i = (x_i - b_i)\,RC_{ip}$ |
| Leveraged geometric return | $R_g = kR_a - (k-1)R_d - \tfrac12(k\sigma)^2$ |
| Gross exposure | Long + \|short\| |
| Net exposure | Long − \|short\| |

## Chapter 4 · Liability-Driven and Index-Based Strategies

| Formula | Expression |
| --- | --- |
| Macaulay duration | $\sum w_t\,t$, where $w_t$ = cash flow's share of present value |
| Dispersion | $\sum w_t\,(t - \text{MacDur})^2$ |
| Convexity | $\dfrac{\sum w_t\,t(t+1)}{(1+\text{CF yield})^2} = \dfrac{\text{MacDur}^2 + \text{MacDur} + \text{Dispersion}}{(1+\text{CF yield})^2}$ |
| Modified duration | $\dfrac{\text{MacDur}}{1 + \text{CF yield}}$ |
| Money duration | $MV \times \text{ModDur}$ |
| BPV | $MV \times \text{ModDur} \times 0.0001$ |
| Immunization conditions | Three conditions, no formula |
| Contingent immunization cushion | $PV(\text{assets}) - PV(\text{required})$ |
| Futures to close the gap | $N_f = \dfrac{BPV_{\text{liability}} - BPV_{\text{asset}}}{BPV_{\text{futures}}}$ |
| Futures BPV | $\dfrac{BPV_{CTD}}{CF_{CTD}}$ |
| Duration gap | Asset BPV − liability BPV |
| Swap notional to close the gap | $\dfrac{BPV_{\text{liability}} - BPV_{\text{asset}}}{BPV_{\text{swap}}/100}$ |
| Hedge balance | Asset BPV × Δyield + hedge BPV × Δyield = liability BPV × Δyield |

## Chapter 5 · Yield Curve Strategies

| Formula | Expression |
| --- | --- |
| Slope | $y_{\text{long}} - y_{\text{short}}$ |
| Butterfly spread | $-y_{\text{short}} + 2y_{\text{medium}} - y_{\text{long}}$ |
| Price change, % | $\%\Delta PV \approx -\text{ModDur}\,\Delta y + \tfrac12\,\text{Convexity}\,(\Delta y)^2$ |
| Price change, money | $\Delta PV = PV_0 \times \%\Delta PV$ |
| Repo carry | Coupon income ± rolldown − financing cost |
| Long futures return | %Δ futures price − margin cost |
| Receive-fixed swap return | (Swap rate − MRR) + %Δ swap mark-to-market |
| Key rate duration | $KRD_k = -\dfrac{1}{PV}\dfrac{\Delta PV}{\Delta r_k}$ |
| Bullet vs barbell, curve views | Decision table, no formula |

## Chapter 6 · Fixed-Income Active Management: Credit Strategies

| Formula | Expression |
| --- | --- |
| Spread and default | $\text{Spread} \approx POD\times LGD$ |
| Yield spread | Credit YTM − benchmark YTM |
| G-spread | Credit YTM − interpolated government YTM |
| I-spread | Credit YTM − swap rate |
| Asset swap spread | Bond coupon − swap rate |
| Portfolio OAS | $\sum \dfrac{MV_i}{MV}\times OAS_i$ |
| Floating-rate note price | Discount coupons of $\dfrac{(MRR + QM)\times FV}{m}$ at $\dfrac{MRR + DM}{m}$ per period |
| FRN effective rate duration | $\dfrac{PV_- - PV_+}{2\,\Delta MRR\,PV_0}$ |
| FRN effective spread duration | $\dfrac{PV_- - PV_+}{2\,\Delta DM\,PV_0}$ |
| Duration times spread | $DTS = \text{Spread duration}\times\text{Spread}$ |
| Portfolio DTS | $\sum \dfrac{MV_i}{MV}\times DTS_i$ |
| Price change from DTS | $-DTS\times\%\Delta\text{Spread}$ |
| Price change from spreads | $-\text{EffSpreadDur}\,\Delta s + \tfrac12\,\text{EffSpreadCon}\,(\Delta s)^2$ |
| Effective spread duration | $\dfrac{PV_- - PV_+}{2\,\Delta s\,PV_0}$ |
| Effective spread convexity | $\dfrac{PV_- + PV_+ - 2PV_0}{(\Delta s)^2\,PV_0}$ |
| Excess spread return | $(s_0 \times t) - (\text{EffSpreadDur}\times\Delta s) - (t \times POD \times LGD)$ |
| Bond value at risk | $MV\times\text{ModDur}\times\Delta YTM$, with $\Delta YTM = \sigma_{\text{daily}}\sqrt{\text{days}}\times z$ |
| CDS upfront premium | (CDS spread − fixed coupon) × EffSpreadDur, paid by the protection buyer |
| CDS price | 1 − upfront premium, per 1 of notional |
| CDS gain from a spread move | Δspread × EffSpreadDur × notional, to the protection buyer when spreads widen |

## Chapter 7 · Trade Strategy and Execution

| Formula | Expression |
| --- | --- |
| Implementation shortfall | Paper return − actual return |
| Paper return | $(P_n - P_d)\,S$ |
| Actual return | $\left(\sum s_j\right)P_n - \sum s_j p_j - \text{Fees}$ |
| Delay cost | $\left(\sum s_j\right)(P_0 - P_d)$ |
| Trading cost | $\sum s_j p_j - \left(\sum s_j\right)P_0$ |
| Execution cost | Delay cost + trading cost $= \sum s_j p_j - \left(\sum s_j\right)P_d$ |
| Opportunity cost | $\left(S - \sum s_j\right)(P_n - P_d)$ |
| Arrival cost, bp | $\text{Side}\times\dfrac{\bar P - P_0}{P_0}\times 10^4$ |
| VWAP, TWAP or close cost, bp | The same, with the benchmark price in place of $P_0$ |
| Added value | Arrival cost − estimated pre-trade cost |
| Market-adjusted cost | Arrival cost − β × index cost |
| Index cost, bp | $\text{Side}\times\dfrac{\text{Index VWAP} - \text{Index arrival price}}{\text{Index arrival price}}\times 10^4$ |

## Chapter 8 · Case Study in Portfolio Management: Institutional (Endowment)

| Formula | Expression |
| --- | --- |
| Total levered cost | Unlevered cost + extra cost of leverage |
| Extra cost of leverage, ETF | $\left(1 - \dfrac{1}{\text{leverage factor}}\right)\times$ borrowing cost |
| Extra cost of leverage, futures or swaps | $\left(1 - \dfrac{1}{\text{leverage factor}}\right)\times$ opportunity cost |
