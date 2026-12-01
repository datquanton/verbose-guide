What each letter in a formula stands for. Same order and keys as formulas.md.
A line is `Formula name :: $symbol$ = meaning; $symbol$ = meaning`. A lone `-` means the
expression is already in words. `@Strategy` and `@Position` are notes printed under those tables.
Never use the pipe character here.

## b1c1
Equity market value :: $V^e_t$ = value of the whole equity market at time $t$; $GDP_t$ = nominal GDP; $S^k_t$ = share of profits in GDP; $PE_t$ = price-to-earnings ratio of the market
Equity return :: $R_e$ = long-run equity return; $\%\Delta$ = percentage change in; $S^k$ = share of profits in GDP; $PE$ = price-to-earnings ratio
Taylor rule :: $i^{*}$ = target nominal policy rate; $r_{\text{neutral}}$ = neutral real policy rate; $\pi_e$ = expected inflation; $\pi_{\text{target}}$ = the central bank's inflation target; $\hat{Y}_e$ = expected GDP growth; $\hat{Y}_{\text{trend}}$ = trend GDP growth
Macro identity :: $X$ = exports; $M$ = imports; $S$ = private saving; $I$ = investment; $T$ = taxes; $G$ = government spending

## b1c2
Grinold-Kroner :: $E(R)$ = expected equity return; $D/P$ = dividend yield; $\Delta S$ = percentage change in shares outstanding (negative when companies buy back shares); $i$ = expected inflation; $g$ = real earnings growth; $\Delta(P/E)$ = percentage change in the P/E
Singer-Terhaar, integrated :: $RP_i$ = risk premium of asset $i$; $\rho_{i,M}$ = correlation of asset $i$ with the global market portfolio; $\sigma_i$ = volatility of asset $i$; $RP_M/\sigma_M$ = Sharpe ratio of the global market portfolio
Singer-Terhaar, segmented :: $RP_i$ = risk premium of asset $i$; $\sigma_i$ = volatility of asset $i$; Sharpe = Sharpe ratio of the asset's own, isolated market
Singer-Terhaar, blend :: $\varphi$ = degree of integration with global markets, from 0 to 1; $RP_i^{\text{int}}$ = premium from the integrated formula; $RP_i^{\text{seg}}$ = premium from the segmented formula
Expected return :: $E(R_i)$ = expected return of asset $i$; $R_f$ = risk-free rate; $RP_i$ = risk premium of asset $i$
Break-even inflation :: $y_{\text{nominal}}$ = yield of a nominal government bond; $y_{\text{real}}$ = yield of an inflation-linked bond of the same maturity
Real estate return :: Cap rate = net operating income ÷ property value; NOI = net operating income
Smoothed return :: $R_t$ = reported (smoothed) return in period $t$; $r_t$ = true return in period $t$; $\lambda$ = weight on last period's reported return, from 0 to 1
True variance :: $\operatorname{var}(r)$ = variance of true returns; $\operatorname{var}(R)$ = variance of reported returns; $\lambda$ = smoothing weight
Forward exchange rate :: $F_{P/B}$ = forward rate in price currency per unit of base currency; $S_{P/B}$ = spot rate, quoted the same way; $i_P$ = interest rate of the price currency for the period; $i_B$ = interest rate of the base currency for the period
Currency reciprocal :: $f$ = foreign currency; $d$ = domestic currency; $x$ = the percentage move, as a decimal
Volatility (ARCH) :: $\sigma_t^2$ = variance forecast for period $t$; $\gamma$ = constant; $\alpha$ = weight on last period's variance; $\beta$ = weight on the latest squared surprise; $\eta_t$ = latest return surprise
Covariance inputs, sample :: $N$ = number of assets
Covariance inputs, factor model :: $N$ = number of assets; $K$ = number of factors

