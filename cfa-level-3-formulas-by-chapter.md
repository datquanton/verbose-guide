# CFA Level III — Study Companion

> **Two documents.** This Study Companion holds everything: formulas with their explanations, diagrams, solving flows, practice and reading. For quick revision use the short **Formula Sheet** (CFA-Level-III-Formula-Sheet.pdf): only the formulas, "In words" and "Where", chapter by chapter.
>
> **Layout.** One section per textbook, one sub-section per chapter, in the order of CFA
> Institute's official 2027 outline. Each formula sits under the chapter your formula sheet
> assigns it to.
>
> **Under each formula.** A "Where" line that says what each letter stands for, then one sentence on
> what the formula solves for, how it does that, and what it rests on.
>
> **Flow charts.** Where a chapter opens with a chart, it shows which result feeds the next formula.
> An outlined box is a formula, a dashed box is something given, a filled box is the answer.
>
> **"Notes" column.** The section of the Study Notes that explains the formula, with its hook,
> exam cue and worked example.
>
> **Edition.** Your textbook files are the 2026 edition. Prep providers report the same chapters
> for 2027 in every book except Ethics.
>
> **In words.** Under every formula written in symbols, the same formula in plain words: names of things
> instead of letters.
>
> **Fun side.** Under the harder formulas, a shaded note tells where the formula came from, a
> surprising fact about it, or why each part of it is there.
>
> **Variable map.** Near the end: what every letter in these formulas means, why it is defined that
> way, the exam-wording traps, how to rebuild a formula if you blank, and how the formulas connect.
>
> **Vignette practice.** Six exam-style cases with three linked calculation questions each, then
> worked answers.
>
> **Schweser cross-check.** Formulas found missing when this sheet was compared with the Schweser
> QuickSheet are marked "Added from a cross-check".
>
> **Decision grids.** Near the end, the common logic questions (policy mix → curve, view → trade,
> which algorithm, which spread) are set out as 2×2 tables.
>
> **Reading list.** The last section lists real events, books and the original papers in which these formulas decided
> who made or lost money. Read one when a chapter feels dry.

# Book 1 — Asset Allocation

## Chapter 1 · Capital Market Expectations, Part 1: Framework and Macro Considerations

**How these formulas connect: from the economy to the inputs of asset allocation.** Growth and policy set the anchors, three models turn them into expected returns, and three risk tools correct the volatilities and correlations; together they are the inputs of the allocation. The chart covers Chapters 1 and 2.

