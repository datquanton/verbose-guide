# CFA Level III — Formula Traps & Interpretation Guide

> **What this is:** for each formula in the 2027 Level III core and Portfolio Management pathway,
> this guide covers:
> - **what it really measures**
> - **what the question is actually asking for**
> - **the traps examiners set**
> - **a quick sanity check**
> - **a worked number** for the tricky ones
>
> It assumes you have already seen the formulas in the Study Notes.

---

# Part 0 — How to read any formula question

### 0.1 The ten traps that appear in every topic

| # | Trap | Defence |
|---|---|---|
| 1 | **Percent vs decimal.** σ² in % is 144; in decimals it is 0.0144. | Pick one system and stay in it. In the utility function, 0.005 goes with %, and 0.5 goes with decimals. |
| 2 | **Percentage points vs percent change.** A cap rate going from 5.0% to 5.5% is +0.5 pp but **+10%**. | Formulas built from *value* changes (Grinold-Kroner ΔP/E, the real-estate cap rate, DTS) need the **% change**. |
| 3 | **Horizon vs annual.** "P/E falls from 18 to 16 over 5 years." | Annualise: $(16/18)^{1/5} - 1$, not $-11.1\%$. Credit losses and spread carry scale with time; a spread *change* does not. |
| 4 | **Variance vs volatility.** Many adjustments (de-smoothing, variance swaps) act on **variance**. | Take the square root at the end. |
| 5 | **Direction words.** buy/sell, long/short, pay/receive fixed, protection buyer/seller. | A negative number of contracts means **sell**. Always state the direction in words. |
| 6 | **Whose perspective?** "From the perspective of a euro-based investor…" | Convert to the *investor's* domestic currency. Check how the exchange rate is quoted (DC/FC). |
| 7 | **Nominal vs real, pre- vs after-tax.** | Read the noun phrase. "Real after-tax required return" means strip out inflation *and* tax. |
| 8 | **Given vs derived inputs.** Covariance instead of correlation; beta instead of ρσ. | Rewrite in the formula's terms before plugging in (e.g., $\rho\sigma_i/\sigma_M = \beta$). |
| 9 | **Distractor data.** Vignettes include numbers you don't need. | List the formula's inputs first, then go and find them in the vignette. |
| 10 | **"Approximately".** Duration–convexity, Grinold-Kroner and excess spread return are all approximations. | Use the approximation the curriculum uses. Don't "improve" it with exact compounding unless asked. |

### 0.2 Phrase decoder — what the question is really asking for

| The stem says… | It wants… |
|---|---|
| "expected return **over the horizon**" | the total for the period, not annualised |
| "expected **annual** return" | per-year figures; annualise any horizon changes |
| "**number of contracts**… and whether to buy or sell" | a whole number plus a direction. Both carry marks. |
| "**contribution** to portfolio risk" | ACTR (weight × MCTR) or its share of total risk, not MCTR |
| "**value at expiration**" | the payoff only. "**Profit**" = payoff − initial cost. |
| "**breakeven** price" | a price of the *underlying* at expiry, not a profit |
| "**maximum loss**" | a positive amount of money lost |
| "**excess return** over Treasuries" | spread carry − spread change × spread duration − expected credit losses. *No* rate move. |
| "implementation shortfall **in bp**" | IS ÷ **paper portfolio value** (shares ordered × decision price) |
| "return **in domestic-currency terms**" | $(1+R_{FC})(1+R_{FX})-1$ |
| "**after-tax** rebalancing range" | pre-tax range ÷ (1 − t), which is *wider* |
| "**surplus** return" | (ΔA − ΔL) ÷ **initial assets** |
| "**most appropriate** / **recommend**" | one choice plus a reason from the case. Calculate first, then decide. |

---

# Part 1 — Asset Allocation & Capital Market Expectations

### 1.1 Grinold-Kroner

$$E(R) \approx \frac{D}{P} + (i + g) - \Delta S + \Delta\!\left(\frac{P}{E}\right)$$

- **Really measures:** income + nominal earnings growth + repricing.
- **Question asks →** "expected equity return" (all of it) or one named component:
  - "income return" = $D/P - \Delta S$
  - "earnings growth" = $i + g$
  - "repricing" = $\Delta P/E$
- **Trap:** $\Delta S$ is the % change in *shares outstanding*.
  - Buybacks make $\Delta S$ **negative**, so $-\Delta S$ **adds** return.
  - New issuance subtracts.