## b1c4
Utility :: $U_m$ = utility of asset mix $m$; $E(R_m)$ = its expected return, in percent; $\lambda$ = the investor's risk aversion; $\sigma_m^2$ = its variance, in percent squared; 0.005 = one half, rescaled for inputs in percent
Funding ratio :: $MV$ = market value; $PV$ = present value
Surplus utility :: $U^{LR}_m$ = liability-relative utility of asset mix $m$; $E(R_{s,m})$ = expected surplus return; $\lambda$ = risk aversion; $\sigma^2_{s,m}$ = variance of surplus return
Surplus return :: $R_s$ = surplus return; $\Delta A$ = change in asset value; $\Delta L$ = change in liability value; $A_0$ = asset value at the start
Risk parity :: $w_i$ = weight of asset $i$; $\operatorname{Cov}(R_i, R_P)$ = covariance of asset $i$ with the portfolio; $n$ = number of assets; $\sigma_P^2$ = portfolio variance
Marginal contribution to risk :: $MCTR_i$ = marginal contribution of asset $i$ to total risk; $\beta_{i,P}$ = beta of asset $i$ measured against the portfolio; $\sigma_P$ = portfolio volatility
Absolute contribution to risk :: $ACTR_i$ = absolute contribution of asset $i$ to total risk; $w_i$ = weight of asset $i$
Excess return to MCTR :: $E(R_i)$ = expected return of asset $i$; $R_f$ = risk-free rate; $MCTR_i$ = marginal contribution to total risk

## b1c5
After-tax return :: $r_{at}$ = after-tax return; $r_{pt}$ = pre-tax return; $t$ = tax rate
After-tax volatility :: $\sigma_{at}$ = after-tax volatility; $\sigma_{pt}$ = pre-tax volatility; $t$ = tax rate
Tax-deferred account value :: $V_{at}$ = after-tax value; $V_{pt}$ = pre-tax value; $t_{\text{withdrawal}}$ = tax rate paid when money is withdrawn
After-tax rebalancing range :: $RR_{at}$ = rebalancing range for a taxable account; $RR_{pt}$ = range for a tax-exempt account; $t$ = tax rate

## b2c1
Concentration (HHI) :: $HHI$ = Herfindahl-Hirschman index; $w_i$ = weight of stock $i$
Effective number of stocks :: $HHI$ = sum of squared weights
Excess return :: $R_P$ = portfolio return; $R_B$ = benchmark return
Tracking error :: $\sigma(\cdot)$ = standard deviation of; $R_P$ = portfolio return; $R_B$ = benchmark return

## b2c2
Modified duration :: MacDur = Macaulay duration; yield per period = annual yield ÷ number of periods a year
Money duration :: $MV$ = market value; ModDur = modified duration
Price value of a basis point :: $MV$ = market value; ModDur = modified duration; 0.0001 = one basis point
Effective duration :: $PV_-$ = price if the curve shifts down; $PV_+$ = price if it shifts up; $PV_0$ = price today; $\Delta\text{Curve}$ = size of the shift, as a decimal
Effective convexity :: $PV_-$ = price if the curve shifts down; $PV_+$ = price if it shifts up; $PV_0$ = price today; $\Delta\text{Curve}$ = size of the shift, as a decimal
Expected return :: $E(\Delta P \mid \Delta y)$ = expected price change given the view on yields; $E(\Delta P \mid \Delta s)$ = expected price change given the view on spreads
Yield income :: -
Rolldown return :: $P_{\text{end}}$ = price at the horizon if the curve does not move; $P_0$ = price today
Price change from yields :: ModDur = modified duration; $\Delta y$ = expected change in yield, as a decimal
Price change from spreads :: SpreadDur = spread duration; SpreadCon = spread convexity; $\Delta s$ = expected change in spread, as a decimal
Foreign bond return :: $R_{DC}$ = return in domestic currency; $R_{FC}$ = return in the foreign currency; $R_{FX}$ = percentage change in the value of the foreign currency
Currency return :: $E(S)$ = expected future spot rate; $S_0$ = spot rate today; $F$ = forward rate
Leveraged return :: $r_P$ = return on the investor's own capital; $r_I$ = return on the invested assets; $r_B$ = borrowing cost; $V_B$ = amount borrowed; $V_E$ = the investor's own capital
Futures leverage :: -
Repo interest :: $r_{\text{repo}}$ = repo rate, annualised
Cash-flow matching :: -
Convexity identity :: MacDur = Macaulay duration; Dispersion = variance of the times to the cash flows; CF yield = cash flow yield, the internal rate of return of the portfolio