![From the economy to the inputs of asset allocation](diagrams/flow-cme.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Trend growth | Labour inputs + labour productivity<br><span class="why">Estimates the growth rate an economy can sustain in the long run by adding growth in labour inputs to growth in labour productivity, on the basis that output can only rise through more hours worked or more output per hour.</span><br><span class="fun"><b>Fun side.</b> Why it adds up: output = hours worked × output per hour, and the growth rate of a product is roughly the sum of the growth rates. The same trick turns every "multiply" model in this chapter into an "add" model.</span> | 3.1 |
| Labour inputs | Labour force growth + participation growth<br><span class="why">Measures how fast total hours worked can grow by adding labour force growth to the change in participation, because the workforce expands either through population or through the share of people who work.</span> | 3.1 |
| Labour productivity | Capital deepening + total factor productivity growth<br><span class="why">Explains growth in output per worker as capital deepening plus total factor productivity growth, following the growth-accounting view that workers produce more with more capital or with better technology.</span> | 3.1 |
| Equity market value | $V^e_t = GDP_t \times S^k_t \times PE_t$<br><span class="words"><b>In words:</b> Value of the equity market = GDP × profits' share of GDP × price-to-earnings ratio.</span><br><span class="sym">Where: $V^e_t$ = value of the whole equity market at time $t$; $GDP_t$ = nominal GDP; $S^k_t$ = share of profits in GDP; $PE_t$ = price-to-earnings ratio of the market</span><br><span class="why">Values the whole equity market as GDP times the profit share of GDP times the P/E, on the identity that market value is aggregate earnings multiplied by the price paid per unit of earnings.</span><br><span class="fun"><b>Fun side.</b> Why these three: profits are GDP × the profit share, and market value is profits × P/E. Take growth rates and the product becomes a sum: GDP growth + change in profit share + change in P/E, plus the dividend yield you collect. Over the very long run only GDP can keep growing; a share of GDP and a P/E cannot rise forever.</span> | 3.1 |
| Equity return | $R_e \approx \%\Delta GDP + \%\Delta S^k + \%\Delta PE + \text{dividend yield}$<br><span class="words"><b>In words:</b> Long-run equity return ≈ GDP growth + change in profits' share of GDP + change in P/E + dividend yield.</span><br><span class="sym">Where: $R_e$ = long-run equity return; $\%\Delta$ = percentage change in; $S^k$ = share of profits in GDP; $PE$ = price-to-earnings ratio</span><br><span class="why">Forecasts the long-run equity return by adding GDP growth, the changes in profit share and P/E, and the dividend yield, on the basis that the growth rates of that identity add up and that profit share and P/E cannot trend forever.</span> | 3.1 |
| Taylor rule | $i^{*} = r_{\text{neutral}} + \pi_e + 0.5(\hat{Y}_e - \hat{Y}_{\text{trend}}) + 0.5(\pi_e - \pi_{\text{target}})$<br><span class="words"><b>In words:</b> Target policy rate = neutral real rate + expected inflation + ½ × (expected growth − trend growth) + ½ × (expected inflation − inflation target).</span><br><span class="sym">Where: $i^{*}$ = target nominal policy rate; $r_{\text{neutral}}$ = neutral real policy rate; $\pi_e$ = expected inflation; $\pi_{\text{target}}$ = the central bank's inflation target; $\hat{Y}_e$ = expected GDP growth; $\hat{Y}_{\text{trend}}$ = trend GDP growth</span><br><span class="why">Gives the policy rate a central bank should target by starting from the neutral real rate plus expected inflation and adding half the output gap and half the inflation gap, on the premise that policy leans against overheating and above-target inflation.</span><br><span class="fun"><b>Fun side.</b> John Taylor wrote it in 1993 to describe what the Fed had actually been doing since 1987, and it fitted strikingly well. Markets now use it to say a central bank is "behind the curve", as many said of the Fed in 2021–22. Read: Taylor, "Discretion versus Policy Rules in Practice" (1993).</span> | 3.6 |
| Macro identity | $X - M = (S - I) + (T - G)$<br><span class="words"><b>In words:</b> Exports − imports = (private saving − investment) + (taxes − government spending).</span><br><span class="sym">Where: $X$ = exports; $M$ = imports; $S$ = private saving; $I$ = investment; $T$ = taxes; $G$ = government spending</span><br><span class="why">Links the trade balance to domestic saving by stating that net exports equal private saving minus investment plus the government surplus, which follows directly from the national income accounting identity.</span><br><span class="fun"><b>Fun side.</b> Why it must hold: everything produced is consumed, invested, spent by government or exported net ($Y = C + I + G + X - M$), and every income is consumed, saved or taxed ($Y = C + S + T$). Set them equal and $C$ cancels. A trade deficit means someone at home is spending more than they earn.</span> | 3.7 |
| Policy mix → yield curve | Decision table, no formula<br><span class="why">Predicts the level and slope of the yield curve from whether fiscal and monetary policy are each loose or tight, on the basis that monetary policy mainly sets short rates while fiscal policy and expected inflation move long rates.</span> | 3.7 |

<div class="pagebreak"></div>

**Approaches to economic forecasting: strengths and weaknesses** (CME Part 1, approaches to economic forecasting). No formula, but a favourite "identify two strengths" question. Graders mark against these phrases, so use them.

| Approach | Strengths | Weaknesses |
| --- | ------ | ------ |
| **Econometric models**<br>regressions linking economic variables | Delivers **quantitative estimates of the impact of changes in exogenous variables** · imposes **consistency and discipline** and gives explicit forecasts · can be **robust**, with many factors approximating reality · **new data** can be used consistently and quickly | **Complex and time-consuming** to build · inputs are **hard to forecast** · relationships **change over time**, so the model can be mis-specified · may give a **false sense of precision** · **rarely forecasts turning points** well |
| **Leading indicators (LEI)**<br>variables that move before the economy | **Intuitive and simple** to construct · focuses on identifying **turning points** · **available from third parties** · **easy to track** | History is **frequently revised** · **overfitted** in-sample, so it overstates accuracy · can give **false signals** · gives little more than **direction** (up or down) |
| **Checklist**<br>a judgement-based review of many factors | **Limited complexity** · **flexible**: structural changes are easy to include, items can be added or dropped · **broad**, covering many factors | **Subjective** · **time-consuming** · manual, so depth is limited · no consistent relationships or discipline between the items |

<div class="rflow">

**Worked answer, "identify two strengths of each approach that appealed to each analyst":**
**Roth (econometric):** (1) it provides quantitative estimates of the effect of changes in exogenous variables; (2) it imposes consistency and discipline on the process and produces explicit forecasts.
**Winston (leading indicators):** (1) it is intuitive and simple to construct; (2) it focuses on identifying turning points in the economy.
*Why this scores:* each point matches one curriculum strength in its own words, and each approach is tied to its analyst. A point that would describe any method ("helps forecast the economy") earns nothing.
*Hook:* econometric = **numbers and discipline**; leading indicators = **simple and turning points**; checklist = **flexible but subjective**.

</div>

<div class="pagebreak"></div>

**Business cycle and capital markets: who turns first** (CME Part 1, how business cycles affect short- and long-term expectations). The four turn in order: **stocks → long bond yields → short rates → inflation**. Stocks and long yields price the future; short rates follow today's inflation, and inflation reacts last. So in a **slowdown**, short rates are still rising (inflation is still climbing), long yields peak and start to fall (a 10-year yield is roughly the average short rate expected over 10 years, and markets see cuts coming), and stocks fall (lower expected profits, higher discount rate). Low and falling short rates belong to **contraction** and **initial recovery**. Trap: "economy slowing, so rates fall" is true only for long rates.

![Business cycle: who turns first](diagrams/business-cycle.png)

<div class="pagebreak"></div>

**Government policy → trend growth: the incentive test** (CME Part 1, trend growth and government structural policies). Trend growth = growth in labour inputs + growth in labour productivity. So a policy changes trend growth only if it changes people's willingness to **work, save and invest**. Ask one question of every policy: does it raise or cut the reward for one more hour of work or one more unit of investment?

| Policy | Trend growth | Why |
| --- | --- | ------ |
| **More progressive tax**<br>higher marginal rates on extra income | **Negative** | Each extra unit earned is taxed more, so the reward for more work and investment shrinks. |
| **More transfer payments** | **Negative** | They are paid whether or not you work, which weakens the incentive to work, and they must be funded by taxes. |
| **Low marginal tax rates, broad tax base** | **Positive** | Keeps the reward for extra effort and investment high while still raising revenue. |
| **Sound fiscal policy**<br>sustainable deficits and debt | **Positive** | Avoids crowding out private investment and the threat of future tax rises. |
| **Minimal intrusion, competition, free trade** | **Positive** | Labour and capital move to their most productive uses. |
| **Infrastructure and human capital investment** | **Positive** | Raises output per worker (productivity). |

<div class="rflow">

**Worked answer, "determine the impact of government policies on Country T's trend growth":**

**Positive.** Roth expects no increase in transfer payments and no more progressive tax regime. This keeps the reward for extra work, saving and investment high, so labour supply and capital formation are not discouraged. Potential output, and therefore the trend growth rate, is supported.

*Trap:* do not justify with the business cycle phase or with automatic stabilizers. Progressive taxes and transfers as automatic stabilizers smooth the **cycle** around the trend; the trend question is about **incentives**.

*Justification habit (fact → mechanism → link):* (1) the fact from the case; (2) what it changes and why; (3) the link back to the exact thing asked. "Positive because there is no progressive tax" skips step 2 and loses the justification mark.

*Hook:* trend growth = **people × productivity**; a policy counts only if it changes the **incentive** to work, save or invest.

</div>

<div class="pagebreak"></div>

## Chapter 2 · Capital Market Expectations, Part 2: Forecasting Asset Class Returns

| Formula | Expression | Notes |
| --- | -------- | - |
| Grinold-Kroner | $E(R) \approx \dfrac{D}{P} - \Delta S + (i + g) + \Delta\!\left(\dfrac{P}{E}\right)$<br><span class="words"><b>In words:</b> Expected equity return ≈ dividend yield − % change in shares outstanding + (inflation + real earnings growth) + % change in P/E.</span><br><span class="sym">Where: $E(R)$ = expected equity return; $D/P$ = dividend yield; $\Delta S$ = percentage change in shares outstanding (negative when companies buy back shares); $i$ = expected inflation; $g$ = real earnings growth; $\Delta(P/E)$ = percentage change in the P/E</span><br><span class="why">Estimates the expected return on equities by adding income (dividend yield minus net share issuance), nominal earnings growth and the change in the P/E, on the Gordon growth idea that return is yield plus growth, extended for buybacks and repricing.</span><br><span class="fun"><b>Fun side.</b> Published by Richard Grinold and Kenneth Kroner at Barclays Global Investors in 2002. $\Delta S$ is the sleeper: US companies have often handed back more cash through buybacks than through dividends since the late 1990s, so the dividend yield alone understates the income.</span> | 3.2 |
| Equity premium blocks | Equity-vs-bills premium = term premium + equity-vs-bond premium<br><span class="why">Builds the premium of equities over bills by adding the term premium of bonds over bills to the premium of equities over bonds, on the building-block idea that each extra layer of risk earns its own premium.</span> | 3.3 |
| Singer-Terhaar, integrated | $RP_i = \rho_{i,M}\,\sigma_i\left(\dfrac{RP_M}{\sigma_M}\right)$<br><span class="words"><b>In words:</b> Risk premium if fully integrated = correlation with the global market × the asset's volatility × the global market's Sharpe ratio.</span><br><span class="sym">Where: $RP_i$ = risk premium of asset $i$; $\rho_{i,M}$ = correlation of asset $i$ with the global market portfolio; $\sigma_i$ = volatility of asset $i$; $RP_M/\sigma_M$ = Sharpe ratio of the global market portfolio</span><br><span class="why">Finds an asset's risk premium in a fully integrated world by multiplying its correlation with the global market portfolio, its volatility and the global market's Sharpe ratio, which is the international CAPM in which only systematic risk is paid.</span> | 3.3 |
| Singer-Terhaar, segmented | $RP_i = \sigma_i \times \text{Sharpe}_{\text{segmented mkt}}$<br><span class="words"><b>In words:</b> Risk premium if fully segmented = the asset's volatility × the Sharpe ratio (the global one unless a local one is given).</span><br><span class="sym">Where: $RP_i$ = risk premium of asset $i$; $\sigma_i$ = volatility of asset $i$; Sharpe = Sharpe ratio of the asset's own, isolated market</span><br><span class="why">Finds the risk premium in a fully segmented market by multiplying the asset's own volatility by that market's Sharpe ratio, on the basis that an isolated market is its own market portfolio, so all of its risk is priced.</span> | 3.3 |
| Singer-Terhaar, blend | $RP_i = \varphi\,RP_i^{\text{int}} + (1-\varphi)\,RP_i^{\text{seg}} + \text{illiquidity premium}$<br><span class="words"><b>In words:</b> Risk premium = degree of integration × integrated premium + (1 − degree of integration) × segmented premium + illiquidity premium.</span><br><span class="sym">Where: $\varphi$ = degree of integration with global markets, from 0 to 1; $RP_i^{\text{int}}$ = premium from the integrated formula; $RP_i^{\text{seg}}$ = premium from the segmented formula</span><br><span class="why">Estimates the premium for a partly integrated market as the integration-weighted average of the integrated and segmented premiums plus an illiquidity premium, because real markets sit between the two extremes.</span><br><span class="fun"><b>Fun side.</b> From Brian Singer and Kevin Terhaar's 1997 monograph for CFA Institute's Research Foundation. The neat part: $\sigma \times$ global Sharpe sits in both halves, so integration only decides whether you multiply by $\rho$. An island market is paid for all its risk; a plugged-in one only for the risk it shares with the world.</span> | 3.3 |
| Expected return | $E(R_i) = R_f + RP_i$<br><span class="words"><b>In words:</b> Expected return = risk-free rate + risk premium.</span><br><span class="sym">Where: $E(R_i)$ = expected return of asset $i$; $R_f$ = risk-free rate; $RP_i$ = risk premium of asset $i$</span><br><span class="why">Turns the risk premium into an expected return by adding the risk-free rate, on the principle that investors are paid first for time and then for risk.</span> | 3.3 |
| Fixed-income building blocks | Real rate + inflation, term, liquidity, credit and call premiums as they apply<br><span class="why">Builds a bond's required yield by adding to the real rate the inflation, term, liquidity, credit and call premiums that apply to it, on the principle that each risk the holder bears is paid for separately.</span> | 3.4 |
| Break-even inflation | $y_{\text{nominal}} - y_{\text{real}}$<br><span class="words"><b>In words:</b> Break-even inflation = nominal bond yield − inflation-linked bond yield of the same maturity.</span><br><span class="sym">Where: $y_{\text{nominal}}$ = yield of a nominal government bond; $y_{\text{real}}$ = yield of an inflation-linked bond of the same maturity</span><br><span class="why">Extracts the inflation compensation priced by the market by subtracting the real yield from the nominal yield of the same maturity, because the two bonds differ only in their exposure to inflation.</span><br><span class="fun"><b>Fun side.</b> Why it is not a pure forecast: the nominal bond also pays investors for bearing inflation risk, and the inflation-linked bond may carry a liquidity premium. So the gap is expected inflation plus an inflation risk premium, give or take liquidity. Read it as inflation priced in, not inflation expected.</span> | 3.4 |
| Real estate return | $E(R_{RE}) = \text{Cap rate} + \text{NOI growth} - \%\Delta\text{Cap rate}$<br><span class="words"><b>In words:</b> Expected property return = cap rate + growth in net operating income − % change in the cap rate.</span><br><span class="sym">Where: Cap rate = net operating income ÷ property value; NOI = net operating income</span><br><span class="why">Estimates the expected return on property as the cap rate plus NOI growth minus the percentage change in the cap rate, which is the Gordon growth model applied to rental income with an adjustment for repricing.</span><br><span class="fun"><b>Fun side.</b> Why it looks like Grinold-Kroner: cap rate = NOI ÷ value, so value = NOI ÷ cap rate. Return is income (the cap rate) plus growth (NOI growth) plus repricing, and a rising cap rate means a falling value: hence the minus sign.</span> | 3.5 |
| Smoothed return | $R_t = (1-\lambda)\,r_t + \lambda\,R_{t-1}$<br><span class="words"><b>In words:</b> Reported return = (1 − smoothing weight) × true return + smoothing weight × last period's reported return.</span><br><span class="sym">Where: $R_t$ = reported (smoothed) return in period $t$; $r_t$ = true return in period $t$; $\lambda$ = weight on last period's reported return, from 0 to 1</span><br><span class="why">Describes how an appraisal-based return is reported as a weighted mix of the true current return and last period's reported return, on the observation that appraisers anchor on earlier valuations.</span> | 3.5 |
| True variance | $\operatorname{var}(r) = \dfrac{1+\lambda}{1-\lambda}\operatorname{var}(R)$<br><span class="words"><b>In words:</b> True variance = (1 + smoothing weight) ÷ (1 − smoothing weight) × reported variance; for volatility, take the square root of that factor.</span><br><span class="sym">Where: $\operatorname{var}(r)$ = variance of true returns; $\operatorname{var}(R)$ = variance of reported returns; $\lambda$ = smoothing weight</span><br><span class="why">Recovers the true variance of an appraised asset by scaling the reported variance by (1 + λ)/(1 − λ), because the smoothing model implies that observed returns understate volatility by exactly that factor.</span><br><span class="fun"><b>Fun side.</b> Getmansky, Lo and Makarov (2004) showed that funds holding illiquid assets report serially correlated returns, the fingerprint of smoothing; Cliff Asness later called it "volatility laundering". Madoff's almost-never-down returns were the extreme case. The factor drops out in one line: take the variance of both sides of the smoothing equation and solve.</span> | 3.5 |
| Forward exchange rate | $F_{P/B} = S_{P/B}\times\dfrac{1 + i_{P}}{1 + i_{B}}$<br><span class="words"><b>In words:</b> Forward rate = spot rate × (1 + interest rate of the price currency) ÷ (1 + interest rate of the base currency).</span><br><span class="sym">Where: $F_{P/B}$ = forward rate in price currency per unit of base currency; $S_{P/B}$ = spot rate, quoted the same way; $i_P$ = interest rate of the price currency for the period; $i_B$ = interest rate of the base currency for the period</span><br><span class="why">Finds the no-arbitrage forward rate by multiplying spot by the ratio of one plus the price-currency rate to one plus the base-currency rate, on covered interest parity: a hedged foreign deposit must earn the domestic rate.</span><br><span class="fun"><b>Fun side.</b> Why the price currency's rate sits on top: start with one unit of the base currency. Either earn $i_B$ on it, or convert at $S$, earn $i_P$ and lock in converting back at $F$. No arbitrage makes both end in the same place: $F(1 + i_B) = S(1 + i_P)$. Hook: the rate on top belongs to the currency on top of the quote P/B.</span> | 3.8 |
| Currency reciprocal | If $f$ moves $x\%$ against $d$, $d$ moves $\dfrac{1}{1+x} - 1$ against $f$<br><span class="words"><b>In words:</b> If currency f rises x% against d, d moves by 1 ÷ (1 + x) − 1 against f.</span><br><span class="sym">Where: $f$ = foreign currency; $d$ = domestic currency; $x$ = the percentage move, as a decimal</span><br><span class="why">Converts a currency move quoted one way into the move seen from the other side as 1/(1 + x) − 1, because an exchange rate and its inverse multiply to one, so percentage moves are not symmetric.</span> | 3.8 |
| Dornbusch overshooting | Expected currency move = sum of rate, term, credit, equity and liquidity premium differentials<br><span class="why">Estimates the expected currency move as the sum of the differences in short rates and in term, credit, equity and liquidity premiums between two markets, on the idea that capital flows until the expected currency move offsets the higher-return market's advantage.</span> | 3.8 |
| Volatility (ARCH) | $\sigma_t^2 = \gamma + \alpha\sigma_{t-1}^2 + \beta\eta_t^2$; long-run variance $= \dfrac{\gamma}{1-\alpha-\beta}$<br><span class="words"><b>In words:</b> Next period's variance = constant + weight × last period's variance + weight × last surprise squared; long-run variance = constant ÷ (1 − the two weights).</span><br><span class="sym">Where: $\sigma_t^2$ = variance forecast for period $t$; $\gamma$ = constant; $\alpha$ = weight on last period's variance; $\beta$ = weight on the latest squared surprise; $\eta_t$ = latest return surprise</span><br><span class="why">Forecasts next period's variance from a constant, last period's variance and the latest squared surprise, on the observation that volatility clusters and then reverts to a long-run level of γ/(1 − α − β).</span><br><span class="why"><b>In words:</b> next month's variance = constant + $\alpha$ × last month's variance + $\beta$ × last month's surprise squared. Remember the parts by their role, not their letters, because other textbooks swap $\alpha$ and $\beta$: the weight on last month's variance is the big one (usually 0.8 to 0.9), the weight on the surprise the small one (usually 0.05 to 0.15). Hook: "constant, plus memory, plus shock²".</span><br><span class="fun"><b>Fun side.</b> Why $\eta^2$ and not $\eta$: a surprise of −3% and one of +3% both make tomorrow look riskier, so the shock is squared and its sign disappears. $\alpha$ keeps the memory of yesterday's variance, which is why big days cluster. The long-run variance $\gamma / (1 - \alpha - \beta)$ is where the forecast settles on average: surprises of typical size ($\eta^2$ equal to the variance) keep it there, while a month with no surprise at all pulls it lower. It needs $\alpha + \beta < 1$.</span> | 3.9 |
| Covariance inputs, sample | $N$ variances + $\dfrac{N(N-1)}{2}$ covariances<br><span class="words"><b>In words:</b> Inputs = one variance per asset + one covariance per pair of assets (number of assets × (number − 1) ÷ 2).</span><br><span class="sym">Where: $N$ = number of assets</span><br><span class="why">Counts the estimates a sample covariance matrix needs as N variances plus N(N − 1)/2 covariances, because every pair of assets has its own covariance and the matrix is symmetric.</span><br><span class="fun"><b>Fun side.</b> Why $N(N-1)/2$: each pair of assets needs one covariance, and A-with-B is the same as B-with-A. With 100 assets that is 100 + 4,950 = 5,050 numbers to estimate. A three-factor model needs 300 + 6 + 100 = 406. Fewer inputs, fewer estimation errors.</span> | 3.9 |
| Covariance inputs, factor model | $N \times K$ sensitivities + $\dfrac{K(K+1)}{2}$ factor (co)variances + $N$ residual variances<br><span class="words"><b>In words:</b> Inputs = each asset's sensitivity to each factor + the factors' variances and covariances + one leftover variance per asset.</span><br><span class="sym">Where: $N$ = number of assets; $K$ = number of factors</span><br><span class="why">Counts the far fewer estimates a K-factor model needs as N × K sensitivities, K(K + 1)/2 factor variances and covariances and N residual variances, on the assumption that assets move together only through common factors.</span> | 3.9 |

## Chapter 3 · Overview of Asset Allocation

| Formula | Expression | Notes |
| --- | -------- | - |
| Economic net worth | (Financial + extended assets) − (financial + extended liabilities)<br><span class="why">Measures an investor's true wealth as financial plus extended assets (such as human capital) minus financial plus extended liabilities (such as future consumption), on the view that the allocation should fit the whole economic balance sheet.</span> | 3.10 |

## Chapter 4 · Principles of Asset Allocation

**How these formulas connect: from inputs to weights, to a risk budget, to rebalancing.** Weights come from one of three objectives; MCTR and ACTR then show where the risk sits and whether the budget is optimal; taxes and costs set how far the weights may drift. The chart covers Chapters 4 and 5.

![From inputs to weights, to a risk budget, to rebalancing](diagrams/flow-aa.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Utility | $U_m = E(R_m) - 0.005\,\lambda\,\sigma_m^2$<br><span class="words"><b>In words:</b> Utility = expected return − 0.005 × risk aversion × variance (returns in %).</span><br><span class="sym">Where: $U_m$ = utility of asset mix $m$; $E(R_m)$ = its expected return, in percent; $\lambda$ = the investor's risk aversion; $\sigma_m^2$ = its variance, in percent squared; 0.005 = one half, rescaled for inputs in percent</span><br><span class="why">Ranks portfolios by subtracting a risk penalty of 0.005 times risk aversion times variance from expected return, on mean-variance theory in which an investor trades return against variance at a personal rate λ.</span><br><span class="fun"><b>Fun side.</b> The 0.005 is just ½ × 1/100, there because returns go in as % numbers; with decimals it becomes 0.5. $U$ is a certainty equivalent: the sure return you would accept instead of the risky mix.</span> | 3.10 |
| Roy's safety-first ratio | $\dfrac{E(R_P) - R_L}{\sigma_P}$<br><span class="words"><b>In words:</b> Safety-first ratio = (expected return − minimum required return) ÷ volatility. Choose the allocation with the HIGHEST ratio: it has the lowest chance of falling short of the minimum.</span><br><span class="sym">Where: $E(R_P)$ = expected return of the allocation; $R_L$ = minimum (threshold) return, often the amount needed ÷ portfolio value; $\sigma_P$ = volatility of the allocation</span><br><span class="why">Counts how many standard deviations the expected return sits above the minimum; with normal returns, more standard deviations of cushion means a smaller probability of a shortfall. A Level I formula (Roy's safety-first criterion) that Principles of Asset Allocation reuses. Trap: the winner is neither the highest return nor the lowest volatility; work out the ratio for each. Example: needs 82,500 from 1,500,000 → $R_L$ = 5.5%; A (8.5 − 5.5) ÷ 12.5 = 0.24, B (12 − 5.5) ÷ 24 = 0.271, C (6.75 − 5.5) ÷ 8.5 = 0.147 → B.</span> | 3.10 |
| Surplus | Market value of assets − present value of liabilities<br><span class="why">Measures a liability-driven investor's cushion as the market value of assets minus the present value of liabilities, because solvency depends on assets relative to what is owed.</span> | 3.10 |
| Funding ratio | $\dfrac{MV(\text{assets})}{PV(\text{liabilities})}$<br><span class="words"><b>In words:</b> Funding ratio = market value of assets ÷ present value of liabilities.</span><br><span class="sym">Where: $MV$ = market value; $PV$ = present value</span><br><span class="why">Expresses the same cushion as assets divided by the present value of liabilities, so that funds of any size can be compared and 100% marks full funding.</span> | 3.10 |
| Surplus utility | $U^{LR}_m = E(R_{s,m}) - 0.005\,\lambda\,\sigma^2_{s,m}$<br><span class="words"><b>In words:</b> Surplus utility = expected surplus return − 0.005 × risk aversion × variance of the surplus return.</span><br><span class="sym">Where: $U^{LR}_m$ = liability-relative utility of asset mix $m$; $E(R_{s,m})$ = expected surplus return; $\lambda$ = risk aversion; $\sigma^2_{s,m}$ = variance of surplus return</span><br><span class="why">Ranks allocations for a liability-relative investor by applying mean-variance utility to surplus return and surplus variance, on the basis that the risk that matters is assets moving differently from liabilities.</span> | 3.10 |
| Surplus return | $R_{s} = \dfrac{\Delta A - \Delta L}{A_0}$<br><span class="words"><b>In words:</b> Surplus return = (change in asset value − change in liability value) ÷ starting asset value.</span><br><span class="sym">Where: $R_s$ = surplus return; $\Delta A$ = change in asset value; $\Delta L$ = change in liability value; $A_0$ = asset value at the start</span><br><span class="why">Measures the period's change in surplus as the change in assets minus the change in liabilities divided by initial assets, which gives the return variable that surplus optimisation needs.</span><br><span class="fun"><b>Fun side.</b> Why divide by assets and not by the surplus: the surplus can be tiny or negative, so a return on it would explode or flip sign. Assets give a stable base, and the numerator still captures what matters: assets have to beat the growth in liabilities.</span> | 3.10 |
| Reverse optimization (implied returns) | $E(R_i) = r_f + \beta_{i,mkt}\,[E(R_{mkt}) - r_f]$; matrix form $\Pi = \lambda\,\Sigma\,w_{mkt}$ with $\lambda = \dfrac{E(R_{mkt}) - r_f}{\sigma^2_{mkt}}$<br><span class="words"><b>In words:</b> Implied return of each asset = risk-free rate + its beta to the market portfolio × market risk premium. Matrix form: implied excess returns = market risk aversion × covariance matrix × market weights, where market risk aversion = market risk premium ÷ market variance.</span><br><span class="sym">Where: $\beta_{i,mkt}$ = beta of asset $i$ to the (working) global market portfolio; $\Pi$ = vector of implied excess returns; $\lambda$ = the market's risk aversion (decimals); $\Sigma$ = covariance matrix of asset returns; $w_{mkt}$ = market-capitalization weights; $\sigma^2_{mkt}$ = variance of the market portfolio</span><br><span class="why">Works backwards: takes weights assumed optimal (usually market-cap weights) and solves for the expected returns that would make them optimal, so every return is tied to its systematic risk and the optimizer produces well-diversified mixes. The two forms are the same: row $i$ of $\lambda\Sigma w_{mkt}$ is $\lambda\,\text{Cov}(R_i, R_{mkt}) = \dfrac{\text{MRP}}{\sigma^2_{mkt}}\,\text{Cov}(R_i, R_{mkt}) = \beta_{i,mkt} \times \text{MRP}$.</span><br><span class="fun"><b>Fun side.</b> The curriculum shows only the CAPM form (Principles of Asset Allocation, Exhibit 12: risk-free 2.5%, market premium 4%, so a beta of 1.33 gives 7.84%); the matrix form is how software and prep videos write it. Any starting weights work, e.g. a policy portfolio or a peer average, not only market caps.</span> | 3.11 |
| Black–Litterman | Reverse-optimized returns blended with your views; no formula required<br><span class="words"><b>In words:</b> Black–Litterman returns = reverse-optimized (equilibrium) returns tilted toward your views, more strongly the more confident you are.</span><br><span class="sym">Where: a view is absolute ("asset A returns 6%") or relative ("A beats B by 100 bps")</span><br><span class="why">Improves on reverse optimization because reverse optimization only gives the market's view; editing those returns by hand makes mean–variance weights jump to extreme, unintuitive mixes. Black–Litterman adjusts all returns consistently through their correlations, so the allocation stays diversified and anchored to market weights while still reflecting your views. Its mathematics is beyond the curriculum's scope.</span> | 3.11 |
| Quick cheat: which way does each model run? | **MVO: R → W** · **Reverse optimization: W → R** · **Black–Litterman: W → R, + views → R\* → W\***<br><span class="words"><b>In words:</b> Mean–variance optimization takes returns and gives weights. Reverse optimization runs it backwards: takes weights and gives returns. Black–Litterman is not a weights model: it starts from the reverse-optimized returns, blends in your views to get new returns, and only then does MVO turn those into weights.</span><br><span class="sym">Where: R = expected returns; W = asset allocation weights; R* = Black–Litterman returns; W* = the weights MVO gives from R*</span><br><span class="why">Trap: "Black–Litterman = returns in, weights out" is wrong; that is MVO. The curriculum calls Black–Litterman "really a model for deriving a set of expected returns" that then feed an optimizer. Hook: MVO goes forward, reverse optimization goes backward, Black–Litterman goes backward, picks up a view, then forward again.</span> | 3.11 |
| Risk parity | $w_i \times \operatorname{Cov}(R_i, R_P) = \dfrac{1}{n}\,\sigma_P^2$<br><span class="words"><b>In words:</b> Each asset's weight × its covariance with the portfolio = portfolio variance ÷ number of assets (equal risk shares).</span><br><span class="sym">Where: $w_i$ = weight of asset $i$; $\operatorname{Cov}(R_i, R_P)$ = covariance of asset $i$ with the portfolio; $n$ = number of assets; $\sigma_P^2$ = portfolio variance</span><br><span class="why">Sets weights so that each asset's weight times its covariance with the portfolio equals one n-th of portfolio variance, on the idea that a portfolio is diversified when every asset contributes the same risk.</span><br><span class="fun"><b>Fun side.</b> Bridgewater built its All Weather portfolio on this idea in 1996. Its weak spot showed in 2022, when stocks and bonds fell together: equal risk only diversifies when the risks don't move as one. Read: Bridgewater, "The All Weather Story".</span> | 3.12 |
| Marginal contribution to risk | $MCTR_i = \beta_{i,P}\times\sigma_P$<br><span class="words"><b>In words:</b> Marginal contribution to risk = the asset's beta to the portfolio × portfolio volatility.</span><br><span class="sym">Where: $MCTR_i$ = marginal contribution of asset $i$ to total risk; $\beta_{i,P}$ = beta of asset $i$ measured against the portfolio; $\sigma_P$ = portfolio volatility</span><br><span class="why">Measures how much portfolio volatility rises for a small increase in an asset's weight as its beta to the portfolio times portfolio volatility, which is the derivative of portfolio risk with respect to that weight.</span><br><span class="fun"><b>Fun side.</b> Why beta to the portfolio: adding a little more of an asset changes portfolio risk in proportion to how it moves with the portfolio, not how volatile it is alone. Because the weighted betas add up to 1 ($\sum w_i \beta_{i,P} = 1$), the ACTRs add up exactly to $\sigma_P$: risk splits into parts that sum to the whole.</span> | 3.12 |
| Absolute contribution to risk | $ACTR_i = w_i\times MCTR_i$<br><span class="words"><b>In words:</b> Absolute contribution to risk = the asset's weight × its marginal contribution to risk.</span><br><span class="sym">Where: $ACTR_i$ = absolute contribution of asset $i$ to total risk; $w_i$ = weight of asset $i$</span><br><span class="why">Measures the amount of total risk one asset accounts for as its weight times its marginal contribution, on the property that these contributions add up exactly to portfolio volatility.</span> | 3.12 |
| Excess return to MCTR | $\dfrac{E(R_i)-R_f}{MCTR_i}$, equal across assets at the optimum<br><span class="words"><b>In words:</b> At the optimum, every asset's (expected return − risk-free rate) ÷ marginal contribution to risk is the same, and equals the portfolio's Sharpe ratio.</span><br><span class="sym">Where: $E(R_i)$ = expected return of asset $i$; $R_f$ = risk-free rate; $MCTR_i$ = marginal contribution to total risk</span><br><span class="why">Tests whether a risk budget is optimal by comparing each asset's excess return per unit of marginal risk, because at the optimum all the ratios equal the portfolio's Sharpe ratio and no shift of weight can improve it.</span> | 3.12 |

## Chapter 5 · Asset Allocation with Real-World Constraints

| Formula | Expression | Notes |
| --- | -------- | - |
| After-tax return | $r_{at} = r_{pt}\,(1-t)$<br><span class="words"><b>In words:</b> After-tax return = pre-tax return × (1 − tax rate).</span><br><span class="sym">Where: $r_{at}$ = after-tax return; $r_{pt}$ = pre-tax return; $t$ = tax rate</span><br><span class="why">Converts a pre-tax expected return to after-tax by multiplying by (1 − t), on the simplifying assumption that returns are taxed every year at one rate.</span> | 3.14 |
| After-tax volatility | $\sigma_{at} = \sigma_{pt}\,(1-t)$<br><span class="words"><b>In words:</b> After-tax volatility = pre-tax volatility × (1 − tax rate).</span><br><span class="sym">Where: $\sigma_{at}$ = after-tax volatility; $\sigma_{pt}$ = pre-tax volatility; $t$ = tax rate</span><br><span class="why">Shows that tax scales volatility by (1 − t) as well, because the tax authority shares in losses as it shares in gains.</span> | 3.14 |
| Tax-deferred account value | $V_{at} = V_{pt}\,(1-t_{\text{withdrawal}})$<br><span class="words"><b>In words:</b> After-tax value = pre-tax value × (1 − tax rate at withdrawal).</span><br><span class="sym">Where: $V_{at}$ = after-tax value; $V_{pt}$ = pre-tax value; $t_{\text{withdrawal}}$ = tax rate paid when money is withdrawn</span><br><span class="why">Restates a tax-deferred account at its after-tax value by multiplying by one minus the tax rate at withdrawal, because part of the balance already belongs to the tax authority.</span> | 3.14 |
| After-tax rebalancing range | $RR_{at} = \dfrac{RR_{pt}}{1-t}$<br><span class="words"><b>In words:</b> Rebalancing range for a taxable account = range for a tax-exempt account ÷ (1 − tax rate).</span><br><span class="sym">Where: $RR_{at}$ = rebalancing range for a taxable account; $RR_{pt}$ = range for a tax-exempt account; $t$ = tax rate</span><br><span class="why">Widens the rebalancing range of a taxable account by dividing the pre-tax range by (1 − t), on the basis that the same pre-tax drift produces a smaller after-tax deviation in risk.</span><br><span class="fun"><b>Fun side.</b> Why divide by $(1 - t)$: the government absorbs $t$ of every gain and loss, so a pre-tax drift of $x$ is only $x(1 - t)$ of after-tax risk. To tolerate the same after-tax risk, the band can stretch to $x \div (1 - t)$.</span> | 3.13 |
| Rebalancing corridors | Decision rule, no formula<br><span class="why">Sets how far a weight may drift before it is rebalanced by weighing the cost of trading against the cost of being off target: wider for higher transaction costs, risk tolerance and correlation, narrower for higher volatility.</span><br><span class="why"><b>Also:</b> trending (momentum) markets favour wider bands, letting winners run; mean-reverting markets favour narrower ones.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 3.13 |
| Behavioural biases | Table of six biases and remedies<br><span class="why">Matches each of six allocation biases (loss aversion, illusion of control, mental accounting, representativeness, framing and availability) to a remedy, on the basis that a named bias can be offset by a rule in the investment process.</span> | 3.15 |

# Book 2 — Portfolio Construction

## Chapter 1 · Overview of Equity Portfolio Management

| Formula | Expression | Notes |
| --- | -------- | - |
| Concentration (HHI) | $HHI = \sum w_i^2$<br><span class="words"><b>In words:</b> Concentration = the sum of every weight squared.</span><br><span class="sym">Where: $HHI$ = Herfindahl-Hirschman index; $w_i$ = weight of stock $i$</span><br><span class="why">Measures how concentrated a portfolio or index is as the sum of squared weights, because squaring makes large positions count more than proportionally.</span><br><span class="fun"><b>Fun side.</b> Why square the weights: squaring makes big positions count far more than small ones. Equal weights across $N$ stocks give $N \times (1/N)^2 = 1/N$, which is why $1/HHI$ reads as "how many equal-weighted stocks this behaves like".</span> | 5.1 |
| Effective number of stocks | $\dfrac{1}{HHI}$<br><span class="words"><b>In words:</b> Effective number of stocks = 1 ÷ concentration (HHI).</span><br><span class="sym">Where: $HHI$ = sum of squared weights</span><br><span class="why">Converts concentration into the number of equally weighted stocks that would give the same HHI by taking its reciprocal, so that an index can be judged by how many names really drive it.</span><br><span class="fun"><b>Fun side.</b> 1/HHI turns a concentration index into a count you can picture: HHI = 0.05 behaves like 20 equal-weighted stocks, however many names the portfolio holds. Competition authorities use the same index to judge mergers.</span> | 5.1 |
| Excess return | $R_P - R_B$<br><span class="words"><b>In words:</b> Excess return = portfolio return − benchmark return.</span><br><span class="sym">Where: $R_P$ = portfolio return; $R_B$ = benchmark return</span><br><span class="why">Measures the manager's result against the benchmark as portfolio return minus benchmark return, on the premise that active management is judged against the passive alternative.</span> | 5.1 |
| Tracking error | $\sigma\,(R_P - R_B)$<br><span class="words"><b>In words:</b> Tracking error = the standard deviation of (portfolio return − benchmark return).</span><br><span class="sym">Where: $\sigma(\cdot)$ = standard deviation of; $R_P$ = portfolio return; $R_B$ = benchmark return</span><br><span class="why">Measures how consistently the portfolio follows its benchmark as the standard deviation of excess returns, on the basis that active risk is the variability of the active bet's payoff.</span><br><span class="fun"><b>Fun side.</b> Why the volatility of the difference, not the difference of volatilities: two portfolios can have exactly the same volatility and still drift apart every month. Tracking error asks how far apart you move, which is what a benchmark-relative client cares about.</span> | 5.1 |

## Chapter 2 · Overview of Fixed-Income Portfolio Management

**How these formulas connect: building a bond's expected return, then levering it.** Yield income and rolldown give the rolling yield; duration and convexity turn views on rates and spreads into price changes; credit losses and currency complete the expected return, which leverage then magnifies.

![Building a bond's expected return, then levering it](diagrams/flow-fi-return.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Modified duration | $\dfrac{\text{MacDur}}{1 + \text{yield per period}}$<br><span class="words"><b>In words:</b> Modified duration = Macaulay duration ÷ (1 + yield per period).</span><br><span class="sym">Where: MacDur = Macaulay duration; yield per period = annual yield ÷ number of periods a year</span><br><span class="why">Estimates the percentage price change for a 1% change in yield by dividing Macaulay duration by one plus the yield per period, which comes from differentiating the bond price with respect to its yield.</span> | 4.2 |
| Money duration | $MV \times \text{ModDur}$<br><span class="words"><b>In words:</b> Money duration = market value × modified duration.</span><br><span class="sym">Where: $MV$ = market value; ModDur = modified duration</span><br><span class="why">Converts duration into currency terms as market value times modified duration, so that price sensitivity can be added across positions of different size.</span> | 4.2 |
| Price value of a basis point | $MV \times \text{ModDur} \times 0.0001$<br><span class="words"><b>In words:</b> Basis point value = market value × modified duration × 0.0001.</span><br><span class="sym">Where: $MV$ = market value; ModDur = modified duration; 0.0001 = one basis point</span><br><span class="why">Gives the money gained or lost for a one basis point change in yield as market value times modified duration times 0.0001, which is money duration scaled to one basis point.</span><br><span class="fun"><b>Fun side.</b> Why × 0.0001: one basis point is 0.01%, which is 0.0001 as a decimal. MV × modified duration is the money change for a yield move of 1.00, that is 100%, which never happens; 0.0001 scales it down to one basis point.</span> | 4.2 |
| Portfolio duration, convexity | Market-value-weighted averages<br><span class="why">Approximates a portfolio's duration and convexity as the market-value-weighted averages of its bonds, on the assumption that the yield curve shifts in parallel.</span> | 4.2 |
| Effective duration | $\dfrac{PV_- - PV_+}{2\,\Delta\text{Curve}\,PV_0}$<br><span class="words"><b>In words:</b> Effective duration = (price if rates fall − price if rates rise) ÷ (2 × size of the shift × price today).</span><br><span class="sym">Where: $PV_-$ = price if the curve shifts down; $PV_+$ = price if it shifts up; $PV_0$ = price today; $\Delta\text{Curve}$ = size of the shift, as a decimal</span><br><span class="why">Measures rate sensitivity for bonds with uncertain cash flows by repricing the bond with the curve shifted down and up and dividing the price difference by twice the shift times the initial price, because embedded options make yield-based duration unreliable.</span><br><span class="fun"><b>Fun side.</b> Why the 2: the price gap $PV_- - PV_+$ spans a move down and a move up, two shifts in total. Dividing by $PV_0$ turns it into a percentage. You reprice the bond rather than use its cash flows because an embedded option changes the cash flows when rates move.</span> | 4.2 |
| Effective convexity | $\dfrac{PV_- + PV_+ - 2PV_0}{(\Delta\text{Curve})^2\,PV_0}$<br><span class="words"><b>In words:</b> Effective convexity = (price if rates fall + price if rates rise − 2 × price today) ÷ (size of the shift² × price today).</span><br><span class="sym">Where: $PV_-$ = price if the curve shifts down; $PV_+$ = price if it shifts up; $PV_0$ = price today; $\Delta\text{Curve}$ = size of the shift, as a decimal</span><br><span class="why">Measures how duration itself changes by using the same up and down repricing as (PV− + PV+ − 2PV0) over the shift squared times PV0, which is a numerical second derivative of price.</span><br><span class="fun"><b>Fun side.</b> Why $PV_- + PV_+ - 2PV_0$: it is how far the average of the two shocked prices sits above today's price. On a straight line that gap is zero. A bond whose price curve bends upwards gains more when yields fall than it loses when they rise; a callable bond can bend the other way.</span> | 4.2 |
| Expected return | Yield income + rolldown + $E(\Delta P \mid \Delta y)$ + $E(\Delta P \mid \Delta s)$ − credit losses ± currency<br><span class="words"><b>In words:</b> Expected return = risk-free rate + risk premium.</span><br><span class="sym">Where: $E(\Delta P \mid \Delta y)$ = expected price change given the view on yields; $E(\Delta P \mid \Delta s)$ = expected price change given the view on spreads</span><br><span class="why">Breaks a bond's expected return into yield income, rolldown, the price effects of yield and spread views, credit losses and currency, on the basis that each is a separate source that can be forecast in turn.</span> | 4.1 |
| Yield income | $\dfrac{\text{Annual coupon}}{\text{Price}}$<br><span class="words"><b>In words:</b> Yield income = annual coupon ÷ price.</span><br><span class="why">Measures the return from coupons alone as the annual coupon divided by the current price, on the assumption that nothing else changes.</span> | 4.1 |
| Rolldown return | $\dfrac{P_{\text{end}} - P_0}{P_0}$<br><span class="words"><b>In words:</b> Rolldown return = (price at the horizon if the curve does not move − price today) ÷ price today.</span><br><span class="sym">Where: $P_{\text{end}}$ = price at the horizon if the curve does not move; $P_0$ = price today</span><br><span class="why">Measures the price gain from a bond ageing along an unchanged upward-sloping curve as the projected end price minus today's price, divided by today's price.</span><br><span class="fun"><b>Fun side.</b> Why a bond gains with no change in rates: on an upward-sloping curve, a 5-year bond is a 4-year bond a year later, and 4-year yields are lower, so its price rises. You earn that just by holding it while it rolls down the curve.</span> | 4.1 |
| Rolling yield | Yield income + rolldown return<br><span class="why">Adds yield income and rolldown to give the return earned if the yield curve does not move, which is the carry of the position.</span> | 4.1 |
| Price change from yields | $-\text{ModDur}\cdot\Delta y + \tfrac12\,\text{Convexity}\cdot(\Delta y)^2$<br><span class="words"><b>In words:</b> % price change ≈ −modified duration × change in yield + ½ × convexity × change in yield².</span><br><span class="sym">Where: ModDur = modified duration; $\Delta y$ = expected change in yield, as a decimal</span><br><span class="why">Estimates the price effect of the manager's yield view as minus modified duration times the yield change plus half of convexity times the yield change squared, a second-order Taylor approximation of the price-yield curve.</span><br><span class="fun"><b>Fun side.</b> Convexity is why a barbell beats a bullet when yields move a lot, and why it isn't free: a barbell usually yields less than a bullet of the same duration. You pay for convexity the way you pay for insurance.</span> | 4.1 |
| Price change from spreads | $-\text{SpreadDur}\cdot\Delta s + \tfrac12\,\text{SpreadCon}\cdot(\Delta s)^2$<br><span class="words"><b>In words:</b> % price change ≈ −spread duration × change in spread + ½ × spread convexity × change in spread².</span><br><span class="sym">Where: SpreadDur = spread duration; SpreadCon = spread convexity; $\Delta s$ = expected change in spread, as a decimal</span><br><span class="why">Estimates the price effect of a spread view in the same way, using spread duration and spread convexity with the expected change in spread.</span> | 4.1 |
| Foreign bond return | $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$<br><span class="words"><b>In words:</b> Return in your currency = (1 + return in the foreign currency) × (1 + change in the currency) − 1.</span><br><span class="sym">Where: $R_{DC}$ = return in domestic currency; $R_{FC}$ = return in the foreign currency; $R_{FX}$ = percentage change in the value of the foreign currency</span><br><span class="why">Converts a return earned in foreign currency into domestic currency as (1 + R_FC)(1 + R_FX) − 1, because the asset return and the currency return compound.</span> | 4.1 |
| Currency return | Unhedged $\dfrac{E(S) - S_0}{S_0}$; hedged $\dfrac{F - S_0}{S_0}$<br><span class="words"><b>In words:</b> Unhedged: (expected future spot − spot today) ÷ spot today. Hedged: (forward rate − spot today) ÷ spot today.</span><br><span class="sym">Where: $E(S)$ = expected future spot rate; $S_0$ = spot rate today; $F$ = forward rate</span><br><span class="why">Measures the currency part of return as the expected move in spot if unhedged, or as the forward premium (F − S0)/S0 if hedged, since a forward locks in the rate at which the proceeds convert.</span> | 4.1 |
| Leveraged return | $r_P = r_I + \dfrac{V_B}{V_E}\,(r_I - r_B)$<br><span class="words"><b>In words:</b> Return on equity = asset return + (borrowed ÷ equity) × (asset return − borrowing rate).</span><br><span class="sym">Where: $r_P$ = return on the investor's own capital; $r_I$ = return on the invested assets; $r_B$ = borrowing cost; $V_B$ = amount borrowed; $V_E$ = the investor's own capital</span><br><span class="why">Gives the return on the equity of a leveraged portfolio as the asset return plus debt-to-equity times the gap between the asset return and the borrowing cost, on the fact that borrowed money earns the asset return but costs the borrowing rate.</span><br><span class="fun"><b>Fun side.</b> Orange County, California, 1994: its treasurer borrowed through reverse repos to buy more bonds, betting rates would stay low. Rates rose, $r_I$ fell below $r_B$, the leverage term turned negative, and the county lost more than USD 1.5 billion and filed for bankruptcy.</span> | 4.3 |
| Futures leverage | $\dfrac{\text{Notional} - \text{Margin}}{\text{Margin}}$<br><span class="words"><b>In words:</b> Futures leverage = (notional value − margin) ÷ margin.</span><br><span class="why">Measures the leverage in a futures position as the notional exposure beyond the margin posted, divided by that margin, because margin is the only capital committed.</span><br><span class="fun"><b>Fun side.</b> Why notional minus margin: the margin is your own money and the rest of the exposure is effectively borrowed. Margin of 5% of notional gives (100 − 5) ÷ 5 = 19 times borrowed money on top of your own.</span> | 4.3 |
| Repo interest | $\text{Principal}\times r_{\text{repo}}\times\dfrac{\text{days}}{360}$<br><span class="words"><b>In words:</b> Repo interest = amount borrowed × repo rate × days ÷ 360.</span><br><span class="sym">Where: $r_{\text{repo}}$ = repo rate, annualised</span><br><span class="why">Calculates the cost of repo financing as principal times the repo rate times days over 360, which is the money-market simple-interest convention.</span> | 4.3 |
| Securities-lending rebate rate | Collateral earnings rate − securities lending rate<br><span class="why">Gives the rate the lender pays back on cash collateral as the collateral earnings rate minus the securities lending rate, so the lender's fee is the gap it keeps.</span><br><span class="fun"><b>Fun side.</b> Why a rebate: the borrower posts cash collateral; the lender invests it and hands back the interest minus a fee for the loan. For a stock everyone wants to short the fee is high, and the rebate can turn negative: the borrower then pays the lender on top of its own collateral.</span> | 4.3 |
| Cash-flow matching | Par of longest bond $= \dfrac{\text{Final liability}}{1 + \text{coupon rate}}$<br><span class="words"><b>In words:</b> Face value of the longest bond = final liability ÷ (1 + that bond's coupon rate).</span><br><span class="why">Sizes the longest bond so that its final principal and coupon exactly pay the last liability, as that liability divided by one plus the coupon rate, and then works backwards through the earlier liabilities.</span><br><span class="fun"><b>Fun side.</b> Why divide by 1 + coupon: in its final year the longest bond pays its last coupon and its par together, so par × (1 + coupon) must equal the final liability. Then you work backwards year by year, counting the coupons each bond pays into earlier years.</span> | 4.4 |
| Convexity identity | $\dfrac{\text{MacDur}^2 + \text{MacDur} + \text{Dispersion}}{(1+\text{CF yield})^2}$<br><span class="words"><b>In words:</b> Convexity = (Macaulay duration² + Macaulay duration + dispersion) ÷ (1 + cash-flow yield)².</span><br><span class="sym">Where: MacDur = Macaulay duration; Dispersion = variance of the times to the cash flows; CF yield = cash flow yield, the internal rate of return of the portfolio</span><br><span class="why">Approximates convexity from Macaulay duration and the dispersion of cash flows, on the insight that for the same duration, cash flows spread further apart give more convexity.</span><br><span class="fun"><b>Fun side.</b> Why dispersion appears: convexity is a weighted average of $t(t+1) = t^2 + t$, and the average of $t^2$ equals the average $t$ squared plus the variance of $t$. So two portfolios with the same duration differ in convexity only by how spread out their cash flows are: the barbell's extra convexity in one line.</span> | 4.2 |

## Chapter 3 · Asset Allocation to Alternative Investments

| Formula | Expression | Notes |
| --- | -------- | - |
| Unsmoothed return | $r_t = \dfrac{R_t - s\,R_{t-1}}{1 - s}$, where $s$ = serial correlation<br><span class="words"><b>In words:</b> True return = (reported return − serial correlation × last reported return) ÷ (1 − serial correlation).</span><br><span class="sym">Where: $r_t$ = true return in period $t$; $R_t$ = reported return in period $t$; $s$ = serial correlation of reported returns</span><br><span class="why">Recovers the true return from a smoothed series as (R_t − s·R_t−1)/(1 − s) by inverting the smoothing model with the serial correlation s, on the basis that reported returns are a blend of true and past returns.</span> | 3.5 |
| Private-fund NAV | $NAV_t = NAV_{t-1}(1+G) + C_t - D_t$<br><span class="words"><b>In words:</b> NAV this year = last year's NAV × (1 + growth rate) + capital called − distributions.</span><br><span class="sym">Where: $NAV_t$ = net asset value at the end of year $t$; $G$ = growth rate of the fund's investments; $C_t$ = capital contributions in year $t$; $D_t$ = distributions in year $t$</span><br><span class="why">Projects a private fund's NAV as last year's NAV grown at rate G plus capital contributions minus distributions, which is the cash-flow model used to plan the liquidity of a commitment programme.</span><br><span class="fun"><b>Fun side.</b> This is the Takahashi-Alexander model, built at the Yale endowment to forecast capital calls and distributions for its private-equity programme, so that it would never become a forced seller. Read: Takahashi and Alexander, "Illiquid Alternative Asset Fund Modeling" (2002).</span> | 8.3 |
| Capital calls | $C_t = RC_t\,(CC - PIC_t)$<br><span class="words"><b>In words:</b> Capital called = call rate × (committed capital − capital already paid in).</span><br><span class="sym">Where: $C_t$ = capital called in year $t$; $RC_t$ = rate of contribution in year $t$; $CC$ = capital committed; $PIC_t$ = capital paid in so far</span><br><span class="why">Forecasts the year's capital call as the contribution rate for that year times the commitment not yet paid in, on the pattern that managers draw down capital in stages.</span> | 8.3 |
| Distributions | $D_t = RD_t\,[NAV_{t-1}(1+G)]$<br><span class="words"><b>In words:</b> Distributions = distribution rate × last year's NAV grown by the growth rate.</span><br><span class="sym">Where: $D_t$ = distributions in year $t$; $RD_t$ = rate of distribution in year $t$; $G$ = growth rate</span><br><span class="why">Forecasts the year's distributions as the distribution rate times the NAV after growth, on the pattern that the rate rises as the fund ages and exits its investments.</span> | 8.3 |

<div class="pagebreak"></div>

## Chapter 4 · An Overview of Private Wealth Management

Left out, because you removed private wealth from the notes. The official 2027 outline still
lists this chapter as tested. Its formulas are human capital, accrual-tax and deferred-tax future
values, and tax drag.

| Formula | Expression | Notes |
| --- | -------- | - |
| Meeting real spending needs: grow or melt | Fixed income in real terms $= \text{Income}\times(1-\pi)^T$ · Portfolio in real terms $= V_0\,[1+r(1-t)]^T(1-\pi)^T$ · Payout $=$ portfolio $\times$ dividend yield $\times (1 - t_{div})$<br><span class="words"><b>In words:</b> Money either grows or melts. Melt: inflation removes buying power, so multiply by (1 − inflation) for each year. Grow: invested money is multiplied by (1 + after-tax return) for each year. Expenses "in real terms": leave alone. Fixed income "not indexed": melt only. Portfolio: grow and melt. Then: gap = expenses − melted income; the portfolio's after-tax payout must be bigger than the gap.</span><br><span class="sym">Where: $\pi$ = inflation; $T$ = years; $V_0$ = portfolio market value today (not the cost basis); $r$ = return; $t$ = tax rate on that return, 0 while gains are not realised; $t_{div}$ = tax rate on dividends</span><br><span class="why">Hook: melt the income, find the gap, grow-and-melt the portfolio, compare. Cost basis and the capital gains tax rate are used only when the investor sells. Removing inflation by dividing by (1 + inflation) is the exact version and gives nearly the same number; use the form your curriculum prints.</span> | — |

<div class="rflow">

**Worked example, "can Robert meet a real need of 170,000 in 10 years?"** Portfolio 5,000,000 (cost 2,000,000), growth 7% not realised, dividends 2% taxed at 30%, business income 130,000 not indexed, inflation 3%.

Melt the income: 130,000 × 0.97¹⁰ = 95,865. Gap: 170,000 − 95,865 = 74,135.

Grow and melt the portfolio: 5,000,000 × 1.07¹⁰ × 0.97¹⁰ = 5,000,000 × 1.4506 = 7,253,000. Payout: 2% × (1 − 30%) = 1.4% × 7,253,000 = 101,500.

101,500 > 74,135, so yes.

*Check before the exam:* one question bank's answer key subtracts the two factors (1.07¹⁰ − 0.97¹⁰ = 1.2297, payout 86,081). Subtracting multipliers gives nonsense over one year (1.07 − 0.97 = 0.10), so this sheet multiplies. The conclusion is "yes" either way; confirm the equation in the curriculum's Private Wealth chapter.

*Not used:* the cost basis and the 25% capital gains tax (he is not selling), the real estate and the life expectancy.

</div>

**Human capital, financial capital and economic net worth across the life stages** (Private Wealth Management, financial stages of life). Model answer for "discuss" (6 marks): only the sentences that score, one direction and one reason for each of the three.

<div class="rflow">

**Human capital.** It declines as she approaches and enters retirement, because fewer years of employment income remain.

Her advisory work slows the decline, but that income is uncertain and will diminish, so the decline continues.

**Financial capital.** Before retirement it keeps growing, because her business and investments keep generating profits.

In retirement it declines, because she draws it down for spending, donations and inheritance (decumulation).

**Total wealth.** It may rise at first, because growth in financial capital more than offsets the fall in human capital.

It eventually declines, because human capital falls sharply and financial capital is converted into donations and inheritance.

</div>

<p style="text-align:center"><img src="diagrams/wealth-life-cycle.png" alt="Wealth over a lifetime: human capital, financial capital and economic net worth" style="width:84%"></p>

## Chapter 5 · Portfolio Management for Institutional Investors

**How these formulas connect: three institutions, three chains.** Each institution has its own chain: a pension plan compares assets with obligations, an endowment blends two spending rules, and a bank's leverage turns asset and liability risk into the risk of its equity.

![Three institutions, three chains](diagrams/flow-institutions.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Funded ratio | $\dfrac{\text{Fair value of plan assets}}{PV(\text{DB obligations})}$<br><span class="words"><b>In words:</b> Funded ratio = fair value of plan assets ÷ present value of the pension obligations.</span><br><span class="sym">Where: $PV$ = present value; DB = defined benefit</span><br><span class="why">Shows whether a defined benefit plan can meet its promises as the fair value of plan assets divided by the present value of the obligations, on the basis that the plan exists to pay those liabilities.</span> | 8.1 |
| Funded status | Plan assets − $PV$(DB obligations)<br><span class="words"><b>In words:</b> Funded status = plan assets − present value of the pension obligations.</span><br><span class="sym">Where: $PV$ = present value; DB = defined benefit</span><br><span class="why">States the same position in currency as plan assets minus the present value of obligations, so that a surplus or deficit is read directly.</span> | 8.1 |
| Constant-growth spending | $\text{Spending}_{t+1} = \text{Spending}_t\,(1+\text{inflation})$<br><span class="words"><b>In words:</b> Next year's spending = this year's spending × (1 + inflation).</span><br><span class="why">Sets next year's spending as this year's spending grown by inflation, which gives the institution a stable real budget at the cost of ignoring the portfolio's market value.</span> | 8.1 |
| Market-value spending | $\text{Spending}_{t+1} = \text{spending rate}\times\text{average AUM}$<br><span class="words"><b>In words:</b> Next year's spending = spending rate × average assets under management.</span><br><span class="sym">Where: AUM = assets under management, usually averaged over three to five years</span><br><span class="why">Sets spending as a fixed rate times average assets under management, on the basis that payouts tied to a smoothed market value stay affordable without swinging with every market move.</span> | 8.1 |
| Hybrid spending | $w\,(\text{constant growth}) + (1-w)\,(\text{market value})$<br><span class="words"><b>In words:</b> Spending = weight × constant-growth amount + (1 − weight) × market-value amount.</span><br><span class="sym">Where: $w$ = weight on the constant-growth rule, from 0 to 1</span><br><span class="why">Blends the constant-growth and market-value rules with a weight w, on the idea that a budget should be both stable from year to year and tied to what the endowment can sustain.</span><br><span class="fun"><b>Fun side.</b> Yale's own rule is a hybrid: about 80% of last year's spending grown with inflation, plus 20% of a target rate times market value. The idea goes back to James Tobin (1974): an endowment should treat today's and tomorrow's generations equally.</span> | 8.1 |
| Foundation minimum spending | At least about 5% of assets a year (US private foundations), plus expenses<br><span class="why">Sets a floor on a US private foundation's annual spending, which raises its liquidity needs and return target compared with a university endowment, whose spending rate net of donations is lower.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 8.1 |
| Duration of equity | $D_E = \left(\dfrac{A}{E}\right) D_A - \left(\dfrac{A}{E} - 1\right) D_L\left(\dfrac{\Delta i}{\Delta y}\right)$<br><span class="words"><b>In words:</b> Duration of equity = (assets ÷ equity) × duration of assets − (assets ÷ equity − 1) × duration of liabilities × (move in liability yields per move in asset yields).</span><br><span class="sym">Where: $D_E$, $D_A$, $D_L$ = duration of equity, assets and liabilities; $A$ = assets; $E$ = equity; $\Delta i/\Delta y$ = change in liability rates for a one-unit change in asset yields</span><br><span class="why">Measures how sensitive a bank's or insurer's equity is to interest rates as leveraged asset duration minus leveraged liability duration scaled by how much liability rates move with asset yields, which follows from equity being assets minus liabilities.</span><br><span class="fun"><b>Fun side.</b> The US savings-and-loan crisis of the 1980s was this formula on a national scale: thrifts funded 30-year fixed-rate mortgages with short-term deposits, then rates soared. SVB repeated the pattern in 2023. With $A/E$ = 10, a 1% fall in assets wipes out 10% of equity.</span> | 8.2 |
| Variance of equity | $\left(\dfrac{A}{E}\right)^2\sigma^2_{A} + \left(\dfrac{A}{E}-1\right)^2\sigma^2_{L} - 2\left(\dfrac{A}{E}\right)\left(\dfrac{A}{E}-1\right)\rho\,\sigma_{A}\,\sigma_{L}$<br><span class="words"><b>In words:</b> Variance of equity = (assets ÷ equity)² × variance of assets + (assets ÷ equity − 1)² × variance of liabilities − 2 × (assets ÷ equity) × (assets ÷ equity − 1) × correlation × volatility of assets × volatility of liabilities.</span><br><span class="sym">Where: $A/E$ = leverage, assets over equity; $\sigma_A$ = volatility of asset value; $\sigma_L$ = volatility of liability value; $\rho$ = correlation between the two</span><br><span class="why">Measures the volatility of equity capital from leverage, the volatilities of assets and liabilities and their correlation, which is the variance of assets minus liabilities expressed per unit of equity.</span><br><span class="fun"><b>Fun side.</b> Why the minus sign: the bank is long its assets and short its liabilities, so when they move together the losses cancel. It is the same reason any hedge works, and the same minus sign that makes falling correlation narrow a rebalancing band.</span> | 8.2 |
| Change in equity value | $\%\Delta E = M \times \%\Delta A - (M - 1) \times \%\Delta L$, with $M = A/E$<br><span class="words"><b>In words:</b> % change in equity = leverage multiplier × % change in assets − (leverage multiplier − 1) × % change in liabilities.</span><br><span class="sym">Where: $\%\Delta E$, $\%\Delta A$, $\%\Delta L$ = percentage changes in the values of equity, assets and liabilities; $M$ = leverage multiplier, assets ÷ equity</span><br><span class="why">Gives the percentage change in a bank's or insurer's equity as leverage times the change in assets minus (leverage − 1) times the change in liabilities, because equity is assets minus liabilities and $L/E = M - 1$.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 8.2 |
| Equity capital ratio | $\dfrac{E}{A}$<br><span class="words"><b>In words:</b> Equity capital ratio = equity ÷ assets.</span><br><span class="sym">Where: $E$ = equity; $A$ = assets</span><br><span class="why">Measures the capital cushion as equity divided by assets, which is the inverse of leverage and shows how large a loss in assets the institution can absorb.</span> | 8.2 |

## Chapter 6 · Trading Costs and Electronic Markets

| Formula | Expression | Notes |
| --- | -------- | - |
| Midquote | $\dfrac{\text{Bid} + \text{Ask}}{2}$<br><span class="words"><b>In words:</b> Midquote = (bid + ask) ÷ 2.</span><br><span class="why">Estimates the fair price at the moment of a trade as the average of the best bid and the best ask, on the basis that the true price lies between what buyers bid and sellers ask.</span> | 5.2 |
| Effective spread | Buy: $2\times(\text{trade price} - \text{midquote})$. Sell: reverse the bracket<br><span class="words"><b>In words:</b> Effective spread = 2 × (trade price − midquote) for a buy; 2 × (midquote − trade price) for a sell.</span><br><span class="why">Measures the round-trip cost actually paid as twice the distance between the trade price and the midquote, because trades can execute inside or outside the quoted spread.</span><br><span class="fun"><b>Fun side.</b> In Michael Lewis's "Flash Boys", a company spends hundreds of millions of dollars on a straighter fibre cable from Chicago to New Jersey to shave a few milliseconds, because whoever is fastest earns the spread and everyone else pays it.</span> | 5.2 |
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
| Arithmetic excess return | $R - B$<br><span class="words"><b>In words:</b> Arithmetic excess return = portfolio return − benchmark return.</span><br><span class="sym">Where: $R$ = portfolio return; $B$ = benchmark return</span><br><span class="why">Measures value added as portfolio return minus benchmark return, the simple difference that is easy to explain and that arithmetic attribution effects add up to.</span> | 7.2 |
| Geometric excess return | $\dfrac{R - B}{1 + B}$<br><span class="words"><b>In words:</b> Geometric excess return = (portfolio return − benchmark return) ÷ (1 + benchmark return).</span><br><span class="sym">Where: $R$ = portfolio return; $B$ = benchmark return</span><br><span class="why">Measures value added as (R − B)/(1 + B), the gain relative to the wealth the benchmark would have produced, which compounds correctly across periods and currencies.</span><br><span class="fun"><b>Fun side.</b> Why divide by $1 + B$: it compares ending wealth, $(1+R) \div (1+B) - 1$, which simplifies to $(R - B) \div (1 + B)$. Unlike $R - B$, it compounds neatly from period to period.</span> | 7.2 |
| Factor-model attribution | $R - B = \sum_i(\beta_{P,i} - \beta_{B,i})F_i + \text{security selection}$<br><span class="words"><b>In words:</b> Active return = sum over factors of (portfolio's factor exposure − benchmark's exposure) × factor return + security selection.</span><br><span class="sym">Where: $\beta_{P,i}$ = the portfolio's sensitivity to factor $i$; $\beta_{B,i}$ = the benchmark's sensitivity to factor $i$; $F_i$ = return of factor $i$</span><br><span class="why">Explains excess return as the sum of active factor exposures times factor returns plus security selection, on the basis that returns are driven by exposures to common factors.</span> | 7.2 |
| Kinds of attribution | Micro vs macro · returns-based, holdings-based, transactions-based<br><span class="why">Micro attribution looks at a single manager's decisions; macro attribution looks at the fund sponsor's decisions (asset allocation, choice of managers). Returns-based attribution uses only total returns and regressions (easiest, least precise); holdings-based uses beginning-of-period holdings (misses trades during the period); transactions-based also uses every trade (most precise, needs the most data).</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 7.2 |
| Carhart four-factor model | $R_P - R_f = a_P + b_1\,RMRF + b_2\,SMB + b_3\,HML + b_4\,WML + \varepsilon$<br><span class="words"><b>In words:</b> Excess return = skill + exposure to the market + to size + to value + to momentum, each × that factor's return, + noise.</span><br><span class="sym">Where: $RMRF$ = market excess return; $SMB$ = small minus big (size); $HML$ = high minus low book-to-price (value); $WML$ = winners minus losers (momentum); $a_P$ = the part not explained by the factors</span><br><span class="why">Splits a manager's excess return into exposures to market, size, value and momentum, so that only the intercept $a_P$ is credited as skill.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 7.2 |
| Allocation (Brinson-Fachler) | $A_i = (w_i - W_i)(B_i - B)$<br><span class="words"><b>In words:</b> Allocation = (portfolio weight − benchmark weight) × (sector's benchmark return − total benchmark return).</span><br><span class="sym">Where: $w_i$ = portfolio weight in sector $i$; $W_i$ = benchmark weight in sector $i$; $B_i$ = benchmark return of sector $i$; $B$ = total benchmark return</span><br><span class="why">Measures the value added by over- or underweighting a sector as the weight difference times the sector benchmark's return in excess of the total benchmark, so that overweighting pays only when the sector beats the overall benchmark.</span> | 7.1 |
| Allocation (Brinson-Hood-Beebower) | $A_i = (w_i - W_i)\,B_i$<br><span class="words"><b>In words:</b> Allocation = (portfolio weight − benchmark weight) × sector's benchmark return.</span><br><span class="sym">Where: $w_i$ = portfolio weight in sector $i$; $W_i$ = benchmark weight in sector $i$; $B_i$ = benchmark return of sector $i$</span><br><span class="why">Measures the allocation effect as the weight difference times the sector benchmark return itself, the original version in which any overweight of a sector with a positive return counts as positive.</span><br><span class="fun"><b>Fun side.</b> Brinson, Hood and Beebower's 1986 study found that asset allocation explained about 94% of the <i>variation</i> in pension funds' returns over time. It is endlessly misquoted as "asset allocation explains 94% of returns", which is a different claim.</span> | 7.1 |
| Selection | $S_i = W_i\,(R_i - B_i)$<br><span class="words"><b>In words:</b> Selection = benchmark weight × (portfolio's sector return − benchmark's sector return).</span><br><span class="sym">Where: $W_i$ = benchmark weight in sector $i$; $R_i$ = portfolio return in sector $i$; $B_i$ = benchmark return of sector $i$</span><br><span class="why">Measures the value added by picking securities within a sector as the benchmark weight times the gap between portfolio and benchmark sector returns, holding the weight at benchmark so that it isolates the selection decision.</span> | 7.1 |
| Interaction | $I_i = (w_i - W_i)(R_i - B_i)$<br><span class="words"><b>In words:</b> Interaction = (portfolio weight − benchmark weight) × (portfolio's sector return − benchmark's sector return).</span><br><span class="sym">Where: $w_i$ = portfolio weight in sector $i$; $W_i$ = benchmark weight; $R_i$ = portfolio return in sector $i$; $B_i$ = benchmark return of sector $i$</span><br><span class="why">Captures the joint effect of weighting and selecting as the weight difference times the return difference, the leftover term that makes allocation, selection and interaction sum to the excess return.</span> | 7.1 |
| Return decomposition | $P = M + (B - M) + (P - B)$: market + style + active<br><span class="words"><b>In words:</b> Portfolio return = market return + (style benchmark − market) + (portfolio − style benchmark).</span><br><span class="sym">Where: $P$ = portfolio return; $M$ = return of the broad market index; $B$ = return of the manager's benchmark</span><br><span class="why">Splits a manager's return into the market return, the style return of the benchmark over the market and the active return of the portfolio over the benchmark, on the basis that only the last part reflects skill.</span> | 7.2 |
| Sharpe ratio | $\dfrac{R_P - R_f}{\sigma_P}$<br><span class="words"><b>In words:</b> Sharpe ratio = (portfolio return − risk-free rate) ÷ portfolio volatility.</span><br><span class="sym">Where: $R_P$ = portfolio return; $R_f$ = risk-free rate; $\sigma_P$ = standard deviation of portfolio returns</span><br><span class="why">Measures return per unit of total risk as excess return over the risk-free rate divided by the standard deviation of returns, on the capital market line where total risk is what an undiversified investor bears.</span><br><span class="fun"><b>Fun side.</b> William Sharpe called it the "reward-to-variability ratio" in 1966. The name "Sharpe ratio" stuck later, and he wrote it up under that name in 1994.</span> | 7.3 |
| Treynor ratio | $\dfrac{R_P - R_f}{\beta_P}$<br><span class="words"><b>In words:</b> Treynor ratio = (portfolio return − risk-free rate) ÷ portfolio beta.</span><br><span class="sym">Where: $R_P$ = portfolio return; $R_f$ = risk-free rate; $\beta_P$ = portfolio beta to the market</span><br><span class="why">Measures return per unit of systematic risk as excess return over the risk-free rate divided by beta, on the CAPM premise that a diversified investor is paid only for market risk.</span><br><span class="fun"><b>Fun side.</b> Why beta and not volatility: for a portfolio that is one piece of a diversified whole, only the market risk it brings survives; its own diversifiable risk washes out. Use Treynor for a slice and Sharpe for the investor's whole portfolio.</span> | 7.3 |
| Information ratio | $\dfrac{R_P - R_B}{\sigma_{R_P - R_B}}$<br><span class="words"><b>In words:</b> Information ratio = (portfolio return − benchmark return) ÷ tracking error.</span><br><span class="sym">Where: $R_P$ = portfolio return; $R_B$ = benchmark return; $\sigma_{R_P - R_B}$ = tracking error</span><br><span class="why">Measures the consistency of active management as average excess return over the benchmark divided by tracking error, on the basis that skill is active return earned per unit of active risk.</span> | 7.3 |
| Appraisal ratio | $\dfrac{\alpha}{\sigma_\varepsilon}$, with $\sigma_\varepsilon = \sqrt{\sigma_P^2 - \beta^2\sigma_M^2}$<br><span class="words"><b>In words:</b> Appraisal ratio = alpha ÷ residual volatility, where residual variance = total variance − beta² × market variance.</span><br><span class="sym">Where: $\alpha$ = alpha; $\sigma_\varepsilon$ = residual risk, the volatility not explained by the market; $\sigma_P$ = portfolio volatility; $\beta$ = portfolio beta; $\sigma_M$ = market volatility</span><br><span class="why">Measures the reward for security selection as alpha divided by the standard deviation of residual returns, because alpha is earned by taking risk that is not explained by the market.</span><br><span class="fun"><b>Fun side.</b> Why $\sigma_\varepsilon$: alpha is earned by taking risk the market doesn't explain, so it is judged against exactly that risk. The square root strips the market's share out of total variance: $\sigma_P^2 - \beta^2\sigma_M^2$ is what is left.</span> | 7.3 |
| Alpha | $\alpha = R_P - \left[R_f + \beta_P (R_M - R_f)\right]$<br><span class="words"><b>In words:</b> Alpha = portfolio return − [risk-free rate + beta × (market return − risk-free rate)].</span><br><span class="sym">Where: $R_P$ = portfolio return; $R_f$ = risk-free rate; $\beta_P$ = portfolio beta; $R_M$ = market return</span><br><span class="why">Measures return beyond what the portfolio's market exposure explains as the actual return minus the CAPM required return, on the basis that beta exposure can be bought cheaply and is not skill.</span> | 7.3 |
| Sortino ratio | $\dfrac{R_P - r_T}{\sigma_{\text{down}}}$<br><span class="words"><b>In words:</b> Sortino ratio = (portfolio return − target return) ÷ downside deviation.</span><br><span class="sym">Where: $R_P$ = portfolio return; $r_T$ = target (minimum acceptable) return; $\sigma_{\text{down}}$ = downside deviation</span><br><span class="why">Measures return per unit of harmful risk as return over a target rate divided by downside deviation, on the view that investors mind only the volatility that falls below their target.</span><br><span class="fun"><b>Fun side.</b> Popularised by Frank Sortino (Sortino and van der Meer, "Downside Risk", 1991), because investors don't mind upside surprises. Divide by all $N$ periods: dividing only by the bad months makes the risk look worse than it is.</span> | 7.3 |
| Downside deviation | $\sigma_{\text{down}} = \sqrt{\tfrac1N\sum \min(r_t - r_T,\,0)^2}$<br><span class="words"><b>In words:</b> Downside deviation = square root of (sum of squared shortfalls below the target ÷ number of all periods).</span><br><span class="sym">Where: $r_t$ = return in period $t$; $r_T$ = target return; $N$ = number of periods</span><br><span class="why">Measures downside risk as the root mean square of the shortfalls below the target return, by counting returns above the target as zero.</span> | 7.3 |
| Upside / downside capture | $\dfrac{R_m}{R_B}$ in periods when $R_B \ge 0$ / when $R_B < 0$<br><span class="words"><b>In words:</b> Capture = manager's average return ÷ benchmark's average return, in the months the benchmark rose (upside) or fell (downside).</span><br><span class="sym">Where: $R_m$ = the manager's return; $R_B$ = benchmark return</span><br><span class="why">Measures how much of the benchmark's gains and losses a manager takes part in as the manager's return divided by the benchmark's return in up periods and in down periods separately.</span> | 7.4 |
| Capture ratio | $\dfrac{\text{Upside capture}}{\text{Downside capture}}$<br><span class="words"><b>In words:</b> Capture ratio = upside capture ÷ downside capture.</span><br><span class="why">Summarises the asymmetry of a manager's returns as upside capture divided by downside capture, where a value above one means the manager keeps more of the gains than of the losses.</span> | 7.4 |
| Maximum drawdown | $\min\left(\dfrac{V_t - V_{\text{peak}}}{V_{\text{peak}}},\,0\right)$<br><span class="words"><b>In words:</b> Maximum drawdown = the largest fall from a previous peak: (value − peak value) ÷ peak value, at its worst.</span><br><span class="sym">Where: $V_t$ = portfolio value at time $t$; $V_{\text{peak}}$ = highest value reached before $t$</span><br><span class="why">Measures the worst loss from a peak to the following trough as the lowest value of (V_t − V_peak)/V_peak, on the basis that investors judge risk by the largest fall they had to live through.</span> | 7.4 |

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
| Time-weighted return | $r_{TWR} = (1+r_1)(1+r_2)\cdots(1+r_n) - 1$<br><span class="words"><b>In words:</b> Time-weighted return = (1 + return of sub-period 1) × (1 + return of sub-period 2) × … − 1.</span><br><span class="sym">Where: $r_1 \ldots r_n$ = returns of the sub-periods between external cash flows</span><br><span class="why">Measures the manager's performance by linking sub-period returns between external cash flows, which removes the effect of the size and timing of flows that the manager does not control.</span><br><span class="fun"><b>Fun side.</b> Why chain-link sub-periods: each sub-period return is earned on the money actually there, so a client's well- or badly-timed deposit can't flatter or punish the manager. That is why GIPS wants it: the manager is judged on the decisions the manager controls.</span> | 7.8 |
| Modified Dietz | $\dfrac{V_1 - V_0 - CF}{V_0 + \sum_i CF_i\,w_i}$<br><span class="words"><b>In words:</b> Return = (end value − start value − net client money in) ÷ (start value + each cash flow × the share of the period it was invested).</span><br><span class="sym">Where: $V_0$ = value at the start; $V_1$ = value at the end; $CF$ = total net external cash flow; $CF_i$ = cash flow $i$; $w_i$ = share of the period that cash flow $i$ was invested</span><br><span class="why">Approximates the period return without daily valuations as the gain net of cash flows divided by beginning value plus day-weighted cash flows, on the assumption that each flow earns the return for the part of the period it was invested.</span><br><span class="fun"><b>Fun side.</b> Peter Dietz proposed it in 1966 for pension funds, when a true time-weighted return meant valuing the portfolio at every cash flow, which nobody could do by hand. The weight is a shortcut for "how long was the money there?"</span> | 7.8 |
| Cash-flow weight | $w_i = \dfrac{CD - D_i}{CD}$<br><span class="words"><b>In words:</b> Weight of a cash flow = (days in the period − day it arrived) ÷ days in the period.</span><br><span class="sym">Where: $w_i$ = weight of cash flow $i$; $CD$ = calendar days in the period; $D_i$ = day on which cash flow $i$ occurred</span><br><span class="why">Gives each cash flow the fraction of the period it was in the portfolio, as calendar days minus the day of the flow over calendar days, so that later flows count for less.</span><br><span class="fun"><b>Fun side.</b> Why $CD - D_i$: money arriving on day $D_i$ was invested only for the remaining days of the period. A deposit early in the month counts almost fully; one on the last day hardly at all.</span> | 7.8 |
| Modified IRR | $V_1 = \sum_i CF_i\,(1+r)^{w_i} + V_0\,(1+r)$<br><span class="words"><b>In words:</b> End value = start value × (1 + rate) + each cash flow × (1 + rate) raised to its cash-flow weight; solve for the rate.</span><br><span class="sym">Where: $r$ = the rate being solved for; $V_0$, $V_1$ = values at the start and the end; $CF_i$ = cash flow $i$; $w_i$ = its cash-flow weight</span><br><span class="why">Finds the single rate that grows the beginning value and each weighted cash flow to the ending value, a money-weighted return that reflects the timing of flows the manager does control.</span> | 7.8 |
| Composite return, method 1 | Portfolio returns weighted by beginning values<br><span class="why">Calculates a composite's return by weighting each portfolio's return by its beginning value, on the basis that larger portfolios represent more of the strategy's assets.</span> | 7.8 |
| Composite return, method 2 | Weighted by beginning values + weighted cash flows<br><span class="why">Calculates the composite return by weighting each portfolio by its beginning value plus weighted cash flows, so that money added during the period is counted for the time it was invested.</span> | 7.8 |
| Composite return, method 3 | Aggregate method: Modified Dietz on the whole composite<br><span class="why">Calculates the composite return by treating all its portfolios as one and applying Modified Dietz to the total, on the basis that the composite is the strategy seen as a single account.</span> | 7.8 |
| Dispersion, equal-weighted | $\sqrt{\tfrac1n\sum(r_i - \bar r)^2}$<br><span class="words"><b>In words:</b> Dispersion = square root of the average squared gap between each portfolio's return and the mean return.</span><br><span class="sym">Where: $r_i$ = return of portfolio $i$; $\bar r$ = equal-weighted mean return; $n$ = number of portfolios</span><br><span class="why">Measures how differently portfolios in a composite performed as the standard deviation of their returns around the equal-weighted mean, so that a prospect can see how consistently the strategy was applied.</span> | 7.8 |
| Dispersion, asset-weighted | $\sqrt{\sum w_i (r_i - \bar r_{aw})^2}$<br><span class="words"><b>In words:</b> Dispersion = square root of the asset-weighted average squared gap from the asset-weighted mean return.</span><br><span class="sym">Where: $w_i$ = portfolio $i$'s share of composite assets; $r_i$ = its return; $\bar r_{aw}$ = asset-weighted mean return</span><br><span class="why">Measures the same spread with each portfolio weighted by its assets around the asset-weighted mean, on the basis that large portfolios matter more to the composite result.</span> | 7.8 |

<!-- return-flows:start -->
<div class="pagebreak"></div>

## How to solve any return question: step-by-step flows

<div class="rflow">

**Step 0 · Which return does the question want?** Read the stem for these cues, then go to that flow.

| The stem says | Use | Flow |
| --- | --- | --- |
| Values at every cash-flow date; "time-weighted"; the client controls the flows | True time-weighted return | A |
| Only start and end values plus the dates of the flows | Modified Dietz | B |
| "Money-weighted", "internal rate of return"; closed-end, fixed-life or illiquid fund; the firm controls the flows | Money-weighted return | C |
| Several portfolios; "composite return"; method 1, 2 or 3 | Composite return | D |
| Several periods; "annualised", "cumulative" | Linking and annualising | E |
| "Net of fees", "gross of fees" | Fee adjustment | F |
| A benchmark return is given | Excess return | G |
| "Internal dispersion"; six or more portfolios | Dispersion | H |
| Foreign assets; a currency move | Return in your own currency | I |

</div>

<div class="rflow">

**A · True time-weighted return.** Measures the manager, because the client's timing cannot help or hurt.

1. List every external cash flow and its date. Each one starts a new sub-period.
2. For each sub-period: start value = value **right after** the previous flow; end value = value **just before** the next flow.
3. Sub-period return: $r_k = \dfrac{\text{end} - \text{start}}{\text{start}}$.
4. Chain-link: $r_{TWR} = (1 + r_1)(1 + r_2)\cdots(1 + r_n) - 1$.

*Example:* start 100; worth 102 just before a deposit of 20; worth 121 just before a withdrawal of 10; ends at 113. Sub-periods: $102/100 - 1 = 2.00\%$, $121/122 - 1 = -0.82\%$, $113/111 - 1 = 1.80\%$. TWR $= 1.0200 \times 0.9918 \times 1.0180 - 1 = \mathbf{2.99\%}$.

*Traps:* starting a sub-period from the value **before** the flow (102 instead of 122); adding the sub-period returns instead of compounding them.

</div>

<div class="rflow">

**B · Modified Dietz.** Gain ÷ the average money at work, when you lack values at each flow.

1. Net client flow: $CF$ = contributions − withdrawals.
2. Gain: $V_1 - V_0 - CF$. Take the client's money out; a deposit is not a profit.
3. Weight of each flow: $w_i = \dfrac{CD - D_i}{CD}$, the share of the period **left** after it arrived.
4. Average money at work: $V_0 + \sum_i CF_i\,w_i$, with withdrawals negative.
5. Return $= \dfrac{\text{gain}}{\text{average money at work}}$.

*Example:* 30 days; start 100; +20 on day 10; −10 on day 24; end 113. Gain $= 113 - 100 - 10 = 3$. Weights $20/30$ and $6/30$. Money at work $= 100 + 20 \times 0.667 - 10 \times 0.2 = 111.33$. Return $= 3 / 111.33 = \mathbf{2.69\%}$.

*Traps:* using the day gone ($10/30$) instead of the time left ($20/30$); forgetting to subtract the flow in the gain; giving a withdrawal a positive sign. A flow on the last day has a weight of 0.

</div>

<div class="rflow">

**C · Money-weighted return (IRR).** Measures the investor's own experience, including the timing of flows; allowed under GIPS only when the firm controls the flows.

1. Draw a timeline from the **investor's** side: money put in is negative, money taken out (and the final value) is positive.
2. Enter the flows in the calculator's cash-flow worksheet: $CF_0 = -V_0$, each later contribution negative, each withdrawal positive, the last flow + the ending value.
3. Compute IRR. It is per period: if the periods are quarters, annualise as $(1 + r)^4 - 1$.
4. If the question uses the Modified IRR form, solve $V_1 = \sum_i CF_i (1+r)^{w_i} + V_0 (1+r)$ for $r$ by trial.

*Example:* invest 100; add 50 at the end of year 1 (the portfolio was worth 110 just before); worth 170 at the end of year 2. Cash flows $-100, -50, +170$, so IRR $= \mathbf{7.76\%}$ a year. The time-weighted return is $\sqrt{1.10 \times 170/160} - 1 = 8.11\%$ a year: the client added money just before the weaker year, which pulls the money-weighted return down.

*Traps:* mixing up signs; forgetting the final value; quoting a quarterly IRR as annual.

</div>

<div class="rflow">

**D · Composite return.** A weighted average of the portfolios in the composite; the three methods differ only in the weights.

1. **Which portfolios count?** Every actual, fee-paying, discretionary portfolio managed to the strategy. New ones join by the firm's documented policy; terminated ones stay in through the last full period they were managed.
2. Work out each portfolio's return (Modified Dietz or time-weighted).
3. Weight them:
   - **Method 1:** by beginning values, $\dfrac{V_{0,j}}{\sum V_0}$.
   - **Method 2:** by beginning value plus weighted flows, $\dfrac{V_{0,j} + \sum CF_{ij}w_i}{\text{total of the same}}$.
   - **Method 3 (aggregate):** add up all the values and flows and run Modified Dietz once on the totals.
4. Weighted average of the returns (methods 1 and 2), or the single result (method 3).

*Example:* A: start 100, money at work 111.33, return 2.69%; B: start 50, no flows, return 2.00%. Method 1: $\tfrac{100}{150} \times 2.69 + \tfrac{50}{150} \times 2.00 = \mathbf{2.46\%}$. Method 2: $\tfrac{111.33}{161.33} \times 2.69 + \tfrac{50}{161.33} \times 2.00 = \mathbf{2.48\%}$. Method 3: $\tfrac{(113 + 51) - 150 - 10}{161.33} = \mathbf{2.48\%}$.

*Traps:* equal-weighting the portfolios; leaving out a terminated portfolio for a period it was fully managed; moving a portfolio between composites to improve the result. Methods 2 and 3 always agree when the portfolios use Modified Dietz.

</div>

<div class="rflow">

**E · Linking and annualising.**

1. Link sub-period returns geometrically: $(1 + r_1)(1 + r_2)\cdots - 1$ = cumulative return.
2. Annualise only if the period is **a year or longer**: $(1 + \text{cumulative})^{1/\text{years}} - 1$. Under GIPS, returns for periods shorter than a year must not be annualised.

*Example:* a 3-year cumulative return of 25% is $1.25^{1/3} - 1 = \mathbf{7.72\%}$ a year, not $25 / 3 = 8.33\%$.

*Traps:* dividing by the number of years; annualising a 6-month return.

</div>

<div class="rflow">

**F · Gross vs net of fees.**

1. Gross-of-fees return is already **after transaction costs**.
2. Net-of-fees return = gross return − investment management fees.

*Example:* gross 8.0%, fee 1.0%: net about $\mathbf{7.0\%}$.

*Trap:* subtracting trading costs again, or treating gross-of-fees as before trading costs.

</div>

<div class="rflow">

**G · Excess return.**

1. Arithmetic: $R - B$.
2. Geometric: $\dfrac{1 + R}{1 + B} - 1 = \dfrac{R - B}{1 + B}$, which compares ending wealth and compounds neatly over periods.

*Example:* $R = 7.2\%$, $B = 6.4\%$: arithmetic $\mathbf{0.80\%}$, geometric $1.072 / 1.064 - 1 = \mathbf{0.75\%}$.

</div>

<div class="rflow">

**H · Internal dispersion.** Required when the composite holds **six or more portfolios for the full year**.

1. List the portfolio returns and their mean (equal-weighted, or asset-weighted by beginning assets).
2. Square each deviation from the mean.
3. Average them: divide by $n$ (equal-weighted) or weight by assets.
4. Take the square root.

*Example:* returns 5, 6, 7, 8, 9, 7%: mean 7; squared deviations 4, 1, 0, 1, 4, 0; average $10 / 6 = 1.67$; dispersion $\sqrt{1.67} = \mathbf{1.29\%}$.

</div>

<div class="rflow">

**I · Return in your own currency.**

1. $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$, with $R_{FX}$ the change in the value of the foreign currency.

*Example:* euro equities +8%, euro −3% against the dollar: $1.08 \times 0.97 - 1 = \mathbf{4.76\%}$, not 5%.

</div>

<div class="rflow">

**The same three checks for every return answer:** (1) Did I take the client's own money out of the gain? (2) Did I weight each flow by the time it was invested? (3) Did I compound rather than add? Hook: "Gain ÷ money at work; compound, don't add."

</div>
<!-- return-flows:end -->

<!-- table-questions:start -->
<div class="pagebreak"></div>

## GIPS return tables: 10 exam-style questions

Same layout as the curriculum's Practice Problems 4 and 8–10 (Performance Measurement, GIPS module, p.182–183), with fresh numbers. Worked answers follow the questions. Give returns to two decimal places; amounts in euros.

<div class="rflow">

**Before you start.** Weighting factor $w_i = \dfrac{CD - D_i}{CD}$, where $D_i$ is the day of the month the flow arrives (8 August in a 31-day month gives $23/31 = 0.742$). Modified Dietz $R = \dfrac{V_1 - V_0 - CF}{V_0 + \sum CF_i\,w_i}$. Revaluing for a large cash flow: $r_1 = \dfrac{\text{value before flow}}{V_0} - 1$, $r_2 = \dfrac{V_1}{\text{value after flow}} - 1$, then $(1 + r_1)(1 + r_2) - 1$.

</div>

**Q1 · Revaluing for large cash flows** (like Practice Problem 4)

| Date | Fair value | External cash flow | Fair value post cash flow |
| --- | ---: | ---: | ---: |
| 31 March 2025 | 500,000 | | |
| 30 April 2025 | 512,000 | | |
| 14 May 2025 | 503,000 | +60,000 | 563,000 |
| 31 May 2025 | 571,000 | | |
| 19 June 2025 | 580,000 | −45,000 | 535,000 |
| 30 June 2025 | 529,000 | | |

Calculate the return for April, May, June and the second quarter of 2025, revaluing for large cash flows ("large" is more than 5% of portfolio value).

**Q2 · One flow is large, one is not**

| Date | Fair value | External cash flow | Fair value post cash flow |
| --- | ---: | ---: | ---: |
| 30 June 2025 | 1,176,000 | | |
| 31 July 2025 | 1,200,000 | | |
| 12 August 2025 | not valued | −60,000 | not valued |
| 31 August 2025 | 1,158,000 | | |
| 9 September 2025 | 1,170,000 | +250,000 | 1,420,000 |
| 30 September 2025 | 1,401,000 | | |

The firm defines a large cash flow as 10% or more of portfolio value and uses Modified Dietz for months without one. Calculate the return for July, August, September and the third quarter of 2025.

**Q3 · Work out the weighting factors yourself**

| November 2025 (30 days) | Cash flow weighting factor | Amount |
| --- | ---: | ---: |
| Fair value, 31 October | | 3,400,000 |
| External cash flow, 4 November | ? | +250,000 |
| External cash flow, 13 November | ? | −120,000 |
| External cash flow, 26 November | ? | +90,000 |
| Fair value, 30 November | | 3,690,000 |

None of the flows is large. Calculate the three weighting factors and the November return using the Modified Dietz formula.

**Questions 4–6 · A three-portfolio composite** (like Practice Problems 8–10). A eurozone balanced composite holds three portfolios (€ millions); October has 31 days.

| | Cash flow weighting factor | X | Y | Z |
| --- | ---: | ---: | ---: | ---: |
| Fair value as of 30 September | | 62.4 | 141.2 | 96.8 |
| External cash flows: 6 October | 0.806 | | −12.0 | |
| External cash flows: 15 October | 0.516 | 8.0 | | |
| External cash flows: 27 October | 0.129 | | −4.0 | 6.5 |
| Fair value as of 31 October | | 71.9 | 128.1 | 104.2 |

**Q4.** Calculate the October returns of X, Y and Z using the Modified Dietz formula.

**Q5.** Calculate the October composite return by asset-weighting the portfolio returns using beginning-of-period values.

**Q6.** Calculate the October composite return using a method that reflects both beginning-of-period values and external cash flows. Check it with the Aggregate Return method.

**Q7 · Which portfolios count?** A firm's European Equity composite: new portfolios join at the start of their first full month; terminated portfolios stay in through their last full month; minimum size €5 million. December (€ millions):

| Portfolio | Facts for December | Beginning value | December return |
| --- | --- | ---: | ---: |
| P1 | Fee-paying, discretionary, managed all month | 18.0 | 1.20% |
| P2 | Fee-paying, discretionary, managed all month | 7.5 | 0.80% |
| P3 | Funded on 9 December | 12.0 at funding | 1.60% |
| P4 | Fee-paying, discretionary, managed all month | 4.2 | 2.10% |
| P5 | Client terminated on 11 December | 10.0 | −0.40% |
| P6 | From 1 December, the client must approve every trade in advance | 9.3 | 0.50% |

Decide which portfolios belong in the composite for December, then calculate the composite return using beginning values.

**Q8 · Same manager, two clients, two answers** (like Exhibits 2–4). Two portfolios are managed identically and track the same market, which moves from 100 (1 March) to 92 (10 March) to 107 (22 March) to 104 (31 March). Both start March (31 days) at 200,000 and each receives a 50,000 contribution.

| Portfolio | Contribution date | Value just before | Value just after | Value 31 March |
| --- | --- | ---: | ---: | ---: |
| Alpha | 10 March | 184,000 | 234,000 | 264,522 |
| Beta | 22 March | 214,000 | 264,000 | 256,598 |

(a) Calculate each portfolio's true time-weighted return and its Modified Dietz return. (b) Explain the difference, and say which return GIPS requires here.

<div class="pagebreak"></div>

**Questions 9–10 · Internal dispersion** (like Exhibit 7). A composite held seven portfolios for the whole of 2025 (€ millions):

| Portfolio | A | B | C | D | E | F | G |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Beginning value | 14.2 | 9.8 | 22.5 | 6.1 | 11.4 | 17.9 | 8.1 |
| 2025 return | 7.85% | 6.92% | 8.40% | 5.31% | 7.12% | 8.05% | 6.48% |

**Q9.** Calculate the high/low, the range and the equal-weighted standard deviation of returns.

**Q10.** Calculate the asset-weighted mean return and the asset-weighted standard deviation. If only five portfolios had been in the composite for the full year, would the firm have to present internal dispersion?

<div class="pagebreak"></div>

## GIPS return tables: worked answers

Flow for every table: is the flow large? Yes → revalue on the flow date and chain the pieces. No → Modified Dietz.

<div class="rflow">

**Q1 · April 2.40% · May −0.36% · June 0.44% · quarter 2.48%.** Both flows are large: $60{,}000/503{,}000 = 11.9\%$ and $45{,}000/580{,}000 = 7.8\%$.

April: $512{,}000/500{,}000 - 1 = 2.40\%$.

May: $503{,}000/512{,}000 - 1 = -1.76\%$; $571{,}000/563{,}000 - 1 = 1.42\%$; $0.9824 \times 1.0142 - 1 = -0.36\%$.

June: $580{,}000/571{,}000 - 1 = 1.58\%$; $529{,}000/535{,}000 - 1 = -1.12\%$; $1.0158 \times 0.9888 - 1 = 0.44\%$.

Quarter: $1.0240 \times 0.9964 \times 1.0044 - 1 = 2.48\%$. *Trap:* the second piece starts from the value **after** the flow (563,000, not 503,000).

</div>

<div class="rflow">

**Q2 · July 2.04% · August 1.55% · September −0.32% · quarter 3.29%.**

July: $1{,}200{,}000/1{,}176{,}000 - 1 = 2.04\%$.

August: $60{,}000/1{,}200{,}000 = 5\%$, below 10%, so not valued on 12 August: Modified Dietz. Gain $= 1{,}158{,}000 - 1{,}200{,}000 + 60{,}000 = 18{,}000$; weight $(31 - 12)/31 = 0.613$; denominator $= 1{,}200{,}000 - 60{,}000 \times 0.613 = 1{,}163{,}226$; return $1.55\%$. *Trap:* −3.50% if you forget to add back the withdrawal.

September: $250{,}000/1{,}170{,}000 = 21.4\%$, large: $1{,}170{,}000/1{,}158{,}000 - 1 = 1.04\%$; $1{,}401{,}000/1{,}420{,}000 - 1 = -1.34\%$; $1.0104 \times 0.9866 - 1 = -0.32\%$ (Modified Dietz would say −0.53%).

Quarter: $1.0204 \times 1.0155 \times 0.9968 - 1 = 3.29\%$.

</div>

<div class="rflow">

**Q3 · factors 0.867, 0.567, 0.133 · November 1.97%.** Factors: $(30 - 4)/30$, $(30 - 13)/30$, $(30 - 26)/30$.

Net flow $= 220{,}000$; gain $= 3{,}690{,}000 - 3{,}400{,}000 - 220{,}000 = 70{,}000$.

Denominator $= 3{,}400{,}000 + 250{,}000 \times 0.867 - 120{,}000 \times 0.567 + 90{,}000 \times 0.133 = 3{,}560{,}667$; return $= 1.97\%$.

</div>

<div class="rflow">

**Q4 · X 2.25% · Y 2.21% · Z 0.92%.**

X: gain $71.9 - 62.4 - 8.0 = 1.5$; denominator $62.4 + 8.0 \times 0.516 = 66.53$.

Y: gain $128.1 - 141.2 + 16.0 = 2.9$; denominator $141.2 - 12.0 \times 0.806 - 4.0 \times 0.129 = 131.01$. *Trap:* two withdrawals total −16.0, so the gain adds back +16.0.

Z: gain $104.2 - 96.8 - 6.5 = 0.9$; denominator $96.8 + 6.5 \times 0.129 = 97.64$.

**Q5 · 1.81%.** $\dfrac{62.4 \times 2.25 + 141.2 \times 2.21 + 96.8 \times 0.92}{300.4}$.

**Q6 · 1.80%.** $\dfrac{66.53 \times 2.25 + 131.01 \times 2.21 + 97.64 \times 0.92}{295.17}$. Aggregate: $\dfrac{304.2 - 300.4 - (-1.5)}{295.17} = \dfrac{5.3}{295.17} = 1.80\%$, the same, as it always is with Modified Dietz.

</div>

<div class="rflow">

**Q7 · only P1 and P2 · 1.08%.** P3 out: not a full month (joins 1 January). P4 out: below €5m. P5 out: last full month was November, where it stays in the history. P6 out: pre-approval of every trade makes it non-discretionary, prospectively.

Composite $= \dfrac{18.0 \times 1.20 + 7.5 \times 0.80}{25.5} = 1.08\%$. *Trap:* 0.92% if you average all six.

</div>

<div class="rflow">

**Q8 · TWR 4.00% for both · Modified Dietz: Alpha 6.21%, Beta 3.08%.**

Alpha: $-8.00\%$ then $264{,}522/234{,}000 - 1 = 13.04\%$; TWR $= 0.92 \times 1.1304 - 1 = 4.00\%$. Modified Dietz $= \dfrac{14{,}522}{200{,}000 + 50{,}000 \times 21/31} = 6.21\%$.

Beta: $+7.00\%$ then $256{,}598/264{,}000 - 1 = -2.80\%$; TWR $= 1.07 \times 0.9720 - 1 = 4.00\%$. Modified Dietz $= \dfrac{6{,}598}{200{,}000 + 50{,}000 \times 9/31} = 3.08\%$.

Why: same decisions, same 4% market, so 4.00% is right for both. Modified Dietz assumes steady growth through the month, so in a volatile market it credits Alpha for money added at the bottom and penalises Beta for money added at the top. A 25% flow is large, so GIPS requires valuing on the flow date and chaining: the true TWR.

</div>

<div class="rflow">

**Q9 · high 8.40%, low 5.31%, range 3.09% · equal-weighted SD 0.98%.** Mean $= 7.16\%$; $S_c = \sqrt{\tfrac{1}{n}\sum (r_i - \bar r)^2} = 0.98\%$ with $n = 7$. *Trap:* dividing by $n - 1$ gives 1.06%.

**Q10 · asset-weighted mean 7.54%, SD 0.87% · not required with five.** Weights (total 90.0): A 0.158, B 0.109, C 0.250, D 0.068, E 0.127, F 0.199, G 0.090. $\bar r_{aw} = \sum w_i r_i = 7.54\%$; $S = \sqrt{\sum w_i (r_i - 7.54)^2} = 0.87\%$, lower because the big portfolios sit close together and the outlier D is small. Dispersion is required only when **six or more** portfolios are in the composite for the full year.

</div>
<!-- table-questions:end -->

# Book 4 — Derivatives and Risk Management

## Chapter 1 · Options Strategies

**How these formulas connect: parity ties the option formulas together.** Put-call parity is the root: replace the stock with a forward and it becomes put-call-forward parity, and its left side is the protective put. Every strategy is then read through profit at expiry.

![Parity ties the option formulas together](diagrams/flow-options.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Put-call parity | $S_0 + p_0 = c_0 + \dfrac{X}{(1+r)^T}$<br><span class="words"><b>In words:</b> Stock + put = call + present value of the strike.</span><br><span class="sym">Where: $S_0$ = stock price today; $p_0$ = put price; $c_0$ = call price; $X$ = strike price; $r$ = risk-free rate; $T$ = time to expiry, in years</span><br><span class="why">Links the prices of a European call, a put, the stock and a bond by stating that stock plus put equals call plus the present value of the strike, because both packages have the same payoff at expiry and arbitrage forces equal prices.</span><br><span class="fun"><b>Fun side.</b> Options were already traded in Amsterdam in the 1680s: Joseph de la Vega's "Confusion of Confusions" (1688), the oldest book on stock trading, describes them. Parity is pure no-arbitrage: two packages with the same payoff must cost the same today.</span> | 6.1 |
| Put-call-forward parity | $\dfrac{F_0}{(1+r)^T} + p_0 = c_0 + \dfrac{X}{(1+r)^T}$<br><span class="words"><b>In words:</b> Present value of the forward price + put = call + present value of the strike.</span><br><span class="sym">Where: $F_0$ = forward price of the stock; $p_0$ = put price; $c_0$ = call price; $X$ = strike price; $r$ = risk-free rate; $T$ = time to expiry, in years</span><br><span class="why">Restates parity with the stock replaced by the present value of its forward price, on the basis that a forward is a costless way to hold the stock at expiry.</span><br><span class="fun"><b>Fun side.</b> Why $F_0 / (1+r)^T$ replaces $S_0$: holding the stock and holding a forward on it end in the same place, and the present value of the forward price is what the stock is worth today (ignoring dividends). Swap one for the other and parity still holds.</span> | 6.1 |
| Synthetic long forward | $c_0 - p_0 = \dfrac{F_0 - X}{(1+r)^T}$<br><span class="words"><b>In words:</b> Call − put = present value of (forward price − strike).</span><br><span class="sym">Where: $c_0$ = call price; $p_0$ = put price; $F_0$ = forward price; $X$ = strike price; $r$ = risk-free rate; $T$ = time to expiry, in years</span><br><span class="why">Shows that a long call plus a short put at the same strike costs the present value of the forward price minus the strike, because together the two options always buy the asset at the strike.</span><br><span class="fun"><b>Fun side.</b> Why a long call plus a short put is a forward: at the same strike, at expiry you buy at $X$ whatever happens. Above $X$ you exercise the call; below it you are assigned on the put. That is a forward at price $X$, so it is worth the present value of $F_0 - X$.</span> | 6.1 |
| Option premium | Intrinsic value + time value<br><span class="why">Splits an option's price into intrinsic value and time value, on the basis that the option is worth what it would pay if exercised now plus the value of what may still happen before expiry.</span> | 6.1 |
| Profit at expiry | Value at expiry − initial cost<br><span class="why">Measures the result of any option position as its value at expiry minus what it cost to set up, which separates the payoff from the premium paid or received.</span> | 6.2 |
| Annualised volatility | $\sigma_{\text{annual}} = \sigma_{\text{monthly}}\sqrt{\tfrac{252}{21}}$<br><span class="words"><b>In words:</b> Annual volatility = monthly volatility × square root of 12 (252 trading days ÷ 21 a month).</span><br><span class="sym">Where: 252 = trading days in a year; 21 = trading days in a month</span><br><span class="why">Converts volatility measured over one horizon into an annual figure by multiplying by the square root of the number of periods in a year, on the assumption that returns are independent so that variance grows with time.</span><br><span class="fun"><b>Fun side.</b> Why a square root: variances of independent periods add up, so variance grows with time and volatility with the square root of time. A year's variance is 12 times a month's; its volatility is only $\sqrt{12} \approx 3.5$ times.</span> | 6.3 |
| Volatility smile and skew | Smile: implied volatility higher for strikes far from the money on both sides. Skew: implied volatility higher for out-of-the-money puts than calls.<br><span class="why">Describes how implied volatility varies with the strike: a smile means both tails are priced as more likely than a normal distribution implies; a skew means crash protection (out-of-the-money puts) is in demand, so downside protection costs more.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 6.3 |
| Risk reversal | Long: buy OTM call + sell OTM put. Short: sell OTM call + buy OTM put.<br>Long, value at expiry: $\max(0, S_T - X_H) - \max(0, X_L - S_T) - (c - p)$<br><span class="words"><b>In words:</b> Long risk reversal = buy an out-of-the-money call and sell an out-of-the-money put (view: up, or puts too expensive). Short risk reversal = the reverse (view: down, or calls too expensive). Long payoff = call payoff − put payoff − net premium.</span><br><span class="sym">Where: $X_H$ = call strike, above today's price; $X_L$ = put strike, below it; $S_T$ = price at expiry; $c$ = call premium; $p$ = put premium</span><br><span class="why">Trick 1, the name follows the CALL: long risk reversal = long the call, short = short the call. Trick 2, a stock in disguise: a call minus a put at the same strike is a synthetic long forward (put–call parity), so a long risk reversal behaves like owning the stock with a flat gap between the strikes, and a short one like shorting it. Trick 3, sell what is expensive: steep put skew → sell the put → long risk reversal; call skew → sell the call → short risk reversal. Bonus: a collar = long stock + short risk reversal.</span> | 6.3 |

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

**Where:** $S_0$ = price paid for the stock; $X$ = strike price, with $X_L$ the lower and $X_H$ the higher strike; $c$ = call premium; $p$ = put premium; the subscripts $L$ and $H$ on a premium say which strike the option has

**Breakeven in words.** Covered call and collar: price paid for the stock − net premium received (or + net premium paid). Protective put: price paid + put premium. Bull call spread: lower strike + net premium paid. Bear put spread: higher strike − net premium paid. Bull put spread: higher strike − net premium received. Bear call spread: lower strike + net premium received. Long straddle: strike ± total premium (call + put), one breakeven on each side.

**How to rebuild any of them.** Premiums always net, because both are paid up front. At expiry only one option is alive: the put below its strike, the call above its strike. Collar: profit looks UP to the call strike (the ceiling), loss looks DOWN to the put strike (the floor). Straddle: you paid for both options but only one pays, so the price must move by the total premium.

**From breakeven to everything else.** Between the strikes, profit moves 1-for-1 with the stock price; at a strike the line goes flat. So maximum profit or loss = the distance from the breakeven to the strike where the line goes flat: on the winning side it is the maximum profit, on the losing side the maximum loss, and with no strike on that side it is unlimited (or runs down to a stock price of zero). Profit at any ending price: pull the price back to the nearest flat strike, then measure from the breakeven. Spread breakevens: calls climb from the low strike (lower strike + net premium); puts drop from the high strike (higher strike − net premium).

<div class="pagebreak"></div>

<p style="text-align:center"><img src="diagrams/option-breakeven.png" alt="From breakeven to maximum profit and maximum loss" style="width:60%"></p>

<div class="pagebreak"></div>

| Position | Delta | Gamma | Vega | Theta | When to use it, and why |
| --- | --- | --- | --- | --- | -------- |
| Covered call | $1 - \Delta_c$ | − | − | + | <span class="why">Shows the position's sensitivities as the stock's delta of 1 less the call's delta with negative gamma and vega and positive theta, because selling an option gives up convexity in exchange for time decay.</span> |
| Protective put | $1 + \Delta_p$ | + | + | − | <span class="why">Shows the position's sensitivities as the stock's delta of 1 plus the put's negative delta with positive gamma and vega and negative theta, because buying an option adds convexity and costs time decay.</span> |

**Where:** $\Delta_c$ = delta of the call, between 0 and 1; $\Delta_p$ = delta of the put, between −1 and 0; + or − = the sign of the position's exposure

Notes sections 6.2 and 6.3 cover these two tables.

## Chapter 2 · Swaps, Forwards, and Futures Strategies

**How these formulas connect: sizing a hedge: the same recipe for beta, duration and currency.** Every hedge is a gap divided by the exposure of one contract: a beta gap for equities, a BPV gap for interest rates, and for currency the exposure times a hedge ratio. The chart covers Chapters 2 and 3.

![Sizing a hedge: the same recipe for beta, duration and currency](diagrams/flow-hedge.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Which futures hedge? Start with what you are protecting | Deposit or loan → interest rate futures: amount ÷ contract size. Bond portfolio → bond futures: (target BPV − current BPV) ÷ futures BPV. Stock portfolio → index futures: (target beta − current beta) ÷ futures beta × (portfolio value ÷ contract value)<br><span class="words"><b>In words:</b> Three questions before any number. (1) What am I protecting? (2) What hurts me: rates up, rates down, or the market falling? (3) The hedge must gain when I am hurt; that decides buy or sell. Future depositor fears falling rates → buy interest rate futures; future borrower fears rising rates → sell. A complete hedge locks in the starting rate: total = locked-in rate × amount × days ÷ 360.</span><br><span class="sym">Where: BPV = basis point value; beta belongs only to stock portfolios; duration and BPV only to bonds; a futures quote of 97.50 means a rate of 2.50% (price = 100 − rate); target beta 0 = fully hedged = hedge ratio of 1</span><br><span class="why">Vignettes are shared by several questions, so most numbers on the page belong to a different question. Use a number only if you can say what it is for.</span> | 4.6 |
| Swap notional for a duration target | $N_S = \dfrac{MDUR_T - MDUR_P}{MDUR_S}\times MV_P$<br><span class="words"><b>In words:</b> Swap notional = (target duration − current duration) ÷ the swap's duration × portfolio value.</span><br><span class="sym">Where: $N_S$ = swap notional; $MDUR_T$ = target modified duration; $MDUR_P$ = modified duration of the portfolio; $MDUR_S$ = modified duration of the swap; $MV_P$ = market value of the portfolio</span><br><span class="why">Finds the swap notional that moves a portfolio to its target duration as the duration change needed times portfolio value divided by the swap's duration, on the basis that the swap must supply exactly the missing money duration.</span> | 4.6 |
| Money-market BPV | $\text{Face}\times\dfrac{\text{days}}{360}\times 0.0001$<br><span class="words"><b>In words:</b> Basis point value of a money-market instrument = face value × days ÷ 360 × 0.0001.</span><br><span class="sym">Where: Face = face value of the instrument; days = days to maturity</span><br><span class="why">Gives the value of one basis point on a money-market instrument as face value times days over 360 times 0.0001, the simple-interest sensitivity used for short-rate futures.</span> | 4.6 |
| Eurodollar futures price | 100 − annualised yield<br><span class="why">Quotes a short-rate futures contract as 100 minus the annualised yield, so that the price rises when the rate falls, as a bond's does.</span><br><span class="fun"><b>Fun side.</b> Why 100 minus the rate: so the contract behaves like a bond, with its price falling when rates rise. Traders can then apply the same instincts to rate futures as to bonds.</span> | 6.5 |
| Principal invoice amount | $\dfrac{\text{Futures settlement price}}{100}\times CF\times\text{Contract size}$<br><span class="words"><b>In words:</b> Invoice amount = futures settlement price ÷ 100 × conversion factor × contract size.</span><br><span class="sym">Where: $CF$ = conversion factor of the bond delivered</span><br><span class="why">Calculates what the buyer of a bond future pays on delivery as the settlement price over 100 times the conversion factor times the contract size, because the factor adjusts for which bond is delivered.</span> | 4.6 |
| Delivery gain or loss | Principal invoice amount − bond purchase value<br><span class="why">Measures the short's result from delivering a bond as the invoice amount received minus what the bond costs to buy, which is how the cheapest-to-deliver bond is identified.</span> | 4.6 |
| BPV hedge ratio | $\dfrac{BPV_T - BPV_P}{BPV_{CTD}}\times CF$<br><span class="words"><b>In words:</b> Number of bond futures = (target BPV − portfolio BPV) ÷ BPV of the cheapest-to-deliver bond × its conversion factor.</span><br><span class="sym">Where: $BPV_T$ = target basis point value; $BPV_P$ = portfolio basis point value; $BPV_{CTD}$ = basis point value of the cheapest-to-deliver bond; $CF$ = its conversion factor</span><br><span class="why">Finds the number of bond futures needed to reach a target BPV as the BPV gap divided by the cheapest-to-deliver bond's BPV times its conversion factor, because the futures contract moves with that bond.</span><br><span class="fun"><b>Fun side.</b> Why × CF: the futures price tracks the cheapest-to-deliver bond's price divided by its conversion factor, so one contract's BPV is $BPV_{CTD} \div CF$. Dividing the BPV gap by that is the same as multiplying by CF.</span> | 4.6 |
| Futures BPV | $BPV_F = \dfrac{BPV_{CTD}}{CF}$<br><span class="words"><b>In words:</b> BPV of one futures contract = BPV of the cheapest-to-deliver bond ÷ its conversion factor.</span><br><span class="sym">Where: $BPV_F$ = basis point value of one futures contract; $BPV_{CTD}$ = basis point value of the cheapest-to-deliver bond; $CF$ = its conversion factor</span><br><span class="why">Approximates the BPV of one futures contract as the BPV of the cheapest-to-deliver bond divided by its conversion factor, on the basis that the futures price tracks that bond's price divided by the factor.</span> | 4.6 |
| Currency futures needed | $\dfrac{\text{Required currency hedge}}{\text{Contract size}}$<br><span class="words"><b>In words:</b> Number of currency futures = amount of currency to hedge ÷ contract size.</span><br><span class="why">Finds the number of currency futures for a hedge as the amount to be hedged divided by the contract size, since each contract covers a fixed amount of foreign currency.</span> | 6.7 |
| Equity futures needed | $N_f = \left(\dfrac{\beta_T - \beta_S}{\beta_{f}}\right)\times\dfrac{S}{F}$<br><span class="words"><b>In words:</b> Number of equity futures = (target beta − current beta) ÷ beta of the futures × portfolio value ÷ (futures price × multiplier).</span><br><span class="sym">Where: $N_f$ = number of futures contracts (negative means sell); $\beta_T$ = target beta; $\beta_S$ = current beta of the portfolio; $\beta_f$ = beta of the futures; $S$ = market value of the portfolio; $F$ = value of one futures contract, price × multiplier</span><br><span class="why">Finds the number of equity futures that moves a portfolio from its current beta to a target beta as the beta gap over the futures beta times portfolio value over the futures contract value, on the basis that the contracts must supply the missing market exposure.</span><br><span class="fun"><b>Fun side.</b> Why $S / F$: $(\beta_T - \beta_S) \times S$ is the beta-weighted money you need to add or remove, and each contract delivers $\beta_f \times F$ of it. Divide one by the other and you have the number of contracts.</span> | 6.4 |
| Effective beta | $\dfrac{\%\Delta\text{Portfolio value}}{\%\Delta\text{Index value}}$<br><span class="words"><b>In words:</b> Effective beta = % change in portfolio value ÷ % change in the index.</span><br><span class="why">Checks a hedge after the fact as the portfolio's percentage change divided by the index's percentage change, which shows the beta that was actually achieved.</span> | 6.4 |
| Variance swap settlement | $\text{Variance notional}\times(\sigma^2 - X^2)$, with variance notional $= \dfrac{\text{Vega notional}}{2X}$<br><span class="words"><b>In words:</b> Settlement = variance notional × (realised volatility² − strike²), where variance notional = vega notional ÷ (2 × strike).</span><br><span class="sym">Where: $\sigma^2$ = realised variance; $X$ = strike, quoted as volatility, so $X^2$ is the strike variance</span><br><span class="why">Pays the difference between realised variance and the strike squared times the variance notional, where variance notional is vega notional over twice the strike, so that the payoff is linear in variance and convex in volatility.</span><br><span class="fun"><b>Fun side.</b> Why divide vega notional by $2X$: the slope of $X^2$ is $2X$, so near the strike a 1-point move in volatility moves variance by about $2X$, and $N_{var}$ = vega ÷ $2X$ makes that worth about one vega notional. The VIX itself is computed from a strip of options that replicates a variance swap. For the short side's nightmare, read about "Volmageddon" (February 2018).</span> | 6.6 |
| Variance swap value at time $t$ | $\dfrac{\text{Variance notional}\times(\sigma_t^2 - X^2)}{1 + r\times\frac{T-t}{T}}$<br><span class="words"><b>In words:</b> Value today = variance notional × (expected variance over the whole life − strike²) ÷ (1 + interest rate × time left ÷ total time).</span><br><span class="sym">Where: $\sigma_t^2$ = expected variance over the whole life (the blended variance below); $X$ = strike volatility; $r$ = interest rate; $T$ = life of the swap; $t$ = time elapsed</span><br><span class="why">Values a running variance swap as the variance notional times the gap between expected variance to expiry and the strike squared, discounted for the time remaining, on the basis that only the expected final payoff has value.</span> | 6.6 |
| Blended variance | $\sigma^2_t = \tfrac{t}{T}\,\sigma^2_{\text{realised}} + \tfrac{T-t}{T}\,\sigma^2_{\text{implied}}$<br><span class="words"><b>In words:</b> Expected variance over the whole life = (time elapsed ÷ total time) × realised variance so far + (time left ÷ total time) × implied variance.</span><br><span class="sym">Where: $t$ = time elapsed; $T$ = life of the swap; $\sigma^2_{\text{realised}}$ = variance realised so far; $\sigma^2_{\text{implied}}$ = implied variance for the time left</span><br><span class="why">Estimates the variance expected over the whole life of the swap as the time-weighted average of the variance realised so far and the implied variance for the time left, because variance adds across time.</span><br><span class="fun"><b>Fun side.</b> Why blend variances, not volatilities: variance adds across time; volatility doesn't. Half a year at 12 and half at 20 gives a variance of 272, a volatility of about 16.5, above the 16 you get by averaging the volatilities.</span> | 6.6 |
| Converting fixed and floating exposures | Floating-rate liability or fixed-rate asset → pay fixed (payer swap). Fixed-rate liability or floating-rate asset → receive fixed (receiver swap).<br><span class="why">Matches the swap to the exposure: pay fixed when you want to lock in a rate you would otherwise pay floating, or turn fixed income into floating income; it pays off when floating rates rise. Receiving fixed does the opposite and pays off when they fall.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 6.5 |
| VIX futures and roll yield | Long VIX futures: negative roll yield in contango, positive in backwardation; short VIX futures: the reverse<br><span class="why">Explains the cost of holding VIX futures: the curve is usually upward-sloping (contango), so a long position loses as futures drift down to spot, but it gains when volatility spikes, which makes it a tail hedge for equities. VIX calls gain when expected volatility rises; VIX puts gain when it falls.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 6.6 |
| Probability of a fed funds change | $\dfrac{\text{Implied rate} - \text{Current rate}}{\text{Size of target change}}$<br><span class="words"><b>In words:</b> Probability of a move = (futures-implied rate − current rate) ÷ size of the move.</span><br><span class="why">Infers the market's probability of a rate move as the gap between the futures-implied rate and the current rate divided by the size of the expected move, on the basis that the implied rate is a probability-weighted average of the two outcomes.</span><br><span class="fun"><b>Fun side.</b> Why a simple ratio: the futures-implied rate is a probability-weighted average of "no change" and "change". Implied = current + $p$ × size of the move, so $p$ = (implied − current) ÷ size.</span> | 6.5 |
| Fed funds futures price | 100 − implied fed funds rate<br><span class="why">Quotes the contract as 100 minus the implied average fed funds rate for the month, so that the market's expected policy rate can be read from the price.</span> | 6.5 |

<div class="pagebreak"></div>

**Which futures hedge? Start with what you are protecting.**

| What you are protecting | Its risk is measured by | Futures used | Number of contracts |
| --- | --- | --- | --- |
| **A deposit or loan** | The interest rate | Interest rate futures | Amount ÷ contract size |
| **A bond portfolio** | Duration (basis point value) | Bond futures | (Target − current basis point value) ÷ the future's basis point value |
| **A stock portfolio** | Beta | Stock index futures | (Target beta − current beta) ÷ futures beta × (portfolio value ÷ contract value) |

**Which number is for what** (the cure for "too many variables")

| Number in the vignette | It is only used for |
| --- | --- |
| Contract size | How many contracts (every hedge) |
| Beta | Stock portfolios hedged with index futures; never deposits or bonds |
| Duration, basis point value | Bond portfolios hedged with bond futures or swaps |
| Futures price when bought and when sold | The gain or loss on the hedge |
| Rate × days ÷ 360 | The interest on a deposit or loan |

**Target versus hedge ratio.** Target beta (or duration) says how much risk is left: 0 = fully hedged. Hedge ratio says what share was removed: 1 = fully hedged. "Eliminate market exposure" → target 0; "reduce the beta to 0.8" → 0.8; "increase exposure" → above the current beta, so buy futures.

<div class="rflow">

**Worked example, locking in a deposit rate.** 20 million arrives in one month and will be deposited for three months; the fear is that rates fall. Buy 20 interest rate futures at 98.30 (20 million ÷ 1 million), locking in 2.13%.

One month later rates are 1.95%: the deposit earns 20,000,000 × 1.95% × 90/360 = 97,500. The futures are sold at 98.48: 18 basis points × 25 × 20 contracts = +9,000.

Total 106,500 = 20,000,000 × 2.13% × 90/360. One basis point is worth 500 on both sides (20,000,000 × 0.0001 × 90/360 and 25 × 20), so the hedge pays back exactly what the deposit lost.

*Hook:* the deposit pays the new rate, the hedge pays the gap, together they pay the old rate.

</div>

## Chapter 3 · Currency Management: An Introduction

| Formula | Expression | Notes |
| --- | -------- | - |
| Domestic-currency return | $R_{DC} = (1 + R_{FC})(1 + R_{FX}) - 1$<br><span class="words"><b>In words:</b> Return in your currency = (1 + return in the foreign currency) × (1 + change in the currency) − 1.</span><br><span class="sym">Where: $R_{DC}$ = return in the investor's currency; $R_{FC}$ = asset return in the foreign currency; $R_{FX}$ = percentage change in the value of the foreign currency</span><br><span class="why">Converts the return on a foreign asset into the investor's currency as (1 + R_FC)(1 + R_FX) − 1, because the investor earns the asset return and then the currency return on the proceeds.</span> | 6.7 |
| Domestic-currency variance | $\sigma^2_{DC} = \sigma^2_{FC} + \sigma^2_{FX} + 2\rho\,\sigma_{FC}\,\sigma_{FX}$<br><span class="words"><b>In words:</b> Variance in your currency ≈ variance of the foreign-currency return + variance of the currency + 2 × correlation × the two volatilities.</span><br><span class="sym">Where: $\sigma_{DC}$ = volatility in the investor's currency; $\sigma_{FC}$ = volatility of the asset in its own currency; $\sigma_{FX}$ = volatility of the exchange rate; $\rho$ = correlation between asset and currency returns</span><br><span class="why">Measures the risk of a foreign asset to a domestic investor by adding the variances of the asset and currency returns and twice their covariance, which is the variance of a sum of two return sources.</span><br><span class="fun"><b>Fun side.</b> Why it looks like a two-asset portfolio: the domestic return is roughly the asset return plus the currency return, a portfolio with weights of 1 and 1. So the variance is the two variances plus 2 × covariance. When the currency tends to rise as the asset falls ($\rho < 0$), the currency is a natural hedge.</span> | 6.7 |
| Risk-free foreign asset | $\sigma_{DC} = \sigma_{FX}(1 + R_{FC})$<br><span class="words"><b>In words:</b> Volatility in your currency = the currency's volatility × (1 + the foreign risk-free return).</span><br><span class="sym">Where: $\sigma_{DC}$ = volatility in the investor's currency; $\sigma_{FX}$ = volatility of the exchange rate; $R_{FC}$ = the foreign risk-free return</span><br><span class="why">Shows that a risk-free foreign asset has a domestic-currency volatility of currency volatility times (1 + R_FC), because its only source of risk is the exchange rate.</span><br><span class="fun"><b>Fun side.</b> Why × $(1 + R_{FC})$: a foreign bill carries no risk in its own currency, so all the risk is the exchange rate, applied to the grown amount you convert home.</span> | 6.7 |
| Minimum-variance hedge ratio | $\dfrac{\operatorname{Cov}(R_{FX}, R_{DC})}{\operatorname{Var}(R_{FX})} = \rho\,\dfrac{\sigma_{DC}}{\sigma_{FX}}$<br><span class="words"><b>In words:</b> Hedge ratio = covariance of the currency with your home-currency return ÷ variance of the currency = correlation × home-currency volatility ÷ currency volatility.</span><br><span class="sym">Where: $R_{FX}$ = currency return; $R_{DC}$ = return in the investor's currency; $\rho$ = correlation between the two; $\sigma_{DC}$, $\sigma_{FX}$ = their volatilities</span><br><span class="why">Finds the hedge size that minimises the volatility of domestic-currency returns as the covariance of currency and domestic-currency returns over the variance of currency returns, which is the slope of a regression of one on the other.</span><br><span class="fun"><b>Fun side.</b> Why Cov ÷ Var: it is a regression slope, the beta of your domestic-currency return on the currency return. The hedge that removes the most variance offsets exactly that beta, so it can be more or less than 100%.</span> | 6.7 |
| Hedge ratio above or below 1 | $h \approx 1 + \dfrac{\operatorname{Cov}(R_{FC}, R_{FX})}{\operatorname{Var}(R_{FX})}$<br><span class="words"><b>In words:</b> Hedge ratio ≈ 1 + covariance of the asset's foreign return with the currency ÷ variance of the currency = 1 + how much the local return moves for each 1% move in the currency (its beta to the currency). Positive correlation → above 100%; zero → 100%; negative → below 100%.</span><br><span class="sym">Where: $R_{FC}$ = asset return in foreign currency; $R_{FX}$ = currency return</span><br><span class="why">Shows why the minimum-variance hedge ratio exceeds 1 when the asset and the currency tend to rise together (the currency adds to the asset's risk) and is below 1 when they move against each other (the currency is a natural hedge), because $R_{DC} \approx R_{FC} + R_{FX}$.</span><span class="fun"><b>Intuition: when they fall together you lose twice.</b> 100 of Mexican stocks that move half as much as the peso. Bad month (peso −10%, stocks −5%): unhedged 85.5; a 100% hedge gains 10 → 95.5, the stock loss is still there; a 150% hedge gains 15 → 100.5. Good month (peso +10%, stocks +5%): unhedged 115.5; 100% hedge 105.5; 150% hedge 100.5. The extra hedge pays off exactly when the stocks fall, so the peso hedges the stocks too. Hook: "they fall together → hedge extra; they cushion each other → hedge less." Trap: this minimises variance and gives away the upside; a return goal or a currency view can change the answer.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 6.7 |
| Hedge notional | Foreign-currency value × hedge ratio<br><span class="why">Sizes the currency hedge as the foreign-currency value of the position times the hedge ratio, so that only the chosen share of the exposure is sold forward.</span> | 6.7 |
| Roll yield, hedging choices | Decision rules, no formula<br><span class="why">Decides whether a hedge earns or costs carry by comparing the forward with spot, on the basis that a hedger who sells the foreign currency forward gains when it trades at a forward premium and loses at a discount.</span><br><span class="fun"><b>Fun side.</b> The forward premium puzzle (Fama, 1984): high-interest currencies have, on average, not fallen as much as the forward rate predicts. That is why the carry trade tends to pay, until it unwinds all at once, as in August 2024: "picking up nickels in front of a steamroller".</span> | 6.7, 6.8 |

<div class="pagebreak"></div>

# Book 5 — Ethical and Professional Standards

No formulas. The chapters are the Code and Standards, guidance for Standards I–VII, the
application chapter and the Asset Manager Code. Use the ethics drill in the Study Pack.

# Book 6 — Portfolio Management Pathway

## Chapter 1 · Index-Based Equity Strategies

| Formula | Expression | Notes |
| --- | -------- | - |
| Sector contribution to return | Sector weight × sector return, for the portfolio and for the benchmark<br><span class="why">Shows where an index fund's return and its tracking difference come from as sector weight times sector return, calculated for the portfolio and for the benchmark, because total return is the weighted sum of its parts.</span> | 5.3 |
| Replication methods | Full replication · stratified sampling · optimization<br><span class="words"><b>In words:</b> Full replication = hold every constituent at its index weight (few, liquid names; pays with cost). Stratified sampling = split the index into groups (sector, size, style; for bonds duration, credit, sector) and hold a sample of each group at its weight (many constituents or illiquid names; pays with sampling error). Optimization = a risk model minimizes expected tracking error subject to constraints, such as the number of holdings, a minimum market cap or benchmark-like style (fewest names; pays with reliance on historical correlations).</span><br><span class="sym">Where: tracking error = volatility of the portfolio's return minus the index's; hook "Photocopy, Poll, Program": photocopy if you can, poll if you must, program if you trust history</span><br><span class="why">Chooses between the three by weighing tracking error against trading cost, on the basis that holding every constituent is only worth it when the constituents are liquid. The weakness is in each name: full → full cost; sampling → sampling error; optimization → optimized for the past.</span> | 5.3 |

<div class="rflow">

**Worked answer, two statements on index construction** (my wording of a practice item).

Statement 1, "holding fewer securities than the index can track it closely and cut brokerage costs; stratified sampling is used for indexes with many constituents": **correct.** Stratified sampling holds fewer securities, sampled from each group, so the portfolio still matches the index's return and risk characteristics; fewer names means lower trading costs, and tracking error stays acceptable when the groups are well defined.

Statement 2, a long description of optimization that includes "restricting the number of holdings is not a constraint": **incorrect.** Optimization minimizes tracking error subject to constraints, and a limit on the number of holdings is a common one, used to control trading costs and keep the portfolio practical. The rest of the statement is true.

*Trap:* a two-statement item often hides one false sentence inside a long, mostly true statement. Check each sentence on its own, and be suspicious of absolute negatives ("is not", "never", "only").

*Justification check:* would the sentence also be true for a different method? "Index-based strategies minimize tracking error and costs" fits full replication too, so it cannot be what makes the stratified-sampling statement true. Name the method, say what it does, then link it to the claim.

</div>

## Chapter 2 · Active Equity Investing: Strategies

| Formula | Expression | Notes |
| --- | -------- | - |
| PEG ratio | $\dfrac{P/E}{g\,(\%)}$<br><span class="words"><b>In words:</b> PEG ratio = P/E ÷ expected growth rate in %.</span><br><span class="sym">Where: $P/E$ = price-to-earnings ratio; $g$ = expected earnings growth, in percent</span><br><span class="why">Compares valuation with growth by dividing the P/E by the expected earnings growth rate in percent, on the idea that a high multiple is justified only by high growth.</span> | 5.4 |
| Information coefficient | Pearson: correlation of factor scores with next-period returns. Spearman: the same on ranks<br><span class="why">Measures how well a factor predicts returns as the correlation between factor scores and the returns that follow, using ranks in the Spearman version so that outliers do not dominate.</span> | 5.4 |
| Returns-based style analysis | $r_t = \alpha + \sum_s \beta^s R^s_t + \varepsilon_t$, with $\sum\beta^s = 1$<br><span class="words"><b>In words:</b> Fund return = alpha + sum of (style exposure × style index return) + noise, with the exposures adding up to 1.</span><br><span class="sym">Where: $r_t$ = fund return in period $t$; $\alpha$ = return not explained by style; $\beta^s$ = weight on style index $s$; $R^s_t$ = return of style index $s$; $\varepsilon_t$ = residual</span><br><span class="why">Identifies a manager's style by regressing fund returns on style index returns with weights that sum to one, on the basis that the mix of indexes that best explains the returns reveals the effective exposures.</span> | 5.4 |

## Chapter 3 · Active Equity Investing: Portfolio Construction

**How these formulas connect: from active bets to expected active return.** Active weights create active return and active risk; their ratio is the information ratio, and the fundamental law explains that ratio by skill, breadth and the freedom to implement.

![From active bets to expected active return](diagrams/flow-equity.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Active return, by holdings | $R_A = \sum_i \Delta W_i R_i$<br><span class="words"><b>In words:</b> Active return = sum over holdings of (portfolio weight − benchmark weight) × the holding's return.</span><br><span class="sym">Where: $R_A$ = active return; $\Delta W_i$ = active weight of security $i$, portfolio weight minus benchmark weight; $R_i$ = return of security $i$</span><br><span class="why">Calculates active return as the sum of each security's active weight times its return, because only positions that differ from the benchmark can add or subtract value.</span><br><span class="fun"><b>Fun side.</b> Why only the active weights: the benchmark weights earn the benchmark return, which cancels in $R_P - R_B$. Only the bets, the overweights and underweights, can make or lose money against the benchmark.</span> | 5.5 |
| Active return, by factors | $R_A = \sum_k(\beta_{pk} - \beta_{bk})F_k + (\alpha + \varepsilon)$<br><span class="words"><b>In words:</b> Active return = sum over factors of (portfolio's exposure − benchmark's exposure) × factor return + stock-specific return.</span><br><span class="sym">Where: $\beta_{pk}$ = the portfolio's sensitivity to factor $k$; $\beta_{bk}$ = the benchmark's sensitivity to factor $k$; $F_k$ = return of factor $k$; $\alpha$ = skill; $\varepsilon$ = luck</span><br><span class="why">Explains active return as active factor exposures times factor returns plus alpha and luck, on the basis that some of a manager's result is rewarded factor tilts and the rest is skill or noise.</span> | 5.5 |
| Turnover | $\dfrac{\min(\text{purchases},\ \text{sales})}{\text{average net assets}}$<br><span class="words"><b>In words:</b> Turnover = the smaller of purchases and sales ÷ average net assets.</span><br><span class="why">Measures how actively a portfolio is traded as the lesser of purchases and sales divided by average net assets, where the lesser figure excludes trading caused only by cash flows.</span><br><span class="fun"><b>Fun side.</b> Why the smaller of purchases and sales: new money coming in forces purchases that aren't really trading decisions. Taking the minimum counts only the money actually switched from one holding to another.</span> | 5.7 |
| Fundamental law | $E(R_A) = IC \times \sqrt{BR} \times \sigma_{R_A} \times TC$<br><span class="words"><b>In words:</b> Expected active return = information coefficient × square root of breadth × active risk × transfer coefficient.</span><br><span class="sym">Where: $E(R_A)$ = expected active return; $IC$ = information coefficient, the correlation of forecasts with outcomes; $BR$ = breadth, the number of independent bets a year; $\sigma_{R_A}$ = active risk; $TC$ = transfer coefficient, from 0 to 1</span><br><span class="why">Estimates expected active return as the information coefficient times the square root of breadth times active risk times the transfer coefficient, on the principle that value added grows with skill, the number of independent bets and the freedom to implement them.</span><br><span class="fun"><b>Fun side.</b> Richard Grinold, 1989. The fun is in the numbers: an IC of 0.05 sounds like noise, but with 400 independent bets $\sqrt{400}$ = 20, so the information ratio is about 1.0. Skill per bet can be tiny if you have many bets and the transfer coefficient lets you act on them.</span> | 5.6 |
| Active share | $\tfrac12\sum_i \lvert w_{P,i} - w_{B,i}\rvert$<br><span class="words"><b>In words:</b> Active share = ½ × the sum of \|portfolio weight − benchmark weight\| over all holdings.</span><br><span class="sym">Where: $w_{P,i}$ = portfolio weight of stock $i$; $w_{B,i}$ = benchmark weight of stock $i$</span><br><span class="why">Measures how different a portfolio's holdings are from the benchmark as half the sum of absolute weight differences, where 0 is the index and 1 means no overlap.</span><br><span class="fun"><b>Fun side.</b> Cremers and Petajisto (2009) coined it and found many "active" funds with active share below 60%: closet indexers charging active fees. The ½ is there because every overweight is paid for by an underweight, so each bet would otherwise be counted twice.</span> | 5.5 |
| Active risk | $\sigma_{R_A} = \sqrt{\dfrac{\sum_t R_{A,t}^2}{T-1}}$<br><span class="words"><b>In words:</b> Active risk = square root of (sum of squared active returns ÷ (number of periods − 1)).</span><br><span class="sym">Where: $R_{A,t}$ = active return in period $t$; $T$ = number of periods</span><br><span class="why">Measures the volatility of active returns as their standard deviation over time, on the basis that it shows how far results can stray from the benchmark.</span> | 5.5 |
| Active variance | $\sigma^2_{R_A} = \sigma^2\!\left(\sum_k(\beta_{pk}-\beta_{bk})F_k\right) + \sigma^2_\varepsilon$<br><span class="words"><b>In words:</b> Active variance = variance from factor bets + variance from stock-specific bets.</span><br><span class="sym">Where: $\beta_{pk}$, $\beta_{bk}$ = portfolio and benchmark sensitivities to factor $k$; $F_k$ = return of factor $k$; $\sigma^2_\varepsilon$ = variance of the security-specific part</span><br><span class="why">Splits active variance into the part from active factor exposures and the part from security-specific risk, so that the source of the tracking error can be identified.</span> | 5.5 |
| Portfolio variance | $V_p = \sum_i\sum_j x_i x_j C_{ij}$<br><span class="words"><b>In words:</b> Portfolio variance = sum over every pair of assets of weight × weight × covariance.</span><br><span class="sym">Where: $V_p$ = portfolio variance; $x_i$, $x_j$ = weights of assets $i$ and $j$; $C_{ij}$ = covariance of their returns</span><br><span class="why">Calculates total portfolio variance as the double sum of weights times covariances, which is the standard result for the variance of a weighted sum.</span> | 5.5 |
| Contribution to variance | $CV_i = x_i\,C_{ip}$<br><span class="words"><b>In words:</b> An asset's contribution to variance = its weight × its covariance with the portfolio.</span><br><span class="sym">Where: $CV_i$ = contribution of asset $i$ to portfolio variance; $x_i$ = its weight; $C_{ip}$ = its covariance with the portfolio</span><br><span class="why">Measures one asset's share of portfolio variance as its weight times its covariance with the portfolio, on the property that these contributions add up to total variance.</span> | 5.5 |
| Factor contribution to variance | $CV_i = \beta_i \sum_j \beta_j\,C_{ij} = \beta_i\,C_{ip}$<br><span class="words"><b>In words:</b> A factor's contribution to variance = the portfolio's exposure to it × its covariance with the portfolio.</span><br><span class="sym">Where: $\beta_i$ = the portfolio's sensitivity to factor $i$; $C_{ij}$ = covariance of factors $i$ and $j$; $C_{ip}$ = covariance of factor $i$ with the portfolio</span><br><span class="why">Gives each factor's share of portfolio variance in the same form as an asset's, its exposure times its covariance with the whole portfolio, so the shares add up to the total variance.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 5.5 |
| Active variance, by holdings | $AV_p = \sum_i\sum_j (x_i - b_i)(x_j - b_j)RC_{ij}$<br><span class="words"><b>In words:</b> Active variance = sum over every pair of (active weight × active weight × covariance).</span><br><span class="sym">Where: $AV_p$ = active variance; $x_i$ = portfolio weight; $b_i$ = benchmark weight; $RC_{ij}$ = covariance of the benchmark-relative returns of assets $i$ and $j$</span><br><span class="why">Calculates active variance as the double sum of active weights times the covariances of active returns, which applies the portfolio variance formula to the bets against the benchmark.</span> | 5.5 |
| Contribution to active variance | $CAV_i = (x_i - b_i)\,RC_{ip}$<br><span class="words"><b>In words:</b> A holding's contribution to active variance = its active weight × its covariance with the active portfolio.</span><br><span class="sym">Where: $CAV_i$ = contribution of asset $i$ to active variance; $x_i - b_i$ = its active weight; $RC_{ip}$ = covariance of its relative return with the portfolio's active return</span><br><span class="why">Measures one position's share of active variance as its active weight times its covariance with the portfolio's active return, so that the bets that drive tracking error can be ranked.</span> | 5.5 |
| Leveraged geometric return | $R_g = kR_a - (k-1)R_d - \tfrac12(k\sigma)^2$<br><span class="words"><b>In words:</b> Compound return = leverage × arithmetic return − (leverage − 1) × borrowing cost − ½ × (leverage × volatility)².</span><br><span class="sym">Where: $R_g$ = compound (geometric) return; $k$ = leverage; $R_a$ = arithmetic return without leverage; $R_d$ = borrowing cost; $\sigma$ = volatility without leverage</span><br><span class="why">Estimates the compound return of a leveraged portfolio as leverage times the arithmetic return minus the cost of borrowing minus half the leveraged variance, on the fact that volatility drags compound growth by half the variance.</span><br><span class="fun"><b>Fun side.</b> Why $-\tfrac12(k\sigma)^2$: compound return ≈ arithmetic return − ½ variance (volatility drag), and leverage multiplies volatility by $k$, so the drag grows with $k^2$. Push leverage far enough and the compound return falls even while the arithmetic return keeps rising.</span> | 5.7 |
| Gross exposure | Long + \|short\|<br><span class="why">Measures the total size of a long-short portfolio as longs plus the absolute value of shorts, which shows how much capital is at work and how much leverage is used.</span> | 5.7 |
| Net exposure | Long − \|short\|<br><span class="why">Measures the directional bet of a long-short portfolio as longs minus the absolute value of shorts, which shows how much market risk is left.</span> | 5.7 |
| Risk measure from the wording | Decision table, no formula<br><span class="words"><b>In words:</b> Ask five questions. (1) Relative to what? The benchmark → active risk; nothing → volatility. (2) Size or side? How big the swings are → volatility; which side is bigger → skewness; how fat the tails → kurtosis. (3) A probability or a history? A stated probability or confidence level → VaR family; the worst fall actually suffered → maximum drawdown. (4) A threshold or an average beyond it? The loss exceeded only x% of the time → VaR; the average loss once that level is breached → conditional VaR. (5) The whole position or a tiny change? VaR with versus without a position → incremental VaR; VaR per small increase in a position → marginal VaR.</span><br><span class="sym">Where: VaR = value at risk; active risk = tracking error, the volatility of returns relative to the benchmark; active share measures holdings, not returns</span><br><span class="why">The exam rarely uses the textbook phrase; it describes the idea and asks you to name the measure. The five questions separate the pairs that get confused.</span> | 5.7 |

<div class="pagebreak"></div>

**Risk measures in disguise: from the stem's wording to the measure.** The exam describes the idea in unfamiliar words and asks for the measure. Match the idea, not the phrase.

| Measure | Obvious wording | Disguised wording the exam may use | Do not confuse with |
| --- | --- | --- | --- |
| **Volatility** | Dispersion, variability | "How widely outcomes range around the average"; "total risk"; "uncertainty of returns in absolute terms" | Active risk (that is relative to a benchmark) |
| **Active risk** (tracking error) | Deviation from the benchmark | "Variability of excess returns"; "how closely the portfolio follows the index"; "consistency of relative performance" | Active share (holdings, not returns) |
| **Active share** | Difference in holdings from the benchmark | "Degree of overlap with the index weights"; "how much of the portfolio differs from the benchmark" | Active risk |
| **Skewness** | Asymmetry; positive deviations larger than negative | "Frequent small losses and occasional large gains"; "the mean is above the median"; "a long right tail"; "lottery-like payoffs". Negative skew: "frequent small gains, rare large losses" | Volatility (size, not side) |
| **Kurtosis** | Fat tails | "Extreme outcomes more likely than a normal distribution implies"; "tail events happen more often than expected" | Skewness (side, not tail thickness) |
| **Maximum drawdown** | Largest peak-to-trough fall | "Worst cumulative loss from a high point"; "how far it fell before recovering"; "the loss of an investor who bought at the top" | VaR (an estimate with a probability; drawdown is realized history) |
| **VaR** | Minimum loss at a given probability | "The loss exceeded only 5% of the time"; "with 95% confidence losses will not exceed…"; "a threshold loss over a set period" | Conditional VaR |
| **Conditional VaR** (expected shortfall) | Average loss beyond VaR | "Expected loss given that the threshold has been breached"; "how bad it gets in the worst 5% of cases"; "average of the worst outcomes" | VaR (the threshold itself) |
| **Incremental VaR** | Change in VaR from adding a position | "The portfolio's VaR with and without the holding"; "effect of a proposed new position or of removing one" | Marginal VaR |
| **Marginal VaR** | Change in VaR from a small change in a position | "Sensitivity of VaR to a 1% increase in the holding"; "the position's contribution at the margin"; used to find each holding's contribution to VaR | Incremental VaR |

*Hooks:* volatility asks how big; skewness asks which side; kurtosis asks how fat the tails. VaR is the door; conditional VaR is what is behind it. Incremental = in or out; marginal = a little more.


## Chapter 4 · Liability-Driven and Index-Based Strategies

**How these formulas connect: from duration to the number of contracts.** Each duration measure is the previous one rescaled until it is money per basis point; the gap between the BPV of assets and of liabilities, divided by one contract's BPV, is the number of contracts.

![From duration to the number of contracts](diagrams/flow-duration.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Macaulay duration | $\sum w_t\,t$, where $w_t$ = cash flow's share of present value<br><span class="words"><b>In words:</b> Macaulay duration = the average time to each cash flow, weighted by its share of the bond's present value.</span><br><span class="sym">Where: $w_t$ = present value of the cash flow at time $t$ as a share of total present value; $t$ = time to that cash flow</span><br><span class="why">Measures a bond's average life as the time to each cash flow weighted by that cash flow's share of present value, which is also the horizon at which price risk and reinvestment risk offset.</span> | 4.2 |
| Dispersion | $\sum w_t\,(t - \text{MacDur})^2$<br><span class="words"><b>In words:</b> Dispersion = the present-value-weighted average of (time to each cash flow − Macaulay duration)².</span><br><span class="sym">Where: $w_t$ = the cash flow's share of present value; $t$ = time to the cash flow; MacDur = Macaulay duration</span><br><span class="why">Measures how spread out the cash flows are around the Macaulay duration as the weighted variance of the times to receipt, on the basis that a wider spread exposes an immunised portfolio to changes in the shape of the curve.</span> | 4.2 |
| Convexity | $\dfrac{\sum w_t\,t(t+1)}{(1+\text{CF yield})^2} = \dfrac{\text{MacDur}^2 + \text{MacDur} + \text{Dispersion}}{(1+\text{CF yield})^2}$<br><span class="words"><b>In words:</b> Convexity = present-value-weighted average of time × (time + 1), ÷ (1 + cash-flow yield)².</span><br><span class="sym">Where: $w_t$ = the cash flow's share of present value; $t$ = time to the cash flow, in periods; CF yield = cash flow yield, the internal rate of return of the portfolio</span><br><span class="why">Measures the curvature of the price-yield relationship from the time-weighted cash flows, and equals (MacDur² + MacDur + Dispersion) over (1 + cash flow yield) squared, which ties convexity to duration and dispersion.</span> | 4.2 |
| Modified duration | $\dfrac{\text{MacDur}}{1 + \text{CF yield}}$<br><span class="words"><b>In words:</b> Modified duration = Macaulay duration ÷ (1 + yield per period).</span><br><span class="sym">Where: MacDur = Macaulay duration; CF yield = cash flow yield per period</span><br><span class="why">Estimates the percentage price change for a 1% change in the cash flow yield by dividing Macaulay duration by one plus that yield, which comes from differentiating price with respect to yield.</span> | 4.2 |
| Money duration | $MV \times \text{ModDur}$<br><span class="words"><b>In words:</b> Money duration = market value × modified duration.</span><br><span class="sym">Where: $MV$ = market value; ModDur = modified duration</span><br><span class="why">Converts duration into currency as market value times modified duration, so that assets and liabilities of different size can be compared.</span> | 4.2 |
| BPV | $MV \times \text{ModDur} \times 0.0001$<br><span class="words"><b>In words:</b> Basis point value = market value × modified duration × 0.0001.</span><br><span class="sym">Where: $BPV$ = basis point value; $MV$ = market value; ModDur = modified duration; 0.0001 = one basis point</span><br><span class="why">Gives the money gained or lost for a one basis point change in yield as market value times modified duration times 0.0001, the common unit in which assets, liabilities and hedges are matched.</span> | 4.2 |
| Immunization conditions | PV assets ≥ PV liabilities · durations (BPVs) matched · asset convexity slightly above the liabilities' · rebalance<br><span class="words"><b>In words:</b> Duration matching hedges small, parallel rate moves. Asset convexity above the liabilities' covers big parallel moves: when yields fall sharply the assets rise faster than the liabilities, and when yields rise sharply the assets fall more slowly, so the surplus rises either way. Only slightly above: extra convexity costs yield, and spreading cash flows more widely raises exposure to non-parallel shifts (structural risk). Rebalance as time passes and rates move, because durations drift apart.</span><br><span class="sym">Where: BPV = basis point value; convexity ≈ how widely the cash flows are spread around the liability dates; structural risk = the risk from non-parallel shifts (curve twists)</span><br><span class="why">Protects a liability from rate changes by requiring that asset value at least equals the liability, that durations match and that asset convexity is slightly higher, on the basis that price and reinvestment effects then offset for parallel shifts.</span><br><span class="fun"><b>Fun side.</b> Frank Redington, a British actuary, coined "immunization" in 1952 for life insurers matching assets to policy promises. Seventy years later the 2022 UK pension crisis showed what happens when liability hedging is done with leverage.</span> | 4.5 |
| Convexity: how much do you want? | Immunizer: just above the liabilities' convexity, no more. Return-seeker expecting big rate moves: more convexity (barbell)<br><span class="words"><b>In words:</b> One rule for immunization: asset convexity above the liabilities', but as little above as possible. Single payment: every bond portfolio is already above it, so pick the LOWEST convexity among the duration-matched ones. Multiple payments: reject any portfolio BELOW the liabilities' convexity, then pick the lowest of those above. Higher convexity is "better" only for a return-seeker who expects large rate moves; it costs yield and adds twist (structural) risk.</span><br><span class="sym">Where: convexity ≈ how widely the cash flows are spread around the payment date; structural risk = risk from non-parallel curve shifts; order of checks: value ≥ liability → duration matched → then convexity</span><br><span class="why">Convexity is like insurance against big rate moves: someone betting on a storm buys a lot; someone who must deliver an exact amount on an exact date buys just enough. Cues: "expects volatility to rise", "maximize return" → more convexity; "immunize", "lock in", "minimize the variance of the outcome" → the lowest convexity that still covers the liabilities.</span> | 4.5 |
| Contingent immunization cushion | $PV(\text{assets}) - PV(\text{required})$<br><span class="words"><b>In words:</b> Cushion = present value of the assets − present value of what is required.</span><br><span class="sym">Where: $PV$ = present value; required = the assets needed today to immunise the liability</span><br><span class="why">Measures how much room a manager has for active management as the present value of assets minus the amount needed to immunise, on the rule that the portfolio is immunised once the cushion is gone.</span> | 4.5 |
| Futures to close the gap | $N_f = \dfrac{BPV_{\text{liability}} - BPV_{\text{asset}}}{BPV_{\text{futures}}}$<br><span class="words"><b>In words:</b> Number of futures = (liability BPV − asset BPV) ÷ BPV of one futures contract.</span><br><span class="sym">Where: $N_f$ = number of futures contracts (negative means sell); $BPV$ = basis point value</span><br><span class="why">Finds the number of futures needed to match assets to liabilities as the liability BPV minus the asset BPV divided by the BPV of one futures contract, so that the contracts supply the missing rate sensitivity.</span> | 4.6 |
| Futures BPV | $\dfrac{BPV_{CTD}}{CF_{CTD}}$<br><span class="words"><b>In words:</b> BPV of one futures contract = BPV of the cheapest-to-deliver bond ÷ its conversion factor.</span><br><span class="sym">Where: $BPV_{CTD}$ = basis point value of the cheapest-to-deliver bond; $CF_{CTD}$ = its conversion factor</span><br><span class="why">Approximates one contract's BPV as the cheapest-to-deliver bond's BPV divided by its conversion factor, because the futures price follows that bond.</span> | 4.6 |
| Duration gap | Asset BPV − liability BPV<br><span class="sym">Where: BPV = basis point value</span><br><span class="why">Measures the mismatch between assets and liabilities as asset BPV minus liability BPV, where a negative gap means the plan loses when rates fall.</span> | 4.6 |
| Swap notional to close the gap | $\dfrac{BPV_{\text{liability}} - BPV_{\text{asset}}}{BPV_{\text{swap}}/100}$<br><span class="words"><b>In words:</b> Swap notional = (liability BPV − asset BPV) ÷ (swap BPV per 100 of notional ÷ 100).</span><br><span class="sym">Where: $BPV_{\text{swap}}$ = basis point value of the swap per 100 of notional</span><br><span class="why">Finds the receive-fixed swap notional needed as the BPV gap divided by the swap's BPV per 100 of notional, on the same logic as futures with a different instrument.</span> | 4.6 |
| Hedge balance | Asset BPV × Δyield + hedge BPV × Δyield = liability BPV × Δyield<br><span class="sym">Where: BPV = basis point value; Δyield = change in the yield of the asset, the hedge or the liability</span><br><span class="why">Tests any hedge by requiring that the change in asset value plus the change in hedge value equals the change in liability value for the same yield move, which also shows the hedge ratio when yields on the three do not move together.</span> | 4.6 |
| LDI: what it hedges | Interest rate risk ✔ · Inflation risk (benefits that grow with inflation) ✗ · Longevity risk (members live longer) ✗<br><span class="words"><b>In words:</b> Interest rate risk is hedged, its main job: when rates change, the liabilities' present value and the bonds move together. Inflation risk is not: the payments grow, but the bonds pay fixed amounts. Longevity risk is not: more payments are owed, but the bonds do not pay for longer.</span><br><span class="sym">Where: LDI = a duration-matched portfolio of nominal bonds. The curriculum says these risks "may not be hedged": add-ons can cover them (inflation-linked bonds or inflation swaps; longevity swaps or annuity buy-ins), at extra cost</span><br><span class="why">Hook: LDI hedges the discount rate, not the bill. Inflation changes the size of the bill; longevity changes how many bills there are.</span> | 4.6 |
| LDI and inflation: fixed vs indexed liabilities | Nominal rate = real rate + expected inflation. Fixed promise → hedge with nominal bonds; inflation-linked promise → hedge with inflation-linked bonds<br><span class="words"><b>In words:</b> Duration-matched nominal bonds hedge changes in the discount rate on fixed promises, including the part of a rate change that comes from expected inflation. An inflation-linked promise grows with inflation, so its value follows the real rate; nominal bonds fall when inflation lifts nominal yields while the liability barely moves. LDI with nominal bonds leaves inflation risk (indexed benefits) and longevity risk (more payments) unhedged.</span><br><span class="sym">Where: fixed promise = a pension paying set amounts of money; inflation-linked (indexed) promise = payments that rise with prices or wages; real rate = return after inflation</span><br><span class="why">Inflation reaches a pension through two doors: the discount rate (hedged by duration matching) and the size of the payments (not hedged by fixed-payment bonds). Hook: "Match the bond to the promise."</span> | 4.6 |

**Conservative immunization: certainty first.** When the client wants to minimize the variance of the realized return over a horizon, match Macaulay duration to the horizon first, keep the value of the assets at least equal to the liability, then choose the portfolio with the lower convexity (cash flows bunched near the horizon, closest to a zero-coupon bond). Compare convexity only between portfolios with similar durations and cash-flow yields: then lower convexity means lower dispersion. Exam answer chain: objective → conservative immunization → duration matched → lower convexity → less dispersion → closer to a zero-coupon bond → minimum variance.

![Conservative immunization vs taking more risk](diagrams/immunization-conservative.png)

<div class="pagebreak"></div>

**What duration matching covers** (the fine print behind "interest rate risk is hedged")

| Rate move | Covered? | Why |
| --- | --- | --- |
| Small, parallel shift | ✔ Yes | Equal durations (BPVs): assets and liabilities change by about the same amount |
| Large, parallel shift | ✔ Only with convexity above the liabilities' | Duration is a straight-line estimate; higher asset convexity makes the surplus rise when yields move either way |
| Non-parallel shift (twist) | ✗ Not fully | Duration measures one overall shift; keep asset convexity only *slightly* above to limit this structural risk |
| Time passing, rates drifting | ✗ Not without rebalancing | Durations drift apart, so the portfolio must be rebalanced |

*Trap:* higher convexity does **not** protect against twists. More convexity means cash flows spread more widely, which increases exposure to non-parallel shifts. That, plus the yield it costs, is why the rule says **slightly** above.

<p style="text-align:center"><img src="diagrams/immunization-convexity.png" alt="Convexity above the liabilities, but only slightly" style="width:88%"></p>

<div class="pagebreak"></div>

**Is higher convexity better? It depends on the goal.**

| | Return-seeker (active manager with a view) | Immunizer (must pay a known liability) |
| --- | --- | --- |
| The goal | Make the most money | Hit a target with certainty |
| Higher convexity means | More gain when rates move a lot, either way | Cash flows spread further from the payment date |
| So more convexity is | Good, if big rate moves are expected | More uncertainty: a curve twist can make you miss the target |
| Typical choice | Barbell | Cash flows bunched near the payment date |

Multiple liabilities, example: the liabilities' convexity is 100 and three portfolios match their value and basis point value. Convexity 90: fails, it is below the liabilities. Convexity 105: pick it, slightly above. Convexity 150: passes, but too far above (more twist risk, usually less yield). You never pick the highest; the only new thing versus a single payment is that a portfolio can be too low.

**What standard LDI hedges** (a duration-matched portfolio of nominal bonds)

| Risk | Hedged? | Why |
| --- | --- | --- |
| **Interest rate risk** | ✔ **Yes**, its main job | Rates change → the liabilities' present value and the bonds move together |
| **Inflation risk** (benefits that grow with inflation) | ✗ **No** | The payments grow, but the bonds pay fixed amounts |
| **Longevity risk** (members live longer) | ✗ **No** | More payments are owed, but the bonds don't pay for longer |

**Why LDI with nominal bonds does not hedge inflation: two doors.** Nominal rate = real rate + expected inflation, so inflation reaches a pension through two doors. **Door 1, the discount rate:** a fixed promise loses value when inflation lifts nominal yields, and the duration-matched bonds lose the same, so it is hedged. **Door 2, the size of the payments:** an inflation-linked promise grows with inflation; heavier discounting and bigger payments roughly cancel, so its value barely moves while the nominal bonds fall. That door is not hedged.

Example: expected inflation rises from 2% to 3%, real rate stays 1%, so the 10-year nominal yield goes from 3% to 4%. Each item is one payment in 10 years.

| | Value at 3% yield | Value at 4% yield | Change |
| --- | ---: | ---: | --- |
| Nominal bond (pays a fixed 121.9) | 90.7 | 82.4 | −9% |
| Fixed pension (pays a fixed 121.9) | 90.7 | 82.4 | −9%: same as the bond, hedged |
| Indexed pension (pays 121.9 at 2% inflation, 134.4 at 3%) | 90.7 | 90.8 | ≈ 0%: the bond fell, the pension did not |

Funded status afterwards: the fixed-pension plan stays at 100%; the indexed-pension plan falls to 91% (82.4 ÷ 90.8). Cure: inflation-linked bonds or inflation swaps, whose payments grow with inflation like the promise; still imperfect when benefits follow wages rather than the price index.

<div class="rflow">

**Worked answer, "identify two risks a duration-matched nominal bond portfolio does not hedge and explain the effect on funded status" (4 marks):**

**Inflation risk.** The liabilities are inflation-linked, so higher inflation raises the payments owed and the value of the liabilities, while the nominal bonds pay fixed amounts and may fall as nominal yields rise. The funded status falls.

**Longevity risk.** Members living longer means more payments, so the present value of the liabilities rises, while the bonds were sized for the old life expectancy and do not pay for longer. The funded status falls.

*Trap:* "both lower funded status" gives only the direction; the marks are for the mechanism (fact → liabilities vs assets → funded status). And read the verb: "best at hedging" (interest rate risk) versus "does not hedge" (inflation, longevity).

*Hook:* LDI hedges the discount rate, not the bill. Inflation changes the size of the bill; longevity changes how many bills there are.

</div>

## Chapter 5 · Yield Curve Strategies

| Formula | Expression | Notes |
| --- | -------- | - |
| Slope | $y_{\text{long}} - y_{\text{short}}$<br><span class="words"><b>In words:</b> Slope = long-term yield − short-term yield.</span><br><span class="sym">Where: $y_{\text{long}}$ = yield of the long maturity; $y_{\text{short}}$ = yield of the short maturity</span><br><span class="why">Measures the steepness of the yield curve as the long yield minus the short yield, the quantity a steepener or flattener trade bets on.</span> | 4.7 |
| Butterfly spread | $-y_{\text{short}} + 2y_{\text{medium}} - y_{\text{long}}$<br><span class="words"><b>In words:</b> Butterfly = −short yield + 2 × medium yield − long yield.</span><br><span class="sym">Where: $y_{\text{short}}$, $y_{\text{medium}}$, $y_{\text{long}}$ = yields of the short, medium and long maturities</span><br><span class="why">Measures the curvature of the yield curve as twice the medium yield minus the short and long yields, the quantity a butterfly trade bets on.</span><br><span class="fun"><b>Fun side.</b> Why 2 on the middle: it measures curvature, how far the middle yield sits above the straight line between the wings. On a perfectly straight curve, 2 × middle = short + long and the butterfly is zero.</span> | 4.7 |
| Price change, % | $\%\Delta PV \approx -\text{ModDur}\,\Delta y + \tfrac12\,\text{Convexity}\,(\Delta y)^2$<br><span class="words"><b>In words:</b> % price change ≈ −modified duration × change in yield + ½ × convexity × change in yield².</span><br><span class="sym">Where: $\%\Delta PV$ = percentage change in price; ModDur = modified duration; $\Delta y$ = change in yield, as a decimal</span><br><span class="why">Estimates a bond's percentage price change as minus modified duration times the yield change plus half of convexity times the yield change squared, a second-order Taylor approximation.</span> | 4.7 |
| Price change, money | $\Delta PV = PV_0 \times \%\Delta PV$<br><span class="words"><b>In words:</b> Money price change = price today × % price change.</span><br><span class="sym">Where: $\Delta PV$ = change in value, in money; $PV_0$ = value today</span><br><span class="why">Converts the percentage price change into money by multiplying by the initial value, so that positions of different size can be compared.</span> | 4.7 |
| Repo carry | Coupon income ± rolldown − financing cost<br><span class="why">Measures the net income from a bond financed in the repo market as coupon income plus or minus rolldown minus the financing cost, on the basis that carry is what is earned if nothing changes.</span> | 4.7 |
| Long futures return | %Δ futures price − margin cost<br><span class="why">Measures the return on a long futures position as the percentage change in the futures price minus the cost of margin, because futures need little cash but that cash has a cost.</span> | 4.7 |
| Receive-fixed swap return | (Swap rate − MRR) + %Δ swap mark-to-market<br><span class="sym">Where: MRR = market reference rate, the floating rate paid</span><br><span class="why">Measures the return on a receive-fixed swap as the swap rate minus the floating rate plus the change in the swap's market value, since the receiver earns carry and gains when rates fall.</span> | 4.7 |
| Changing duration with options | Add duration: buy calls on bonds or bond futures, or a receiver swaption. Cut duration: buy puts, or a payer swaption.<br><span class="why">Lets a manager change duration only if rates move the way the option pays off: a call or receiver swaption gains when rates fall (more duration), a put or payer swaption gains when rates rise (less duration), for the price of the premium.</span><span class="sw">Added from a cross-check with the Schweser QuickSheet</span> | 4.6 |
| Key rate duration | $KRD_k = -\dfrac{1}{PV}\dfrac{\Delta PV}{\Delta r_k}$<br><span class="words"><b>In words:</b> Key rate duration = −(% price change) ÷ change in the yield at that one maturity.</span><br><span class="sym">Where: $KRD_k$ = duration with respect to key rate $k$; $PV$ = price; $\Delta r_k$ = change in the yield at maturity point $k$ only</span><br><span class="why">Measures sensitivity to a change in one point of the curve as the percentage price change for a move in that key rate alone, on the basis that the key rate durations add up to effective duration and reveal exposure to the curve's shape.</span><br><span class="fun"><b>Fun side.</b> Why they add up: shift every key rate by the same amount and you have a parallel shift, so the key rate durations sum to effective duration. Each one tells you where along the curve the risk lives.</span> | 4.7 |
| Bullet vs barbell, curve views | Decision table, no formula<br><span class="why">Chooses the portfolio structure for a curve view by comparing convexity: a barbell gains from flattening and volatility, a bullet from steepening and calm rates, on the basis that both can have the same duration but different convexity.</span> | 4.7 |

## Chapter 6 · Fixed-Income Active Management: Credit Strategies

**How these formulas connect: from default risk to credit return.** The spread repays the expected default loss; multiplied by spread duration it becomes DTS; changes in spread become price changes and, with carry and default loss, the excess spread return.

![From default risk to credit return](diagrams/flow-credit.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Spread and default | $\text{Spread} \approx POD\times LGD$<br><span class="words"><b>In words:</b> Credit spread ≈ probability of default × loss given default.</span><br><span class="sym">Where: $POD$ = probability of default, a year; $LGD$ = loss given default, as a share of exposure</span><br><span class="why">Approximates the credit spread an investor needs as the probability of default times the loss given default, on the basis that the spread must at least repay the expected loss.</span><br><span class="fun"><b>Fun side.</b> The market's standard recovery assumption for senior unsecured debt in CDS pricing is 40%, so LGD is 60%: a 1.2% spread then implies roughly a 2% annual chance of default.</span> | 4.8 |
| Yield spread | Credit YTM − benchmark YTM<br><span class="sym">Where: YTM = yield to maturity</span><br><span class="why">Measures credit compensation as the bond's yield minus the yield of a government benchmark bond, the simplest measure, which ignores differences in maturity and curve shape.</span> | 4.8 |
| G-spread | Credit YTM − interpolated government YTM<br><span class="sym">Where: YTM = yield to maturity</span><br><span class="why">Measures credit compensation as the bond's yield minus an interpolated government yield of the same maturity, which removes the maturity mismatch of the simple yield spread.</span> | 4.8 |
| I-spread | Credit YTM − swap rate<br><span class="sym">Where: YTM = yield to maturity</span><br><span class="why">Measures credit compensation as the bond's yield minus the swap rate of the same maturity, on the basis that swaps are a common funding and hedging benchmark.</span> | 4.8 |
| Asset swap spread | Bond coupon − swap rate<br><span class="why">Measures the spread over the floating rate that an investor earns by swapping the bond's fixed coupon, calculated as the coupon minus the swap rate.</span> | 4.8 |
| Portfolio OAS | $\sum \dfrac{MV_i}{MV}\times OAS_i$<br><span class="words"><b>In words:</b> Portfolio OAS = market-value-weighted average of the bonds' OAS.</span><br><span class="sym">Where: $OAS_i$ = option-adjusted spread of bond $i$; $MV_i$ = market value of bond $i$; $MV$ = market value of the portfolio</span><br><span class="why">Calculates a portfolio's option-adjusted spread as the market-value-weighted average of its bonds' OAS, on the basis that OAS removes the value of embedded options and so can be averaged.</span> | 4.8 |
| Floating-rate note price | Discount coupons of $\dfrac{(MRR + QM)\times FV}{m}$ at $\dfrac{MRR + DM}{m}$ per period<br><span class="words"><b>In words:</b> Price = present value of coupons of (reference rate + quoted margin) × face ÷ periods a year, discounted at (reference rate + discount margin) ÷ periods a year.</span><br><span class="sym">Where: $MRR$ = market reference rate; $QM$ = quoted margin, fixed in the coupon; $DM$ = discount margin, what the market requires; $FV$ = face value; $m$ = coupon periods a year</span><br><span class="why">Prices a floater by discounting coupons set at the reference rate plus the quoted margin at the reference rate plus the discount margin, so that the note trades at par only when the two margins are equal.</span> | 4.8 |
| FRN effective rate duration | $\dfrac{PV_- - PV_+}{2\,\Delta MRR\,PV_0}$<br><span class="words"><b>In words:</b> Rate duration of a floater = (price if the reference rate falls − price if it rises) ÷ (2 × size of the shift × price today).</span><br><span class="sym">Where: $PV_-$, $PV_+$ = prices with the reference rate shifted down and up; $PV_0$ = price today; $\Delta MRR$ = size of the shift</span><br><span class="why">Measures a floater's sensitivity to the reference rate by repricing it for the rate shifted down and up, which is small because the coupon resets with the rate.</span> | 4.8 |
| FRN effective spread duration | $\dfrac{PV_- - PV_+}{2\,\Delta DM\,PV_0}$<br><span class="words"><b>In words:</b> Spread duration of a floater = (price if the discount margin falls − price if it rises) ÷ (2 × size of the shift × price today).</span><br><span class="sym">Where: $PV_-$, $PV_+$ = prices with the discount margin shifted down and up; $PV_0$ = price today; $\Delta DM$ = size of the shift</span><br><span class="why">Measures a floater's sensitivity to its discount margin by repricing it for the margin shifted down and up, which is large because the quoted margin is fixed for the life of the note.</span> | 4.8 |
| Duration times spread | $DTS = \text{Spread duration}\times\text{Spread}$<br><span class="words"><b>In words:</b> DTS = spread duration × spread.</span><br><span class="sym">Where: $DTS$ = duration times spread</span><br><span class="why">Measures credit risk as spread duration times the spread, on the evidence that spreads move in proportion to their level rather than by the same number of basis points.</span><br><span class="fun"><b>Fun side.</b> Introduced by Lehman Brothers researchers (Ben Dor, Dynkin and colleagues, 2007) after they saw that spreads move in proportion to their level: a 400 bp bond tends to widen about four times as many basis points as a 100 bp bond. So DTS, not duration alone, measures credit risk.</span> | 4.8 |
| Portfolio DTS | $\sum \dfrac{MV_i}{MV}\times DTS_i$<br><span class="words"><b>In words:</b> Portfolio DTS = market-value-weighted average of the bonds' DTS.</span><br><span class="sym">Where: $DTS_i$ = duration times spread of bond $i$; $MV_i$ = market value of bond $i$; $MV$ = market value of the portfolio</span><br><span class="why">Calculates the portfolio's credit risk as the market-value-weighted average of its bonds' DTS, so that it can be compared with the benchmark's.</span> | 4.8 |
| Price change from DTS | $-DTS\times\%\Delta\text{Spread}$<br><span class="words"><b>In words:</b> % price change ≈ −DTS × % change in the spread (as a share of its level).</span><br><span class="sym">Where: $\%\Delta\text{Spread}$ = change in spread ÷ starting spread</span><br><span class="why">Estimates the price change for a proportional move in spreads as minus DTS times the percentage change in spread, which follows from treating spread moves as relative.</span><br><span class="fun"><b>Fun side.</b> Why it equals $-SD \times \Delta s$: $DTS \times \%\Delta s = SD \times s \times (\Delta s \div s) = SD \times \Delta s$. DTS just lets you think in proportional moves, which is how spreads actually behave.</span> | 4.8 |
| Price change from spreads | $-\text{EffSpreadDur}\,\Delta s + \tfrac12\,\text{EffSpreadCon}\,(\Delta s)^2$<br><span class="words"><b>In words:</b> % price change ≈ −spread duration × change in spread + ½ × spread convexity × change in spread².</span><br><span class="sym">Where: EffSpreadDur = effective spread duration; EffSpreadCon = effective spread convexity; $\Delta s$ = change in spread, as a decimal</span><br><span class="why">Estimates the price effect of a spread change as minus effective spread duration times the spread change plus half of spread convexity times the change squared, the same approximation used for yields.</span> | 4.8 |
| Effective spread duration | $\dfrac{PV_- - PV_+}{2\,\Delta s\,PV_0}$<br><span class="words"><b>In words:</b> Spread duration = (price if the spread falls − price if it rises) ÷ (2 × size of the spread shift × price today).</span><br><span class="sym">Where: $PV_-$, $PV_+$ = prices with the spread shifted down and up; $PV_0$ = price today; $\Delta s$ = size of the shift</span><br><span class="why">Measures spread sensitivity by repricing the bond for the spread shifted down and up and dividing the price difference by twice the shift times the initial price.</span> | 4.8 |
| Effective spread convexity | $\dfrac{PV_- + PV_+ - 2PV_0}{(\Delta s)^2\,PV_0}$<br><span class="words"><b>In words:</b> Spread convexity = (price if the spread falls + price if it rises − 2 × price today) ÷ (spread shift² × price today).</span><br><span class="sym">Where: $PV_-$, $PV_+$ = prices with the spread shifted down and up; $PV_0$ = price today; $\Delta s$ = size of the shift</span><br><span class="why">Measures how spread duration changes by using the same repricing as (PV− + PV+ − 2PV0) over the shift squared times PV0, a numerical second derivative.</span> | 4.8 |
| Excess spread return | $(s_0 \times t) - (\text{EffSpreadDur}\times\Delta s) - (t \times POD \times LGD)$<br><span class="words"><b>In words:</b> Excess spread return = spread × years held − spread duration × change in spread − years held × probability of default × loss given default.</span><br><span class="sym">Where: $s_0$ = spread at the start; $t$ = holding period, in years; $\Delta s$ = change in spread; $POD$ = probability of default; $LGD$ = loss given default</span><br><span class="why">Estimates the return of a credit bond over a matched government bond as spread earned over the holding period minus spread duration times the spread change minus expected default loss, on the basis that these are the three ways spread turns into return.</span><br><span class="fun"><b>Fun side.</b> Why three parts: you earn the spread for the time held ($s_0 \times t$), gain or lose as the spread moves ($-$duration × $\Delta s$), and expect to lose $t \times POD \times LGD$ to defaults. It is the shape of any bond return: income, price change, losses.</span> | 4.8 |
| Bond value at risk | $MV\times\text{ModDur}\times\Delta YTM$, with $\Delta YTM = \sigma_{\text{daily}}\sqrt{\text{days}}\times z$<br><span class="words"><b>In words:</b> Value at risk = market value × modified duration × bad yield move, where bad yield move = daily yield volatility × square root of days × z.</span><br><span class="sym">Where: $MV$ = market value; $\Delta YTM$ = adverse move in yield; $\sigma_{\text{daily}}$ = daily volatility of the yield; $z$ = number of standard deviations for the confidence level, for example 1.65 for 95%</span><br><span class="why">Estimates the loss that a bond position should not exceed at a given confidence as market value times modified duration times an adverse yield move of daily volatility times the square root of days times the z-score.</span><br><span class="fun"><b>Fun side.</b> Why $\sqrt{\text{days}}$: yield changes on independent days add in variance, so the move over $n$ days scales with $\sqrt{n}$, the same root as annualising volatility. $z$ sets the confidence level, for example 1.65 for 95% one-tailed.</span> | 4.8 |
| CDS upfront premium | (CDS spread − fixed coupon) × EffSpreadDur, paid by the protection buyer<br><span class="sym">Where: EffSpreadDur = effective spread duration of the CDS</span><br><span class="why">Calculates the payment made when a credit default swap is opened as the gap between the market spread and the fixed coupon times the swap's spread duration, because the standard coupon rarely equals the fair spread.</span><br><span class="fun"><b>Fun side.</b> Why an upfront payment: CDS contracts pay standard coupons, such as 100 or 500 bp a year, so they can be traded and netted easily. If the fair spread differs, the gap is settled today as its present value: roughly the spread gap × spread duration.</span> | 4.8 |
| CDS price | 1 − upfront premium, per 1 of notional<br><span class="why">Quotes a credit default swap like a bond as one minus the upfront premium per unit of notional, so that a higher spread means a lower price.</span> | 4.8 |
| CDS gain from a spread move | Δspread × EffSpreadDur × notional, to the protection buyer when spreads widen<br><span class="sym">Where: EffSpreadDur = effective spread duration of the CDS</span><br><span class="why">Estimates the profit on a credit default swap as the change in spread times its spread duration times the notional, which goes to the protection buyer when spreads widen.</span> | 4.8 |

## Chapter 7 · Trade Strategy and Execution

**How these formulas connect: where implementation shortfall comes from.** Three prices mark the life of an order and each gap between them is a cost; the costs add up to implementation shortfall, and arrival cost restates the trading part in basis points.

![Where implementation shortfall comes from](diagrams/flow-trading.svg)

**How to remember the flow: four stops on one line.** Draw the stops in time order: decision, arrival, execution, end. Filled shares take the stairs, one step at a time: delay (decision → arrival), then trading (arrival → execution), plus fees. Unfilled shares take the lift straight from the decision to the end: opportunity cost.

![Implementation shortfall: four stops on one line](diagrams/is-stops.svg)

| Formula | Expression | Notes |
| --- | -------- | - |
| Implementation shortfall | Paper return − actual return<br><span class="why">Measures the full cost of implementing an investment decision as the return of a paper portfolio traded at the decision price minus the actual return, on the basis that every gap between idea and result is a cost.</span><br><span class="why"><b>In words:</b> filled shares pay delay (decision → arrival) and trading cost (arrival → execution), plus fees; unfilled shares pay opportunity cost (decision → end). Check: delay + trading per filled share = execution price − decision price. Hook: "Filled shares take the stairs; unfilled shares take the lift."</span><br><span class="fun"><b>Fun side.</b> André Perold named it in 1988 by comparing a "paper portfolio", which trades instantly at the decision price, with the real one. The gap is everything trading really costs, including the trades you never made.</span> | 5.8 |
| Paper return | $(P_n - P_d)\,S$<br><span class="words"><b>In words:</b> Paper return = (end price − decision price) × all the shares ordered.</span><br><span class="sym">Where: $P_n$ = price at the end of the trading horizon; $P_d$ = price when the decision was made; $S$ = total shares ordered</span><br><span class="why">Gives the gain the decision would have made with no costs as the full order size times the move from the decision price to the final price.</span> | 5.8 |
| Actual return | $\left(\sum s_j\right)P_n - \sum s_j p_j - \text{Fees}$<br><span class="words"><b>In words:</b> Actual return = shares bought × end price − what was paid for them − fees.</span><br><span class="sym">Where: $s_j$ = shares in fill $j$; $p_j$ = price of fill $j$; $\sum s_j$ = shares filled; $P_n$ = price at the end of the horizon</span><br><span class="why">Gives the gain that was achieved as the value of the shares filled at the final price minus what was paid for them minus fees.</span> | 5.8 |
| Delay cost | $\left(\sum s_j\right)(P_0 - P_d)$<br><span class="words"><b>In words:</b> Delay cost = shares bought × (arrival price − decision price).</span><br><span class="sym">Where: $\sum s_j$ = shares filled; $P_0$ = arrival price, when the order reached the market; $P_d$ = decision price</span><br><span class="why">Measures the cost of the price moving between the decision and the order reaching the market as shares filled times the arrival price minus the decision price.</span> | 5.8 |
| Trading cost | $\sum s_j p_j - \left(\sum s_j\right)P_0$<br><span class="words"><b>In words:</b> Trading cost = what was paid for the shares − shares bought × arrival price.</span><br><span class="sym">Where: $s_j$, $p_j$ = shares and price of fill $j$; $P_0$ = arrival price</span><br><span class="why">Measures the cost of executing in the market as what was paid for the shares filled minus their value at the arrival price, which captures market impact and spread.</span> | 5.8 |
| Execution cost | Delay cost + trading cost $= \sum s_j p_j - \left(\sum s_j\right)P_d$<br><span class="words"><b>In words:</b> Execution cost = delay + trading = what was paid − shares bought × decision price.</span><br><span class="sym">Where: $s_j$, $p_j$ = shares and price of fill $j$; $P_d$ = decision price</span><br><span class="why">Adds delay and trading cost to give what was paid for the shares filled minus their value at the decision price, the cost on the part of the order that was done.</span> | 5.8 |
| Opportunity cost | $\left(S - \sum s_j\right)(P_n - P_d)$<br><span class="words"><b>In words:</b> Opportunity cost = shares not bought × (end price − decision price).</span><br><span class="sym">Where: $S$ = total shares ordered; $\sum s_j$ = shares filled; $P_n$ = price at the end of the horizon; $P_d$ = decision price</span><br><span class="why">Measures the cost of the unfilled part of the order as the shares not traded times the move from the decision price to the final price, on the basis that a missed gain is a real cost.</span> | 5.8 |
| Arrival cost, bp | $\text{Side}\times\dfrac{\bar P - P_0}{P_0}\times 10^4$<br><span class="words"><b>In words:</b> Arrival cost in bp = side (+1 buy, −1 sell) × (average execution price − arrival price) ÷ arrival price × 10,000.</span><br><span class="sym">Where: Side = +1 for a buy, −1 for a sell; $\bar P$ = average execution price; $P_0$ = arrival price; $10^4$ converts to basis points</span><br><span class="why">Expresses execution quality in basis points as the side of the trade times the gap between the average execution price and the arrival price, relative to the arrival price.</span><br><span class="fun"><b>Fun side.</b> Why Side = ±1: paying above arrival hurts a buyer and selling below it hurts a seller. Multiplying by +1 or −1 makes the cost positive in both cases, so buys and sells can be averaged together.</span> | 5.9 |
| VWAP, TWAP or close cost, bp | The same, with the benchmark price in place of $P_0$<br><span class="words"><b>In words:</b> Cost in bp = side × (average execution price − benchmark price) ÷ benchmark price × 10,000.</span><br><span class="sym">Where: $P_0$ = arrival price; VWAP = volume-weighted average price; TWAP = time-weighted average price</span><br><span class="why">Measures the same cost against another benchmark price, on the basis that the right benchmark depends on what the trader was asked to achieve.</span> | 5.9 |
| Added value | Arrival cost − estimated pre-trade cost<br><span class="why">Compares the realised arrival cost with the cost estimated before the trade, on the basis that a good execution is one that beats what the pre-trade model expected.</span> | 5.9 |
| Market-adjusted cost | Arrival cost − β × index cost<br><span class="sym">Where: β = the stock's beta to the index</span><br><span class="why">Removes the effect of the general market move from the arrival cost by subtracting beta times the index cost, so that the trader is judged only on what could be controlled.</span><br><span class="fun"><b>Fun side.</b> Why subtract β × index cost: if the whole market rose while you were buying, part of your cost was just the market. Taking out the market's move, scaled by the stock's beta, leaves the part the trader is responsible for.</span> | 5.9 |
| Index cost, bp | $\text{Side}\times\dfrac{\text{Index VWAP} - \text{Index arrival price}}{\text{Index arrival price}}\times 10^4$<br><span class="words"><b>In words:</b> Index cost in bp = side × (index VWAP − index arrival price) ÷ index arrival price × 10,000.</span><br><span class="sym">Where: Side = +1 for a buy, −1 for a sell; VWAP = volume-weighted average price of the index over the trading horizon; $10^4$ converts to basis points</span><br><span class="why">Measures the market's own move over the trading horizon as the side times the gap between the index VWAP and the index arrival price, relative to the index arrival price.</span> | 5.9 |
| Choosing a price benchmark | Decision table, no formula<br><span class="words"><b>In words:</b> Known before trading + alpha or mispricing to capture → arrival price. Fund valued at the close, index fund → closing price. Trade through the day with volume → VWAP. Spread evenly, no urgency, keep outliers out → TWAP.</span><br><span class="sym">Where: pre-trade benchmarks are known before trading starts (decision, previous close, opening, arrival price); intraday ones only after the period (VWAP, TWAP); post-trade only at the end (closing price)</span><br><span class="why">Each fact in the stem maps to one feature of the right benchmark; the justification is fact → what it requires → why this benchmark meets it.</span> | 5.9 |

<div class="pagebreak"></div>

**Price benchmarks: which one and why** (Trade Strategy and Execution). A benchmark is the price the fills are compared with; the stem's facts decide which one.

| Benchmark | When it is known | Pick it when the stem says |
| --- | --- | --- |
| **Arrival price** | Before trading (pre-trade) | Short-term alpha, current mispricing, urgency; "reference price known before the start of trading" |
| **Decision price** | Before trading (pre-trade) | Measure the full cost from the moment of the decision (implementation shortfall) |
| **VWAP** | After the period (intraday) | Trade with the market's volume through the day; order is a small share of volume |
| **TWAP** | After the period (intraday) | No urgency, spread the order evenly over time, keep large outlier trades out of the benchmark |
| **Closing price** | At the close (post-trade) | Index fund or fund valued at the close: minimise tracking error to the closing value |

<div class="rflow">

**Worked answer, "determine the price benchmark for Yamashiro's trades":**

**Arrival price.**

Yamashiro wants to capture alpha from current mispricing, which disappears quickly, so the trades must be judged against the market price when the order was released.

The arrival price is a pre-trade benchmark, known before trading starts, as Yamashiro requires; TWAP and the closing price are known only after trading.

*Trap:* TWAP rewards trading slowly and the closing price suits funds valued at the close; neither serves an alpha-seeker in a hurry.

*Hook:* "known before trading" → pre-trade; "alpha, mispricing, urgency" → arrival price.

</div>

## Chapter 8 · Case Study in Portfolio Management: Institutional (Endowment)

| Formula | Expression | Notes |
| --- | -------- | - |
| Total levered cost | Unlevered cost + extra cost of leverage<br><span class="why">Gives the cost of holding an exposure with leverage as the unlevered cost plus the extra cost of leverage, so that ETFs, futures and swaps can be compared on the same basis.</span> | 6.4 |
| Extra cost of leverage, ETF | $\left(1 - \dfrac{1}{\text{leverage factor}}\right)\times$ borrowing cost<br><span class="words"><b>In words:</b> Extra cost = (1 − 1 ÷ leverage factor) × borrowing cost: the borrowed share of the exposure pays the loan rate.</span><br><span class="sym">Where: leverage factor = exposure ÷ the investor's own capital</span><br><span class="why">Estimates the extra cost of a levered ETF position as the borrowed share of the exposure, one minus one over the leverage factor, times the borrowing cost.</span><br><span class="fun"><b>Fun side.</b> Why $1 - 1/\text{leverage}$: with leverage of 2 you put up half the exposure and borrow the other half, so $1 - 1/2$ = 50% of the exposure pays the borrowing cost.</span> | 6.4 |
| Extra cost of leverage, futures or swaps | $\left(1 - \dfrac{1}{\text{leverage factor}}\right)\times$ opportunity cost<br><span class="words"><b>In words:</b> Extra cost = (1 − 1 ÷ leverage factor) × opportunity cost of cash.</span><br><span class="sym">Where: leverage factor = exposure ÷ the investor's own capital</span><br><span class="why">Estimates the extra cost of leverage through futures or swaps as the same borrowed share times the opportunity cost of cash, because the financing rate is built into the derivative's price.</span> | 6.4 |

<!-- variable-map:start -->

<div class="pagebreak"></div>

# Variable map — what each letter means

> The variables behind the formulas, in seven families. For each one: **why** it is defined that way, the
> exam-wording **trap**, and how to rebuild it **if you blank**. Each family ends with the principle that
> makes its formulas work, how they connect across the curriculum, and three drills. The same map, laid out
> as a landscape mind map, is CFA-Level-III-Variable-Mind-Map.pdf.

![The variables behind the formulas: seven families](diagrams/variable-map.png)

## 1 · Risk and co-movement

*Variance of a sum: risk adds up in variance.* · Where it lives: Capital market expectations (forecasting volatility and covariances) · asset allocation (optimisation, risk budgeting) · institutional investors (bank equity risk) · currency management · performance evaluation · active equity (active risk).

| Variable | Why it is defined this way | Exam-wording trap | If you blank |
| --- | ------ | ------ | ----- |
| $\sigma$<br>**Volatility** | The square root of variance, so it is in % like returns and can sit beside them in a ratio. | The stem gives "volatility" but the formula needs variance (utility, ARCH, variance swaps): square it first. | Check the units: a formula that adds things to $\sigma^2$ wants %². |
| $\sigma^2$<br>**Variance** | Variances of independent pieces add up, across assets (plus covariance terms) and across time. Volatilities do not. | The smoothing factor $(1+\lambda)/(1-\lambda)$ scales variance; the tax factor $(1-t)$ scales volatility. | "Add in variance, report in volatility." |
| $\rho$<br>**Correlation** | Covariance rescaled to −1 … +1 so it has no units: $\text{Cov} = \rho\,\sigma_1\sigma_2$. | Higher correlation is good for a bank's equity risk (minus sign) and widens a rebalancing band, but it is bad for diversification. | Plug in $\rho = 1$ and $\rho = 0$ and ask which answer makes sense. |
| $\beta$<br>**Beta** | Covariance with a reference ÷ the reference's variance: a regression slope. | To the market (Treynor, alpha), to the portfolio (MCTR), of the futures ($\beta_f$), of the stock to the index (market-adjusted cost). | Ask "beta relative to what?" That reference's variance is the denominator. |
| $TE$<br>**Tracking error** | The volatility of the difference $R_P - R_B$: how far apart you drift from the benchmark. | "Active risk", "tracking risk" and "standard deviation of excess returns" all mean this. It is not $\sigma_P - \sigma_B$. | Two funds with the same volatility can still drift apart every month. |
| $\sigma_{down}$<br>**Downside deviation** | Counts only shortfalls below the target $r_T$, squared, divided by all $N$ periods. | "Semi-standard deviation", "minimum acceptable return". Dividing by the bad months only overstates risk. | Every period happened, so every period is in $N$. |
| $\sigma_\varepsilon$<br>**Residual risk** | $\sqrt{\sigma_P^2 - \beta^2\sigma_M^2}$: the risk the market does not explain, the risk alpha is earned on. | "Unsystematic risk", "standard error of the regression", "non-market risk". | Total variance = market part + leftover part. |
| $\eta$<br>**Surprise (ARCH)** | Last period's return minus what was expected; squared in the model so its sign disappears. | "Good news calms markets" is wrong here: a rally and a crash of the same size give the same forecast. | Calm lowers volatility, not good news. |

<div class="vbig">

**Why the formulas work.** Almost every risk formula is the variance of a sum: $\sigma^2(X \pm Y) = \sigma_X^2 + \sigma_Y^2 \pm 2\rho\,\sigma_X\sigma_Y$. Portfolio variance, return in your own currency, bank equity (a difference, so minus), tracking error (a difference) and rebalancing drift are all this one identity. Volatility is just its square root for reporting.

**How it connects:** Estimate the inputs: ARCH, de-smoothing, factor models → Build the covariance matrix → Optimise and budget risk: MCTR = $\beta \times \sigma_P$ → Hedge: the minimum-variance ratio is a beta → Judge the result: Sharpe, IR, Sortino

**Drills:**

1. Write $\sigma^2(X \pm Y)$ from memory, then show which of the five formulas above each is a special case of: who is X, who is Y, which sign.
2. Move $\rho$ from −1 to +1 and say aloud what happens to bank equity risk, to a rebalancing band and to a currency hedge ratio.
3. For each ratio, name the risk the investor cannot diversify away, and you have its denominator.

</div>

## 2 · Weights, leverage and preferences

*Results are weighted sums; leverage is a weight above 1.* · Where it lives: Asset allocation (utility, goals) · fixed income (leverage, repo) · institutional investors (banks and insurers) · capital market expectations (Singer-Terhaar) · active equity (130/30, leverage) · performance attribution.

| Variable | Why it is defined this way | Exam-wording trap | If you blank |
| --- | ------ | ------ | ----- |
| $w_i,\ W_i$<br>**Portfolio vs benchmark weight** | Allocation needs the bet $(w_i - W_i)$; selection isolates stock picking at the benchmark weight $W_i$. | Selection uses $W_i$, not $w_i$. Brinson-Fachler subtracts the total benchmark return $B$. | Selection asks: "if I had held the benchmark's weight, what did picking add?" |
| $M = A/E$<br>**Leverage multiplier** | All the assets move but only equity absorbs it. The liability weight is $M - 1 = L/E$. | The stem gives the "equity capital ratio" $E/A$: invert it. Forgetting the $-1$ on liabilities. | Draw the balance sheet: assets 100, liabilities 90, equity 10. |
| $V_B / V_E$<br>**Borrowed ÷ equity** | The spread $r_I - r_B$ is earned only on the borrowed money; your own money earns $r_I$. | Using borrowed ÷ assets, or an annual loan rate for a 90-day period. | Own money earns $r_I$; each borrowed unit adds $r_I - r_B$. |
| $k$<br>**Leverage (compound return)** | Exposure ÷ own capital multiplies return and volatility; the drag $\tfrac12(k\sigma)^2$ grows with $k^2$. | "Compound" or "geometric" return means include the drag; "arithmetic" means leave it out. | Compound ≈ arithmetic − ½ variance. |
| $\varphi$<br>**Degree of integration** | The weight on the integrated premium; $1 - \varphi$ goes on the segmented one. | The stem gives the degree of segmentation 0.4, so $\varphi$ = 0.6. | $\varphi$ = 1 is a fully global market: only $\rho\sigma$ is paid. |
| $\lambda$ (utility)<br>**Risk aversion** | The price of variance: $U = E(R) - 0.005\,\lambda\sigma^2$, where 0.005 = ½ × 1/100 for % inputs. | Same letter as the smoothing weight. With decimal inputs the constant is 0.5. | Higher $\lambda$ punishes risk more, so the safer mix wins. |
| $\lambda$ (smoothing)<br>**Weight on last reported return** | Stale appraisals carry the old number forward: $R_t = (1-\lambda)r_t + \lambda R_{t-1}$. | Putting $\lambda$ on the true return; applying the variance factor to volatility. | $\lambda = 0$ must give reported = true. |
| $t$ (tax)<br>**Tax rate** | The government shares gains and losses: return and volatility both × $(1-t)$; ranges ÷ $(1-t)$. | Same letter as time; a tax-exempt account takes no adjustment at all. | Taxes shrink risk, so the band can be wider. |

<div class="vbig">

**Why the formulas work.** A portfolio's result is a weighted sum, and leverage is only a weight above 1 on the assets, paid for by a negative weight on borrowing: $r_P = \tfrac{A}{E}r_I - \tfrac{B}{E}r_B$. The same weights give the duration and the risk of equity. Preferences ($\lambda$, $\varphi$) are weights too: they turn risk into return units, or blend two premiums.

**How it connects:** Choose weights with utility ($\lambda$) → Finance them: leverage and repo ($V_B/V_E$) → Their risk: $D_E$ and $\sigma_E$ with $M$ and $M - 1$ → Blend premiums with $\varphi$ → Explain results with $w - W$

**Drills:**

1. Rewrite the leveraged return as weights of 1.5 on assets and −0.5 on borrowing, then do the same for duration of equity.
2. Explain in one sentence why allocation and interaction use $w - W$ but selection uses $W$.
3. Set $\varphi$ to 0 and to 1 and say which premium you get each time and why.

</div>

## 3 · Rates, yields and spreads

*Income + growth or roll + repricing − losses.* · Where it lives: Capital market expectations (Taylor rule, policy mix, Grinold-Kroner, real estate, building blocks) · fixed income (return model, credit) · currency (forward rates) · derivatives (fed funds futures).

| Variable | Why it is defined this way | Exam-wording trap | If you blank |
| --- | ------ | ------ | ----- |
| $R_B$ vs $r_B$<br>**Benchmark return vs borrowing rate** | Performance chapters: $R_B$ is the benchmark. Leverage formula: $r_B$ is the cost of borrowing. | Same letters in two chapters. | Read the chapter heading before the letter. |
| $i$<br>**Inflation · interest rate · liability yield** | Grinold-Kroner and Taylor: inflation. Forward rate: $i_P$, $i_B$ are interest rates. Bank duration: $\Delta i$ is the move in liability yields. | Three meanings of one letter. | Ask what is moving: prices, deposits or loans? |
| $r_f,\ r_T$<br>**Risk-free vs target return** | Sharpe and Treynor subtract $r_f$; Sortino subtracts the target $r_T$. | "Minimum acceptable return" (MAR) is $r_T$, not $r_f$. | Sortino measures shortfall against the client's own floor. |
| $g$<br>**Growth** | Grinold-Kroner: real earnings growth, made nominal as $i + g$. Real estate: NOI growth. | Using nominal growth and adding inflation again. | Nominal = real + inflation, once. |
| $\Delta y$<br>**Change in yield** | Duration and convexity are derived with yields as decimals: 50 bp = 0.005. | $(\Delta y)^2$ with 0.5 instead of 0.005 gives an absurd convexity effect. | Convexity effects are small: tenths of a percent, not whole points. |
| $s,\ \Delta s,\ \%\Delta s$<br>**Spread, change, relative change** | Spreads move in proportion to their level, so DTS uses the relative move $\%\Delta s$. | "Widen by 20%" is relative (use DTS); "widen by 20 bp" is absolute (use spread duration). | DTS × %Δs = SD × Δs: convert one into the other. |
| $POD,\ LGD$<br>**Default probability, loss given default** | Expected loss = POD × LGD; the spread roughly repays it. | The stem gives the recovery rate: LGD = 1 − recovery. 40% recovery → 60% LGD. | You lose what you do not recover. |
| Cap rate<br>**NOI ÷ value** | Value = NOI ÷ cap rate, so a rising cap rate means a falling price. | Adding a cap-rate rise instead of subtracting it. | Same shape as Grinold-Kroner: income + growth + repricing. |

<div class="vbig">

**Why the formulas work.** Every expected return has the same shape: income + growth or roll + repricing − losses. Grinold-Kroner, the cap-rate model and the bond return model are the same recipe in three markets. Rates price everything through discounting; spreads repay expected loss plus a risk premium.

**How it connects:** Policy rate: Taylor rule → Curve shape: policy mix → Yields and spreads → Expected bond return: income, rolldown, $\Delta y$, $\Delta s$, losses → Currency: the rate gap sets the forward

**Drills:**

1. Line up Grinold-Kroner, real estate and the bond return model in four columns: income, growth or roll, repricing, losses.
2. Say in one sentence why the higher-rate currency trades at a forward discount.
3. Convert a recovery rate, a relative spread move and a holding period into the inputs a formula needs.

</div>

## 4 · Sensitivities

*Price change ≈ −sensitivity × move + ½ × convexity × move².* · Where it lives: Fixed-income overview · liability-driven investing · yield-curve strategies · credit strategies · swaps, forwards and futures · institutional investors (bank duration).

| Variable | Why it is defined this way | Exam-wording trap | If you blank |
| --- | ------ | ------ | ----- |
| MacDur<br>**Macaulay duration** | A weighted-average time to the cash flows, in years. A zero-coupon bond's equals its maturity. | Using it directly for a price change; it must become modified duration first. | It is a time: ask "when, on average, do I get paid?" |
| ModDur<br>**Modified duration** | MacDur ÷ (1 + periodic yield): % price change for a 1.00 change in yield. | Dividing by the annual yield for a semi-annual bond. | Price change ≈ −ModDur × Δy. |
| EffDur<br>**Effective duration** | Reprice with the curve shifted down and up: $(PV_- - PV_+)/(2\,\Delta\text{Curve}\,PV_0)$. | "Callable", "embedded option", "MBS" mean effective duration. Forgetting the 2. | The gap spans two shifts: one down, one up. |
| SD<br>**Spread duration** | Sensitivity to the spread only. For a floater it is large while rate duration is tiny (the coupon resets). | Using modified duration for a spread move, or spread duration for a rate move. | Match the duration to what moves. |
| KRD<br>**Key rate durations** | Sensitivity to one point of the curve; they add up to effective duration. | Using one duration for a twist or steepening. | Each KRD meets its own rate change, then add. |
| $C$<br>**Convexity** | The curve of the price line: $+\tfrac12 C(\Delta y)^2$ helps whichever way yields move. Callables can be negative. | Subtracting the convexity term when yields rise. | Convexity is insurance: it always adds for an option-free bond. |
| BPV<br>**Basis point value** | MV × ModDur × 0.0001: money gained or lost per 1 bp. | Per 100 bp instead of per 1 bp; forgetting the CTD conversion factor for futures. | One basis point = 0.0001. |
| DTS<br>**Duration times spread** | SD × spread: risk for a relative (%) move in spreads. | "Spreads widen by 10% of their level" in the stem: use DTS. | A 400 bp bond moves about four times as many bp as a 100 bp bond. |

<div class="vbig">

**Why the formulas work.** A sensitivity is how much the price moves for a small move in one driver (duration for yields, spread duration for spreads, KRD for one point of the curve, beta for the market). Convexity is how that sensitivity itself bends. Price change ≈ −sensitivity × move + ½ × convexity × move². Hedging means matching sensitivities in money (BPV), then closing the gap with contracts.

**How it connects:** Measure: MacDur → ModDur → EffDur → BPV → Match a liability: immunization, BPV gap → Close the gap: futures (× CF) or swaps → Shape it on the curve: KRD, bullet vs barbell → Credit: spread duration and DTS

**Drills:**

1. For one bond, work the price change for +100 bp and −100 bp with duration only, then with convexity, and explain why the two are not mirror images.
2. Turn a BPV gap into a number of futures and explain the CF in one sentence.
3. Name the driver behind each sensitivity: yield, spread, one key rate, market, volatility.

</div>

## 5 · Prices and quotes

*Every cost or payoff is a price gap × quantity, signed by side.* · Where it lives: Trade strategy and execution · trading costs and electronic markets · option strategies · swaps, forwards and futures (variance swaps) · currency management.

| Variable | Why it is defined this way | Exam-wording trap | If you blank |
| --- | ------ | ------ | ----- |
| $P_d,\ P_0,\ \bar p,\ P_n$<br>**Decision, arrival, execution, end** | Four stops on one line; each cost is a gap between two of them. | "Previous close" is a distractor. "Released to the market" is arrival, not decision. | Filled shares take the stairs; unfilled shares take the lift. |
| $S,\ F$ (P/B)<br>**Spot and forward** | Quoted as price currency per one base unit. $F = S(1+i_P)/(1+i_B)$. | Bid vs offer: selling the base uses the bid. Points ÷ 10,000 for a four-decimal quote. | Ask what you do to the base currency. |
| $X_L,\ X_H,\ c,\ p$<br>**Strikes and premiums** | Low and high strikes; call and put premiums. A premium you pay raises the breakeven; one you receive lowers it. | $p$ is the put premium here but $p_j$ is an execution price in trading. | Call spreads: $X_L$ + net. Put spreads: $X_H$ − net. |
| $K$ or $X$<br>**Variance strike** | In volatility points ("strike 20"), squared in the payoff. | Vega notional vs variance notional: divide vega by $2K$. | The slope of $K^2$ is $2K$. |
| $\sigma_{realised},\ \sigma_{implied}$<br>**Realised vs implied** | Realised volatility settles the swap; implied prices the time left. | Averaging volatilities mid-life instead of variances. | Weight variances by time, then compare with $K^2$. |
| Midquote<br>**(bid + ask) ÷ 2** | The fair price before your trade; effective spread = 2 × \|trade price − midquote\|. | Forgetting the 2, or the buy-side sign on a sell. | It must compare with the quoted spread, which spans both sides. |

<div class="vbig">

**Why the formulas work.** Costs and payoffs are gaps between two prices, times a quantity, with the sign set by which side you are on: decision vs arrival vs execution vs end; strike vs final price; forward vs spot; realised vs implied; trade price vs midquote.

**How it connects:** Decide $P_d$ → Arrive $P_0$ → Execute $\bar p$ → End $P_n$ → Every gap is a cost: delay, trading, opportunity

**Drills:**

1. For each pair ($P_d/P_0$, $P_0/\bar p$, $F/S$, $\sigma/K$, trade/midquote), say who gains when the gap widens.
2. Rebuild all four vertical-spread breakevens from "a premium you pay raises the breakeven".
3. Redo the shortfall for a sell order and check every sign.

</div>

## 6 · Time and counting

*Returns scale with time; risk with the square root of time.* · Where it lives: GIPS return calculations · performance evaluation (Sortino, capture, drawdown) · swaps and volatility (variance swaps, annualising) · capital market expectations (covariance inputs) · active equity (breadth).

| Variable | Why it is defined this way | Exam-wording trap | If you blank |
| --- | ------ | ------ | ----- |
| $t,\ T$<br>**Elapsed vs total time** | Variance swaps blend by $t/T$; excess spread return earns $s \times t$. | $t$ is also a tax rate. A 6-month holding period means $t$ = 0.5. | Annual rate × fraction of the year. |
| $CD,\ D_i$<br>**Days in period, day of the flow** | Cash-flow weight $(CD - D_i)/CD$: the share of the period the money was invested. | Using $D_i/CD$, the time gone, instead of the time left. | A deposit on the last day counts for nothing. |
| $N,\ K$<br>**Assets, factors** | Pairs of assets: $N(N-1)/2$; factor covariances $K(K+1)/2$ include their own variances. | Counting A-with-B and B-with-A twice. | Handshakes: 4 people, 6 handshakes. |
| $n$ periods<br>**Number of observations** | Sortino and downside deviation divide by all $n$; capture months are set by the benchmark. | Dividing by the down months only; sorting months by the manager. | The benchmark decides what kind of month it was. |
| $BR$<br>**Breadth** | Independent bets a year; skill scales with $\sqrt{BR}$. | Counting correlated bets as independent. | 400 bets → √400 = 20. |
| 252 / 21 · 360<br>**Day counts** | Annualise monthly volatility with $\sqrt{252/21} = \sqrt{12}$; money markets use days ÷ 360. | Multiplying volatility by 12 instead of √12. | Variance grows with time; volatility with √time. |

<div class="vbig">

**Why the formulas work.** Time scales returns linearly but risk by its square root, because variance adds over independent periods. Weighting by time gives each item its share of the period (cash-flow weights, $t/T$ blends). Counting tells you how many things you must estimate, and how many independent bets your skill gets to work on.

**How it connects:** Sub-periods → time-weighted return → Flow timing → Modified Dietz weights → Elapsed time → variance swap value → Periods → annualised risk ($\sqrt{12}$) → Independent bets → $\sqrt{BR}$

**Drills:**

1. Explain $\sqrt{12}$, $\sqrt{\text{days}}$ and $\sqrt{BR}$ with one and the same sentence.
2. Compute the weights of flows on day 1, 15 and 30 of a 30-day month and say what each means.
3. Count the inputs for 10 assets, then for 10 assets with 2 factors.

</div>

## 7 · Skill and performance

*What you earned − what you would have anyway, ÷ the right risk.* · Where it lives: Portfolio performance evaluation · investment manager selection · active equity (fundamental law) · GIPS.

| Variable | Why it is defined this way | Exam-wording trap | If you blank |
| --- | ------ | ------ | ----- |
| $\alpha$<br>**Alpha** | Return above what CAPM requires for the beta taken: $R_P - [R_f + \beta(R_M - R_f)]$. | Active return $R_P - R_B$ is not alpha. | Alpha is measured against risk, not against a benchmark. |
| $IC,\ TC$<br>**Skill per bet, constraint drag** | Expected active return = $IC \times \sqrt{BR} \times \sigma_A \times TC$; constraints push $TC$ below 1. | Forgetting $TC$ when the stem mentions long-only limits. | Tiny skill × many bets can still pay. |
| $P = M + S + A$<br>**Market, style, active** | Splits the return: market $M$, style $S = B - M$, active $A = P - B$. | $M$ here is a market return, not imports or a leverage multiplier. | Each layer is "what the benchmark beneath added". |
| Ratios<br>**Reward ÷ risk pairs** | Sharpe: excess ÷ σ. Treynor: excess ÷ β. IR: active ÷ TE. Appraisal: α ÷ σε. Sortino: (R − r_T) ÷ σdown. | Pairing the wrong numerator with the wrong risk. | Total risk for a whole portfolio, beta for a slice, TE for a benchmark mandate. |
| Capture<br>**Upside / downside capture** | Manager ÷ benchmark in months the benchmark rose (or fell). | Classifying months by the manager. | Above 1 up and below 1 down is the ideal. |
| Type I · II<br>**Hiring errors** | Null hypothesis: no skill. Type I: hire or keep a manager without skill. Type II: miss or fire one with skill. | Swapping the two labels. | "I = Included a dud; II = let the star go." |

<div class="vbig">

**Why the formulas work.** Performance = what you earned − what you would have earned anyway (the benchmark, or what CAPM requires), then divided by the right risk. Attribution splits that gap into decisions. Skill is estimated from noisy data, so hiring and firing are hypothesis tests that can fail in two ways.

**How it connects:** Measure the return: time-weighted → Set the "anyway": $P = M + S + A$ → Attribute: allocation, selection, interaction → Adjust for risk: Sharpe, IR, $\alpha$ → Decide: capture, drawdown, Type I and II

**Drills:**

1. For each ratio, write the "anyway" return it subtracts and the risk it divides by.
2. Invent one Type I and one Type II error from your own work and label them.
3. Explain why IR ≈ IC × √BR using a coin that lands heads 52% of the time.

</div>

## Same letter, different meaning

| Letter | Most common meaning | Also means |
| --- | ----- | ------ |
| $\lambda$ | Risk aversion (utility) | Smoothing weight (appraisal returns) |
| $p$ | Put premium (options) | $p_j$: execution price of fill $j$ (trading) |
| $D$ | Duration ($D_A$, $D_L$, $D_E$) | $D_i$: day of a cash flow (Modified Dietz) |
| $w$ | Portfolio weight | $w_i$: cash-flow weight (Modified Dietz) |
| $i$ | Inflation (Grinold-Kroner) | Interest rate (forward rate); liability yield (bank $\Delta i$) |
| $R_B$ / $r_B$ | Benchmark return | Borrowing rate (leverage) |
| $\beta$ | Beta to the market | To the portfolio (MCTR); of the futures; stock to index |
| $S$ | Spot exchange rate | Private saving (macro identity); $\Delta S$ shares; portfolio value (futures) |
| $C$ | Convexity | $C_{ij}$ covariance; $CF$ conversion factor; $c$ call premium |
| $s$ | Spread | $s_j$: shares filled in fill $j$ |
| $T$ | Time to expiry | Taxes (macro identity); $\beta_T$ target beta |
| $X$ | Strike price | Exports (macro identity) |
| $M$ | Leverage multiplier $A/E$ | Imports (macro identity); market return ($P = M + S + A$) |
| $A$ | Assets | Active return ($P = M + S + A$); allocation effect $A_i$ |
| $G$ | Government spending | Growth rate of a private fund (NAV model) |
| $F$ | Forward or futures price | Factor return $F_k$ |
| $t$ | Time | Tax rate |

## Exam wording → the variable it means

| When the stem says | It means | Watch out |
| ------ | --- | ----- |
| "volatility", "standard deviation" | $\sigma$ | Square it for utility, ARCH or a variance swap. |
| "annualised" with monthly data | $\times\sqrt{12}$ | Not × 12. |
| "basis point" | 0.0001 | 50 bp = 0.005 in a convexity term. |
| "spreads widen by 20%" | $\%\Delta s$, DTS | "by 20 bp" is $\Delta s$, spread duration. |
| "degree of segmentation is 0.4" | $\varphi = 0.6$ | The weight on the integrated premium. |
| "equity capital ratio" | $E/A$ | Invert it for $M = A/E$. |
| "recovery rate 40%" | LGD = 60% | You lose what you do not recover. |
| "minimum acceptable return" | $r_T$ | Sortino's target, not $r_f$. |
| "active risk", "tracking risk" | $TE$ | Volatility of $R_P - R_B$. |
| "unsystematic risk", "standard error" | $\sigma_\varepsilon$ | Appraisal ratio denominator. |
| "the PM decided" · "released to the market" · "cancelled" | $P_d$ · $P_0$ · $P_n$ | The four stops; the previous close is a distractor. |
| "callable", "embedded option" | EffDur, EffCon | Reprice; convexity can be negative. |
| "USD/EUR" | EUR is the base | Price currency per one euro. |
| "sell euros forward" with USD/EUR | bid side | Selling the base uses the bid, spot and points alike. |
| "vega notional" | ÷ $2K$ | Gives the variance notional. |
| "strike of 20" on a variance swap | 20 vol points | Squared: 400. |
| "beta of the futures" | $\beta_f$ | Denominator in the futures count. |
| "the firm controls the cash flows" | money-weighted | Otherwise time-weighted. |
| "six months", "90 days" | $t$ = 0.5, days ÷ 360 | Scale annual rates to the period. |
| "compound", "geometric" | include the drag | $-\tfrac12(k\sigma)^2$ for leverage. |

## If you blank out completely

- **1 · Units first.** Ask what unit the answer must have, then make the formula deliver it. Duration is years, BPV is money, a ratio has no units, variance is %². *Example:* BPV must be money per bp: MV × ModDur × 0.0001 is the only way to get there.
- **2 · Switch a variable off.** Set one input to an extreme where you know the answer: $\rho$ = 1 or 0, $\lambda$ = 0, $\varphi$ = 1, $t$ = 0, $k$ = 1. The formula must collapse to it. *Example:* Smoothing with $\lambda$ = 0 must give reported = true, so $(1-\lambda)$ sits on the true return.
- **3 · Say the sentence.** Most formulas are one sentence: return = gain ÷ money at work; ratio = reward ÷ risk; premium = risk × price of risk; contracts = gap ÷ what one contract does. *Example:* Equity futures: beta gap × portfolio value ÷ (futures beta × contract value).
- **4 · Get the sign from the story.** Ask who loses when the price moves. Spread widening hurts a bond holder; convexity always helps; a seller loses when the price falls. *Example:* Implementation shortfall on a sell: every cost is measured downwards.
- **5 · Draw the picture.** A timeline (shortfall), a balance sheet (bank equity), a bathtub (ARCH long run), a grid (covariance inputs), a number line (curve trades). *Example:* Balance sheet 100 / 90 / 10: equity moves 10 times as much as assets.
- **6 · Test tiny numbers.** Work it with 1 share, 1%, 2 assets or 1 period. If your formula breaks on the toy case, it is wrong. *Example:* 2 assets → 1 covariance, so the pairs formula must give $2 \times 1 / 2 = 1$.

In a constructed-response answer, write the general shape and show every step even if you are unsure of one input: graders give method marks.

## Active assimilation

1. **Blank-page recall** (5 min, start of each session). Close the map. From the centre, write the seven families and every variable you can. Open it, mark the gaps in red. Retrieval, not rereading, is what builds memory.
2. **Ask "why is this here?"** (Elaborative interrogation). For each part of a formula, say why it is there: the 2 in effective duration, the −1 on liabilities, the square on the surprise. If you cannot, read that card's "Why".
3. **Teach it back** (Feynman technique, 3 min a family). Explain one family page aloud to an imaginary junior (or Marco) in plain words, without symbols. Where you stumble is what you do not yet own.
4. **Rebuild, don't recall** (Generation effect). Pick a formula and derive it with the six rescue moves: units, switch a variable off, say the sentence, sign from the story, draw, tiny numbers.
5. **Mix the families** (Interleaving). Practise in mixed order: a bank-equity question, then a Sortino, then a forward quote. Mixing forces you to choose the right tool, as the exam does.
6. **Draw it** (Dual coding). Turn each family's chain into a sketch: the four stops, the balance sheet, the bathtub, the handshake grid. Words + picture are remembered better than either alone.
7. **Keep a trap journal** (Error log). Every time a "Trap" line catches you, write the stem's words and the fix in one line. Reread it the night before each mock.
8. **Space it 1-3-7** (Spaced retrieval). Revisit a family 1, 3 and 7 days after studying it, each time with blank-page recall first.

**A 20-minute session:** blank-page recall of one family (5) → read its cards, asking "why is this here?" (5) → teach the big picture aloud (3) → do its three drills (5) → one line in the trap journal (2).

<!-- variable-map:end -->

<div class="pagebreak"></div>

# Vignette practice — linked calculation questions

> Exam vignettes chain their questions: the answer to one is an input to the next, so one early slip
> costs several marks. Each case below has three linked questions. Try them, then check the worked
> answers that follow the six cases. Numbers are illustrative.

## Case 1 · The Committee's Vietnam equity forecast (Book 1)

Linh's committee is setting long-run assumptions for Vietnamese equities.

| Input | Value |
| --- | --- |
| Dividend yield | 2.5% |
| Net new share issuance | +1.0% a year |
| Expected inflation · real earnings growth | 3.5% · 4.5% |
| Expected change in P/E | −1.0% a year |
| Volatility · correlation with the global market | 22% · 0.55 |
| Global market Sharpe ratio · degree of integration | 0.32 · 0.5 |
| Illiquidity premium · risk-free rate | 0.6% · 4.0% |

1. **Calculate** the expected equity return with the Grinold-Kroner model.
2. **Calculate** the expected return with the Singer-Terhaar approach, and **state** which estimate is more conservative.
3. The committee compares three allocations for an investor with risk aversion $\lambda = 4$: A (expected return 7%, volatility 10%), B (8%, 13%), C (9%, 16%). **Determine** which allocation it should choose.

## Case 2 · A levered bond book (Books 2 and 6)

Linh's fund holds a corporate bond priced at 101 with an annual coupon of 6. If the curve does not move, its price in one year will be 101.80. Modified duration is 6 and convexity 45. She expects government yields to **fall 25 bp** and the bond's spread (spread duration 5.5) to **widen 10 bp**; the probability of default is 0.5% with a loss given default of 50%. The fund finances the position with 100 of equity and 50 of repo borrowing at 4.5% a year.

1. **Calculate** the bond's expected one-year return.
2. **Calculate** the expected return on the fund's equity.
3. The repo borrowing has a duration of 0.25. Treating the fund like a bank's balance sheet, **calculate** the duration of its equity, assuming repo rates move one for one with bond yields.

## Case 3 · Judging the manager (Book 3)

A balanced manager's quarterly returns were 2.0%, −1.5%, 3.0% and 3.59%. The benchmark returned 6.4% for the year.

| Sector | Portfolio weight | Portfolio return | Benchmark weight | Benchmark return |
| --- | --- | --- | --- | --- |
| Equities | 70% | 9% | 60% | 8% |
| Bonds | 30% | 3% | 40% | 4% |

1. **Calculate** the manager's annual time-weighted return.
2. **Calculate** the Brinson-Fachler allocation, selection and interaction effects, and show that they explain the active return.
3. Tracking error was 2%, portfolio volatility 9% and the risk-free rate 3%. **Calculate** the information ratio and the Sharpe ratio.

## Case 4 · Overlays on a global equity fund (Book 4)

A USD 50 million equity portfolio has a beta of 0.9. Index futures trade at 4,000 with a multiplier of 50 and a beta of 1.0. Part of the fund holds euro equities worth EUR 20 million.

1. **Calculate** the number of futures contracts needed to raise the portfolio's beta to 1.2, and **state** whether to buy or sell.
2. The euro equities returned 8% in euros while the euro fell 3% against the dollar. **Calculate** the return in dollars.
3. The volatility of the euro holding's return in dollars is 15%, the euro's volatility against the dollar is 8%, and the correlation between the two is 0.4. **Calculate** the minimum-variance hedge ratio and the amount of euros to sell forward.

## Case 5 · The Barracuda sells a position (Book 6)

The desk must **sell** 50,000 shares. The decision price is 40.00 and the price when the order reaches the market is 39.90. The trader sells 40,000 shares at an average of 39.80 and pays a fee of 0.02 a share. The rest is cancelled when the price is 39.50. Over the trading horizon the stock's index fell 0.5% (index VWAP versus index arrival price), and the stock's beta is 1.2.

1. **Calculate** the delay, trading and opportunity costs, the fees and the total implementation shortfall.
2. **Calculate** the arrival cost in basis points.
3. **Calculate** the market-adjusted cost and **interpret** its sign.

## Case 6 · A credit and curve book (Book 6)

A corporate bond trades at a spread of 250 bp with spread duration 4.8. Over one year the manager expects the spread to tighten by 30 bp, with a probability of default of 2% and a loss given default of 55%.

1. **Calculate** the expected excess spread return.
2. The portfolio is 60% in that bond and 40% in a bond with spread duration 7 and spread 120 bp. **Calculate** the portfolio's DTS and the price effect if all spreads widen by 20% of their level.
3. Key rate durations at 2, 5, 10 and 30 years are 0.8, 2.0, 2.5 and 0.7. The curve moves by −20, −5, +10 and +25 bp. **Calculate** the price change, and **compare** it with using effective duration and the average move.

<div class="pagebreak"></div>

# Vignette practice — worked answers

## Case 1 answers

1. **Grinold-Kroner (3.2):** $E(R) = 2.5\% - 1.0\% + (3.5\% + 4.5\%) - 1.0\% = \mathbf{8.5\%}$. Issuance is subtracted because new shares dilute existing holders; the falling P/E is a repricing loss.
2. **Singer-Terhaar (3.3):** the common block is $\sigma \times SR_G = 22\% \times 0.32 = 7.04\%$. Integrated premium $= 0.55 \times 7.04\% = 3.87\%$; segmented premium $= 7.04\%$. Blend $= 0.5 \times 3.87\% + 0.5 \times 7.04\% + 0.6\% = 6.06\%$, so $E(R) = 4.0\% + 6.06\% = \mathbf{10.06\%}$. Grinold-Kroner's **8.5% is more conservative**.
3. **Utility (3.10):** $U_A = 7 - 0.005 \times 4 \times 10^2 = 5.00$; $U_B = 8 - 0.02 \times 169 = 4.62$; $U_C = 9 - 0.02 \times 256 = 3.88$. **Choose A**: the extra return of B and C does not pay for their extra variance at $\lambda = 4$.

## Case 2 answers

1. **Return decomposition (4.1):** yield income $6/101 = 5.94\%$; rolldown $(101.80 - 101)/101 = 0.79\%$; yield move $-6 \times (-0.0025) + \tfrac12 \times 45 \times 0.0025^2 = +1.51\%$; spread move $-5.5 \times 0.0010 = -0.55\%$; credit losses $0.5\% \times 50\% = 0.25\%$. Total $= 5.94 + 0.79 + 1.51 - 0.55 - 0.25 = \mathbf{7.45\%}$.
2. **Leveraged return (4.3), using answer 1:** $r_P = 7.45\% + \tfrac{50}{100} \times (7.45\% - 4.5\%) = \mathbf{8.92\%}$.
3. **Duration of equity (8.2):** $A/E = 150/100 = 1.5$, so $D_E = 1.5 \times 6 - 0.5 \times 0.25 = \mathbf{8.875}$. Leverage turns a duration-6 bond into a duration-8.9 equity position.

## Case 3 answers

1. **Time-weighted return (7.8):** $1.020 \times 0.985 \times 1.030 \times 1.0359 - 1 = \mathbf{7.20\%}$, matching the portfolio's weighted sector returns $0.7 \times 9\% + 0.3 \times 3\% = 7.2\%$. Active return $= 7.2\% - 6.4\% = 0.8\%$.
2. **Brinson-Fachler (7.1):** allocation $= 0.10 \times (8 - 6.4) + (-0.10) \times (4 - 6.4) = 0.16 + 0.24 = \mathbf{0.40\%}$; selection $= 0.60 \times (9 - 8) + 0.40 \times (3 - 4) = \mathbf{0.20\%}$; interaction $= 0.10 \times 1 + (-0.10) \times (-1) = \mathbf{0.20\%}$. Total $0.40 + 0.20 + 0.20 = 0.80\%$ ✓.
3. **Ratios (7.3):** $IR = 0.8 / 2 = \mathbf{0.40}$; Sharpe $= (7.2 - 3) / 9 = \mathbf{0.47}$.

## Case 4 answers

1. **Equity futures (6.4):** one contract is worth $4{,}000 \times 50 = 200{,}000$. $N_f = \tfrac{1.2 - 0.9}{1.0} \times \tfrac{50{,}000{,}000}{200{,}000} = \mathbf{75}$, positive, so **buy** 75 contracts.
2. **Domestic-currency return (6.7):** $R_{DC} = (1.08)(0.97) - 1 = \mathbf{4.76\%}$. Adding the returns ($8\% - 3\% = 5\%$) would miss the cross term.
3. **Minimum-variance hedge ratio (6.7):** $h = \rho\,\sigma_{DC}/\sigma_{FX} = 0.4 \times 15/8 = \mathbf{0.75}$, so sell $0.75 \times 20 = 15$, that is **EUR 15 million**, forward.

## Case 5 answers

1. **Implementation shortfall for a sell (5.8):** a seller loses when the price falls, so each cost is measured downwards. Delay $= 40{,}000 \times (40.00 - 39.90) = 4{,}000$; trading $= 40{,}000 \times (39.90 - 39.80) = 4{,}000$; opportunity $= 10{,}000 \times (40.00 - 39.50) = 5{,}000$; fees $= 40{,}000 \times 0.02 = 800$. Total $= \mathbf{13{,}800}$. Check: the paper portfolio sells everything at 40.00 for $2{,}000{,}000$; the real one has $40{,}000 \times 39.80 - 800 + 10{,}000 \times 39.50 = 1{,}986{,}200$, a shortfall of $13{,}800$ ✓.
2. **Arrival cost (5.9):** $\text{Side} \times \tfrac{\bar P - P_0}{P_0} \times 10^4 = -1 \times \tfrac{39.80 - 39.90}{39.90} \times 10^4 = \mathbf{+25.1}$ bp, a cost.
3. **Market-adjusted cost (5.9):** index cost $= -1 \times (-0.5\%) \times 10^4 = +50$ bp. Market-adjusted cost $= 25.1 - 1.2 \times 50 = \mathbf{-34.9}$ bp. **Negative means a benefit:** with a beta of 1.2 the stock should have fallen about 60 bp with the market, but the trader gave up only 25 bp.

## Case 6 answers

1. **Excess spread return (4.8):** $2.50\% - 4.8 \times (-0.30\%) - 2\% \times 55\% = 2.50 + 1.44 - 1.10 = \mathbf{2.84\%}$.
2. **DTS (4.8):** bond 1: $4.8 \times 2.50 = 12.0$; bond 2: $7 \times 1.20 = 8.4$. Portfolio DTS $= 0.6 \times 12.0 + 0.4 \times 8.4 = \mathbf{10.56}$. A 20% widening costs about $-10.56 \times 20\% = \mathbf{-2.11\%}$.
3. **Key rate durations (4.7):** $-(0.8 \times -0.20 + 2.0 \times -0.05 + 2.5 \times 0.10 + 0.7 \times 0.25) = \mathbf{-0.165\%}$. Effective duration is $6.0$ and the average move $+2.5$ bp, giving $-0.15\%$: close here, but only the key rate version shows the losses come from the long end steepening.

<div class="pagebreak"></div>

# Decision grids — the common logic questions as 2×2 tables

> Each grid answers one recurring "view → decision" question. Read the row, read the column, and the
> cell is the answer with its reason. The hook under each grid is the one line to remember.

<div class="grid2">

**Policy mix → yield curve** · <span class="gq">What shape will the curve take?</span> <span class="gs">Notes 3.7</span>

| Fiscal policy ↓ · Monetary policy → | Loose | Tight |
| --- | --- | --- |
| **Loose** | **Steep curve**<br>Low short rates; deficits and inflation push the long end up. | **High rates, flat curve**<br>The central bank lifts the short end; deficits keep the long end high. |
| **Tight** | **Moderately steep curve**<br>Low short rates, but little pressure on the long end. | **Inverted curve**<br>High short rates while weak growth and low inflation pull long yields down. |

<p class="ghook"><b>Hook:</b> Monetary policy moves the short end; fiscal policy and inflation move the long end.</p>

</div>

<div class="grid2">

**Policy mix → level of nominal rates** · <span class="gq">Will nominal rates be high or low?</span> <span class="gs">CME Part 1</span>

| Fiscal policy ↓ · Monetary policy → | Loose | Tight |
| --- | --- | --- |
| **Loose** | **High**<br>Deficits push the real rate up; easy money pushes expected inflation up. Both parts rise. | **Either high or low**<br>Deficits push the real rate up; tight money pushes actual and expected inflation down. Opposite directions, so the net effect is ambiguous. |
| **Tight** | **Either high or low**<br>Little borrowing keeps the real rate down; easy money pushes expected inflation up. Opposite directions. | **Low**<br>Low real rate and low expected inflation. Both parts fall. |

<p class="ghook"><b>Hook:</b> Nominal rate = real rate (fiscal) + expected inflation (monetary). Same direction gives a clear answer; opposite directions give "either". This grid is the LEVEL of rates; the one above is the SLOPE of the curve.</p>

</div>

<div class="grid2">

**How wide should the rebalancing band be?** · <span class="gq">Weigh what trading costs against what drift costs.</span> <span class="gs">Notes 3.13</span>

| Cost of rebalancing ↓ · Cost of drifting → | Low: high risk tolerance, high correlation, low volatility | High: low risk tolerance, low correlation, high volatility |
| --- | --- | --- |
| **Low: cheap, liquid, tax-exempt** | **Middle**<br>Cheap to trade, but little need: judge which side is stronger. | **Narrowest band**<br>Trading is cheap and drift is dangerous. |
| **High: costly, illiquid, taxable** | **Widest band**<br>Trading is costly and drift does little harm. Taxable: range ÷ (1 − t). | **Middle**<br>A real trade-off: costs push wider, risk pushes narrower. |

<p class="ghook"><b>Hook:</b> "TRiCk widens, Vol narrows": transaction costs, risk tolerance and correlation widen; volatility narrows.</p>

</div>

<div class="grid2">

**Surplus and rate moves** · <span class="gq">Hedging ratio = BPV of assets ÷ BPV of liabilities. What happens to the surplus?</span> <span class="gs">Notes 3.10</span>

| Hedging ratio ↓ · Rates → | Fall | Rise |
| --- | --- | --- |
| **Below 1** | **Surplus falls**<br>Liabilities gain more value than the assets. | **Surplus rises**<br>Liabilities lose more value than the assets. |
| **Above 1** | **Surplus rises**<br>Assets gain more value than the liabilities. | **Surplus falls**<br>Assets lose more value than the liabilities. |

<p class="ghook"><b>Hook:</b> Below 1, falling rates hurt. A ratio of 1 leaves the surplus immune to small parallel moves.</p>

</div>

<div class="grid2">

**Change duration with an overlay** · <span class="gq">Which derivative position moves duration the way you want?</span> <span class="gs">Notes 4.6</span>

| You want duration to ↓ · Using → | Bond futures | Interest rate swaps |
| --- | --- | --- |
| **Go up** | **Buy futures**<br>Contracts = BPV gap ÷ futures BPV, where futures BPV = BPV of the CTD ÷ CF. | **Receive fixed**<br>Acts like owning a bond. Notional = BPV gap ÷ swap BPV per unit of notional. |
| **Go down** | **Sell futures**<br>Same formula; the BPV gap is negative. | **Pay fixed**<br>Acts like being short a bond. |

<p class="ghook"><b>Hook:</b> Receive fixed = long a bond, gains when rates fall. Pay fixed = short a bond, gains when rates rise.</p>

</div>

<div class="grid2">

**Bullet or barbell?** · <span class="gq">Same duration: which structure fits your views?</span> <span class="gs">Notes 4.7</span>

| Curve view ↓ · Rate volatility view → | Volatility up | Volatility down |
| --- | --- | --- |
| **Flattening** | **Barbell, with conviction**<br>Both views want convexity and the long end. | **Mixed**<br>The curve view says barbell, but you pay for convexity you don't expect to need. Size by the stronger view. |
| **Steepening** | **Mixed**<br>The curve view says bullet, the volatility view says barbell. Size by the stronger view. | **Bullet, with conviction**<br>Both views favour giving up convexity for yield. |

<p class="ghook"><b>Hook:</b> Same duration: the barbell has more convexity and usually less yield. Stable upward-sloping curve: ride it. Parallel fall: extend duration.</p>

</div>

<div class="grid2">

**Slope and curvature trades** · <span class="gq">Which bonds do you buy and sell?</span> <span class="gs">Notes 4.7</span>

| Your view is on ↓ · You expect it to → | Rise | Fall |
| --- | --- | --- |
| **Slope = long − short yield** | **Steepener**<br>Buy the short end, sell the long end, duration-neutral. | **Flattener**<br>Buy the long end, sell the short end, duration-neutral. |
| **Butterfly = −short + 2 × middle − long** | **Buy the wings, sell the body**<br>The middle cheapens relative to the wings. | **Buy the body, sell the wings**<br>The middle richens relative to the wings. |

<p class="ghook"><b>Hook:</b> Buy the part of the curve whose yield you expect to fall relative to the rest; sell the part you expect to cheapen.</p>

</div>

**The two curve grids as one picture.** Dashed = today's curve, blue = the curve you expect. Buy where the yield will fall, sell where it will rise.

<p style="text-align:center"><img src="diagrams/yield-curve-trades.png" alt="Yield curve trades: slope, butterfly, bullet or barbell" style="width:90%"></p>

<div class="pagebreak"></div>

<div class="grid2">

**Active share vs active risk** · <span class="gq">What kind of active manager is this?</span> <span class="gs">Notes 5.5</span>

| Active share ↓ · Active risk → | Low | High |
| --- | --- | --- |
| **Low** | **Closet indexer**<br>Index-like portfolio, active fees. | **Factor bets**<br>Holdings close to the benchmark, but large sector or factor tilts. |
| **High** | **Diversified stock picker**<br>Many stock bets that partly cancel. | **Concentrated stock picker**<br>A few large, distinct bets. |

<p class="ghook"><b>Hook:</b> Active share measures the holdings difference; active risk measures the return difference.</p>

</div>

<div class="grid2">

**Which way to trade the order?** · <span class="gq">Match the execution method to urgency and liquidity.</span> <span class="gs">Notes 5.9</span>

| Urgency ↓ · Order size relative to liquidity → | Small, liquid stock | Large, illiquid stock |
| --- | --- | --- |
| **Low** | **Scheduled algorithm (VWAP, TWAP)**<br>Trade along with the volume to keep impact low. | **Liquidity-seeking algorithm, dark pools, high-touch broker**<br>Hunt patiently for hidden liquidity. |
| **High** | **Arrival-price (implementation shortfall) algorithm**<br>Alpha decays fast: trade early and accept some impact. | **Broker risk trade (principal)**<br>Certainty of execution now, at a higher explicit cost. |

<p class="ghook"><b>Hook:</b> Patience buys lower market impact; urgency buys certainty of execution.</p>

</div>

<div class="grid2">

**Options for a direction and a volatility view** · <span class="gq">Buy premium or sell it?</span> <span class="gs">Notes 6.2</span>

| Direction ↓ · Volatility view → | Volatility to rise: own options | Volatility to fall: sell options |
| --- | --- | --- |
| **Bullish** | **Buy calls · bull call spread**<br>Pay a premium. | **Sell puts · bull put spread · covered call**<br>Collect a premium. |
| **Bearish** | **Buy puts · bear put spread**<br>Pay a premium. | **Sell calls · bear call spread**<br>Collect a premium. |

<p class="ghook"><b>Hook:</b> No direction view: a big move expected → long straddle; stable now but volatility rising later → calendar spread.</p>

</div>

<div class="grid2">

**The four vertical spreads** · <span class="gq">Which legs, which premium, which breakeven?</span> <span class="gs">Notes 6.2</span>

| Direction ↓ · Built with → | Calls | Puts |
| --- | --- | --- |
| **Bullish** | **Bull call: long $X_L$, short $X_H$**<br>Pay the net premium. Breakeven = $X_L$ + net. | **Bull put: long $X_L$, short $X_H$**<br>Receive the net premium. Breakeven = $X_H$ − net. |
| **Bearish** | **Bear call: short $X_L$, long $X_H$**<br>Receive the net premium. Breakeven = $X_L$ + net. | **Bear put: long $X_H$, short $X_L$**<br>Pay the net premium. Breakeven = $X_H$ − net. |

<p class="ghook"><b>Hook:</b> Call spreads break even at the low strike + net premium; put spreads at the high strike − net premium. Max gain + max loss = the gap between the strikes.</p>

</div>

<div class="grid2">

**Roll yield on a currency forward** · <span class="gq">Do you earn or pay to roll the forward?</span> <span class="gs">Notes 6.7</span>

| You ↓ · The foreign currency trades at a forward → | Premium: its interest rate is lower | Discount: its interest rate is higher |
| --- | --- | --- |
| **Sell it forward (hedging a foreign asset)** | **Positive roll yield**<br>You sell forward above spot. | **Negative roll yield**<br>You sell below spot: hedging a high-yield currency costs carry. |
| **Buy it forward** | **Negative roll yield**<br>You buy forward above spot. | **Positive roll yield**<br>You buy forward below spot. |

<p class="ghook"><b>Hook:</b> The higher-rate currency trades at a forward discount.</p>

</div>

<div class="grid2">

**Type I and Type II errors** · <span class="gq">Hiring and firing managers.</span> <span class="gs">Notes 7.6</span>

| The manager ↓ · You → | Hire or keep | Don't hire, or fire |
| --- | --- | --- |
| **Has skill** | **Right call** | **Type II error**<br>You let the star go. |
| **Has no skill** | **Type I error**<br>You included a dud. | **Right call** |

<p class="ghook"><b>Hook:</b> "I = Included a dud; II = let the star go."</p>

</div>

<div class="pagebreak"></div>

# Reading list — stories that bring the formulas to life

> Each item is a real event or book in which one of these formulas decided who made or lost money.
> Read the story, then work one number from it with the formula in the third column: a story you
> have calculated stays with you far longer than one you have only read. The last column is the
> Study Notes section.

## Start with these five

| Read | The story | Formula it brings to life | Notes |
| --- | ------ | ------ | - |
| **Silicon Valley Bank, March 2023.** Federal Reserve, *Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank* (April 2023); the executive summary is enough | A bank put its deposits into long-dated bonds. Rates rose, the bonds fell, depositors noticed, and about USD 42 billion left in a single day | Duration of bank equity $D_E$ and the volatility of equity: assets ÷ equity is leverage, which turns a small loss on assets into a wipe-out of equity | 8.2 |
| ***When Genius Failed***, Roger Lowenstein (Long-Term Capital Management, 1998) | Nobel laureates ran a hedge fund on about 25 times leverage, betting that spreads would converge. In the crisis every position moved together | Leveraged return, spread duration, and correlations jumping towards 1 in a crisis. Also the best lesson in liquidity planning | 4.3, 4.8 |
| ***No One Would Listen***, Harry Markopolos (Madoff) | An analyst spotted Madoff's fraud largely because the returns were too smooth to be real, and spent years trying to get anyone to act | Smoothed returns, a Sharpe ratio that is too good, due diligence and verification. Hiring Madoff was the ultimate Type I error | 3.5, 7.3, 7.6 |
| ***Pioneering Portfolio Management***, David Swensen (Yale endowment) | The architect of the endowment model explains why he held so much in alternatives and how he kept the spending budget stable | Spending rules: Yale's rule is a real hybrid of last year's spending grown with inflation and a share of market value. Also rebalancing, the roles of alternatives and liquidity | 8.1, 8.3, 3.13 |
| ***Trillions***, Robin Wigglesworth | How index funds took on Wall Street, with John Bogle as the rebel | Index-based equity, fees, active share, and why picking managers is hard | 5.3, 5.5, 7.6 |

## By topic

| Read | The story | Formula it brings to life | Notes |
| --- | ------ | ------ | - |
| **UBS Global Investment Returns Yearbook** (Dimson, Marsh and Staunton; a free summary edition each year) | More than a century of real returns, country by country | Equity premium building blocks and the Singer-Terhaar premium: what history says each market has paid | 3.2, 3.3 |
| **"The Illiquidity Discount?"**, Cliff Asness (AQR, 2019) | Private assets look calm partly because they are priced rarely: "volatility laundering" | Smoothed returns: what $\lambda$ hides, and why you de-smooth before optimising | 3.5 |
| **"The All Weather Story"**, Bridgewater (free online) | How Ray Dalio built a portfolio that balances risk rather than capital | Risk parity and contributions to risk | 3.12 |
| **The UK pension (LDI) crisis, September 2022.** Bank of England reports, or the Bloomberg *Odd Lots* episodes on it | Pension funds hedging their liabilities with leverage were forced to sell gilts into a falling market, until the central bank stepped in | Liability-driven investing, leverage and repo, collateral calls: liquidity planning gone wrong | 4.3, 4.4, 4.6 |
| ***Flash Boys***, Michael Lewis; then André Perold, **"The Implementation Shortfall: Paper versus Reality"** (1988) | Lewis makes spreads and speed dramatic. Perold's short paper is where implementation shortfall was born | Effective spread, electronic markets, implementation shortfall | 5.2, 5.8 |
| **"Volmageddon", February 2018** (search for the XIV note) | A popular product that was short volatility lost almost all its value in one evening when volatility spiked | Variance swaps: the short side pays when realised volatility beats the strike | 6.6 |
| **The Swiss franc de-peg (15 January 2015) and the yen carry-trade unwind (August 2024)** | Currencies that had been calm for years moved violently in a day | Currency hedging, roll yield and the carry trade: a forward premium is not free money | 6.7, 6.8 |
| ***Misbehaving***, Richard Thaler | The behavioural economist who identified many of these biases tells how he found them | Behavioural biases in asset allocation | 3.15 |

## The papers behind the formulas

Most of these are short, and reading where a formula came from makes it hard to forget.

| Read | The story | Formula it brings to life | Notes |
| --- | ------ | ------ | - |
| **John Taylor, "Discretion versus Policy Rules in Practice" (1993)** | A simple rule written to describe the Fed's past decisions turned out to describe them remarkably well, and became the yardstick for every central bank since | Taylor rule | 3.6 |
| **Richard Grinold and Kenneth Kroner, "The Equity Risk Premium" (2002)** | Turning a growth model into a forecast of the stock market's return, block by block | Grinold-Kroner | 3.2 |
| **Brian Singer and Kevin Terhaar, *Economic Foundations of Capital Market Returns* (1997)** | How to price markets that are only partly connected to the rest of the world | Singer-Terhaar | 3.3 |
| **Getmansky, Lo and Makarov, "An Econometric Model of Serial Correlation and Illiquidity in Hedge Fund Returns" (2004)** | Why returns on illiquid funds look too smooth, and how to undo it | Smoothed return, true variance | 3.5 |
| **James Tobin, "What Is Permanent Endowment Income?" (1974)** | An economist asks how much an endowment may spend while being fair to future generations | Spending rules | 8.1 |
| **Dean Takahashi and Seth Alexander, "Illiquid Alternative Asset Fund Modeling" (2002)** | Yale's investment office shares the model it used to plan capital calls | Private-fund NAV model | 8.3 |
| **Frank Redington, "Review of the Principles of Life-Office Valuations" (1952)** | An actuary invents immunization to protect insurers' promises from rate moves | Immunization | 4.5 |
| **Ben Dor, Dynkin and colleagues, "DTS (Duration Times Spread)" (2007)** | Spreads move in proportion to their level, so credit risk needs a new measure | DTS | 4.8 |
| **Richard Grinold, "The Fundamental Law of Active Management" (1989)** | Why many small edges beat one big one | Fundamental law | 5.6 |
| **Martijn Cremers and Antti Petajisto, "How Active Is Your Fund Manager?" (2009)** | A simple measure that exposed closet indexers | Active share | 5.5 |
| **Brinson, Hood and Beebower, "Determinants of Portfolio Performance" (1986)** | The study behind attribution, and behind a famous misquote about asset allocation | Brinson attribution | 7.1 |
| **William Sharpe, "The Sharpe Ratio" (1994)** | The inventor explains his own ratio, and what it does and doesn't measure | Sharpe ratio, information ratio | 7.3 |
| **Frank Sortino and Robert van der Meer, "Downside Risk" (1991)** | The case for measuring only the risk investors actually fear | Sortino ratio, downside deviation | 7.3 |
| **Eugene Fama, "Forward and Spot Exchange Rates" (1984)** | Forward rates fail to predict currencies the way theory says, which is why carry trades pay | Roll yield, carry trade | 6.7, 6.8 |
| **Joseph de la Vega, *Confusion of Confusions* (1688)** | The oldest book on stock trading, written as a dialogue, with options on Amsterdam shares | Options and put-call parity | 6.1 |

## More stories

| Read | The story | Formula it brings to life | Notes |
| --- | ------ | ------ | - |
| **Orange County bankruptcy, December 1994** | A county treasurer borrowed through reverse repos to buy more bonds. Rates rose and the county went bankrupt | Leveraged return when the assets earn less than the loan costs | 4.3 |
| **The US savings-and-loan crisis, 1980s** | Thrifts funded long fixed-rate mortgages with short-term deposits, then rates soared | Duration of bank equity, decades before SVB | 8.2 |
| **Risk parity in 2022** | Stocks and bonds fell together, and portfolios built on balancing their risks had a painful year | Risk parity, and correlation as the hidden assumption | 3.12 |

## A few minutes a day

| Read | The story | Formula it brings to life | Notes |
| --- | ------ | ------ | - |
| **Money Stuff**, Matt Levine (free email newsletter) | Daily, funny and clear on whatever happened in markets | Leverage, swaps, index funds, trading and fraud, in turn | — |
| **Odd Lots** (Bloomberg podcast) | Long conversations with practitioners; good for a commute | Search its archive for SVB, LDI, repo or variance | — |

