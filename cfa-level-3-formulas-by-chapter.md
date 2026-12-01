# CFA Level III — Formulas by Book and Chapter

> **Layout.** One section per textbook, one sub-section per chapter, in the order of CFA
> Institute's official 2027 outline. Each formula sits under the chapter your formula sheet
> assigns it to.
>
> **Under each formula.** One sentence on what the formula solves for, how it does that, and what
> it rests on.
>
> **Flow charts.** Where a chapter opens with a chart, it shows which result feeds the next formula.
> An outlined box is a formula, a dashed box is something given, a filled box is the answer.
>
> **"Notes" column.** The section of the Study Notes that explains the formula, with its hook,
> exam cue and worked example.
>
> **Edition.** Your textbook files are the 2026 edition. Prep providers report the same chapters
> for 2027 in every book except Ethics.

# Book 1 — Asset Allocation

## Chapter 1 · Capital Market Expectations, Part 1: Framework and Macro Considerations

**How these formulas connect: from the economy to the inputs of asset allocation.** Growth and policy set the anchors, three models turn them into expected returns, and three risk tools correct the volatilities and correlations; together they are the inputs of the allocation. The chart covers Chapters 1 and 2.

![From the economy to the inputs of asset allocation](diagrams/flow-cme.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Trend growth | Labour inputs + labour productivity<br><span class="why">Estimates the growth rate an economy can sustain in the long run by adding growth in labour inputs to growth in labour productivity, on the basis that output can only rise through more hours worked or more output per hour.</span> | 3.1 |
| Labour inputs | Labour force growth + participation growth<br><span class="why">Measures how fast total hours worked can grow by adding labour force growth to the change in participation, because the workforce expands either through population or through the share of people who work.</span> | 3.1 |
| Labour productivity | Capital deepening + total factor productivity growth<br><span class="why">Explains growth in output per worker as capital deepening plus total factor productivity growth, following the growth-accounting view that workers produce more with more capital or with better technology.</span> | 3.1 |
| Equity market value | $V^e_t = GDP_t \times S^k_t \times PE_t$<br><span class="why">Values the whole equity market as GDP times the profit share of GDP times the P/E, on the identity that market value is aggregate earnings multiplied by the price paid per unit of earnings.</span> | 3.1 |
| Equity return | $R_e \approx \%\Delta GDP + \%\Delta S^k + \%\Delta PE + \text{dividend yield}$<br><span class="why">Forecasts the long-run equity return by adding GDP growth, the changes in profit share and P/E, and the dividend yield, on the basis that the growth rates of that identity add up and that profit share and P/E cannot trend forever.</span> | 3.1 |
| Taylor rule | $i^{*} = r_{\text{neutral}} + \pi_e + 0.5(\hat{Y}_e - \hat{Y}_{\text{trend}}) + 0.5(\pi_e - \pi_{\text{target}})$<br><span class="why">Gives the policy rate a central bank should target by starting from the neutral real rate plus expected inflation and adding half the output gap and half the inflation gap, on the premise that policy leans against overheating and above-target inflation.</span> | 3.6 |
| Macro identity | $X - M = (S - I) + (T - G)$<br><span class="why">Links the trade balance to domestic saving by stating that net exports equal private saving minus investment plus the government surplus, which follows directly from the national income accounting identity.</span> | 3.7 |
| Policy mix → yield curve | Decision table, no formula<br><span class="why">Predicts the level and slope of the yield curve from whether fiscal and monetary policy are each loose or tight, on the basis that monetary policy mainly sets short rates while fiscal policy and expected inflation move long rates.</span> | 3.7 |

## Chapter 2 · Capital Market Expectations, Part 2: Forecasting Asset Class Returns

| Formula | Expression | Notes |
| --- | -------- | - |
| Grinold-Kroner | $E(R) \approx \dfrac{D}{P} - \Delta S + (i + g) + \Delta\!\left(\dfrac{P}{E}\right)$<br><span class="why">Estimates the expected return on equities by adding income (dividend yield minus net share issuance), nominal earnings growth and the change in the P/E, on the Gordon growth idea that return is yield plus growth, extended for buybacks and repricing.</span> | 3.2 |
| Equity premium blocks | Equity-vs-bills premium = term premium + equity-vs-bond premium<br><span class="why">Builds the premium of equities over bills by adding the term premium of bonds over bills to the premium of equities over bonds, on the building-block idea that each extra layer of risk earns its own premium.</span> | 3.3 |
| Singer-Terhaar, integrated | $RP_i = \rho_{i,M}\,\sigma_i\left(\dfrac{RP_M}{\sigma_M}\right)$<br><span class="why">Finds an asset's risk premium in a fully integrated world by multiplying its correlation with the global market portfolio, its volatility and the global market's Sharpe ratio, which is the international CAPM in which only systematic risk is paid.</span> | 3.3 |
| Singer-Terhaar, segmented | $RP_i = \sigma_i \times \text{Sharpe}_{\text{segmented mkt}}$<br><span class="why">Finds the risk premium in a fully segmented market by multiplying the asset's own volatility by that market's Sharpe ratio, on the basis that an isolated market is its own market portfolio, so all of its risk is priced.</span> | 3.3 |
| Singer-Terhaar, blend | $RP_i = \varphi\,RP_i^{\text{int}} + (1-\varphi)\,RP_i^{\text{seg}} + \text{illiquidity premium}$<br><span class="why">Estimates the premium for a partly integrated market as the integration-weighted average of the integrated and segmented premiums plus an illiquidity premium, because real markets sit between the two extremes.</span> | 3.3 |
| Expected return | $E(R_i) = R_f + RP_i$<br><span class="why">Turns the risk premium into an expected return by adding the risk-free rate, on the principle that investors are paid first for time and then for risk.</span> | 3.3 |
| Fixed-income building blocks | Real rate + inflation, term, liquidity, credit and call premiums as they apply<br><span class="why">Builds a bond's required yield by adding to the real rate the inflation, term, liquidity, credit and call premiums that apply to it, on the principle that each risk the holder bears is paid for separately.</span> | 3.4 |
| Break-even inflation | $y_{\text{nominal}} - y_{\text{real}}$<br><span class="why">Extracts the inflation compensation priced by the market by subtracting the real yield from the nominal yield of the same maturity, because the two bonds differ only in their exposure to inflation.</span> | 3.4 |
| Real estate return | $E(R_{RE}) = \text{Cap rate} + \text{NOI growth} - \%\Delta\text{Cap rate}$<br><span class="why">Estimates the expected return on property as the cap rate plus NOI growth minus the percentage change in the cap rate, which is the Gordon growth model applied to rental income with an adjustment for repricing.</span> | 3.5 |
| Smoothed return | $R_t = (1-\lambda)\,r_t + \lambda\,R_{t-1}$<br><span class="why">Describes how an appraisal-based return is reported as a weighted mix of the true current return and last period's reported return, on the observation that appraisers anchor on earlier valuations.</span> | 3.5 |
| True variance | $\operatorname{var}(r) = \dfrac{1+\lambda}{1-\lambda}\operatorname{var}(R)$<br><span class="why">Recovers the true variance of an appraised asset by scaling the reported variance by (1 + λ)/(1 − λ), because the smoothing model implies that observed returns understate volatility by exactly that factor.</span> | 3.5 |
| Forward exchange rate | $F_{P/B} = S_{P/B}\times\dfrac{1 + i_{P}}{1 + i_{B}}$<br><span class="why">Finds the no-arbitrage forward rate by multiplying spot by the ratio of one plus the price-currency rate to one plus the base-currency rate, on covered interest parity: a hedged foreign deposit must earn the domestic rate.</span> | 3.8 |
| Currency reciprocal | If $f$ moves $x\%$ against $d$, $d$ moves $\dfrac{1}{1+x} - 1$ against $f$<br><span class="why">Converts a currency move quoted one way into the move seen from the other side as 1/(1 + x) − 1, because an exchange rate and its inverse multiply to one, so percentage moves are not symmetric.</span> | 3.8 |
| Dornbusch overshooting | Expected currency move = sum of rate, term, credit, equity and liquidity premium differentials<br><span class="why">Estimates the expected currency move as the sum of the differences in short rates and in term, credit, equity and liquidity premiums between two markets, on the idea that capital flows until the expected currency move offsets the higher-return market's advantage.</span> | 3.8 |
| Volatility (ARCH) | $\sigma_t^2 = \gamma + \alpha\sigma_{t-1}^2 + \beta\eta_t^2$; long-run variance $= \dfrac{\gamma}{1-\alpha-\beta}$<br><span class="why">Forecasts next period's variance from a constant, last period's variance and the latest squared surprise, on the observation that volatility clusters and then reverts to a long-run level of γ/(1 − α − β).</span> | 3.9 |
| Covariance inputs, sample | $N$ variances + $\dfrac{N(N-1)}{2}$ covariances<br><span class="why">Counts the estimates a sample covariance matrix needs as N variances plus N(N − 1)/2 covariances, because every pair of assets has its own covariance and the matrix is symmetric.</span> | 3.9 |
| Covariance inputs, factor model | $N \times K$ sensitivities + $\dfrac{K(K+1)}{2}$ factor (co)variances + $N$ residual variances<br><span class="why">Counts the far fewer estimates a K-factor model needs as N × K sensitivities, K(K + 1)/2 factor variances and covariances and N residual variances, on the assumption that assets move together only through common factors.</span> | 3.9 |

## Chapter 3 · Overview of Asset Allocation

| Formula | Expression | Notes |
| --- | -------- | - |
| Economic net worth | (Financial + extended assets) − (financial + extended liabilities)<br><span class="why">Measures an investor's true wealth as financial plus extended assets (such as human capital) minus financial plus extended liabilities (such as future consumption), on the view that the allocation should fit the whole economic balance sheet.</span> | 3.10 |

## Chapter 4 · Principles of Asset Allocation

**How these formulas connect: from inputs to weights, to a risk budget, to rebalancing.** Weights come from one of three objectives; MCTR and ACTR then show where the risk sits and whether the budget is optimal; taxes and costs set how far the weights may drift. The chart covers Chapters 4 and 5.

![From inputs to weights, to a risk budget, to rebalancing](diagrams/flow-aa.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Utility | $U_m = E(R_m) - 0.005\,\lambda\,\sigma_m^2$<br><span class="why">Ranks portfolios by subtracting a risk penalty of 0.005 times risk aversion times variance from expected return, on mean-variance theory in which an investor trades return against variance at a personal rate λ.</span> | 3.10 |
| Surplus | Market value of assets − present value of liabilities<br><span class="why">Measures a liability-driven investor's cushion as the market value of assets minus the present value of liabilities, because solvency depends on assets relative to what is owed.</span> | 3.10 |
| Funding ratio | $\dfrac{MV(\text{assets})}{PV(\text{liabilities})}$<br><span class="why">Expresses the same cushion as assets divided by the present value of liabilities, so that funds of any size can be compared and 100% marks full funding.</span> | 3.10 |
| Surplus utility | $U^{LR}_m = E(R_{s,m}) - 0.005\,\lambda\,\sigma^2_{s,m}$<br><span class="why">Ranks allocations for a liability-relative investor by applying mean-variance utility to surplus return and surplus variance, on the basis that the risk that matters is assets moving differently from liabilities.</span> | 3.10 |
| Surplus return | $R_{s} = \dfrac{\Delta A - \Delta L}{A_0}$<br><span class="why">Measures the period's change in surplus as the change in assets minus the change in liabilities divided by initial assets, which gives the return variable that surplus optimisation needs.</span> | 3.10 |
| Risk parity | $w_i \times \operatorname{Cov}(R_i, R_P) = \dfrac{1}{n}\,\sigma_P^2$<br><span class="why">Sets weights so that each asset's weight times its covariance with the portfolio equals one n-th of portfolio variance, on the idea that a portfolio is diversified when every asset contributes the same risk.</span> | 3.12 |
| Marginal contribution to risk | $MCTR_i = \beta_{i,P}\times\sigma_P$<br><span class="why">Measures how much portfolio volatility rises for a small increase in an asset's weight as its beta to the portfolio times portfolio volatility, which is the derivative of portfolio risk with respect to that weight.</span> | 3.12 |
| Absolute contribution to risk | $ACTR_i = w_i\times MCTR_i$<br><span class="why">Measures the amount of total risk one asset accounts for as its weight times its marginal contribution, on the property that these contributions add up exactly to portfolio volatility.</span> | 3.12 |
| Excess return to MCTR | $\dfrac{E(R_i)-R_f}{MCTR_i}$, equal across assets at the optimum<br><span class="why">Tests whether a risk budget is optimal by comparing each asset's excess return per unit of marginal risk, because at the optimum all the ratios equal the portfolio's Sharpe ratio and no shift of weight can improve it.</span> | 3.12 |

## Chapter 5 · Asset Allocation with Real-World Constraints

| Formula | Expression | Notes |
| --- | -------- | - |
| After-tax return | $r_{at} = r_{pt}\,(1-t)$<br><span class="why">Converts a pre-tax expected return to after-tax by multiplying by (1 − t), on the simplifying assumption that returns are taxed every year at one rate.</span> | 3.14 |
| After-tax volatility | $\sigma_{at} = \sigma_{pt}\,(1-t)$<br><span class="why">Shows that tax scales volatility by (1 − t) as well, because the tax authority shares in losses as it shares in gains.</span> | 3.14 |
| Tax-deferred account value | $V_{at} = V_{pt}\,(1-t_{\text{withdrawal}})$<br><span class="why">Restates a tax-deferred account at its after-tax value by multiplying by one minus the tax rate at withdrawal, because part of the balance already belongs to the tax authority.</span> | 3.14 |
| After-tax rebalancing range | $RR_{at} = \dfrac{RR_{pt}}{1-t}$<br><span class="why">Widens the rebalancing range of a taxable account by dividing the pre-tax range by (1 − t), on the basis that the same pre-tax drift produces a smaller after-tax deviation in risk.</span> | 3.13 |
| Rebalancing corridors | Decision rule, no formula<br><span class="why">Sets how far a weight may drift before it is rebalanced by weighing the cost of trading against the cost of being off target: wider for higher transaction costs, risk tolerance and correlation, narrower for higher volatility.</span> | 3.13 |
| Behavioural biases | Table of six biases and remedies<br><span class="why">Matches each of six allocation biases (loss aversion, illusion of control, mental accounting, representativeness, framing and availability) to a remedy, on the basis that a named bias can be offset by a rule in the investment process.</span> | 3.15 |

# Book 2 — Portfolio Construction

## Chapter 1 · Overview of Equity Portfolio Management

| Formula | Expression | Notes |
| --- | -------- | - |
| Concentration (HHI) | $HHI = \sum w_i^2$<br><span class="why">Measures how concentrated a portfolio or index is as the sum of squared weights, because squaring makes large positions count more than proportionally.</span> | 5.1 |
| Effective number of stocks | $\dfrac{1}{HHI}$<br><span class="why">Converts concentration into the number of equally weighted stocks that would give the same HHI by taking its reciprocal, so that an index can be judged by how many names really drive it.</span> | 5.1 |
| Excess return | $R_P - R_B$<br><span class="why">Measures the manager's result against the benchmark as portfolio return minus benchmark return, on the premise that active management is judged against the passive alternative.</span> | 5.1 |
| Tracking error | $\sigma\,(R_P - R_B)$<br><span class="why">Measures how consistently the portfolio follows its benchmark as the standard deviation of excess returns, on the basis that active risk is the variability of the active bet's payoff.</span> | 5.1 |

## Chapter 2 · Overview of Fixed-Income Portfolio Management

**How these formulas connect: building a bond's expected return, then levering it.** Yield income and rolldown give the rolling yield; duration and convexity turn views on rates and spreads into price changes; credit losses and currency complete the expected return, which leverage then magnifies.

![Building a bond's expected return, then levering it](diagrams/flow-fi-return.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Modified duration | $\dfrac{\text{MacDur}}{1 + \text{yield per period}}$<br><span class="why">Estimates the percentage price change for a 1% change in yield by dividing Macaulay duration by one plus the yield per period, which comes from differentiating the bond price with respect to its yield.</span> | 4.2 |
| Money duration | $MV \times \text{ModDur}$<br><span class="why">Converts duration into currency terms as market value times modified duration, so that price sensitivity can be added across positions of different size.</span> | 4.2 |
| Price value of a basis point | $MV \times \text{ModDur} \times 0.0001$<br><span class="why">Gives the money gained or lost for a one basis point change in yield as market value times modified duration times 0.0001, which is money duration scaled to one basis point.</span> | 4.2 |
| Portfolio duration, convexity | Market-value-weighted averages<br><span class="why">Approximates a portfolio's duration and convexity as the market-value-weighted averages of its bonds, on the assumption that the yield curve shifts in parallel.</span> | 4.2 |
| Effective duration | $\dfrac{PV_- - PV_+}{2\,\Delta\text{Curve}\,PV_0}$<br><span class="why">Measures rate sensitivity for bonds with uncertain cash flows by repricing the bond with the curve shifted down and up and dividing the price difference by twice the shift times the initial price, because embedded options make yield-based duration unreliable.</span> | 4.2 |
| Effective convexity | $\dfrac{PV_- + PV_+ - 2PV_0}{(\Delta\text{Curve})^2\,PV_0}$<br><span class="why">Measures how duration itself changes by using the same up and down repricing as (PV− + PV+ − 2PV0) over the shift squared times PV0, which is a numerical second derivative of price.</span> | 4.2 |
| Expected return | Yield income + rolldown + $E(\Delta P \mid \Delta y)$ + $E(\Delta P \mid \Delta s)$ − credit losses ± currency<br><span class="why">Breaks a bond's expected return into yield income, rolldown, the price effects of yield and spread views, credit losses and currency, on the basis that each is a separate source that can be forecast in turn.</span> | 4.1 |
| Yield income | $\dfrac{\text{Annual coupon}}{\text{Price}}$<br><span class="why">Measures the return from coupons alone as the annual coupon divided by the current price, on the assumption that nothing else changes.</span> | 4.1 |
| Rolldown return | $\dfrac{P_{\text{end}} - P_0}{P_0}$<br><span class="why">Measures the price gain from a bond ageing along an unchanged upward-sloping curve as the projected end price minus today's price, divided by today's price.</span> | 4.1 |
| Rolling yield | Yield income + rolldown return<br><span class="why">Adds yield income and rolldown to give the return earned if the yield curve does not move, which is the carry of the position.</span> | 4.1 |
| Price change from yields | $-\text{ModDur}\cdot\Delta y + \tfrac12\,\text{Convexity}\cdot(\Delta y)^2$<br><span class="why">Estimates the price effect of the manager's yield view as minus modified duration times the yield change plus half of convexity times the yield change squared, a second-order Taylor approximation of the price-yield curve.</span> | 4.1 |
| Price change from spreads | $-\text{SpreadDur}\cdot\Delta s + \tfrac12\,\text{SpreadCon}\cdot(\Delta s)^2$<br><span class="why">Estimates the price effect of a spread view in the same way, using spread duration and spread convexity with the expected change in spread.</span> | 4.1 |
| Foreign bond return | $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$<br><span class="why">Converts a return earned in foreign currency into domestic currency as (1 + R_FC)(1 + R_FX) − 1, because the asset return and the currency return compound.</span> | 4.1 |
| Currency return | Unhedged $\dfrac{E(S) - S_0}{S_0}$; hedged $\dfrac{F - S_0}{S_0}$<br><span class="why">Measures the currency part of return as the expected move in spot if unhedged, or as the forward premium (F − S0)/S0 if hedged, since a forward locks in the rate at which the proceeds convert.</span> | 4.1 |
| Leveraged return | $r_P = r_I + \dfrac{V_B}{V_E}\,(r_I - r_B)$<br><span class="why">Gives the return on the equity of a leveraged portfolio as the asset return plus debt-to-equity times the gap between the asset return and the borrowing cost, on the fact that borrowed money earns the asset return but costs the borrowing rate.</span> | 4.3 |
| Futures leverage | $\dfrac{\text{Notional} - \text{Margin}}{\text{Margin}}$<br><span class="why">Measures the leverage in a futures position as the notional exposure beyond the margin posted, divided by that margin, because margin is the only capital committed.</span> | 4.3 |
| Repo interest | $\text{Principal}\times r_{\text{repo}}\times\dfrac{\text{days}}{360}$<br><span class="why">Calculates the cost of repo financing as principal times the repo rate times days over 360, which is the money-market simple-interest convention.</span> | 4.3 |
| Securities-lending rebate rate | Collateral earnings rate − securities lending rate<br><span class="why">Gives the rate the lender pays back on cash collateral as the collateral earnings rate minus the securities lending rate, so the lender's fee is the gap it keeps.</span> | 4.3 |
| Cash-flow matching | Par of longest bond $= \dfrac{\text{Final liability}}{1 + \text{coupon rate}}$<br><span class="why">Sizes the longest bond so that its final principal and coupon exactly pay the last liability, as that liability divided by one plus the coupon rate, and then works backwards through the earlier liabilities.</span> | 4.4 |
| Convexity identity | $\dfrac{\text{MacDur}^2 + \text{MacDur} + \text{Dispersion}}{(1+\text{CF yield})^2}$<br><span class="why">Approximates convexity from Macaulay duration and the dispersion of cash flows, on the insight that for the same duration, cash flows spread further apart give more convexity.</span> | 4.2 |

## Chapter 3 · Asset Allocation to Alternative Investments

| Formula | Expression | Notes |
| --- | -------- | - |
| Unsmoothed return | $r_t = \dfrac{R_t - s\,R_{t-1}}{1 - s}$, where $s$ = serial correlation<br><span class="why">Recovers the true return from a smoothed series as (R_t − s·R_t−1)/(1 − s) by inverting the smoothing model with the serial correlation s, on the basis that reported returns are a blend of true and past returns.</span> | 3.5 |
| Private-fund NAV | $NAV_t = NAV_{t-1}(1+G) + C_t - D_t$<br><span class="why">Projects a private fund's NAV as last year's NAV grown at rate G plus capital contributions minus distributions, which is the cash-flow model used to plan the liquidity of a commitment programme.</span> | 8.3 |
| Capital calls | $C_t = RC_t\,(CC - PIC_t)$<br><span class="why">Forecasts the year's capital call as the contribution rate for that year times the commitment not yet paid in, on the pattern that managers draw down capital in stages.</span> | 8.3 |
| Distributions | $D_t = RD_t\,[NAV_{t-1}(1+G)]$<br><span class="why">Forecasts the year's distributions as the distribution rate times the NAV after growth, on the pattern that the rate rises as the fund ages and exits its investments.</span> | 8.3 |

## Chapter 4 · An Overview of Private Wealth Management

Left out, because you removed private wealth from the notes. The official 2027 outline still
lists this chapter as tested. Its formulas are human capital, accrual-tax and deferred-tax future
values, and tax drag.

## Chapter 5 · Portfolio Management for Institutional Investors

**How these formulas connect: three institutions, three chains.** Each institution has its own chain: a pension plan compares assets with obligations, an endowment blends two spending rules, and a bank's leverage turns asset and liability risk into the risk of its equity.

![Three institutions, three chains](diagrams/flow-institutions.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Funded ratio | $\dfrac{\text{Fair value of plan assets}}{PV(\text{DB obligations})}$<br><span class="why">Shows whether a defined benefit plan can meet its promises as the fair value of plan assets divided by the present value of the obligations, on the basis that the plan exists to pay those liabilities.</span> | 8.1 |
| Funded status | Plan assets − $PV$(DB obligations)<br><span class="why">States the same position in currency as plan assets minus the present value of obligations, so that a surplus or deficit is read directly.</span> | 8.1 |
| Constant-growth spending | $\text{Spending}_{t+1} = \text{Spending}_t\,(1+\text{inflation})$<br><span class="why">Sets next year's spending as this year's spending grown by inflation, which gives the institution a stable real budget at the cost of ignoring the portfolio's market value.</span> | 8.1 |
| Market-value spending | $\text{Spending}_{t+1} = \text{spending rate}\times\text{average AUM}$<br><span class="why">Sets spending as a fixed rate times average assets under management, on the basis that payouts tied to a smoothed market value stay affordable without swinging with every market move.</span> | 8.1 |
| Hybrid spending | $w\,(\text{constant growth}) + (1-w)\,(\text{market value})$<br><span class="why">Blends the constant-growth and market-value rules with a weight w, on the idea that a budget should be both stable from year to year and tied to what the endowment can sustain.</span> | 8.1 |
| Duration of equity | $D_E = \left(\dfrac{A}{E}\right) D_A - \left(\dfrac{A}{E} - 1\right) D_L\left(\dfrac{\Delta i}{\Delta y}\right)$<br><span class="why">Measures how sensitive a bank's or insurer's equity is to interest rates as leveraged asset duration minus leveraged liability duration scaled by how much liability rates move with asset yields, which follows from equity being assets minus liabilities.</span> | 8.2 |
| Variance of equity | $\left(\dfrac{A}{E}\right)^2\sigma^2_{A} + \left(\dfrac{A}{E}-1\right)^2\sigma^2_{L} - 2\left(\dfrac{A}{E}\right)\left(\dfrac{A}{E}-1\right)\rho\,\sigma_{A}\,\sigma_{L}$<br><span class="why">Measures the volatility of equity capital from leverage, the volatilities of assets and liabilities and their correlation, which is the variance of assets minus liabilities expressed per unit of equity.</span> | 8.2 |
| Equity capital ratio | $\dfrac{E}{A}$<br><span class="why">Measures the capital cushion as equity divided by assets, which is the inverse of leverage and shows how large a loss in assets the institution can absorb.</span> | 8.2 |

## Chapter 6 · Trading Costs and Electronic Markets

| Formula | Expression | Notes |
| --- | -------- | - |
| Midquote | $\dfrac{\text{Bid} + \text{Ask}}{2}$<br><span class="why">Estimates the fair price at the moment of a trade as the average of the best bid and the best ask, on the basis that the true price lies between what buyers bid and sellers ask.</span> | 5.2 |
| Effective spread | Buy: $2\times(\text{trade price} - \text{midquote})$. Sell: reverse the bracket<br><span class="why">Measures the round-trip cost actually paid as twice the distance between the trade price and the midquote, because trades can execute inside or outside the quoted spread.</span> | 5.2 |
| Effective-spread cost | Trade size × (trade price − midquote) for a buy<br><span class="why">Converts that cost into money for one trade as trade size times the gap between trade price and midquote, on the basis that the midquote is the price a costless trade would get.</span> | 5.2 |
| VWAP cost | Trade size × (trade VWAP − benchmark VWAP) for a buy<br><span class="why">Measures execution quality as trade size times the gap between the trade's average price and the market's volume-weighted average price, on the premise that a trader should do at least as well as the average trade of the period.</span> | 5.2 |

## Chapter 7 · Case Study in Portfolio Management: Institutional (SWF)

No formulas.

# Book 3 — Performance Measurement

## Chapter 1 · Portfolio Performance Evaluation

**How these formulas connect: from returns to a verdict on the manager.** Measure the return, subtract the benchmark, explain the difference by attribution, then divide by risk to judge skill; the verdict drives the decision on the manager and the fee. The chart covers Chapters 1 and 2.

![From returns to a verdict on the manager](diagrams/flow-performance.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Arithmetic excess return | $R - B$<br><span class="why">Measures value added as portfolio return minus benchmark return, the simple difference that is easy to explain and that arithmetic attribution effects add up to.</span> | 7.2 |
| Geometric excess return | $\dfrac{R - B}{1 + B}$<br><span class="why">Measures value added as (R − B)/(1 + B), the gain relative to the wealth the benchmark would have produced, which compounds correctly across periods and currencies.</span> | 7.2 |
| Factor-model attribution | $R - B = \sum_i(\beta_{P,i} - \beta_{B,i})F_i + \text{security selection}$<br><span class="why">Explains excess return as the sum of active factor exposures times factor returns plus security selection, on the basis that returns are driven by exposures to common factors.</span> | 7.2 |
| Allocation (Brinson-Fachler) | $A_i = (w_i - W_i)(B_i - B)$<br><span class="why">Measures the value added by over- or underweighting a sector as the weight difference times the sector benchmark's return in excess of the total benchmark, so that overweighting pays only when the sector beats the overall benchmark.</span> | 7.1 |
| Allocation (Brinson-Hood-Beebower) | $A_i = (w_i - W_i)\,B_i$<br><span class="why">Measures the allocation effect as the weight difference times the sector benchmark return itself, the original version in which any overweight of a sector with a positive return counts as positive.</span> | 7.1 |
| Selection | $S_i = W_i\,(R_i - B_i)$<br><span class="why">Measures the value added by picking securities within a sector as the benchmark weight times the gap between portfolio and benchmark sector returns, holding the weight at benchmark so that it isolates the selection decision.</span> | 7.1 |
| Interaction | $I_i = (w_i - W_i)(R_i - B_i)$<br><span class="why">Captures the joint effect of weighting and selecting as the weight difference times the return difference, the leftover term that makes allocation, selection and interaction sum to the excess return.</span> | 7.1 |
| Return decomposition | $P = M + (B - M) + (P - B)$: market + style + active<br><span class="why">Splits a manager's return into the market return, the style return of the benchmark over the market and the active return of the portfolio over the benchmark, on the basis that only the last part reflects skill.</span> | 7.2 |
| Sharpe ratio | $\dfrac{R_P - R_f}{\sigma_P}$<br><span class="why">Measures return per unit of total risk as excess return over the risk-free rate divided by the standard deviation of returns, on the capital market line where total risk is what an undiversified investor bears.</span> | 7.3 |
| Treynor ratio | $\dfrac{R_P - R_f}{\beta_P}$<br><span class="why">Measures return per unit of systematic risk as excess return over the risk-free rate divided by beta, on the CAPM premise that a diversified investor is paid only for market risk.</span> | 7.3 |
| Information ratio | $\dfrac{R_P - R_B}{\sigma_{R_P - R_B}}$<br><span class="why">Measures the consistency of active management as average excess return over the benchmark divided by tracking error, on the basis that skill is active return earned per unit of active risk.</span> | 7.3 |
| Appraisal ratio | $\dfrac{\alpha}{\sigma_\varepsilon}$, with $\sigma_\varepsilon = \sqrt{\sigma_P^2 - \beta^2\sigma_M^2}$<br><span class="why">Measures the reward for security selection as alpha divided by the standard deviation of residual returns, because alpha is earned by taking risk that is not explained by the market.</span> | 7.3 |
| Alpha | $\alpha = R_P - \left[R_f + \beta_P (R_M - R_f)\right]$<br><span class="why">Measures return beyond what the portfolio's market exposure explains as the actual return minus the CAPM required return, on the basis that beta exposure can be bought cheaply and is not skill.</span> | 7.3 |
| Sortino ratio | $\dfrac{R_P - r_T}{\sigma_{\text{down}}}$<br><span class="why">Measures return per unit of harmful risk as return over a target rate divided by downside deviation, on the view that investors mind only the volatility that falls below their target.</span> | 7.3 |
| Downside deviation | $\sigma_{\text{down}} = \sqrt{\tfrac1N\sum \min(r_t - r_T,\,0)^2}$<br><span class="why">Measures downside risk as the root mean square of the shortfalls below the target return, by counting returns above the target as zero.</span> | 7.3 |
| Upside / downside capture | $\dfrac{R_m}{R_B}$ in periods when $R_B \ge 0$ / when $R_B < 0$<br><span class="why">Measures how much of the benchmark's gains and losses a manager takes part in as the manager's return divided by the benchmark's return in up periods and in down periods separately.</span> | 7.4 |
| Capture ratio | $\dfrac{\text{Upside capture}}{\text{Downside capture}}$<br><span class="why">Summarises the asymmetry of a manager's returns as upside capture divided by downside capture, where a value above one means the manager keeps more of the gains than of the losses.</span> | 7.4 |
| Maximum drawdown | $\min\left(\dfrac{V_t - V_{\text{peak}}}{V_{\text{peak}}},\,0\right)$<br><span class="why">Measures the worst loss from a peak to the following trough as the lowest value of (V_t − V_peak)/V_peak, on the basis that investors judge risk by the largest fall they had to live through.</span> | 7.4 |

## Chapter 2 · Investment Manager Selection

| Formula | Expression | Notes |
| --- | -------- | - |
| Symmetric fee | Base fee + share of performance<br><span class="why">Sets the manager's fee as a base fee plus a share of performance that can be negative as well as positive, so that the manager bears part of the downside and the interests of both sides are aligned.</span> | 7.6 |
| Fee with no downside exposure | Higher of the base fee, or base fee + share of positive performance<br><span class="why">Sets the fee as the base fee, or the base fee plus a share of positive performance if that is higher, which gives the manager an option-like payoff that never falls below the base.</span> | 7.6 |
| Capped fee | As above, up to the maximum fee<br><span class="why">Sets the same fee but limits it to a maximum, on the basis that a cap removes the incentive to take excessive risk to earn an unlimited bonus.</span> | 7.6 |

## Chapter 3 · Overview of the Global Investment Performance Standards

**How these formulas connect: from cash flows to a composite return.** Day weights feed Modified Dietz, sub-period returns link into a time-weighted return for each portfolio, and the portfolios combine into the composite, whose dispersion shows how alike they were.

![From cash flows to a composite return](diagrams/flow-gips.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Time-weighted return | $r_{TWR} = (1+r_1)(1+r_2)\cdots(1+r_n) - 1$<br><span class="why">Measures the manager's performance by linking sub-period returns between external cash flows, which removes the effect of the size and timing of flows that the manager does not control.</span> | 7.8 |
| Modified Dietz | $\dfrac{V_1 - V_0 - CF}{V_0 + \sum_i CF_i\,w_i}$<br><span class="why">Approximates the period return without daily valuations as the gain net of cash flows divided by beginning value plus day-weighted cash flows, on the assumption that each flow earns the return for the part of the period it was invested.</span> | 7.8 |
| Cash-flow weight | $w_i = \dfrac{CD - D_i}{CD}$<br><span class="why">Gives each cash flow the fraction of the period it was in the portfolio, as calendar days minus the day of the flow over calendar days, so that later flows count for less.</span> | 7.8 |
| Modified IRR | $V_1 = \sum_i CF_i\,(1+r)^{w_i} + V_0\,(1+r)$<br><span class="why">Finds the single rate that grows the beginning value and each weighted cash flow to the ending value, a money-weighted return that reflects the timing of flows the manager does control.</span> | 7.8 |
| Composite return, method 1 | Portfolio returns weighted by beginning values<br><span class="why">Calculates a composite's return by weighting each portfolio's return by its beginning value, on the basis that larger portfolios represent more of the strategy's assets.</span> | 7.8 |
| Composite return, method 2 | Weighted by beginning values + weighted cash flows<br><span class="why">Calculates the composite return by weighting each portfolio by its beginning value plus weighted cash flows, so that money added during the period is counted for the time it was invested.</span> | 7.8 |
| Composite return, method 3 | Aggregate method: Modified Dietz on the whole composite<br><span class="why">Calculates the composite return by treating all its portfolios as one and applying Modified Dietz to the total, on the basis that the composite is the strategy seen as a single account.</span> | 7.8 |
| Dispersion, equal-weighted | $\sqrt{\tfrac1n\sum(r_i - \bar r)^2}$<br><span class="why">Measures how differently portfolios in a composite performed as the standard deviation of their returns around the equal-weighted mean, so that a prospect can see how consistently the strategy was applied.</span> | 7.8 |
| Dispersion, asset-weighted | $\sqrt{\sum w_i (r_i - \bar r_{aw})^2}$<br><span class="why">Measures the same spread with each portfolio weighted by its assets around the asset-weighted mean, on the basis that large portfolios matter more to the composite result.</span> | 7.8 |

# Book 4 — Derivatives and Risk Management

## Chapter 1 · Options Strategies

**How these formulas connect: parity ties the option formulas together.** Put-call parity is the root: replace the stock with a forward and it becomes put-call-forward parity, and its left side is the protective put. Every strategy is then read through profit at expiry.

![Parity ties the option formulas together](diagrams/flow-options.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Put-call parity | $S_0 + p_0 = c_0 + \dfrac{X}{(1+r)^T}$<br><span class="why">Links the prices of a European call, a put, the stock and a bond by stating that stock plus put equals call plus the present value of the strike, because both packages have the same payoff at expiry and arbitrage forces equal prices.</span> | 6.1 |
| Put-call-forward parity | $\dfrac{F_0}{(1+r)^T} + p_0 = c_0 + \dfrac{X}{(1+r)^T}$<br><span class="why">Restates parity with the stock replaced by the present value of its forward price, on the basis that a forward is a costless way to hold the stock at expiry.</span> | 6.1 |
| Synthetic long forward | $c_0 - p_0 = \dfrac{F_0 - X}{(1+r)^T}$<br><span class="why">Shows that a long call plus a short put at the same strike costs the present value of the forward price minus the strike, because together the two options always buy the asset at the strike.</span> | 6.1 |
| Option premium | Intrinsic value + time value<br><span class="why">Splits an option's price into intrinsic value and time value, on the basis that the option is worth what it would pay if exercised now plus the value of what may still happen before expiry.</span> | 6.1 |
| Profit at expiry | Value at expiry − initial cost<br><span class="why">Measures the result of any option position as its value at expiry minus what it cost to set up, which separates the payoff from the premium paid or received.</span> | 6.2 |
| Annualised volatility | $\sigma_{\text{annual}} = \sigma_{\text{monthly}}\sqrt{\tfrac{252}{21}}$<br><span class="why">Converts volatility measured over one horizon into an annual figure by multiplying by the square root of the number of periods in a year, on the assumption that returns are independent so that variance grows with time.</span> | 6.3 |

| Strategy | Max gain | Max loss | Breakeven | When to use it, and why |
| --- | --- | --- | --- | -------- |
| Covered call | $X - S_0 + c$ | $S_0 - c$ | $S_0 - c$ | <span class="why">Owns the stock and sells a call to earn premium, which caps the gain at the strike and lowers the breakeven by the premium, on the view that the stock will not rise much.</span> |
| Protective put | Unlimited | $S_0 - X + p$ | $S_0 + p$ | <span class="why">Owns the stock and buys a put as insurance, which limits the loss to the fall to the strike plus the premium and raises the breakeven by the premium, on the wish to keep the upside.</span> |
| Collar | $X_H - S_0 - p + c$ | $S_0 - X_L + p - c$ | $S_0 + p - c$ | <span class="why">Owns the stock, buys a put and pays for it by selling a call, which locks the result between the two strikes at little or no cost, on the wish to protect a gain cheaply.</span> |
| Bull call spread | $X_H - X_L - (c_L - c_H)$ | $c_L - c_H$ | $X_L + (c_L - c_H)$ | <span class="why">Buys a low-strike call and sells a high-strike call, which pays a net premium for a gain capped at the difference between the strikes, on a moderately bullish view.</span> |
| Bull put spread | $p_H - p_L$ | $X_H - X_L - (p_H - p_L)$ | $X_H - (p_H - p_L)$ | <span class="why">Sells a high-strike put and buys a low-strike put, which receives a net premium that is kept if the price stays above the high strike, on a moderately bullish view.</span> |
| Bear put spread | $X_H - X_L - (p_H - p_L)$ | $p_H - p_L$ | $X_H - (p_H - p_L)$ | <span class="why">Buys a high-strike put and sells a low-strike put, which pays a net premium for a gain capped at the difference between the strikes, on a moderately bearish view.</span> |
| Bear call spread | $c_L - c_H$ | $X_H - X_L - (c_L - c_H)$ | $X_L + (c_L - c_H)$ | <span class="why">Sells a low-strike call and buys a high-strike call, which receives a net premium that is kept if the price stays below the low strike, on a moderately bearish view.</span> |
| Long straddle | Unlimited | $c + p$ | $X \pm (c + p)$ | <span class="why">Buys a call and a put at the same strike, which profits when the price moves more than the two premiums in either direction, on the view that volatility will be higher than the market expects.</span> |

| Position | Delta | Gamma | Vega | Theta | When to use it, and why |
| --- | --- | --- | --- | --- | -------- |
| Covered call | $1 - \Delta_c$ | − | − | + | <span class="why">Shows the position's sensitivities as the stock's delta of 1 less the call's delta with negative gamma and vega and positive theta, because selling an option gives up convexity in exchange for time decay.</span> |
| Protective put | $1 + \Delta_p$ | + | + | − | <span class="why">Shows the position's sensitivities as the stock's delta of 1 plus the put's negative delta with positive gamma and vega and negative theta, because buying an option adds convexity and costs time decay.</span> |

Notes sections 6.2 and 6.3 cover these two tables.

## Chapter 2 · Swaps, Forwards, and Futures Strategies

**How these formulas connect: sizing a hedge: the same recipe for beta, duration and currency.** Every hedge is a gap divided by the exposure of one contract: a beta gap for equities, a BPV gap for interest rates, and for currency the exposure times a hedge ratio. The chart covers Chapters 2 and 3.

![Sizing a hedge: the same recipe for beta, duration and currency](diagrams/flow-hedge.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Swap notional for a duration target | $N_S = \dfrac{MDUR_T - MDUR_P}{MDUR_S}\times MV_P$<br><span class="why">Finds the swap notional that moves a portfolio to its target duration as the duration change needed times portfolio value divided by the swap's duration, on the basis that the swap must supply exactly the missing money duration.</span> | 4.6 |
| Money-market BPV | $\text{Face}\times\dfrac{\text{days}}{360}\times 0.0001$<br><span class="why">Gives the value of one basis point on a money-market instrument as face value times days over 360 times 0.0001, the simple-interest sensitivity used for short-rate futures.</span> | 4.6 |
| Eurodollar futures price | 100 − annualised yield<br><span class="why">Quotes a short-rate futures contract as 100 minus the annualised yield, so that the price rises when the rate falls, as a bond's does.</span> | 6.5 |
| Principal invoice amount | $\dfrac{\text{Futures settlement price}}{100}\times CF\times\text{Contract size}$<br><span class="why">Calculates what the buyer of a bond future pays on delivery as the settlement price over 100 times the conversion factor times the contract size, because the factor adjusts for which bond is delivered.</span> | 4.6 |
| Delivery gain or loss | Principal invoice amount − bond purchase value<br><span class="why">Measures the short's result from delivering a bond as the invoice amount received minus what the bond costs to buy, which is how the cheapest-to-deliver bond is identified.</span> | 4.6 |
| BPV hedge ratio | $\dfrac{BPV_T - BPV_P}{BPV_{CTD}}\times CF$<br><span class="why">Finds the number of bond futures needed to reach a target BPV as the BPV gap divided by the cheapest-to-deliver bond's BPV times its conversion factor, because the futures contract moves with that bond.</span> | 4.6 |
| Futures BPV | $BPV_F = \dfrac{BPV_{CTD}}{CF}$<br><span class="why">Approximates the BPV of one futures contract as the BPV of the cheapest-to-deliver bond divided by its conversion factor, on the basis that the futures price tracks that bond's price divided by the factor.</span> | 4.6 |
| Currency futures needed | $\dfrac{\text{Required currency hedge}}{\text{Contract size}}$<br><span class="why">Finds the number of currency futures for a hedge as the amount to be hedged divided by the contract size, since each contract covers a fixed amount of foreign currency.</span> | 6.7 |
| Equity futures needed | $N_f = \left(\dfrac{\beta_T - \beta_S}{\beta_{f}}\right)\times\dfrac{S}{F}$<br><span class="why">Finds the number of equity futures that moves a portfolio from its current beta to a target beta as the beta gap over the futures beta times portfolio value over the futures contract value, on the basis that the contracts must supply the missing market exposure.</span> | 6.4 |
| Effective beta | $\dfrac{\%\Delta\text{Portfolio value}}{\%\Delta\text{Index value}}$<br><span class="why">Checks a hedge after the fact as the portfolio's percentage change divided by the index's percentage change, which shows the beta that was actually achieved.</span> | 6.4 |
| Variance swap settlement | $\text{Variance notional}\times(\sigma^2 - X^2)$, with variance notional $= \dfrac{\text{Vega notional}}{2X}$<br><span class="why">Pays the difference between realised variance and the strike squared times the variance notional, where variance notional is vega notional over twice the strike, so that the payoff is linear in variance and convex in volatility.</span> | 6.6 |
| Variance swap value at time $t$ | $\dfrac{\text{Variance notional}\times(\sigma_t^2 - X^2)}{1 + r\times\frac{T-t}{T}}$<br><span class="why">Values a running variance swap as the variance notional times the gap between expected variance to expiry and the strike squared, discounted for the time remaining, on the basis that only the expected final payoff has value.</span> | 6.6 |
| Blended variance | $\sigma^2_t = \tfrac{t}{T}\,\sigma^2_{\text{realised}} + \tfrac{T-t}{T}\,\sigma^2_{\text{implied}}$<br><span class="why">Estimates the variance expected over the whole life of the swap as the time-weighted average of the variance realised so far and the implied variance for the time left, because variance adds across time.</span> | 6.6 |
| Probability of a fed funds change | $\dfrac{\text{Implied rate} - \text{Current rate}}{\text{Size of target change}}$<br><span class="why">Infers the market's probability of a rate move as the gap between the futures-implied rate and the current rate divided by the size of the expected move, on the basis that the implied rate is a probability-weighted average of the two outcomes.</span> | 6.5 |
| Fed funds futures price | 100 − implied fed funds rate<br><span class="why">Quotes the contract as 100 minus the implied average fed funds rate for the month, so that the market's expected policy rate can be read from the price.</span> | 6.5 |

## Chapter 3 · Currency Management: An Introduction

| Formula | Expression | Notes |
| --- | -------- | - |
| Domestic-currency return | $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$<br><span class="why">Converts the return on a foreign asset into the investor's currency as (1 + R_FC)(1 + R_FX) − 1, because the investor earns the asset return and then the currency return on the proceeds.</span> | 6.7 |
| Domestic-currency variance | $\sigma^2_{DC} = \sigma^2_{FC} + \sigma^2_{FX} + 2\rho\,\sigma_{FC}\,\sigma_{FX}$<br><span class="why">Measures the risk of a foreign asset to a domestic investor by adding the variances of the asset and currency returns and twice their covariance, which is the variance of a sum of two return sources.</span> | 6.7 |
| Risk-free foreign asset | $\sigma_{DC} = \sigma_{FX}(1 + R_{FC})$<br><span class="why">Shows that a risk-free foreign asset has a domestic-currency volatility of currency volatility times (1 + R_FC), because its only source of risk is the exchange rate.</span> | 6.7 |
| Minimum-variance hedge ratio | $\dfrac{\operatorname{Cov}(R_{FX}, R_{DC})}{\operatorname{Var}(R_{FX})} = \rho\,\dfrac{\sigma_{DC}}{\sigma_{FX}}$<br><span class="why">Finds the hedge size that minimises the volatility of domestic-currency returns as the covariance of currency and domestic-currency returns over the variance of currency returns, which is the slope of a regression of one on the other.</span> | 6.7 |
| Hedge notional | Foreign-currency value × hedge ratio<br><span class="why">Sizes the currency hedge as the foreign-currency value of the position times the hedge ratio, so that only the chosen share of the exposure is sold forward.</span> | 6.7 |
| Roll yield, hedging choices | Decision rules, no formula<br><span class="why">Decides whether a hedge earns or costs carry by comparing the forward with spot, on the basis that a hedger who sells the foreign currency forward gains when it trades at a forward premium and loses at a discount.</span> | 6.7, 6.8 |

<div class="pagebreak"></div>

# Book 5 — Ethical and Professional Standards

No formulas. The chapters are the Code and Standards, guidance for Standards I–VII, the
application chapter and the Asset Manager Code. Use the ethics drill in the Study Pack.

# Book 6 — Portfolio Management Pathway

## Chapter 1 · Index-Based Equity Strategies

| Formula | Expression | Notes |
| --- | -------- | - |
| Sector contribution to return | Sector weight × sector return, for the portfolio and for the benchmark<br><span class="why">Shows where an index fund's return and its tracking difference come from as sector weight times sector return, calculated for the portfolio and for the benchmark, because total return is the weighted sum of its parts.</span> | 5.3 |
| Replication methods | Decision table, no formula<br><span class="why">Chooses between full replication, stratified sampling and optimisation by weighing tracking error against trading cost, on the basis that holding every constituent is only worth it when the constituents are liquid.</span> | 5.3 |

## Chapter 2 · Active Equity Investing: Strategies

| Formula | Expression | Notes |
| --- | -------- | - |
| PEG ratio | $\dfrac{P/E}{g\,(\%)}$<br><span class="why">Compares valuation with growth by dividing the P/E by the expected earnings growth rate in percent, on the idea that a high multiple is justified only by high growth.</span> | 5.4 |
| Information coefficient | Pearson: correlation of factor scores with next-period returns. Spearman: the same on ranks<br><span class="why">Measures how well a factor predicts returns as the correlation between factor scores and the returns that follow, using ranks in the Spearman version so that outliers do not dominate.</span> | 5.4 |
| Returns-based style analysis | $r_t = \alpha + \sum_s \beta^s R^s_t + \varepsilon_t$, with $\sum\beta^s = 1$<br><span class="why">Identifies a manager's style by regressing fund returns on style index returns with weights that sum to one, on the basis that the mix of indexes that best explains the returns reveals the effective exposures.</span> | 5.4 |

## Chapter 3 · Active Equity Investing: Portfolio Construction

**How these formulas connect: from active bets to expected active return.** Active weights create active return and active risk; their ratio is the information ratio, and the fundamental law explains that ratio by skill, breadth and the freedom to implement.

![From active bets to expected active return](diagrams/flow-equity.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Active return, by holdings | $R_A = \sum_i \Delta W_i R_i$<br><span class="why">Calculates active return as the sum of each security's active weight times its return, because only positions that differ from the benchmark can add or subtract value.</span> | 5.5 |
| Active return, by factors | $R_A = \sum_k(\beta_{pk} - \beta_{bk})F_k + (\alpha + \varepsilon)$<br><span class="why">Explains active return as active factor exposures times factor returns plus alpha and luck, on the basis that some of a manager's result is rewarded factor tilts and the rest is skill or noise.</span> | 5.5 |
| Turnover | $\dfrac{\min(\text{purchases},\ \text{sales})}{\text{average net assets}}$<br><span class="why">Measures how actively a portfolio is traded as the lesser of purchases and sales divided by average net assets, where the lesser figure excludes trading caused only by cash flows.</span> | 5.7 |
| Fundamental law | $E(R_A) = IC \times \sqrt{BR} \times \sigma_{R_A} \times TC$<br><span class="why">Estimates expected active return as the information coefficient times the square root of breadth times active risk times the transfer coefficient, on the principle that value added grows with skill, the number of independent bets and the freedom to implement them.</span> | 5.6 |
| Active share | $\tfrac12\sum_i \lvert w_{P,i} - w_{B,i}\rvert$<br><span class="why">Measures how different a portfolio's holdings are from the benchmark as half the sum of absolute weight differences, where 0 is the index and 1 means no overlap.</span> | 5.5 |
| Active risk | $\sigma_{R_A} = \sqrt{\dfrac{\sum_t R_{A,t}^2}{T-1}}$<br><span class="why">Measures the volatility of active returns as their standard deviation over time, on the basis that it shows how far results can stray from the benchmark.</span> | 5.5 |
| Active variance | $\sigma^2_{R_A} = \sigma^2\!\left(\sum_k(\beta_{pk}-\beta_{bk})F_k\right) + \sigma^2_\varepsilon$<br><span class="why">Splits active variance into the part from active factor exposures and the part from security-specific risk, so that the source of the tracking error can be identified.</span> | 5.5 |
| Portfolio variance | $V_p = \sum_i\sum_j x_i x_j C_{ij}$<br><span class="why">Calculates total portfolio variance as the double sum of weights times covariances, which is the standard result for the variance of a weighted sum.</span> | 5.5 |
| Contribution to variance | $CV_i = x_i\,C_{ip}$<br><span class="why">Measures one asset's share of portfolio variance as its weight times its covariance with the portfolio, on the property that these contributions add up to total variance.</span> | 5.5 |
| Active variance, by holdings | $AV_p = \sum_i\sum_j (x_i - b_i)(x_j - b_j)RC_{ij}$<br><span class="why">Calculates active variance as the double sum of active weights times the covariances of active returns, which applies the portfolio variance formula to the bets against the benchmark.</span> | 5.5 |
| Contribution to active variance | $CAV_i = (x_i - b_i)\,RC_{ip}$<br><span class="why">Measures one position's share of active variance as its active weight times its covariance with the portfolio's active return, so that the bets that drive tracking error can be ranked.</span> | 5.5 |
| Leveraged geometric return | $R_g = kR_a - (k-1)R_d - \tfrac12(k\sigma)^2$<br><span class="why">Estimates the compound return of a leveraged portfolio as leverage times the arithmetic return minus the cost of borrowing minus half the leveraged variance, on the fact that volatility drags compound growth by half the variance.</span> | 5.7 |
| Gross exposure | Long + \|short\|<br><span class="why">Measures the total size of a long-short portfolio as longs plus the absolute value of shorts, which shows how much capital is at work and how much leverage is used.</span> | 5.7 |
| Net exposure | Long − \|short\|<br><span class="why">Measures the directional bet of a long-short portfolio as longs minus the absolute value of shorts, which shows how much market risk is left.</span> | 5.7 |

## Chapter 4 · Liability-Driven and Index-Based Strategies

**How these formulas connect: from duration to the number of contracts.** Each duration measure is the previous one rescaled until it is money per basis point; the gap between the BPV of assets and of liabilities, divided by one contract's BPV, is the number of contracts.

![From duration to the number of contracts](diagrams/flow-duration.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Macaulay duration | $\sum w_t\,t$, where $w_t$ = cash flow's share of present value<br><span class="why">Measures a bond's average life as the time to each cash flow weighted by that cash flow's share of present value, which is also the horizon at which price risk and reinvestment risk offset.</span> | 4.2 |
| Dispersion | $\sum w_t\,(t - \text{MacDur})^2$<br><span class="why">Measures how spread out the cash flows are around the Macaulay duration as the weighted variance of the times to receipt, on the basis that a wider spread exposes an immunised portfolio to changes in the shape of the curve.</span> | 4.2 |
| Convexity | $\dfrac{\sum w_t\,t(t+1)}{(1+\text{CF yield})^2} = \dfrac{\text{MacDur}^2 + \text{MacDur} + \text{Dispersion}}{(1+\text{CF yield})^2}$<br><span class="why">Measures the curvature of the price-yield relationship from the time-weighted cash flows, and equals (MacDur² + MacDur + Dispersion) over (1 + cash flow yield) squared, which ties convexity to duration and dispersion.</span> | 4.2 |
| Modified duration | $\dfrac{\text{MacDur}}{1 + \text{CF yield}}$<br><span class="why">Estimates the percentage price change for a 1% change in the cash flow yield by dividing Macaulay duration by one plus that yield, which comes from differentiating price with respect to yield.</span> | 4.2 |
| Money duration | $MV \times \text{ModDur}$<br><span class="why">Converts duration into currency as market value times modified duration, so that assets and liabilities of different size can be compared.</span> | 4.2 |
| BPV | $MV \times \text{ModDur} \times 0.0001$<br><span class="why">Gives the money gained or lost for a one basis point change in yield as market value times modified duration times 0.0001, the common unit in which assets, liabilities and hedges are matched.</span> | 4.2 |
| Immunization conditions | Three conditions, no formula<br><span class="why">Protects a liability from rate changes by requiring that asset value at least equals the liability, that durations match and that asset convexity is slightly higher, on the basis that price and reinvestment effects then offset for parallel shifts.</span> | 4.5 |
| Contingent immunization cushion | $PV(\text{assets}) - PV(\text{required})$<br><span class="why">Measures how much room a manager has for active management as the present value of assets minus the amount needed to immunise, on the rule that the portfolio is immunised once the cushion is gone.</span> | 4.5 |
| Futures to close the gap | $N_f = \dfrac{BPV_{\text{liability}} - BPV_{\text{asset}}}{BPV_{\text{futures}}}$<br><span class="why">Finds the number of futures needed to match assets to liabilities as the liability BPV minus the asset BPV divided by the BPV of one futures contract, so that the contracts supply the missing rate sensitivity.</span> | 4.6 |
| Futures BPV | $\dfrac{BPV_{CTD}}{CF_{CTD}}$<br><span class="why">Approximates one contract's BPV as the cheapest-to-deliver bond's BPV divided by its conversion factor, because the futures price follows that bond.</span> | 4.6 |
| Duration gap | Asset BPV − liability BPV<br><span class="why">Measures the mismatch between assets and liabilities as asset BPV minus liability BPV, where a negative gap means the plan loses when rates fall.</span> | 4.6 |
| Swap notional to close the gap | $\dfrac{BPV_{\text{liability}} - BPV_{\text{asset}}}{BPV_{\text{swap}}/100}$<br><span class="why">Finds the receive-fixed swap notional needed as the BPV gap divided by the swap's BPV per 100 of notional, on the same logic as futures with a different instrument.</span> | 4.6 |
| Hedge balance | Asset BPV × Δyield + hedge BPV × Δyield = liability BPV × Δyield<br><span class="why">Tests any hedge by requiring that the change in asset value plus the change in hedge value equals the change in liability value for the same yield move, which also shows the hedge ratio when yields on the three do not move together.</span> | 4.6 |

## Chapter 5 · Yield Curve Strategies

| Formula | Expression | Notes |
| --- | -------- | - |
| Slope | $y_{\text{long}} - y_{\text{short}}$<br><span class="why">Measures the steepness of the yield curve as the long yield minus the short yield, the quantity a steepener or flattener trade bets on.</span> | 4.7 |
| Butterfly spread | $-y_{\text{short}} + 2y_{\text{medium}} - y_{\text{long}}$<br><span class="why">Measures the curvature of the yield curve as twice the medium yield minus the short and long yields, the quantity a butterfly trade bets on.</span> | 4.7 |
| Price change, % | $\%\Delta PV \approx -\text{ModDur}\,\Delta y + \tfrac12\,\text{Convexity}\,(\Delta y)^2$<br><span class="why">Estimates a bond's percentage price change as minus modified duration times the yield change plus half of convexity times the yield change squared, a second-order Taylor approximation.</span> | 4.7 |
| Price change, money | $\Delta PV = PV_0 \times \%\Delta PV$<br><span class="why">Converts the percentage price change into money by multiplying by the initial value, so that positions of different size can be compared.</span> | 4.7 |
| Repo carry | Coupon income ± rolldown − financing cost<br><span class="why">Measures the net income from a bond financed in the repo market as coupon income plus or minus rolldown minus the financing cost, on the basis that carry is what is earned if nothing changes.</span> | 4.7 |
| Long futures return | %Δ futures price − margin cost<br><span class="why">Measures the return on a long futures position as the percentage change in the futures price minus the cost of margin, because futures need little cash but that cash has a cost.</span> | 4.7 |
| Receive-fixed swap return | (Swap rate − MRR) + %Δ swap mark-to-market<br><span class="why">Measures the return on a receive-fixed swap as the swap rate minus the floating rate plus the change in the swap's market value, since the receiver earns carry and gains when rates fall.</span> | 4.7 |
| Key rate duration | $KRD_k = -\dfrac{1}{PV}\dfrac{\Delta PV}{\Delta r_k}$<br><span class="why">Measures sensitivity to a change in one point of the curve as the percentage price change for a move in that key rate alone, on the basis that the key rate durations add up to effective duration and reveal exposure to the curve's shape.</span> | 4.7 |
| Bullet vs barbell, curve views | Decision table, no formula<br><span class="why">Chooses the portfolio structure for a curve view by comparing convexity: a barbell gains from flattening and volatility, a bullet from steepening and calm rates, on the basis that both can have the same duration but different convexity.</span> | 4.7 |

## Chapter 6 · Fixed-Income Active Management: Credit Strategies

**How these formulas connect: from default risk to credit return.** The spread repays the expected default loss; multiplied by spread duration it becomes DTS; changes in spread become price changes and, with carry and default loss, the excess spread return.

![From default risk to credit return](diagrams/flow-credit.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Spread and default | $\text{Spread} \approx POD\times LGD$<br><span class="why">Approximates the credit spread an investor needs as the probability of default times the loss given default, on the basis that the spread must at least repay the expected loss.</span> | 4.8 |
| Yield spread | Credit YTM − benchmark YTM<br><span class="why">Measures credit compensation as the bond's yield minus the yield of a government benchmark bond, the simplest measure, which ignores differences in maturity and curve shape.</span> | 4.8 |
| G-spread | Credit YTM − interpolated government YTM<br><span class="why">Measures credit compensation as the bond's yield minus an interpolated government yield of the same maturity, which removes the maturity mismatch of the simple yield spread.</span> | 4.8 |
| I-spread | Credit YTM − swap rate<br><span class="why">Measures credit compensation as the bond's yield minus the swap rate of the same maturity, on the basis that swaps are a common funding and hedging benchmark.</span> | 4.8 |
| Asset swap spread | Bond coupon − swap rate<br><span class="why">Measures the spread over the floating rate that an investor earns by swapping the bond's fixed coupon, calculated as the coupon minus the swap rate.</span> | 4.8 |
| Portfolio OAS | $\sum \dfrac{MV_i}{MV}\times OAS_i$<br><span class="why">Calculates a portfolio's option-adjusted spread as the market-value-weighted average of its bonds' OAS, on the basis that OAS removes the value of embedded options and so can be averaged.</span> | 4.8 |
| Floating-rate note price | Discount coupons of $\dfrac{(MRR + QM)\times FV}{m}$ at $\dfrac{MRR + DM}{m}$ per period<br><span class="why">Prices a floater by discounting coupons set at the reference rate plus the quoted margin at the reference rate plus the discount margin, so that the note trades at par only when the two margins are equal.</span> | 4.8 |
| FRN effective rate duration | $\dfrac{PV_- - PV_+}{2\,\Delta MRR\,PV_0}$<br><span class="why">Measures a floater's sensitivity to the reference rate by repricing it for the rate shifted down and up, which is small because the coupon resets with the rate.</span> | 4.8 |
| FRN effective spread duration | $\dfrac{PV_- - PV_+}{2\,\Delta DM\,PV_0}$<br><span class="why">Measures a floater's sensitivity to its discount margin by repricing it for the margin shifted down and up, which is large because the quoted margin is fixed for the life of the note.</span> | 4.8 |
| Duration times spread | $DTS = \text{Spread duration}\times\text{Spread}$<br><span class="why">Measures credit risk as spread duration times the spread, on the evidence that spreads move in proportion to their level rather than by the same number of basis points.</span> | 4.8 |
| Portfolio DTS | $\sum \dfrac{MV_i}{MV}\times DTS_i$<br><span class="why">Calculates the portfolio's credit risk as the market-value-weighted average of its bonds' DTS, so that it can be compared with the benchmark's.</span> | 4.8 |
| Price change from DTS | $-DTS\times\%\Delta\text{Spread}$<br><span class="why">Estimates the price change for a proportional move in spreads as minus DTS times the percentage change in spread, which follows from treating spread moves as relative.</span> | 4.8 |
| Price change from spreads | $-\text{EffSpreadDur}\,\Delta s + \tfrac12\,\text{EffSpreadCon}\,(\Delta s)^2$<br><span class="why">Estimates the price effect of a spread change as minus effective spread duration times the spread change plus half of spread convexity times the change squared, the same approximation used for yields.</span> | 4.8 |
| Effective spread duration | $\dfrac{PV_- - PV_+}{2\,\Delta s\,PV_0}$<br><span class="why">Measures spread sensitivity by repricing the bond for the spread shifted down and up and dividing the price difference by twice the shift times the initial price.</span> | 4.8 |
| Effective spread convexity | $\dfrac{PV_- + PV_+ - 2PV_0}{(\Delta s)^2\,PV_0}$<br><span class="why">Measures how spread duration changes by using the same repricing as (PV− + PV+ − 2PV0) over the shift squared times PV0, a numerical second derivative.</span> | 4.8 |
| Excess spread return | $(s_0 \times t) - (\text{EffSpreadDur}\times\Delta s) - (t \times POD \times LGD)$<br><span class="why">Estimates the return of a credit bond over a matched government bond as spread earned over the holding period minus spread duration times the spread change minus expected default loss, on the basis that these are the three ways spread turns into return.</span> | 4.8 |
| Bond value at risk | $MV\times\text{ModDur}\times\Delta YTM$, with $\Delta YTM = \sigma_{\text{daily}}\sqrt{\text{days}}\times z$<br><span class="why">Estimates the loss that a bond position should not exceed at a given confidence as market value times modified duration times an adverse yield move of daily volatility times the square root of days times the z-score.</span> | 4.8 |
| CDS upfront premium | (CDS spread − fixed coupon) × EffSpreadDur, paid by the protection buyer<br><span class="why">Calculates the payment made when a credit default swap is opened as the gap between the market spread and the fixed coupon times the swap's spread duration, because the standard coupon rarely equals the fair spread.</span> | 4.8 |
| CDS price | 1 − upfront premium, per 1 of notional<br><span class="why">Quotes a credit default swap like a bond as one minus the upfront premium per unit of notional, so that a higher spread means a lower price.</span> | 4.8 |
| CDS gain from a spread move | Δspread × EffSpreadDur × notional, to the protection buyer when spreads widen<br><span class="why">Estimates the profit on a credit default swap as the change in spread times its spread duration times the notional, which goes to the protection buyer when spreads widen.</span> | 4.8 |

## Chapter 7 · Trade Strategy and Execution

**How these formulas connect: where implementation shortfall comes from.** Three prices mark the life of an order and each gap between them is a cost; the costs add up to implementation shortfall, and arrival cost restates the trading part in basis points.

![Where implementation shortfall comes from](diagrams/flow-trading.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Implementation shortfall | Paper return − actual return<br><span class="why">Measures the full cost of implementing an investment decision as the return of a paper portfolio traded at the decision price minus the actual return, on the basis that every gap between idea and result is a cost.</span> | 5.8 |
| Paper return | $(P_n - P_d)\,S$<br><span class="why">Gives the gain the decision would have made with no costs as the full order size times the move from the decision price to the final price.</span> | 5.8 |
| Actual return | $\left(\sum s_j\right)P_n - \sum s_j p_j - \text{Fees}$<br><span class="why">Gives the gain that was achieved as the value of the shares filled at the final price minus what was paid for them minus fees.</span> | 5.8 |
| Delay cost | $\left(\sum s_j\right)(P_0 - P_d)$<br><span class="why">Measures the cost of the price moving between the decision and the order reaching the market as shares filled times the arrival price minus the decision price.</span> | 5.8 |
| Trading cost | $\sum s_j p_j - \left(\sum s_j\right)P_0$<br><span class="why">Measures the cost of executing in the market as what was paid for the shares filled minus their value at the arrival price, which captures market impact and spread.</span> | 5.8 |
| Execution cost | Delay cost + trading cost $= \sum s_j p_j - \left(\sum s_j\right)P_d$<br><span class="why">Adds delay and trading cost to give what was paid for the shares filled minus their value at the decision price, the cost on the part of the order that was done.</span> | 5.8 |
| Opportunity cost | $\left(S - \sum s_j\right)(P_n - P_d)$<br><span class="why">Measures the cost of the unfilled part of the order as the shares not traded times the move from the decision price to the final price, on the basis that a missed gain is a real cost.</span> | 5.8 |
| Arrival cost, bp | $\text{Side}\times\dfrac{\bar P - P_0}{P_0}\times 10^4$<br><span class="why">Expresses execution quality in basis points as the side of the trade times the gap between the average execution price and the arrival price, relative to the arrival price.</span> | 5.9 |
| VWAP, TWAP or close cost, bp | The same, with the benchmark price in place of $P_0$<br><span class="why">Measures the same cost against another benchmark price, on the basis that the right benchmark depends on what the trader was asked to achieve.</span> | 5.9 |
| Added value | Arrival cost − estimated pre-trade cost<br><span class="why">Compares the realised arrival cost with the cost estimated before the trade, on the basis that a good execution is one that beats what the pre-trade model expected.</span> | 5.9 |
| Market-adjusted cost | Arrival cost − β × index cost<br><span class="why">Removes the effect of the general market move from the arrival cost by subtracting beta times the index cost, so that the trader is judged only on what could be controlled.</span> | 5.9 |
| Index cost, bp | $\text{Side}\times\dfrac{\text{Index VWAP} - \text{Index arrival price}}{\text{Index arrival price}}\times 10^4$<br><span class="why">Measures the market's own move over the trading horizon as the side times the gap between the index VWAP and the index arrival price, relative to the index arrival price.</span> | 5.9 |

## Chapter 8 · Case Study in Portfolio Management: Institutional (Endowment)

| Formula | Expression | Notes |
| --- | -------- | - |
| Total levered cost | Unlevered cost + extra cost of leverage<br><span class="why">Gives the cost of holding an exposure with leverage as the unlevered cost plus the extra cost of leverage, so that ETFs, futures and swaps can be compared on the same basis.</span> | 6.4 |
| Extra cost of leverage, ETF | $\left(1 - \dfrac{1}{\text{leverage factor}}\right)\times$ borrowing cost<br><span class="why">Estimates the extra cost of a levered ETF position as the borrowed share of the exposure, one minus one over the leverage factor, times the borrowing cost.</span> | 6.4 |
| Extra cost of leverage, futures or swaps | $\left(1 - \dfrac{1}{\text{leverage factor}}\right)\times$ opportunity cost<br><span class="why">Estimates the extra cost of leverage through futures or swaps as the same borrowed share times the opportunity cost of cash, because the financing rate is built into the derivative's price.</span> | 6.4 |