## b2c3
Unsmoothed return :: $r_t$ = true return in period $t$; $R_t$ = reported return in period $t$; $s$ = serial correlation of reported returns
Private-fund NAV :: $NAV_t$ = net asset value at the end of year $t$; $G$ = growth rate of the fund's investments; $C_t$ = capital contributions in year $t$; $D_t$ = distributions in year $t$
Capital calls :: $C_t$ = capital called in year $t$; $RC_t$ = rate of contribution in year $t$; $CC$ = capital committed; $PIC_t$ = capital paid in so far
Distributions :: $D_t$ = distributions in year $t$; $RD_t$ = rate of distribution in year $t$; $G$ = growth rate

## b2c5
Funded ratio :: $PV$ = present value; DB = defined benefit
Funded status :: $PV$ = present value; DB = defined benefit
Constant-growth spending :: -
Market-value spending :: AUM = assets under management, usually averaged over three to five years
Hybrid spending :: $w$ = weight on the constant-growth rule, from 0 to 1
Duration of equity :: $D_E$, $D_A$, $D_L$ = duration of equity, assets and liabilities; $A$ = assets; $E$ = equity; $\Delta i/\Delta y$ = change in liability rates for a one-unit change in asset yields
Variance of equity :: $A/E$ = leverage, assets over equity; $\sigma_A$ = volatility of asset value; $\sigma_L$ = volatility of liability value; $\rho$ = correlation between the two
Equity capital ratio :: $E$ = equity; $A$ = assets

## b2c6
Midquote :: -
Effective spread :: -

## b3c1
Arithmetic excess return :: $R$ = portfolio return; $B$ = benchmark return
Geometric excess return :: $R$ = portfolio return; $B$ = benchmark return
Factor-model attribution :: $\beta_{P,i}$ = the portfolio's sensitivity to factor $i$; $\beta_{B,i}$ = the benchmark's sensitivity to factor $i$; $F_i$ = return of factor $i$
Allocation (Brinson-Fachler) :: $w_i$ = portfolio weight in sector $i$; $W_i$ = benchmark weight in sector $i$; $B_i$ = benchmark return of sector $i$; $B$ = total benchmark return
Allocation (Brinson-Hood-Beebower) :: $w_i$ = portfolio weight in sector $i$; $W_i$ = benchmark weight in sector $i$; $B_i$ = benchmark return of sector $i$
Selection :: $W_i$ = benchmark weight in sector $i$; $R_i$ = portfolio return in sector $i$; $B_i$ = benchmark return of sector $i$
Interaction :: $w_i$ = portfolio weight in sector $i$; $W_i$ = benchmark weight; $R_i$ = portfolio return in sector $i$; $B_i$ = benchmark return of sector $i$
Return decomposition :: $P$ = portfolio return; $M$ = return of the broad market index; $B$ = return of the manager's benchmark
Sharpe ratio :: $R_P$ = portfolio return; $R_f$ = risk-free rate; $\sigma_P$ = standard deviation of portfolio returns
Treynor ratio :: $R_P$ = portfolio return; $R_f$ = risk-free rate; $\beta_P$ = portfolio beta to the market
Information ratio :: $R_P$ = portfolio return; $R_B$ = benchmark return; $\sigma_{R_P - R_B}$ = tracking error
Appraisal ratio :: $\alpha$ = alpha; $\sigma_\varepsilon$ = residual risk, the volatility not explained by the market; $\sigma_P$ = portfolio volatility; $\beta$ = portfolio beta; $\sigma_M$ = market volatility
Alpha :: $R_P$ = portfolio return; $R_f$ = risk-free rate; $\beta_P$ = portfolio beta; $R_M$ = market return
Sortino ratio :: $R_P$ = portfolio return; $r_T$ = target (minimum acceptable) return; $\sigma_{\text{down}}$ = downside deviation
Downside deviation :: $r_t$ = return in period $t$; $r_T$ = target return; $N$ = number of periods
Upside / downside capture :: $R_m$ = the manager's return; $R_B$ = benchmark return
Capture ratio :: -
Maximum drawdown :: $V_t$ = portfolio value at time $t$; $V_{\text{peak}}$ = highest value reached before $t$