- **Trap:** if the vignette gives **nominal** earnings growth, don't add inflation again.
- **Trap:** a P/E *level* change over a horizon must become an **annual % change**.
- **Trap:** "real expected return" = nominal E(R) − inflation (the curriculum's additive approximation).
- **Sanity check:** in the long run, $\Delta S \approx 0$, $\Delta P/E \approx 0$, and earnings growth ≈ nominal GDP growth.
- **Example:**
  - Inputs: D/P 2.2%, nominal earnings growth 5.0%, shares outstanding falling 1% a year,
    P/E 18 → 16 over 5 years.
  - $\Delta P/E = (16/18)^{1/5}-1 = -2.33\%$.
  - $E(R) \approx 2.2 + 5.0 + 1.0 - 2.33 = 5.87\%$.

### 1.2 Singer-Terhaar

$$RP_i = \varphi\left[\rho_{i,M}\sigma_i\tfrac{RP_M}{\sigma_M}\right] + (1-\varphi)\left[\sigma_i \times \text{Sharpe}_{\text{seg}}\right] + \text{illiquidity premium}$$

- **Really measures:** the premium an asset earns for the risk that is priced in it. Globally
  integrated markets price only systematic risk; segmented markets price total risk.
- **Question asks →** a **risk premium** or an **expected return**. Expected return is
  $R_f + RP_i$, so don't forget to add the risk-free rate back.
- **Trap:** $\varphi$ is the weight on the **integrated** premium. "40% segmented" means $\varphi = 0.6$.
- **Trap:** if you're given **beta to the global market** instead of ρ and σ, use
  $\rho\sigma_i(RP_M/\sigma_M) = \beta_i \times RP_M$.
- **Trap:** if you're given **covariance**, then $\rho_{i,M}\sigma_i = \text{Cov}_{i,M}/\sigma_M$.
- **Trap:** for the segmented premium, use the *segmented market's* Sharpe ratio if it's given.
  Otherwise use the global one.
- **Trap:** add the illiquidity premium **once**. Your formula sheet adds it to both pieces,
  which gives the same total because the weights sum to 1.
- **Sanity check:** if both pieces use the **same (global) Sharpe ratio**, the segmented premium
  ≥ the integrated premium because ρ ≤ 1, so more segmentation means a higher premium. With a
  lower segmented-market Sharpe ratio, this can reverse.
- **Example (beta trick):** β = 0.9 to the global market and a global premium of 4.5% give
  integrated RP = 0.9 × 4.5 = 4.05%.

### 1.3 Taylor rule

$$i^{*} = r_{\text{neutral}} + \pi_e + 0.5(\hat Y_e - \hat Y_{\text{trend}}) + 0.5(\pi_e - \pi_{\text{target}})$$

- **Really measures:** the **target (prescribed) nominal policy rate**, given the output gap and
  the inflation gap.
- **Question asks →** two different benchmarks, so read which one is wanted:
  - **Versus the Taylor rule:** an actual rate *below* $i^*$ is looser than the rule prescribes,
    so expect hikes. Above $i^*$, expect cuts.
  - **Stimulative or restrictive:** judged against the **neutral nominal rate**,
    $r_{	ext{neutral}} + \pi_e$. Below it is stimulative; above it is restrictive.
- **Trap:** the gaps use **expected** inflation and **expected** GDP growth versus target and trend,
  not current values.
- **Trap:** the real *target* rate = $i^* - \pi_e$. The actual real policy rate = the actual nominal rate − $\pi_e$.
- **Example:**
  - Inputs: neutral rate 1.0%, expected inflation 3% (target 2%), expected growth 2.5%
    (trend 2%).
  - $i^* = 1 + 3 + 0.25 + 0.5 = 4.75\%$.
  - A 4% policy rate is **below the rule** (4.75%), so hikes are likely. It equals the neutral
    nominal rate (1% + 3%), so it is neither stimulative nor restrictive on that measure.

### 1.4 Policy mix → yield curve (no formula, but often tested)
- **Trap:** tight fiscal + loose monetary gives a **moderately steep** curve, not steep.
- **The grid:**
  - Loose fiscal + loose monetary → steep.
  - Loose fiscal + tight monetary → flat.
  - Tight fiscal + tight monetary → inverted.
- **Read for:** whether the question asks about the *level* of rates or the *shape* of the curve.

### 1.5 Utility (certainty equivalent)

$$U_m = E(R_m) - 0.005\,\lambda\,\sigma_m^2 \quad(\text{returns in } \%)$$

- **Question asks →** the asset mix with the **highest U**, or the "certainty-equivalent return".
- **Trap:** square the volatility. Using σ instead of σ² is the classic error.
- **Trap:** in decimals, use $0.5\lambda\sigma^2$. Then 8% and 12% become
  $0.08 - 0.5 \times 4 \times 0.0144$.
- **Trap:** a higher λ means *more* risk-averse.
- **Sanity check:** U is never above E(R).
- **Example:** E(R) 8%, σ 12%, λ 4 → $8 - 0.005 \times 4 \times 144 = 5.12\%$.

### 1.6 Surplus return and surplus utility

$$\begin{gathered}R_{\text{surplus}} = \frac{\Delta A - \Delta L}{A_0} \\[4pt] U^{LR} = E(R_s) - 0.005\,\lambda\,\sigma_s^2\end{gathered}$$

- **Trap:** the denominator is **initial assets**, not the initial surplus.
- **Trap:** the funding ratio is $A/L$; funded status is $A - L$. Questions mix them up.
- **Example:**
  - Inputs: $A_0$ = 100, $L_0$ = 90. Assets grow +5% (to 105); liabilities grow +8% (to 97.2).
  - Surplus return = (5 − 7.2)/100 = **−2.2%**.
  - The surplus itself fell 22% (10 → 7.8), but that is *not* the surplus return.
- **Read for:** a pension's liabilities behave like a short bond position. Falling rates raise L,
  so a low hedging ratio hurts the surplus.

### 1.7 Risk budgeting: MCTR and ACTR

$$\begin{gathered}MCTR_i = \beta_{i,P}\,\sigma_P \\[4pt] ACTR_i = w_i \times MCTR_i \\[4pt] \sum_i ACTR_i = \sigma_P\end{gathered}$$

- **Really measures:**
  - MCTR: how much risk the *next* unit of weight adds.
  - ACTR: how much risk the asset contributes now.
- **Question asks →**
  - "contribution to risk" = ACTR, or ACTR ÷ σ_P as a %.
  - "Is the allocation optimal?" Compare $\tfrac{E(R_i) - R_f}{MCTR_i}$ across assets. Add weight
    to the asset with the **highest** ratio until all the ratios are equal, and equal to the
    portfolio's Sharpe ratio. That is the optimality condition.
- **Trap:** the beta is to the **portfolio**, not to the market.
- **Example:** σ_P 10%, β to the portfolio 1.2, weight 30% → MCTR 12%, ACTR 3.6% (36% of risk).

### 1.8 Smoothed returns (real estate, private equity)

$$\begin{gathered}r_t = \frac{R_t - \lambda R_{t-1}}{1-\lambda} \\[4pt] \operatorname{var}(r) = \frac{1+\lambda}{1-\lambda}\operatorname{var}(R)\end{gathered}$$

- **Really measures:** appraisal returns lag reality, so reported risk and correlations are
  *too low*.
- **Trap:** the ratio $(1+\lambda)/(1-\lambda)$ applies to **variance**. For volatility, take the
  square root.
- **Trap:** the "serial correlation $s$" on your formula sheet is the same thing as $\lambda$.
- **Read for:** feeding smoothed data into MVO **over-allocates** to the smoothed asset. De-smooth
  first.
- **Example:** reported σ 6% and λ = 0.5 give true σ = 6% × $\sqrt{1.5/0.5}$ = 6 × 1.732 = **10.4%**.

### 1.9 Real estate expected return

$$E(R_{RE}) \approx \text{Cap rate} + \text{NOI growth} - \%\Delta\text{Cap rate}$$

- **Derive it:** value = NOI ÷ cap rate, so value growth ≈ NOI growth − % change in the cap rate.
- **Trap:** use the **% change** in the cap rate per year, not the change in percentage points.
- **Trap:** a **rising** cap rate *lowers* the return.
- **Example:**
  - Inputs: cap rate 5% rising to 5.5% over 5 years, NOI growth 2%.
  - %Δ = $(1.1)^{1/5}-1$ = 1.92% a year.
  - E(R) ≈ 5 + 2 − 1.92 = **5.08%**.
  - Subtracting 0.1 pp (0.5 pp ÷ 5) instead would wrongly give 6.9%.

### 1.10 Rebalancing corridors

$$RR_{\text{after-tax}} = \frac{RR_{\text{pre-tax}}}{1-t}$$

- **Question asks →** "should the corridor be wider or narrower?" Justify it with one factor
  from the case.
  - Wider: transaction costs, risk tolerance, correlation, illiquidity, taxes.
  - Narrower: volatility.
- **Trap:** "higher correlation **with the rest of the portfolio**" means wider. Drift then matters
  less, because the assets move together.
- **Example:** a pre-tax range of ±5% at a 30% tax rate becomes ±7.14% after tax.

### 1.11 Behavioural biases in AA (no formula)
- **Read for:** a quote in the vignette ("I only buy what I know", "last year's winner…").
  Name the bias, then give the **core AA remedy**.
  - Loss aversion → goals-based framing.
  - Illusion of control → use the global market portfolio.
  - Mental accounting → goals-based buckets.
  - Recency → long-run CMEs and disciplined rebalancing.
  - Framing → show risk several ways.
  - Availability or home bias → the global baseline.

---

# Part 2 — Fixed Income (core overview + PM pathway)

### 2.1 Expected fixed-income return

$$\begin{gathered}E(R) \approx \text{Yield income} + \text{Rolldown} - \text{MD}\,\Delta y + \tfrac12 C(\Delta y)^2 \\[4pt] -\;\text{SpreadDur}\,\Delta s - \text{Credit losses} \pm \text{FX}\end{gathered}$$

- **Trap:** yield income = **annual coupon ÷ current price** (current yield), not YTM.
- **Trap:** rolldown assumes an **unchanged** curve. Your rate view goes only in the $\Delta y$ term.
  Don't count it twice.
- **Trap:** credit losses = POD × LGD, which is *annual*. Scale by the horizon if it isn't 1 year.
- **Read for:** "rolling yield" = yield income + rolldown only.

### 2.2 Effective duration and convexity

$$\begin{gathered}\text{EffDur} = \frac{PV_- - PV_+}{2\,\Delta\text{Curve}\,PV_0} \\[4pt] \text{EffCon} = \frac{PV_- + PV_+ - 2PV_0}{(\Delta\text{Curve})^2\,PV_0}\end{gathered}$$

- **Trap:** $PV_-$ is the price when yields go **down**, so it is the *higher* price.
- **Trap:** ΔCurve is a **decimal** (25 bp = 0.0025). Square it for convexity.
- **Example:**
  - Inputs: $PV_0$ 100, ±25 bp gives 102.10 / 97.95.
  - EffDur = 4.15 ÷ 0.5 = **8.3**.
  - EffCon = 0.05 ÷ 0.000625 = **80**.

### 2.3 BPV and futures to change duration

$$\begin{gathered}N_f = \frac{BPV_T - BPV_P}{BPV_f} \\[4pt] BPV_f \approx \frac{BPV_{CTD}}{CF} \\[4pt] BPVHR = \frac{BPV_T - BPV_P}{BPV_{CTD}}\times CF\end{gathered}$$

- **Question asks →** the number of contracts **and** whether to buy or sell.
- **Trap:** forgetting the **conversion factor**. Divide the CTD's BPV by CF to get the futures BPV.
- **Trap:** the CTD's BPV per contract uses MV = (CTD price ÷ 100) × contract size.
- **Trap:** in LDI questions, the target is the **liability** BPV:
  N = (BPV_liab − BPV_assets) ÷ BPV_f.
- **Example:**
  - Inputs: a $100m portfolio at MD 5 → target MD 7. CTD BPV $90 per contract, CF 0.85.
  - BPV gap = $70,000 − $50,000 = $20,000.
  - $BPV_f$ = 90 ÷ 0.85 = $105.9.
  - N = 188.9, so **buy 189**.

### 2.4 Swap notional to change duration

$$\begin{gathered}N_S = \frac{MDUR_T - MDUR_P}{MDUR_S}\times MV_P \\[4pt] NP = \frac{BPV_{\text{liab}} - BPV_{\text{assets}}}{BPV_{\text{swap}}/100}\end{gathered}$$

- **Trap:** a **receive-fixed** swap has *positive* duration (it adds duration). Pay-fixed
  subtracts duration.
- **Trap:** the LDI version quotes the swap BPV **per 100 of notional**, so divide by 100.
- **Example:**
  - Inputs: MV $100m, MD 5 → 7, receive-fixed swap MD 4.5.
  - $N_S$ = 2 ÷ 4.5 × 100m = **$44.4m receive-fixed**.

### 2.5 Immunization and LDI
- **Trap:**
  - **Single** liability: match **Macaulay** duration to the horizon.
  - **Multiple** liabilities: match **money duration / BPV**.
- **Trap:** asset convexity must be **above** the liabilities' convexity but **as low as possible**.
  More dispersion than needed adds structural risk to non-parallel shifts.
- **Read for:** the contingent-immunization cushion = PV(assets) − PV(required). Manage actively
  while it's positive.
- **Sanity check:** these conditions protect only against **parallel** shifts. Twists still hurt.

### 2.6 Leverage

$$r_P = r_I + \frac{V_B}{V_E}(r_I - r_B)$$

- **Trap:** the ratio is borrowed money ÷ **own equity**, not ÷ total assets.
- **Trap:** leverage *hurts* when $r_I < r_B$.
  - At 5% invested return, 3% borrowing and $V_B/V_E$ = 0.5: return is **6%**.
  - At 2% invested return: return is **1.5%**.

### 2.7 Yield-curve trades
- **Butterfly** = $-y_{\text{short}} + 2y_{\text{medium}} - y_{\text{long}}$. With 2% / 3% / 3.5%,
  it is +0.5%.
  - Expect it to **rise** (the body cheapens): buy the wings, sell the body.
  - Expect it to **fall**: buy the body, sell the wings.
- **Bullet vs barbell:**
  - Steepening → bullet.
  - Flattening or rising volatility → barbell (more convexity).
- **Trap:** a barbell has the same duration but *lower* yield when the curve is concave. You are
  paying for convexity.
- **Key rate durations** add up to effective duration.
  - **Trap:** the KRD formula has a minus sign: $KRD_k = -\tfrac{1}{PV}\tfrac{\Delta PV}{\Delta r_k}$.

### 2.8 Credit: excess spread return, DTS, VaR, CDS

$$\begin{gathered}E(\text{Excess}) \approx s_0\,t - \text{EffSpreadDur}\,\Delta s - t\,POD\,LGD \\[4pt] \Delta P \approx -DTS \times \%\Delta s\end{gathered}$$

- **Trap:** spread carry and credit losses scale with **t**, but the spread-change term does not.
  For a 6-month horizon, halve the first and last terms only.
- **Trap:** DTS uses the **relative** (%) change in the spread, not the bp change.
- **Example (excess return):**
  - Inputs: spread 1.50%, 1 year, spread duration 6, widening of +20 bp, POD 1%, LGD 60%.
  - 1.50 − 1.20 − 0.60 = **−0.30%**.
- **Example (DTS):**
  - Inputs: spread duration 5, spread 200 bp → DTS 1,000.
  - A 10% widening gives ≈ **−100 bp (−1%)**, the same as 5 × 20 bp.
- **Bond VaR:**
  - $\Delta YTM = \sigma_{\text{daily}}\sqrt{\text{days}}\times z$.
  - With 6 bp daily volatility, 21 days and z = 1.65: ΔYTM = 0.454%.
  - VaR on $50m at MD 6 = **$1.36m**.
- **CDS:** when the CDS spread > the fixed coupon, the **protection buyer pays** an upfront fee
  ≈ (spread − coupon) × spread duration.
  - Example: 250 bp vs a 100 bp coupon at duration 4.5 → 6.75% upfront, price ≈ 93.25.
  - **Trap:** when spreads **widen**, the protection **buyer** gains.
- **OAS vs Z-spread:** OAS removes the value of the embedded option. Use OAS to compare callable
  and non-callable bonds.

---

# Part 3 — Equity & Trading

### 3.1 Active share vs active risk
- **Trap:** the two measure different things.
  - **Active share** measures *holdings* overlap.
  - **TE** measures *return* differences.
- High active share with low TE = a **diversified stock picker**.
- Low active share with high TE = **factor bets** (benchmark-like holdings, big tilts).
- **Example:** weights of 40/30/20/10 give HHI = 0.30, so the effective number of stocks = 3.3.

### 3.2 Fundamental law

$$E(R_A) = IC \times \sqrt{BR} \times \sigma_A \times TC \qquad IR \approx IC\sqrt{BR}\,TC$$

- **Trap:** breadth = **independent** decisions a year. 100 stocks rebalanced quarterly is not
  400 if the bets are correlated.
- **Trap:** constraints (long-only, position limits) **lower TC**. Allowing shorts (130/30)
  raises it.
- **Example:** IC 0.05, BR 100, σ_A 4%, TC 0.6 → E(R_A) = **1.2%**, IR = 0.3.

### 3.3 Implementation shortfall

$$IS = \underbrace{(\textstyle\sum s_j)(P_0 - P_d)}_{\text{delay}} + \underbrace{\textstyle\sum s_j p_j - (\sum s_j)P_0}_{\text{trading}} + \underbrace{(S - \textstyle\sum s_j)(P_n - P_d)}_{\text{opportunity}} + \text{fees}$$

- **Question asks →** IS in money or in **bp of the paper portfolio** (S × $P_d$).
- **Trap:** dividing by the value actually traded instead of the paper portfolio value.
- **Trap:** delay and trading cost apply only to **executed** shares. Opportunity cost applies only
  to **unexecuted** shares, priced against the **decision** price.
- **Trap:** for a **sell** order, every sign flips. Prices *falling* is the cost.
- **Example:**
  - Inputs: buy 10,000 shares. $P_d$ 50.00, $P_0$ 50.10, 8,000 filled at an average of 50.30,
    2,000 cancelled, $P_n$ 50.60, fees $400.
  - Delay = 800. Trading = 1,600. Opportunity = 1,200. Fees = 400.
  - IS = **$4,000 = 80 bp** of $500,000.
  - Check: paper return 6,000 − actual return 2,000 = 4,000 ✓.

### 3.4 Trade-cost measures

$$\begin{gathered}\text{Arrival cost (bp)} = \text{Side}\times\frac{\bar P - P_0}{P_0}\times 10^4 \\[4pt] \text{Effective spread} = 2\times\text{Side}\times(P_{\text{trade}} - \text{Mid})\end{gathered}$$

- **Trap:** Side = +1 for a buy and −1 for a sell. A positive result is always a cost.
- **Trap:** an effective spread *smaller* than the quoted spread means **price improvement**.
  - Example: bid 20.00, ask 20.10, buy at 20.08.
  - Effective spread = 0.06 < quoted 0.10.
- **Market-adjusted cost** = arrival cost − β × index cost. This removes the part of the cost
  that was just the market moving.

### 3.5 Leveraged geometric return

$$R_g = kR_a - (k-1)R_d - \tfrac12 (k\sigma)^2$$

- **Trap:** use **decimals** for the variance term.
- **Example:**
  - Inputs: k 1.5, $R_a$ 8%, $R_d$ 4%, σ 15%.
  - Levered: $0.12 - 0.02 - 0.5(0.225)^2$ = **7.47%**.
  - Unlevered: 6.875%.
- **Read for:** leverage raises compounded return only while the extra spread $(k-1)(R_a - R_d)$
  exceeds the extra volatility drag $\tfrac12(k^2-1)\sigma^2$.

---

# Part 4 — Derivatives & Currency

### 4.1 Option strategies: value, profit and breakeven
- **Trap:** "value at expiration" = the payoff, while "profit" = payoff − (cost of the stock +
  premiums paid − premiums received).
- **Trap — debit vs credit spreads:**
  - **Bull call spread** (debit). Example: $X_L$ 50 at c 4, $X_H$ 55 at c 1.5 → net cost 2.5.
    Max gain 2.5, max loss 2.5, BE 52.5.
  - **Bull put spread** (credit). Example: $X_L$ 45 at p 1, $X_H$ 50 at p 3 → credit 2.
    Max gain 2, max loss 3, BE 48.
- **Covered call example:** $S_0$ 50, X 55, c 2 → max gain 7, max loss 48, BE 48.
- **Trap:** a collar's maximum loss is limited by the **put** strike, and its maximum gain is
  capped at the **call** strike. In a zero-cost collar, $p_0 = c_0$.
- **Put-call parity rearranges:**
  - Protective put = fiduciary call: $S + p = c + PV(X)$.
  - Synthetic forward: $c - p = PV(F - X)$.

### 4.2 Equity futures to change beta

$$\begin{gathered}N_f = \frac{\beta_T - \beta_S}{\beta_f}\times\frac{S}{F} \\[4pt] F = \text{futures price}\times\text{multiplier}\end{gathered}$$

- **Trap:** forgetting the **multiplier**.
- **Trap:** synthetic cash means a target beta of **0**.
- **Example:**
  - Inputs: $200m at β 1.1 → 0.6. Futures at 4,000 × 50 = $200,000.
  - N = −0.5 × 1,000 = **sell 500**.

### 4.3 Currency: returns, risk, hedging

$$\begin{gathered}R_{DC} = (1+R_{FC})(1+R_{FX}) - 1 \\[4pt] \sigma^2_{DC} \approx \sigma^2_{FC} + \sigma^2_{FX} + 2\rho\sigma_{FC}\sigma_{FX}\end{gathered}$$

- **Trap:** compound, don't add.
  - 6% local return with the foreign currency −4% → **1.76%**, not 2%.
- **Trap:** $R_{FX}$ is the % change in the **foreign currency's value in domestic currency**
  (DC/FC). If the quote is FC/DC, invert it. A move of x in one direction is $\tfrac{1}{1+x}-1$
  in the other.
- **Trap:** for a **risk-free** foreign asset, $\sigma_{DC} = \sigma_{FX}(1+R_{FC})$. All its risk is
  currency risk.
- **Minimum-variance hedge ratio:** this is the regression slope of $R_{DC}$ on $R_{FX}$.
  - Hedge notional = MVHR × foreign-currency value.
  - Futures contracts = hedge notional ÷ contract size, with the contract size in **FC units**.
- **Roll yield:** the hedger **sells the foreign currency forward**.
  - If the FC trades at a **forward premium** (lower FC interest rate), roll yield is positive.
  - If it trades at a discount (a high-yield currency), hedging costs carry.

### 4.4 Variance swaps

$$\begin{gathered}\text{Payoff} = \text{Variance notional}\times(\sigma^2_{\text{realised}} - K^2) \\[4pt] \text{Variance notional} = \frac{\text{Vega notional}}{2K}\end{gathered}$$

- **Trap:** the payoff is in **variance**. Volatilities are in vol points, so 25² = 625.
- **Example:**
  - Inputs: vega notional $100,000, strike 20, realised 25.
  - Variance notional = 2,500.
  - Payoff = 2,500 × (625 − 400) = **$562,500**.
  - The linear vega shortcut, 100,000 × 5 = $500,000, understates it. That gap is the convexity.
- **Mid-life value:** blend realised and implied variance by time,
  $\tfrac{t}{T}\sigma^2_{\text{real}} + \tfrac{T-t}{T}\sigma^2_{\text{impl}}$, then subtract $K^2$,
  multiply by the variance notional, and discount.

### 4.5 Inferring expectations: fed funds futures

$$P(\text{change}) = \frac{\text{Implied FF rate} - \text{Current FF rate}}{\text{Size of target change}}$$

- **Trap:** the current rate is the **midpoint** of the target range. The implied rate is
  100 − the futures price.
- **Example:**
  - Inputs: target range 4.25–4.50% (midpoint 4.375). Futures at 95.50 imply 4.50%. Step 25 bp.
  - P = 0.125 ÷ 0.25 = **50%** chance of a hike.

---

# Part 5 — Performance Measurement & GIPS

### 5.1 Choosing the right ratio

| Ratio | Risk in the denominator | Use when… |
|---|---|---|
| Sharpe | total σ | the portfolio is the investor's whole wealth |
| Treynor | β | it's one piece of a diversified whole |
| Information ratio | tracking error | comparing active managers against a benchmark |
| Appraisal ratio | σ_ε (residual risk) | rewarding stock-specific skill |
| Sortino | downside deviation below the MAR | returns are asymmetric or losses matter most |

- **Trap:** the appraisal ratio uses **residual** risk, $\sigma_\varepsilon = \sqrt{\sigma_P^2 - \beta^2\sigma_M^2}$.
  - Example: σ_P 20, β 1.2, σ_M 15 → σ_ε = $\sqrt{400 - 324}$ = 8.72.
  - With α of 2%, the ratio is 0.23.
- **Trap:** Sortino's downside deviation divides by **N, all periods**, not just the bad ones.
  - Example: returns 4, −2, 6, −4 with MAR 0 → $\sqrt{20/4}$ = **2.24**.
- **Trap:** **capture ratios** are calculated on *conditional* periods: only months when the
  **benchmark** is up ($R_B \ge 0$), or only months when the **benchmark** is down ($R_B < 0$).
  - Example: up months 3% vs 4% → 75% upside capture. Down months −2% vs −4% → 50% downside
    capture.
  - Capture ratio = 1.5, which signals positive asymmetry (convexity).
- **Trap:** **drawdown duration** runs from the peak, through the trough, to *full recovery*. It is
  not just the fall.

### 5.2 Brinson attribution

$$\begin{gathered}A_i^{BF} = (w_i - W_i)(B_i - B) \\[4pt] A_i^{BHB} = (w_i - W_i)B_i \\[4pt] S_i = W_i(R_i - B_i) \\[4pt] I_i = (w_i - W_i)(R_i - B_i)\end{gathered}$$

- **Trap:** the two models give *different sector-level* allocation effects but the **same total**,
  because the active weights sum to zero.
- **Trap:** selection uses the **benchmark** weight, and the interaction term captures the rest.
- **Example:**
  - Inputs: $w$ 30% vs $W$ 20%, sector returns 8% vs 6%, total benchmark 5%.
  - BF allocation = **0.10%** (BHB allocation = 0.60%).
  - Selection = 0.40%. Interaction = 0.20%.
- **Read for:** "did the overweight help?" BF answers it relative to the benchmark *total*. An
  **overweight** in a sector that rose but lagged the benchmark total still gives a negative BF
  allocation effect. An underweight in that sector gives a positive one.
- **P = M + S + A:** the style (misfit) return $S = B - M$ belongs to whoever chose the benchmark.
  The true active return $A = P - B$ belongs to the manager.

### 5.3 Return calculations (GIPS)

$$r_{\text{ModDietz}} = \frac{V_1 - V_0 - CF}{V_0 + \sum CF_i w_i}, \quad w_i = \frac{CD - D_i}{CD}$$

- **Trap:** subtract the cash flows from the numerator. Contributions aren't performance.
- **Trap:** withdrawals are **negative** cash flows. A flow at the start of the period counts with
  weight 1, and one at the end with weight ≈ 0.
- **Example:**
  - Inputs: $V_0$ 100, a +10 contribution on day 10 of 30, $V_1$ 112.
  - r = 2 ÷ 106.67 = **1.875%**, not 12%.
- **TWR:** link the sub-period returns geometrically. It removes the effect of client cash-flow
  timing.
- **MWR** is allowed only when the firm controls external cash flows **and** the portfolio is
  closed-end, fixed-life, fixed-commitment or significantly illiquid.
- **Composites** are asset-weighted using beginning values, or beginning value plus weighted cash
  flows, or the aggregate method (treat the composite as one portfolio).
- **Trap:** a terminated portfolio stays in the composite through its **last full period**.

### 5.4 Performance-based fees
- **Trap:** read which of the three structures applies.
  - **Symmetric:** base fee + share of performance (it can fall below the base).
  - **No downside exposure:** max(base fee, base + share of positive performance).
  - **Capped:** the same, but no higher than the maximum fee.
- **Read for:** a symmetric fee aligns the manager with the investor best. Asymmetric fees reward
  taking risk.

---

# Part 6 — Private Wealth & Institutions (core)

### 6.1 Taxes: accrual vs deferred

$$FV_{AT} = [1 + R(1-t)]^T \qquad FV_{CG} = (1+R)^T(1-t_{CG}) + t_{CG}B$$

- **Trap:** tax drag under **accrual** taxation is **bigger than t**, and it grows with the
  horizon and the return.
  - Example: 6%, 30%, 10 years → drag **35.6%**.
- **Trap:** under **deferred** taxation, the drag **equals $t_{CG}$** (30.0% in the same example).
  That is why deferral wins.
- **Trap:** B is the cost basis as a **fraction of the current value**.
  - B < 1 means an embedded gain is already taxable.
  - A lower basis means a lower after-tax future value.
- **Read for:** for "real" values, divide by $(1+\text{infl})^T$.

### 6.2 Human capital

$$HC = \sum_{t=1}^{N}\frac{p(s_t)\,w_{t-1}(1+g_t)}{(1 + r_f + y)^t}$$

- **Trap:** discount at the **risk-free rate plus a job-risk premium y**. A riskier job gets a
  higher y and a *lower* HC.
- **Trap:** weight each year's wage by the **probability of surviving** to that year.
- **Read for:** equity-like human capital (volatile, tied to the market) ⇒ hold *less* equity in
  the financial portfolio.

### 6.3 Institutions
- **Funded ratio:** A ÷ L. **Funded status:** A − L.
- **Spending rules:**
  - The hybrid blends constant growth (stable budget) with market value (preserves the fund).
  - **Trap:** the market-value rule is usually applied to a **smoothed (trailing-average) market
    value**. Use whichever value the vignette specifies.
- **Bank duration of equity:**
  $D_E = \tfrac{A}{E}D_A - (\tfrac{A}{E}-1)D_L\tfrac{\Delta i}{\Delta y}$.
  - Example: A/E 10, $D_A$ 3, $D_L$ 2 → $D_E$ = **12**. Leverage magnifies the duration gap.
  - **Trap:** a *higher* correlation between asset and liability values *reduces* the volatility
    of equity.
- **Private-fund NAV model:**
  - Capital calls = $RC_t$ × **uncalled** commitment.
  - Distributions = $RD_t$ × the **grown** NAV.
  - Example: CC 100, PIC 40, RC 25% → call 15. NAV 50 growing 10%, RD 20% → distribution 11.
    New NAV = 55 + 15 − 11 = **59**.

---

# Part 7 — Final pre-mock checklist (60 seconds per question)

1. **Circle the noun:** return, risk, contribution, value, profit, breakeven or number.
2. **Circle the modifiers:** annual or horizon, real or nominal, after-tax, domestic currency,
   in bp.
3. **List the formula's inputs** before looking at the numbers. Cross out the distractors.
4. **Convert:** decimals, % change, annualised, the right quote direction.
5. **Compute, then sanity-check** the size and sign of the answer.
6. **Answer in words:** "Buy 189 contracts" or "Allocation is stimulative because…".