## b3c3
Time-weighted return :: $r_1 \ldots r_n$ = returns of the sub-periods between external cash flows
Modified Dietz :: $V_0$ = value at the start; $V_1$ = value at the end; $CF$ = total net external cash flow; $CF_i$ = cash flow $i$; $w_i$ = share of the period that cash flow $i$ was invested
Cash-flow weight :: $w_i$ = weight of cash flow $i$; $CD$ = calendar days in the period; $D_i$ = day on which cash flow $i$ occurred
Modified IRR :: $r$ = the rate being solved for; $V_0$, $V_1$ = values at the start and the end; $CF_i$ = cash flow $i$; $w_i$ = its cash-flow weight
Dispersion, equal-weighted :: $r_i$ = return of portfolio $i$; $\bar r$ = equal-weighted mean return; $n$ = number of portfolios
Dispersion, asset-weighted :: $w_i$ = portfolio $i$'s share of composite assets; $r_i$ = its return; $\bar r_{aw}$ = asset-weighted mean return

## b4c1
Put-call parity :: $S_0$ = stock price today; $p_0$ = put price; $c_0$ = call price; $X$ = strike price; $r$ = risk-free rate; $T$ = time to expiry, in years
Put-call-forward parity :: $F_0$ = forward price of the stock; $p_0$ = put price; $c_0$ = call price; $X$ = strike price; $r$ = risk-free rate; $T$ = time to expiry, in years
Synthetic long forward :: $c_0$ = call price; $p_0$ = put price; $F_0$ = forward price; $X$ = strike price; $r$ = risk-free rate; $T$ = time to expiry, in years
Annualised volatility :: 252 = trading days in a year; 21 = trading days in a month
@Strategy :: $S_0$ = price paid for the stock; $X$ = strike price, with $X_L$ the lower and $X_H$ the higher strike; $c$ = call premium; $p$ = put premium; the subscripts $L$ and $H$ on a premium say which strike the option has
@Position :: $\Delta_c$ = delta of the call, between 0 and 1; $\Delta_p$ = delta of the put, between −1 and 0; + or − = the sign of the position's exposure

## b4c2
Swap notional for a duration target :: $N_S$ = swap notional; $MDUR_T$ = target modified duration; $MDUR_P$ = modified duration of the portfolio; $MDUR_S$ = modified duration of the swap; $MV_P$ = market value of the portfolio
Money-market BPV :: Face = face value of the instrument; days = days to maturity
Principal invoice amount :: $CF$ = conversion factor of the bond delivered
BPV hedge ratio :: $BPV_T$ = target basis point value; $BPV_P$ = portfolio basis point value; $BPV_{CTD}$ = basis point value of the cheapest-to-deliver bond; $CF$ = its conversion factor
Futures BPV :: $BPV_F$ = basis point value of one futures contract; $BPV_{CTD}$ = basis point value of the cheapest-to-deliver bond; $CF$ = its conversion factor
Currency futures needed :: -
Equity futures needed :: $N_f$ = number of futures contracts (negative means sell); $\beta_T$ = target beta; $\beta_S$ = current beta of the portfolio; $\beta_f$ = beta of the futures; $S$ = market value of the portfolio; $F$ = value of one futures contract, price × multiplier
Effective beta :: -
Variance swap settlement :: $\sigma^2$ = realised variance; $X$ = strike, quoted as volatility, so $X^2$ is the strike variance
Variance swap value at time t :: $\sigma_t^2$ = expected variance over the whole life (the blended variance below); $X$ = strike volatility; $r$ = interest rate; $T$ = life of the swap; $t$ = time elapsed
Blended variance :: $t$ = time elapsed; $T$ = life of the swap; $\sigma^2_{\text{realised}}$ = variance realised so far; $\sigma^2_{\text{implied}}$ = implied variance for the time left
Probability of a fed funds change :: -

## b4c3
Domestic-currency return :: $R_{DC}$ = return in the investor's currency; $R_{FC}$ = asset return in the foreign currency; $R_{FX}$ = percentage change in the value of the foreign currency
Domestic-currency variance :: $\sigma_{DC}$ = volatility in the investor's currency; $\sigma_{FC}$ = volatility of the asset in its own currency; $\sigma_{FX}$ = volatility of the exchange rate; $\rho$ = correlation between asset and currency returns
Risk-free foreign asset :: $\sigma_{DC}$ = volatility in the investor's currency; $\sigma_{FX}$ = volatility of the exchange rate; $R_{FC}$ = the foreign risk-free return
Minimum-variance hedge ratio :: $R_{FX}$ = currency return; $R_{DC}$ = return in the investor's currency; $\rho$ = correlation between the two; $\sigma_{DC}$, $\sigma_{FX}$ = their volatilities

## b6c2
PEG ratio :: $P/E$ = price-to-earnings ratio; $g$ = expected earnings growth, in percent
Returns-based style analysis :: $r_t$ = fund return in period $t$; $\alpha$ = return not explained by style; $\beta^s$ = weight on style index $s$; $R^s_t$ = return of style index $s$; $\varepsilon_t$ = residual

## b6c3
Active return, by holdings :: $R_A$ = active return; $\Delta W_i$ = active weight of security $i$, portfolio weight minus benchmark weight; $R_i$ = return of security $i$
Active return, by factors :: $\beta_{pk}$ = the portfolio's sensitivity to factor $k$; $\beta_{bk}$ = the benchmark's sensitivity to factor $k$; $F_k$ = return of factor $k$; $\alpha$ = skill; $\varepsilon$ = luck
Turnover :: -
Fundamental law :: $E(R_A)$ = expected active return; $IC$ = information coefficient, the correlation of forecasts with outcomes; $BR$ = breadth, the number of independent bets a year; $\sigma_{R_A}$ = active risk; $TC$ = transfer coefficient, from 0 to 1
Active share :: $w_{P,i}$ = portfolio weight of stock $i$; $w_{B,i}$ = benchmark weight of stock $i$
Active risk :: $R_{A,t}$ = active return in period $t$; $T$ = number of periods
Active variance :: $\beta_{pk}$, $\beta_{bk}$ = portfolio and benchmark sensitivities to factor $k$; $F_k$ = return of factor $k$; $\sigma^2_\varepsilon$ = variance of the security-specific part
Portfolio variance :: $V_p$ = portfolio variance; $x_i$, $x_j$ = weights of assets $i$ and $j$; $C_{ij}$ = covariance of their returns
Contribution to variance :: $CV_i$ = contribution of asset $i$ to portfolio variance; $x_i$ = its weight; $C_{ip}$ = its covariance with the portfolio
Active variance, by holdings :: $AV_p$ = active variance; $x_i$ = portfolio weight; $b_i$ = benchmark weight; $RC_{ij}$ = covariance of the benchmark-relative returns of assets $i$ and $j$
Contribution to active variance :: $CAV_i$ = contribution of asset $i$ to active variance; $x_i - b_i$ = its active weight; $RC_{ip}$ = covariance of its relative return with the portfolio's active return
Leveraged geometric return :: $R_g$ = compound (geometric) return; $k$ = leverage; $R_a$ = arithmetic return without leverage; $R_d$ = borrowing cost; $\sigma$ = volatility without leverage

## b6c4
Macaulay duration :: $w_t$ = present value of the cash flow at time $t$ as a share of total present value; $t$ = time to that cash flow
Dispersion :: $w_t$ = the cash flow's share of present value; $t$ = time to the cash flow; MacDur = Macaulay duration
Convexity :: $w_t$ = the cash flow's share of present value; $t$ = time to the cash flow, in periods; CF yield = cash flow yield, the internal rate of return of the portfolio
Modified duration :: MacDur = Macaulay duration; CF yield = cash flow yield per period
Money duration :: $MV$ = market value; ModDur = modified duration
BPV :: $BPV$ = basis point value; $MV$ = market value; ModDur = modified duration; 0.0001 = one basis point
Contingent immunization cushion :: $PV$ = present value; required = the assets needed today to immunise the liability
Futures to close the gap :: $N_f$ = number of futures contracts (negative means sell); $BPV$ = basis point value
Futures BPV :: $BPV_{CTD}$ = basis point value of the cheapest-to-deliver bond; $CF_{CTD}$ = its conversion factor
Duration gap :: BPV = basis point value
Swap notional to close the gap :: $BPV_{\text{swap}}$ = basis point value of the swap per 100 of notional
Hedge balance :: BPV = basis point value; Δyield = change in the yield of the asset, the hedge or the liability

## b6c5
Slope :: $y_{\text{long}}$ = yield of the long maturity; $y_{\text{short}}$ = yield of the short maturity
Butterfly spread :: $y_{\text{short}}$, $y_{\text{medium}}$, $y_{\text{long}}$ = yields of the short, medium and long maturities
Price change, % :: $\%\Delta PV$ = percentage change in price; ModDur = modified duration; $\Delta y$ = change in yield, as a decimal
Price change, money :: $\Delta PV$ = change in value, in money; $PV_0$ = value today
Receive-fixed swap return :: MRR = market reference rate, the floating rate paid
Key rate duration :: $KRD_k$ = duration with respect to key rate $k$; $PV$ = price; $\Delta r_k$ = change in the yield at maturity point $k$ only

## b6c6
Spread and default :: $POD$ = probability of default, a year; $LGD$ = loss given default, as a share of exposure
Yield spread :: YTM = yield to maturity
G-spread :: YTM = yield to maturity
I-spread :: YTM = yield to maturity
Portfolio OAS :: $OAS_i$ = option-adjusted spread of bond $i$; $MV_i$ = market value of bond $i$; $MV$ = market value of the portfolio
Floating-rate note price :: $MRR$ = market reference rate; $QM$ = quoted margin, fixed in the coupon; $DM$ = discount margin, what the market requires; $FV$ = face value; $m$ = coupon periods a year
FRN effective rate duration :: $PV_-$, $PV_+$ = prices with the reference rate shifted down and up; $PV_0$ = price today; $\Delta MRR$ = size of the shift
FRN effective spread duration :: $PV_-$, $PV_+$ = prices with the discount margin shifted down and up; $PV_0$ = price today; $\Delta DM$ = size of the shift
Duration times spread :: $DTS$ = duration times spread
Portfolio DTS :: $DTS_i$ = duration times spread of bond $i$; $MV_i$ = market value of bond $i$; $MV$ = market value of the portfolio
Price change from DTS :: $\%\Delta\text{Spread}$ = change in spread ÷ starting spread
Price change from spreads :: EffSpreadDur = effective spread duration; EffSpreadCon = effective spread convexity; $\Delta s$ = change in spread, as a decimal
Effective spread duration :: $PV_-$, $PV_+$ = prices with the spread shifted down and up; $PV_0$ = price today; $\Delta s$ = size of the shift
Effective spread convexity :: $PV_-$, $PV_+$ = prices with the spread shifted down and up; $PV_0$ = price today; $\Delta s$ = size of the shift
Excess spread return :: $s_0$ = spread at the start; $t$ = holding period, in years; $\Delta s$ = change in spread; $POD$ = probability of default; $LGD$ = loss given default
Bond value at risk :: $MV$ = market value; $\Delta YTM$ = adverse move in yield; $\sigma_{\text{daily}}$ = daily volatility of the yield; $z$ = number of standard deviations for the confidence level, for example 1.65 for 95%
CDS upfront premium :: EffSpreadDur = effective spread duration of the CDS
CDS gain from a spread move :: EffSpreadDur = effective spread duration of the CDS

## b6c7
Paper return :: $P_n$ = price at the end of the trading horizon; $P_d$ = price when the decision was made; $S$ = total shares ordered
Actual return :: $s_j$ = shares in fill $j$; $p_j$ = price of fill $j$; $\sum s_j$ = shares filled; $P_n$ = price at the end of the horizon
Delay cost :: $\sum s_j$ = shares filled; $P_0$ = arrival price, when the order reached the market; $P_d$ = decision price
Trading cost :: $s_j$, $p_j$ = shares and price of fill $j$; $P_0$ = arrival price
Execution cost :: $s_j$, $p_j$ = shares and price of fill $j$; $P_d$ = decision price
Opportunity cost :: $S$ = total shares ordered; $\sum s_j$ = shares filled; $P_n$ = price at the end of the horizon; $P_d$ = decision price
Arrival cost, bp :: Side = +1 for a buy, −1 for a sell; $\bar P$ = average execution price; $P_0$ = arrival price; $10^4$ converts to basis points
VWAP, TWAP or close cost, bp :: $P_0$ = arrival price; VWAP = volume-weighted average price; TWAP = time-weighted average price
Market-adjusted cost :: β = the stock's beta to the index
Index cost, bp :: Side = +1 for a buy, −1 for a sell; VWAP = volume-weighted average price of the index over the trading horizon; $10^4$ converts to basis points

## b6c8
Extra cost of leverage, ETF :: leverage factor = exposure ÷ the investor's own capital
Extra cost of leverage, futures or swaps :: leverage factor = exposure ÷ the investor's own capital
