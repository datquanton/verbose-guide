/* Trap Spotter: a game of classic mistakes in CFA Level III formulas.
   Renders into <div id="ts" data-lang="vi|en" data-store="storage key">. Every item is generated afresh
   each round. Source: tools/trap-spotter/game.js; build.py copies it next to the page. */
(() => {
'use strict';
const root = document.getElementById('ts');
if (!root) return;
const LANG = root.getAttribute('data-lang') === 'vi' ? 'vi' : 'en';
const KEY = root.getAttribute('data-store') || 'cfa3-trap-spotter';

// ---------- formatting ----------
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const M = '−';
const trim = (x, d) => { let s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d); if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s; };
const n = (x, d = 2) => { const s = trim(Math.abs(x), d); return (x < 0 && s !== '0' ? M : '') + s; };
const p = (x, d = 2) => n(x, d) + '%';
const sg = (x, d = 2) => { const s = n(x, d); return (x > 0 && s !== '0' ? '+' : '') + s + '%'; };
const c = (x, d = 0) => { const a = Math.abs(x); return (x < 0 && Math.round(a * 10 ** d) !== 0 ? M : '') + a.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); };
const cc = x => c(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : 1);
const f2 = x => (x < 0 && Math.round(Math.abs(x) * 100) !== 0 ? M : '') + Math.abs(x).toFixed(2);
const f4 = x => x.toFixed(4);
const usd = x => (x < 0 && Math.round(Math.abs(x)) !== 0 ? M : '') + 'USD ' + c(Math.abs(x));
const plus = (x, d = 2) => (x < 0 ? M + ' ' : '+ ') + n(Math.abs(x), d);

// ---------- interface text ----------
const T = {
  en: { item: 'Item', score: 'Score', streak: 'Streak', pens: 'Red pens', pensLeft: k => `${k} red pens left`, desk: 'Desk', all: 'All books', book: b => `Book ${b}`,
    family: 'Formula family', where: 'Where this sits in the curriculum', working: 'Marco’s working', answer: 'Answer', showFormula: 'Show the formula',
    ask: 'What did Marco do?', call: 'Your call', bonusAsk: 'Caught it. Bonus: what should the answer be?', signOff: 'No mistake: sign it off', stampFlag: 'Flagged', stampPass: 'Signed off',
    rightSign: 'Right to sign off', timeOk: 'Time is up. Marco was right', falseAlarm: 'False alarm. Marco was right', caught: 'Caught it', timeUp: 'Time is up',
    signedWrong: 'You signed off a wrong answer', notThat: 'Not that one', theTrap: x => `The trap: ${x}.`, bonusRight: x => `Bonus correct: ${x}.`,
    bonusWrong: (a, b) => `Bonus missed: you chose ${a}, the answer is ${b}.`, gain: (g, s) => `+${g} points` + (s > 1 ? ` · streak of ${s}` : ''), penLost: k => `One red pen gone. ${k} left.`,
    next: 'Next item', result: 'See the result', pressure: 'Exam pressure: 45 seconds an item',
    endOut: 'Out of red pens', endDrill: 'Drill finished', endClear: 'Desk cleared', calls: (h, t) => `${h} of ${t} calls right.`,
    newBest: ' A new best score for this desk.', bestSoFar: b => ` Best on this desk: ${b}.`, review: 'Traps to review', clean: 'No trap got past you this round.',
    again: 'Play again', drill: 'Drill my misses', ranks: ['Chief Examiner', 'Marco’s Supervisor', 'Trap Spotter', 'Careful Reader', 'Curriculum Tourist'],
    bookTitle: 'Trap book', bookCount: (g, t) => `All ${t} mistakes, by book and formula. Caught so far: ${g} of ${t}. Opening a book shows the rules, so try a round first.`,
    caughtOf: (g, t) => `${g} of ${t} caught`, module: 'Module' },
  vi: { item: 'Câu', score: 'Điểm', streak: 'Chuỗi', pens: 'Bút đỏ', pensLeft: k => `Còn ${k} bút đỏ`, desk: 'Bàn chấm', all: 'Tất cả các sách', book: b => `Sách ${b}`,
    family: 'Nhóm công thức', where: 'Vị trí trong giáo trình', working: 'Bài làm của Marco', answer: 'Đáp số', showFormula: 'Xem công thức',
    ask: 'Marco đã làm gì?', call: 'Phán quyết của bạn', bonusAsk: 'Bắt đúng rồi. Câu thưởng: đáp số đúng là bao nhiêu?', signOff: 'Không có lỗi: ký duyệt', stampFlag: 'Bắt lỗi', stampPass: 'Đã duyệt',
    rightSign: 'Duyệt đúng', timeOk: 'Hết giờ. Marco làm đúng', falseAlarm: 'Báo động nhầm. Marco làm đúng', caught: 'Bắt được rồi', timeUp: 'Hết giờ',
    signedWrong: 'Bạn đã duyệt một lời giải sai', notThat: 'Không phải lỗi đó', theTrap: x => `Cái bẫy: ${x}.`, bonusRight: x => `Câu thưởng đúng: ${x}.`,
    bonusWrong: (a, b) => `Câu thưởng sai: bạn chọn ${a}, đáp số là ${b}.`, gain: (g, s) => `+${g} điểm` + (s > 1 ? ` · chuỗi ${s} câu đúng` : ''), penLost: k => `Mất một bút đỏ. Còn ${k}.`,
    next: 'Câu tiếp theo', result: 'Xem kết quả', pressure: 'Áp lực phòng thi: 45 giây mỗi câu',
    endOut: 'Hết bút đỏ', endDrill: 'Xong bài luyện', endClear: 'Dọn sạch bàn', calls: (h, t) => `Phán đúng ${h} trên ${t} câu.`,
    newBest: ' Điểm cao nhất mới của bàn này.', bestSoFar: b => ` Điểm cao nhất ở bàn này: ${b}.`, review: 'Những cái bẫy cần ôn lại', clean: 'Không cái bẫy nào lọt qua bạn ở lượt này.',
    again: 'Chơi lại', drill: 'Luyện lại các câu sai', ranks: ['Trưởng ban chấm thi', 'Sếp của Marco', 'Thợ săn bẫy', 'Người đọc kỹ', 'Khách du lịch giáo trình'],
    bookTitle: 'Sổ tay bẫy', bookCount: (g, t) => `Cả ${t} lỗi kinh điển, theo sách và nhóm công thức. Đã bắt được: ${g} trên ${t}. Mở một sách sẽ thấy quy tắc, nên hãy chơi thử một lượt trước.`,
    caughtOf: (g, t) => `đã bắt ${g}/${t}`, module: 'Học phần' },
}[LANG];

// ---------- curriculum map (2027 Level III, Portfolio Management pathway) ----------
const BOOKS = { 1: 'Book 1 · Asset Allocation', 2: 'Book 2 · Portfolio Construction', 3: 'Book 3 · Performance Measurement', 4: 'Book 4 · Derivatives and Risk Management', 6: 'Book 6 · Portfolio Management Pathway' };
const MODS = {
  cme1: [1, 'Capital Market Expectations, Part 1: Framework and Macro Considerations'],
  cme2: [1, 'Capital Market Expectations, Part 2: Forecasting Asset Class Returns'],
  rwc: [1, 'Asset Allocation with Real-World Constraints'],
  fi: [2, 'Overview of Fixed-Income Portfolio Management'],
  inst: [2, 'Portfolio Management for Institutional Investors'],
  tc: [2, 'Trading Costs and Electronic Markets'],
  ppe: [3, 'Portfolio Performance Evaluation'],
  gips: [3, 'Overview of the Global Investment Performance Standards'],
  sw: [4, 'Swaps, Forwards, and Futures Strategies'],
  cur: [4, 'Currency Management: An Introduction'],
  ycs: [6, 'Yield Curve Strategies'],
  cred: [6, 'Fixed-Income Active Management: Credit Strategies'],
  tse: [6, 'Trade Strategy and Execution'],
};

const FORMULAS = {
  A: { name: 'Smoothed return', mod: 'cme2', html: 'R<sub>t</sub> = (1 − λ) × r<sub>t</sub> + λ × R<sub>t−1</sub><br>true variance = (1 + λ) ÷ (1 − λ) × reported variance<br><small>R reported · r true · λ smoothing weight. For volatility take the square root of the factor.</small>' },
  B: { name: 'After tax', mod: 'rwc', html: 'after-tax return = r × (1 − t)<br>after-tax volatility = σ × (1 − t)<br>after-tax rebalancing range = pre-tax range ÷ (1 − t)' },
  C: { name: 'Leveraged return', mod: 'fi', html: 'r<sub>P</sub> = r<sub>I</sub> + (V<sub>B</sub> ÷ V<sub>E</sub>) × (r<sub>I</sub> − r<sub>B</sub>)<br><small>r<sub>I</sub> return on the assets · V<sub>B</sub> borrowed · V<sub>E</sub> equity · r<sub>B</sub> borrowing cost</small>' },
  D: { name: 'Bank equity risk', mod: 'inst', html: 'σ²<sub>E</sub> = (A/E)² σ²<sub>A</sub> + (A/E − 1)² σ²<sub>L</sub> − 2 (A/E)(A/E − 1) ρ σ<sub>A</sub> σ<sub>L</sub><br>D<sub>E</sub> = (A/E) D<sub>A</sub> − (A/E − 1) D<sub>L</sub> × (Δi ÷ Δy)<br><small>A assets · L liabilities · E equity · Δi/Δy how far liability yields move per move in asset yields</small>' },
  E: { name: 'Currency return and quotes', mod: 'cur', html: 'R<sub>DC</sub> = (1 + R<sub>FC</sub>)(1 + R<sub>FX</sub>) − 1<br>σ²(R<sub>DC</sub>) ≈ σ²(R<sub>FC</sub>) + σ²(R<sub>FX</sub>) + 2ρ σ(R<sub>FC</sub>) σ(R<sub>FX</sub>)<br>all-in forward = spot + points ÷ 10,000, on one side: buy the base at the offer, sell it at the bid<br>roll yield for a hedger who sells forward = (F − S) ÷ S<br><small>A quote P/B prices one unit of the base currency B</small>' },
  F: { name: 'Variance swaps', mod: 'sw', html: 'settlement = N<sub>var</sub> × (σ² − X²), N<sub>var</sub> = vega notional ÷ (2X)<br>mid-life expected variance = (t/T) × realised² + ((T − t)/T) × implied²<br><small>σ realised volatility · X strike, both in volatility points. The long side receives when σ &gt; X.</small>' },
  G: { name: 'Performance and attribution', mod: 'ppe', html: 'Sortino = (R − r<sub>T</sub>) ÷ downside deviation, with shortfalls summed over all N periods<br>upside capture = manager ÷ benchmark, in months the benchmark rose<br>information ratio = (R<sub>P</sub> − R<sub>B</sub>) ÷ tracking error<br>Brinson-Fachler allocation = (w<sub>i</sub> − W<sub>i</sub>)(B<sub>i</sub> − B)<br>Modified Dietz = (V<sub>1</sub> − V<sub>0</sub> − CF) ÷ (V<sub>0</sub> + CF × w), w = days left after the flow ÷ days in the period' },
  H: { name: 'Trading costs', mod: 'tse', html: 'delay = filled × (P<sub>0</sub> − P<sub>d</sub>) · trading = Σ s<sub>j</sub>p<sub>j</sub> − filled × P<sub>0</sub> · opportunity = unfilled × (P<sub>n</sub> − P<sub>d</sub>)<br>effective spread = 2 × (trade price − midquote) for a buy, 2 × (midquote − trade price) for a sell<br><small>for a buy order · P<sub>d</sub> decision price · P<sub>0</sub> arrival price · P<sub>n</sub> price when the order ends</small>' },
  I: { name: 'Credit spread and curve', mod: 'cred', html: 'excess spread return ≈ s × t − SD × Δs − t × POD × LGD<br>price effect ≈ −DTS × %Δs, DTS = SD × s<br>price change ≈ −Σ KRD<sub>k</sub> × Δr<sub>k</sub><br>price change ≈ −D × Δy + ½ × C × (Δy)²<br><small>s spread · t years held · SD spread duration · POD probability of default · LGD loss given default</small>' },
};

const TRAPS = {
  A1: { f: 'A', name: 'Put λ on the wrong term', rule: 'λ weights the stale number, last period’s reported return. The true return gets (1 − λ).' },
  A2: { f: 'A', name: 'Used last period’s true return', rule: 'The second term is last period’s reported return, not its true return.' },
  A3: { f: 'A', name: 'Applied the variance factor to volatility', rule: '(1 + λ) ÷ (1 − λ) scales variance. Take its square root for volatility.' },
  A4: { f: 'A', name: 'Turned the factor upside down', rule: 'True volatility is always higher than reported: the factor is (1 + λ) ÷ (1 − λ).' },
  A5: { f: 'A', mod: 'cme1', name: 'Trusted the smoothed correlation', rule: 'Smoothing understates correlation with listed markets as well as volatility.' },
  B1: { f: 'B', name: 'Taxed the return but not the risk', rule: 'Tax shrinks volatility by (1 − t) too: it takes part of the gains and absorbs part of the losses.' },
  B2: { f: 'B', name: 'Multiplied the rebalancing range', rule: 'Divide the range by (1 − t). Less risk after tax means a wider band.' },
  B3: { f: 'B', name: 'Applied (1 − t) to variance', rule: 'Volatility scales by (1 − t), so variance scales by (1 − t)².' },
  B4: { f: 'B', name: 'Adjusted a tax-exempt account', rule: 'No tax, no adjustment. Only taxable accounts share risk with the government.' },
  B5: { f: 'B', name: 'Used another asset’s tax rate', rule: 't is the rate on this asset’s kind of return. Interest and capital gains can differ.' },
  C1: { f: 'C', name: 'Divided borrowing by total assets', rule: 'The ratio is borrowed ÷ equity, not borrowed ÷ assets.' },
  C2: { f: 'C', name: 'Put assets ÷ equity on the spread', rule: 'The spread (asset return − loan rate) is earned only on the borrowed part: use borrowed ÷ equity.' },
  C3: { f: 'C', name: 'Forgot the borrowing cost', rule: 'Leverage × asset return ignores the interest paid on the loan.' },
  C4: { f: 'C', name: 'Assumed leverage always helps', rule: 'Leverage adds only when the assets earn more than the loan rate. Below it, leverage multiplies the shortfall.' },
  C5: { f: 'C', name: 'Used an annual loan rate for a short period', rule: 'Scale the loan rate to the holding period: rate × days ÷ 360.' },
  C6: { f: 'C', mod: 'inst', name: 'Scaled risk by the wrong ratio', rule: 'All the assets move and only the equity absorbs it: equity volatility ≈ assets ÷ equity × asset volatility.' },
  D1: { f: 'D', name: 'Added the correlation term', rule: 'Equity = assets − liabilities, so the covariance term is subtracted: − 2 (A/E)(A/E − 1) ρ σA σL.' },
  D2: { f: 'D', name: 'Dropped the − 1 on the liability weight', rule: 'Liabilities are weighted by A/E − 1, which is L/E, not by A/E.' },
  D3: { f: 'D', name: 'Said higher correlation adds risk', rule: 'The bank is long its assets and short its liabilities: when they move together, equity risk falls.' },
  D4: { f: 'D', name: 'Dropped Δi/Δy', rule: 'Scale the liability term by how far liability yields move per move in asset yields.' },
  D5: { f: 'D', name: 'Left out the leverage', rule: 'Duration of equity weights assets by A/E and liabilities by A/E − 1. D_A − D_L is not the answer.' },
  E1: { f: 'E', name: 'Added the returns instead of compounding', rule: 'R_DC = (1 + R_FC)(1 + R_FX) − 1. The sum misses the cross term.' },
  E2: { f: 'E', name: 'Dropped the co-movement term', rule: 'Domestic-currency variance adds 2ρ σ(R_FC) σ(R_FX) to the two variances.' },
  E3: { f: 'E', name: 'Dealt on the wrong side of the quote', rule: 'Ask what you do to the base currency: buying it uses the offer, selling it uses the bid, for spot and points alike.' },
  E4: { f: 'E', name: 'Scaled the forward points wrongly', rule: 'Points are in the last decimal of the quote: divide by 10,000 for a four-decimal rate.' },
  E5: { f: 'E', name: 'Got the sign of the roll yield backwards', rule: 'A hedger who sells at a forward discount gives up (S − F): roll yield = (F − S) ÷ S is negative.' },
  F1: { f: 'F', name: 'Paid vega notional on volatility points', rule: 'Settlement is in variance: N_var × (σ² − X²), with N_var = vega notional ÷ (2X).' },
  F2: { f: 'F', name: 'Forgot the 2 in the variance notional', rule: 'N_var = vega notional ÷ (2 × strike).' },
  F3: { f: 'F', name: 'Did not square the strike', rule: 'Compare realised variance with the strike squared: σ² − X².' },
  F4: { f: 'F', name: 'Gave the short side the long side’s payoff', rule: 'The short pays when realised volatility beats the strike.' },
  F5: { f: 'F', name: 'Averaged volatilities instead of variances', rule: 'Weight the variances by time, then compare with the strike squared. Variance is convex, so averaging volatilities understates it.' },
  G1: { f: 'G', name: 'Used total volatility in the Sortino ratio', rule: 'Sortino divides by downside deviation: only returns below the target count as risk.' },
  G2: { f: 'G', name: 'Divided by the months below target only', rule: 'Downside deviation sums the squared shortfalls and divides by all N periods.' },
  G3: { f: 'G', name: 'Sorted the months by the manager', rule: 'Up and down months are set by the benchmark, not by the manager.' },
  G4: { f: 'G', mod: 'gips', name: 'Did not weight the cash flow', rule: 'Modified Dietz weights each external flow by the share of the period it was invested.' },
  G5: { f: 'G', name: 'Used the sector return alone in allocation', rule: 'Brinson-Fachler allocation is (w − W)(B_i − B): an overweight pays only if the sector beat the whole benchmark.' },
  G6: { f: 'G', name: 'Used total volatility in the information ratio', rule: 'The information ratio divides active return by active risk, the tracking error.' },
  H1: { f: 'H', name: 'Charged delay on every share ordered', rule: 'Delay and trading cost apply to filled shares. Unfilled shares carry opportunity cost.' },
  H2: { f: 'H', name: 'Measured opportunity cost from arrival', rule: 'Opportunity cost runs from the decision price: unfilled × (P_n − P_d).' },
  H3: { f: 'H', name: 'Measured trading cost from the decision price', rule: 'Trading cost is measured from the arrival price. Decision to arrival is the delay cost.' },
  H4: { f: 'H', mod: 'tc', name: 'Forgot to double the distance from the midquote', rule: 'Effective spread = 2 × |trade price − midquote|, so it compares with the quoted spread.' },
  H5: { f: 'H', mod: 'tc', name: 'Used the buy-side sign on a sell', rule: 'For a sell, effective spread = 2 × (midquote − trade price).' },
  I1: { f: 'I', name: 'Left out the expected credit loss', rule: 'Excess spread return subtracts t × POD × LGD.' },
  I2: { f: 'I', name: 'Got the sign of the spread change backwards', rule: 'The price effect is −SD × Δs: tighter spreads raise the price, wider spreads lower it.' },
  I3: { f: 'I', name: 'Read a percentage change in spread as basis points', rule: 'A move of x% in the spread is x% of its level. Use DTS = SD × s, or convert to basis points first.' },
  I4: { f: 'I', mod: 'ycs', name: 'Used one duration for a non-parallel move', rule: 'Multiply each key rate duration by its own rate change, then add: −Σ KRD × Δr.' },
  I5: { f: 'I', mod: 'ycs', name: 'Subtracted the convexity term', rule: 'Convexity adds return whichever way yields move: + ½ × C × (Δy)².' },
};
const modOf = id => TRAPS[id].mod || FORMULAS[TRAPS[id].f].mod;
const bookOf = id => MODS[modOf(id)][0];

const TAX = [20, 25, 40, 50], PAIRS = [[40, 60], [25, 75], [50, 50], [20, 80]];
const bank = () => { const a = rnd([5, 8, 10]); return { a, b: a - 1, E: 100 / a, L: 100 - 100 / a }; };
const sheet = k => `assets of 100, liabilities of ${n(k.L)} and equity of ${n(k.E)}`;

// ---------- trap items: Marco's working with one planted mistake ----------
const GEN = {
  A1() { const l = rnd([0.4, 0.6, 0.7, 0.8]), R1 = rnd([2, 3, 4]), r = rnd([-12, -10, -8, -6]);
    const wrong = l * r + (1 - l) * R1, right = (1 - l) * r + l * R1;
    return { stem: `A property fund is valued by appraisal, with a smoothing weight λ of ${l}. It reported ${sg(R1)} last quarter. The true market return this quarter was ${sg(r)}. What will the fund report this quarter?`,
      lines: [`${l} × (${sg(r)}) = ${sg(l * r)}`, `${n(1 - l)} × (${sg(R1)}) = ${sg((1 - l) * R1)}`, `Reported = ${sg(wrong)}`], bad: [0, 1], ans: sg(wrong),
      fix: [`${n(1 - l)} × (${sg(r)}) = ${sg((1 - l) * r)}`, `${l} × (${sg(R1)}) = ${sg(l * R1)}`, `Reported = ${sg(right)}`], right: sg(right), alts: [sg((r + R1) / 2), sg(r * (1 - l))] }; },
  A2() { const l = rnd([0.5, 0.6, 0.8]), r0 = rnd([5, 6, 8]), R1 = rnd([2, 3]), r = rnd([-10, -8, -6]);
    const wrong = (1 - l) * r + l * r0, right = (1 - l) * r + l * R1;
    return { stem: `A private real estate fund smooths its returns with λ = ${l}. Last quarter the true return was ${sg(r0)} and the fund reported ${sg(R1)}. This quarter’s true return is ${sg(r)}. What will the fund report?`,
      lines: [`${n(1 - l)} × (${sg(r)}) = ${sg((1 - l) * r)}`, `${l} × (${sg(r0)}) = ${sg(l * r0)}`, `Reported = ${sg(wrong)}`], bad: [1], ans: sg(wrong),
      fix: [`Second term uses what was reported: ${l} × (${sg(R1)}) = ${sg(l * R1)}`, `Reported = ${sg((1 - l) * r)} ${l * R1 >= 0 ? '+' : M} ${n(Math.abs(l * R1))}% = ${sg(right)}`], right: sg(right), alts: [sg(l * r + (1 - l) * R1), sg((r + R1) / 2), sg(r)] }; },
  A3() { const l = rnd([0.6, 0.8]), f = (1 + l) / (1 - l), v = rnd([4, 5, 6]);
    return { stem: `An infrastructure fund reports volatility of ${v}%. Its returns are smoothed with λ = ${l}. Estimate the true volatility.`,
      lines: [`Factor = (1 + ${l}) ÷ (1 − ${l}) = ${n(f)}`, `True volatility = ${v}% × ${n(f)} = ${p(v * f)}`], bad: [1], ans: p(v * f),
      fix: [`The factor ${n(f)} is for variance`, `True volatility = ${v}% × √${n(f)} = ${p(v * Math.sqrt(f))}`], right: p(v * Math.sqrt(f)), alts: [p(v / Math.sqrt(f)), p(v * (1 + l))] }; },
  A4() { const l = rnd([0.6, 0.8]), f = (1 + l) / (1 - l), v = rnd([4, 6, 9]);
    return { stem: `A private credit fund reports volatility of ${v}%. Its returns are smoothed with λ = ${l}. Estimate the true volatility.`,
      lines: [`Variance factor = (1 − ${l}) ÷ (1 + ${l}) = ${n(1 / f)}`, `True volatility = ${v}% × √${n(1 / f)} = ${p(v / Math.sqrt(f))}`], bad: [0], ans: p(v / Math.sqrt(f)),
      fix: [`Variance factor = (1 + ${l}) ÷ (1 − ${l}) = ${n(f)}`, `True volatility = ${v}% × √${n(f)} = ${p(v * Math.sqrt(f))}`], right: p(v * Math.sqrt(f)), alts: [p(v * f), p(v * (1 + l))] }; },
  A5() { const v = rnd([5, 6, 8]), k = rnd([0.2, 0.3]);
    return { stem: `A private equity fund’s quarterly returns are smoothed. Reported volatility is ${v}% and reported correlation with listed equities is ${k}. Marco is asked which inputs to adjust before running the optimiser.`,
      lines: [`Volatility ${v}%: understated, so unsmooth it`, `Correlation ${k}: keep it, the fund really is a strong diversifier`], bad: [1], ans: 'adjust volatility only',
      fix: ['Stale prices also hide how the fund moves with listed markets', 'Raise the correlation too, or the optimiser over-allocates'], right: 'adjust volatility and correlation', alts: [] }; },

  B1() { const r = rnd([6, 8, 10, 12]), s = rnd([12, 16, 20]), t = rnd(TAX), k = 1 - t / 100;
    return { stem: `Equities are expected to return ${r}% with volatility of ${s}%. They are held in a taxable account and the tax rate is ${t}%. Give the after-tax return and volatility for the optimiser.`,
      lines: [`After-tax return = ${r}% × (1 − ${n(t / 100)}) = ${p(r * k)}`, `Volatility = ${s}%, tax is a cost and not a risk`], bad: [1], ans: `${p(r * k)} and ${s}%`,
      fix: [`After-tax volatility = ${s}% × (1 − ${n(t / 100)}) = ${p(s * k)}`], right: `${p(r * k)} and ${p(s * k)}`, alts: [`${p(r * k)} and ${p(s / k)}`, `${r}% and ${p(s * k)}`] }; },
  B2() { const g = rnd([3, 4, 5, 6]), t = rnd(TAX), k = 1 - t / 100;
    return { stem: `A tax-exempt fund rebalances equities when they drift ±${g}% from target. Marco sets the equivalent range for a taxable investor whose tax rate is ${t}%.`,
      lines: [`After-tax range = ${g}% × (1 − ${n(t / 100)}) = ±${p(g * k)}`], bad: [0], ans: `±${p(g * k)}`,
      fix: [`After-tax range = ${g}% ÷ (1 − ${n(t / 100)}) = ±${p(g / k)}`], right: `±${p(g / k)}`, alts: [`±${g}%`, `±${p(g * (1 + t / 100))}`] }; },
  B3() { const s = rnd([10, 20]), t = rnd(TAX), k = 1 - t / 100;
    return { stem: `An asset has pre-tax volatility of ${s}%, so its variance is ${s * s} (in %²). The investor’s tax rate is ${t}%. Find the after-tax variance.`,
      lines: [`After-tax variance = ${s * s} × (1 − ${n(t / 100)}) = ${n(s * s * k)}`], bad: [0], ans: n(s * s * k),
      fix: [`After-tax volatility = ${s}% × ${n(k)} = ${p(s * k)}`, `After-tax variance = ${n(s * k)}² = ${n(s * s * k * k)}`], right: n(s * s * k * k), alts: [n(s * k), n(s * s / k)] }; },
  B4() { const s = rnd([8, 10, 12]), t = rnd(TAX), k = 1 - t / 100;
    return { stem: `A pension fund holds bonds in a tax-exempt account. Their pre-tax volatility is ${s}%. A taxable client of the same firm pays tax at ${t}%. Marco prepares the volatility input for the pension fund.`,
      lines: [`After-tax volatility = ${s}% × (1 − ${n(t / 100)}) = ${p(s * k)}`], bad: [0], ans: p(s * k),
      fix: ['This account pays no tax, so no risk is shared', `Volatility stays ${s}%`], right: `${s}%`, alts: [p(s / k), p(s * k * k)] }; },
  B5() { const tb = rnd([40, 50]), te = rnd([15, 20, 25]), r = rnd([8, 10, 12]);
    return { stem: `Interest income is taxed at ${tb}% and capital gains at ${te}%. Equities are expected to return ${r}%, all of it as capital gains. Find the after-tax return on equities.`,
      lines: [`After-tax return = ${r}% × (1 − ${n(tb / 100)}) = ${p(r * (1 - tb / 100))}`], bad: [0], ans: p(r * (1 - tb / 100)),
      fix: [`This return is a capital gain: use ${te}%`, `After-tax return = ${r}% × (1 − ${n(te / 100)}) = ${p(r * (1 - te / 100))}`], right: p(r * (1 - te / 100)), alts: [p(r * (1 - (tb + te) / 200)), p(r * (1 - tb / 100) * (1 - te / 100))] }; },

  C1() { const [E, B] = rnd(PAIRS), A = E + B, rI = rnd([5, 6, 7]), rB = rnd([2, 3, 4]); const right = rI + B / E * (rI - rB), wrong = rI + B / A * (rI - rB);
    return { stem: `A manager has ${E} million of equity and borrows ${B} million at ${rB}%. The ${A} million portfolio earns ${rI}%. Find the return on equity.`,
      lines: [`Leverage = ${B} ÷ ${A} = ${n(B / A)}`, `Return = ${rI}% + ${n(B / A)} × (${rI}% − ${rB}%) = ${p(wrong)}`], bad: [0], ans: p(wrong),
      fix: [`Leverage = borrowed ÷ equity = ${B} ÷ ${E} = ${n(B / E)}`, `Return = ${rI}% + ${n(B / E)} × ${rI - rB}% = ${p(right)}`], right: p(right), alts: [p(rI + A / E * (rI - rB)), p(A / E * rI)] }; },
  C2() { const [E, B] = rnd(PAIRS), A = E + B, rI = rnd([5, 6, 7]), rB = rnd([2, 3, 4]); const right = rI + B / E * (rI - rB), wrong = rI + A / E * (rI - rB);
    return { stem: `A fund with ${E} million of equity borrows ${B} million through repo at ${rB}%. The ${A} million of bonds earns ${rI}%. Find the return on equity.`,
      lines: [`Leverage = ${A} ÷ ${E} = ${n(A / E)}`, `Return = ${rI}% + ${n(A / E)} × (${rI}% − ${rB}%) = ${p(wrong)}`], bad: [1], ans: p(wrong),
      fix: [`With the spread, use borrowed ÷ equity = ${n(B / E)}`, `Return = ${rI}% + ${n(B / E)} × ${rI - rB}% = ${p(right)}`, `Check: ${n(A / E)} × ${rI}% − ${n(B / E)} × ${rB}% = ${p(right)}`], right: p(right), alts: [p(rI + B / A * (rI - rB)), p(A / E * rI)] }; },
  C3() { const [E, B] = rnd(PAIRS), A = E + B, rI = rnd([5, 6, 7]), rB = rnd([2, 3, 4]); const right = rI + B / E * (rI - rB);
    return { stem: `A manager runs ${A} million of bonds on ${E} million of equity. The other ${B} million is borrowed at ${rB}%. The bonds earn ${rI}%. Find the return on equity.`,
      lines: [`Leverage = ${A} ÷ ${E} = ${n(A / E)}`, `Return = ${n(A / E)} × ${rI}% = ${p(A / E * rI)}`], bad: [1], ans: p(A / E * rI),
      fix: [`Interest on the loan = ${n(B / E)} × ${rB}% = ${p(B / E * rB)} of equity`, `Return = ${p(A / E * rI)} − ${p(B / E * rB)} = ${p(right)}`], right: p(right), alts: [p(rI + A / E * (rI - rB)), p(rI + B / A * (rI - rB))] }; },
  C4() { const [E, B] = rnd(PAIRS), A = E + B, rI = rnd([1, 2]), rB = rnd([3, 4]); const right = rI + B / E * (rI - rB);
    return { stem: `Bonds are expected to earn ${rI}%. Repo financing costs ${rB}%. A manager with ${E} million of equity asks Marco whether borrowing ${B} million to buy more of these bonds will raise the return on equity.`,
      lines: ['More assets are working for the same equity', 'So borrowing raises the return on equity'], bad: [1], ans: 'yes, it rises',
      fix: [`Return = ${rI}% + ${n(B / E)} × (${rI}% − ${rB}%) = ${p(right)}`, `That is below the ${rI}% earned with no borrowing`], right: p(right), alts: [p(A / E * rI), p(rI + B / A * (rI - rB))] }; },
  C5() { const [E, B] = rnd(PAIRS), A = E + B, rI = rnd([2, 3]), rB = rnd([4, 6, 8]); const k = rB / 4, right = rI + B / E * (rI - k), wrong = rI + B / E * (rI - rB);
    return { stem: `A manager with ${E} million of equity borrows ${B} million through 90-day repo at ${rB}% a year. Over the 90 days the portfolio returns ${rI}%. Find the return on equity for the period.`,
      lines: [`Leverage = ${B} ÷ ${E} = ${n(B / E)}`, `Return = ${rI}% + ${n(B / E)} × (${rI}% − ${rB}%) = ${p(wrong)}`], bad: [1], ans: p(wrong),
      fix: [`Loan cost for 90 days = ${rB}% × 90 ÷ 360 = ${p(k)}`, `Return = ${rI}% + ${n(B / E)} × (${rI}% − ${p(k)}) = ${p(right)}`], right: p(right), alts: [p(rI + B / A * (rI - k)), p(A / E * rI)] }; },
  C6() { const [E, B] = rnd(PAIRS), A = E + B, s = rnd([4, 5, 6]);
    return { stem: `A bond portfolio has volatility of ${s}%. It is financed with ${E} million of equity and ${B} million of fixed-rate borrowing. Estimate the volatility of the return on equity.`,
      lines: [`Leverage = ${B} ÷ ${E} = ${n(B / E)}`, `Equity volatility = ${n(B / E)} × ${s}% = ${p(B / E * s)}`], bad: [1], ans: p(B / E * s),
      fix: [`All ${A} of assets move and only ${E} of equity absorbs it`, `Equity volatility = ${A} ÷ ${E} × ${s}% = ${p(A / E * s)}`, 'This is the variance-of-equity formula with liability volatility of zero'], right: p(A / E * s), alts: [`${s}%`, p(B / A * s)] }; },

  D1() { const k = bank(), sA = rnd([3, 4, 5]), sL = rnd([2, 3, 4]), r = rnd([0.5, 0.7, 0.8, 0.9]);
    const t1 = k.a * k.a * sA * sA, t2 = k.b * k.b * sL * sL, t3 = 2 * k.a * k.b * r * sA * sL, right = Math.sqrt(t1 + t2 - t3), wrong = Math.sqrt(t1 + t2 + t3);
    return { stem: `A bank has ${sheet(k)}. The volatility of asset values is ${sA}%, of liability values ${sL}%, and their correlation is ${r}. Estimate the volatility of the bank’s equity.`,
      lines: [`A/E = ${k.a}, A/E − 1 = ${k.b}`, `Variance = ${k.a}² × ${sA}² + ${k.b}² × ${sL}² + 2 × ${k.a} × ${k.b} × ${r} × ${sA} × ${sL} = ${cc(t1 + t2 + t3)}`, `Volatility = √${cc(t1 + t2 + t3)} = ${p(wrong, 1)}`], bad: [1], ans: p(wrong, 1),
      fix: ['Equity is assets minus liabilities, so the covariance term is subtracted', `Variance = ${cc(t1)} + ${cc(t2)} − ${cc(t3)} = ${cc(t1 + t2 - t3)}`, `Volatility = √${cc(t1 + t2 - t3)} = ${p(right, 1)}`], right: p(right, 1), alts: [p(Math.sqrt(t1 + t2), 1), p(Math.abs(k.a * sA - k.b * sL), 1)] }; },
  D2() { const k = bank(), DA = rnd([4, 5, 6]), DL = rnd([2, 3]); const right = k.a * DA - k.b * DL, wrong = k.a * DA - k.a * DL;
    return { stem: `A bank has ${sheet(k)}. Asset duration is ${DA} and liability duration is ${DL}. Liability yields move one for one with asset yields. Find the duration of equity.`,
      lines: [`A/E = ${k.a}`, `D_E = ${k.a} × ${DA} − ${k.a} × ${DL} = ${n(wrong)}`], bad: [1], ans: n(wrong),
      fix: [`The liability weight is A/E − 1 = L/E = ${k.b}`, `D_E = ${k.a} × ${DA} − ${k.b} × ${DL} = ${n(right)}`], right: n(right), alts: [n(DA - DL), n(k.b * (DA - DL))] }; },
  D3() { const k = bank(), sA = rnd([3, 4, 5]), sL = rnd([2, 3, 4]); const v = r => Math.sqrt(k.a * k.a * sA * sA + k.b * k.b * sL * sL - 2 * k.a * k.b * r * sA * sL);
    const up = Math.sqrt(k.a * k.a * sA * sA + k.b * k.b * sL * sL + 2 * k.a * k.b * 0.9 * sA * sL);
    return { stem: `A bank has ${sheet(k)}. The volatility of asset values is ${sA}% and of liability values ${sL}%. The treasurer matches assets to liabilities more closely, which raises the correlation between their values from 0.5 to 0.9. What happens to the volatility of equity?`,
      lines: ['Correlation rises from 0.5 to 0.9', 'Higher correlation means less diversification, as in any portfolio', 'So the volatility of equity rises'], bad: [1, 2], ans: 'it rises',
      fix: ['The bank is long its assets and short its liabilities: the correlation term is subtracted', `Volatility of equity: ${p(v(0.5), 1)} at 0.5, ${p(v(0.9), 1)} at 0.9`], right: `it falls to ${p(v(0.9), 1)}`, alts: [`it rises to ${p(up, 1)}`, 'it does not change'] }; },
  D4() { const k = bank(), DA = rnd([4, 5, 6]), DL = rnd([2, 3, 4]), q = rnd([0.8, 0.9, 1.1, 1.2]); const right = k.a * DA - k.b * DL * q, wrong = k.a * DA - k.b * DL;
    return { stem: `A bank has ${sheet(k)}. Asset duration is ${DA} and liability duration is ${DL}. Liability yields move ${q} basis points for every 1 basis point move in asset yields. Find the duration of equity.`,
      lines: [`A/E = ${k.a}, A/E − 1 = ${k.b}`, `D_E = ${k.a} × ${DA} − ${k.b} × ${DL} = ${n(wrong)}`], bad: [1], ans: n(wrong),
      fix: [`Scale the liability term by Δi/Δy = ${q}`, `D_E = ${k.a} × ${DA} − ${k.b} × ${DL} × ${q} = ${n(right)}`], right: n(right), alts: [n(DA - DL * q), n(k.a * DA - k.a * DL * q)] }; },
  D5() { const k = bank(), DA = rnd([4, 5, 6]), DL = rnd([2, 3]); const right = k.a * DA - k.b * DL;
    return { stem: `A bank has ${sheet(k)}. Asset duration is ${DA} and liability duration is ${DL}. Liability yields move one for one with asset yields. Find the duration of equity.`,
      lines: ['D_E = D_A − D_L', `D_E = ${DA} − ${DL} = ${n(DA - DL)}`], bad: [0], ans: n(DA - DL),
      fix: [`Equity is a thin slice of the balance sheet: weight by A/E = ${k.a} and A/E − 1 = ${k.b}`, `D_E = ${k.a} × ${DA} − ${k.b} × ${DL} = ${n(right)}`], right: n(right), alts: [n(k.a * (DA - DL)), n((DA - DL) / k.a)] }; },

  E1() { const RFC = rnd([8, 10, 12, 15]), RFX = rnd([-6, -5, 5, 6, 8]); const right = ((1 + RFC / 100) * (1 + RFX / 100) - 1) * 100, wrong = RFC + RFX;
    return { stem: `A euro-based fund holds US equities that returned ${RFC}% in US dollars. Over the same year the US dollar ${RFX > 0 ? 'rose' : 'fell'} ${Math.abs(RFX)}% against the euro. What was the return in euros?`,
      lines: [`R_DC = ${RFC}% ${plus(RFX)}% = ${p(wrong)}`], bad: [0], ans: p(wrong),
      fix: [`Returns compound: (1 + ${n(RFC / 100)}) × (1 ${plus(RFX / 100)}) − 1`, `R_DC = ${p(right)}`], right: p(right), alts: [p(RFC - RFX), p(RFC * (1 + RFX / 100))] }; },
  E2() { const sFC = rnd([12, 15, 18, 20]), sFX = rnd([6, 8, 10]), r = rnd([0.2, 0.3, 0.5, -0.3]);
    const v0 = sFC * sFC + sFX * sFX, cov = 2 * r * sFC * sFX, right = Math.sqrt(v0 + cov), wrong = Math.sqrt(v0);
    return { stem: `A Vietnamese investor holds Japanese equities. Their volatility in yen is ${sFC}%, the yen’s volatility against the dong is ${sFX}%, and the correlation between the two is ${r}. Estimate the volatility of the return in dong.`,
      lines: [`Variance = ${sFC}² + ${sFX}² = ${cc(v0)}`, `Volatility = √${cc(v0)} = ${p(wrong, 1)}`], bad: [0], ans: p(wrong, 1),
      fix: [`Add the co-movement: 2 × ${r} × ${sFC} × ${sFX} = ${cc(cov)}`, `Variance = ${cc(v0)} ${cov < 0 ? M : '+'} ${cc(Math.abs(cov))} = ${cc(v0 + cov)}, volatility ${p(right, 1)}`], right: p(right, 1), alts: [p(sFC + sFX, 1), p(Math.sqrt(v0 - cov), 1)] }; },
  E3() { const Sb = rnd([1.0850, 1.0920, 1.1040]), So = Sb + 0.0004, pb = rnd([-20, -14, 18, 22]), po = pb + 2; const right = Sb + pb / 1e4, wrong = So + po / 1e4;
    return { stem: `A US fund will sell EUR 20 million six months forward to hedge its European bonds. The dealer quotes USD/EUR spot at ${f4(Sb)}/${f4(So)} and six-month points of ${n(pb)}/${n(po)}. What all-in forward rate does the fund get?`,
      lines: [`All-in = ${f4(So)} ${plus(po, 0)} ÷ 10,000 = ${f4(wrong)}`], bad: [0], ans: f4(wrong),
      fix: ['USD/EUR prices the euro, the base currency. Selling the base uses the bid side', `All-in = ${f4(Sb)} ${plus(pb, 0)} ÷ 10,000 = ${f4(right)}`], right: f4(right), alts: [f4(Sb + po / 1e4), f4(So + pb / 1e4)] }; },
  E4() { const Sb = rnd([1.0850, 1.0920, 1.1040]), So = Sb + 0.0004, pb = rnd([-20, -14, 18, 22]), po = pb + 2; const right = Sb + pb / 1e4, wrong = Sb + pb / 100;
    return { stem: `A US fund will sell EUR 10 million three months forward. The dealer quotes USD/EUR spot at ${f4(Sb)}/${f4(So)} and three-month points of ${n(pb)}/${n(po)}. What all-in forward rate does the fund get?`,
      lines: ['Selling euros, the base currency: bid side', `All-in = ${f4(Sb)} ${plus(pb, 0)} ÷ 100 = ${f4(wrong)}`], bad: [1], ans: f4(wrong),
      fix: ['The points are in the fourth decimal place: divide by 10,000', `All-in = ${f4(Sb)} ${plus(pb, 0)} ÷ 10,000 = ${f4(right)}`], right: f4(right), alts: [f4(Sb + pb / 1000), f4(So + po / 1e4)] }; },
  E5() { const [S, pp] = rnd([[0.8600, [-43, -86, -129]], [0.8500, [-85, -170]], [0.9000, [-90, -135]]]), pt = rnd(pp), F = S + pt / 1e4, roll = (F - S) / S * 100;
    return { stem: `A UK fund hedges its euro bonds by selling EUR one year forward. GBP/EUR spot is ${f4(S)} and the one-year forward points are ${n(pt)}. What roll yield does the hedge earn if spot does not move?`,
      lines: [`Forward = ${f4(S)} ${M} ${-pt} ÷ 10,000 = ${f4(F)}`, 'Selling euros forward below spot is a cheap hedge, so it is a gain', `Roll yield = ${sg(-roll)}`], bad: [1, 2], ans: sg(-roll),
      fix: [`The fund sells at ${f4(F)} and, with spot unchanged, gives up ${f4(S - F)} a euro`, `Roll yield = (${f4(F)} − ${f4(S)}) ÷ ${f4(S)} = ${sg(roll)}`, 'The euro trades at a forward discount because it has the higher interest rate: hedging it costs carry'], right: sg(roll), alts: ['0%', sg(pt / 100)] }; },

  F1() { const V = rnd([100000, 200000]), X = rnd([16, 20, 25]), s = X + rnd([-4, -3, 3, 5]), N = V / (2 * X), right = N * (s * s - X * X), wrong = V * (s - X);
    return { stem: `Linh is long a one-year variance swap on an equity index: vega notional USD ${c(V)}, strike ${X}. Realised volatility comes in at ${s}. What is the settlement amount?`,
      lines: [`Payoff = ${c(V)} × (${s} − ${X}) = ${usd(wrong)}`], bad: [0], ans: usd(wrong),
      fix: [`Variance notional = ${c(V)} ÷ (2 × ${X}) = ${c(N)}`, `Payoff = ${c(N)} × (${s}² − ${X}²) = ${usd(right)}`], right: usd(right), alts: [usd(V / X * (s * s - X * X)), usd(N * (s - X) * (s - X))] }; },
  F2() { const V = rnd([100000, 200000]), X = rnd([16, 20, 25]), s = X + rnd([-4, -3, 3, 5]), N = V / (2 * X), right = N * (s * s - X * X), wrong = V / X * (s * s - X * X);
    return { stem: `Linh is long a variance swap: vega notional USD ${c(V)}, strike ${X}. Realised volatility is ${s}. What does the swap settle for?`,
      lines: [`Variance notional = ${c(V)} ÷ ${X} = ${c(V / X)}`, `Payoff = ${c(V / X)} × (${s}² − ${X}²) = ${usd(wrong)}`], bad: [0], ans: usd(wrong),
      fix: [`Variance notional = vega notional ÷ (2 × strike) = ${c(N)}`, `Payoff = ${c(N)} × (${s * s} − ${X * X}) = ${usd(right)}`], right: usd(right), alts: [usd(V * (s - X)), usd(N * (s * s - X))] }; },
  F3() { const V = rnd([100000, 200000]), X = rnd([16, 20, 25]), s = X + rnd([-4, -3, 3, 5]), N = V / (2 * X), right = N * (s * s - X * X), wrong = N * (s * s - X);
    return { stem: `A variance swap has vega notional USD ${c(V)} and strike ${X}. Realised volatility is ${s}. What does the long side receive or pay?`,
      lines: [`Variance notional = ${c(V)} ÷ (2 × ${X}) = ${c(N)}`, `Payoff = ${c(N)} × (${s}² − ${X}) = ${usd(wrong)}`], bad: [1], ans: usd(wrong),
      fix: ['Both sides are variances: square the strike too', `Payoff = ${c(N)} × (${s * s} − ${X * X}) = ${usd(right)}`], right: usd(right), alts: [usd(V * (s - X)), usd(N * (s - X) * (s - X))] }; },
  F4() { const V = rnd([100000, 200000]), X = rnd([16, 20, 25]), s = X + rnd([3, 4, 5]), N = V / (2 * X), long = N * (s * s - X * X);
    return { stem: `Linh is SHORT a variance swap: vega notional USD ${c(V)}, strike ${X}. Realised volatility comes in at ${s}. What is Linh’s settlement?`,
      lines: [`Variance notional = ${c(V)} ÷ (2 × ${X}) = ${c(N)}`, `Payoff = ${c(N)} × (${s}² − ${X}²) = USD ${c(long)}`, `Linh receives USD ${c(long)}`], bad: [2], ans: `receives USD ${c(long)}`,
      fix: ['A short variance position pays when realised volatility beats the strike', `Linh pays USD ${c(long)}`], right: `pays USD ${c(long)}`, alts: [`pays USD ${c(V * (s - X))}`, 'receives nothing'] }; },
  F5() { const V = rnd([100000, 200000]), X = rnd([16, 20, 25]), d = rnd([2, 3, 4]), r = X - d, i = X + d, N = V / (2 * X), ev = (r * r + i * i) / 2, right = N * (ev - X * X);
    return { stem: `Six months into a one-year variance swap (vega notional USD ${c(V)}, strike ${X}), realised volatility so far is ${r} and implied volatility for the remaining six months is ${i}. Ignoring discounting, what is the swap worth to the long side?`,
      lines: [`Expected volatility = (${r} + ${i}) ÷ 2 = ${X}`, `Value = ${c(N)} × (${X}² − ${X}²) = USD 0`], bad: [0], ans: 'USD 0',
      fix: [`Weight variances, not volatilities: 0.5 × ${r}² + 0.5 × ${i}² = ${n(ev)}`, `Value = ${c(N)} × (${n(ev)} − ${X * X}) = ${usd(right)}`], right: usd(right), alts: [usd(N * (i * i - X * X)), usd(N * (r * r - X * X))] }; },

  G1() { const R = rnd([0.8, 1.0, 1.2]), t = rnd([0.2, 0.5]), sd = rnd([3, 4]), dd = rnd([1.5, 2, 2.5]);
    return { stem: `A manager’s average monthly return is ${R}% against a target of ${t}%. The monthly standard deviation is ${sd}% and the downside deviation below the target is ${dd}%. Calculate the Sortino ratio.`,
      lines: [`Sortino = (${R}% − ${t}%) ÷ ${sd}% = ${n((R - t) / sd)}`], bad: [0], ans: n((R - t) / sd),
      fix: ['Sortino counts only bad volatility: use the downside deviation', `Sortino = ${n(R - t)} ÷ ${dd} = ${n((R - t) / dd)}`], right: n((R - t) / dd), alts: [n(R / dd), n(R / sd)] }; },
  G2() { let x, sum, neg;
    for (let k = 0; k < 200; k++) { x = shuffle([rnd([3, 4, 5, 6]), rnd([1, 2, 3]), rnd([2, 4, 5]), rnd([-1, -2, -3]), rnd([-2, -4, -5]), rnd([-1, -3, 1, 2])]); sum = x.reduce((a, b) => a + b, 0); neg = x.filter(v => v < 0); if (sum > 0) break; }
    const mean = sum / 6, sq = neg.reduce((a, v) => a + v * v, 0), ddN = Math.sqrt(sq / 6), ddK = Math.sqrt(sq / neg.length), sd = Math.sqrt(x.reduce((a, v) => a + (v - mean) ** 2, 0) / 6);
    return { stem: `Monthly returns: ${x.map(v => sg(v, 0)).join(', ')}. The target return is 0%. Calculate the Sortino ratio.`,
      lines: [`Average return = ${n(sum)} ÷ 6 = ${p(mean)}`, `Downside deviation = √[(${neg.map(v => `${-v}²`).join(' + ')}) ÷ ${neg.length}] = ${p(ddK)}`, `Sortino = ${n(mean)} ÷ ${n(ddK)} = ${n(mean / ddK)}`], bad: [1], ans: n(mean / ddK),
      fix: [`Divide the squared shortfalls by all 6 months, not only the ${neg.length} below target`, `Downside deviation = √(${sq} ÷ 6) = ${p(ddN)}`, `Sortino = ${n(mean)} ÷ ${n(ddN)} = ${n(mean / ddN)}`], right: n(mean / ddN), alts: [n(mean / sd), n(mean / (sq / 6)), n(sum / ddN)] }; },
  G3() { let m, b, up, mu, right, wrong;
    for (let k = 0; k < 400; k++) {
      b = Array.from({ length: 6 }, () => rnd([-3, -2, -1, 1, 2, 3, 4])); m = b.map(v => v + rnd([-2, -1, 1, 2]));
      if (m.includes(0)) continue;
      up = [0, 1, 2, 3, 4, 5].filter(i => b[i] > 0); mu = [0, 1, 2, 3, 4, 5].filter(i => m[i] > 0);
      if (up.length < 2 || up.length > 4 || mu.length < 2 || up.join() === mu.join()) continue;
      const avg = (a, ix) => ix.reduce((s, i) => s + a[i], 0) / ix.length;
      if (avg(b, mu) <= 0.2 || avg(b, up) <= 0) continue;
      right = avg(m, up) / avg(b, up) * 100; wrong = avg(m, mu) / avg(b, mu) * 100;
      if (Math.abs(right - wrong) >= 5 && right > 0 && Math.abs(right - 100) >= 5) break;
    }
    const avg = (a, ix) => ix.reduce((s, i) => s + a[i], 0) / ix.length, months = ix => ix.map(i => i + 1).join(', ');
    return { stem: `Six months of returns. Manager: ${m.map(v => sg(v, 0)).join(', ')}. Benchmark: ${b.map(v => sg(v, 0)).join(', ')}. Calculate the upside capture ratio.`,
      lines: [`Up months, when the manager rose: ${months(mu)}`, `Upside capture = ${p(avg(m, mu))} ÷ ${p(avg(b, mu))} = ${p(wrong, 0)}`], bad: [0], ans: p(wrong, 0),
      fix: [`Up months are the months the benchmark rose: ${months(up)}`, `Upside capture = ${p(avg(m, up))} ÷ ${p(avg(b, up))} = ${p(right, 0)}`], right: p(right, 0),
      alts: [p(avg(b, up) / avg(m, up) * 100, 0), p(avg(m, up) - avg(b, up) + 100, 0)] }; },
  G4() { const V0 = rnd([20, 40, 50]), CF = rnd([4, 5, 10]), d = rnd([6, 12, 18, 24]), gain = rnd([0.6, 0.9, 1.2, 1.5]), V1 = V0 + CF + gain, w = (30 - d) / 30;
    const right = gain / (V0 + CF * w) * 100, wrong = gain / (V0 + CF) * 100;
    return { stem: `An account starts a 30-day month at ${V0} million, receives a contribution of ${CF} million on day ${d} and ends the month at ${n(V1)} million. Calculate the Modified Dietz return.`,
      lines: [`Gain = ${n(V1)} − ${V0} − ${CF} = ${n(gain)}`, `Return = ${n(gain)} ÷ (${V0} + ${CF}) = ${p(wrong)}`], bad: [1], ans: p(wrong),
      fix: [`Weight the flow by the share of the month it was invested: (30 − ${d}) ÷ 30 = ${n(w)}`, `Return = ${n(gain)} ÷ (${V0} + ${CF} × ${n(w)}) = ${p(right)}`], right: p(right), alts: [p(gain / V0 * 100), p((V1 - V0) / V0 * 100)] }; },
  G5() { const w = rnd([25, 30, 35]), W = rnd([15, 20]), Bi = rnd([4, 5, 6]), B = rnd([7, 8]); const right = (w - W) / 100 * (Bi - B), wrong = (w - W) / 100 * Bi;
    return { stem: `Energy is ${w}% of the portfolio and ${W}% of the benchmark. The benchmark’s energy sector returned ${Bi}% and the whole benchmark ${B}%. Calculate the Brinson-Fachler allocation effect for energy.`,
      lines: [`Allocation = (${w}% − ${W}%) × ${Bi}% = ${sg(wrong)}`], bad: [0], ans: sg(wrong),
      fix: ['Brinson-Fachler subtracts the total benchmark return: an overweight pays only if the sector beat the benchmark', `Allocation = (${w}% − ${W}%) × (${Bi}% − ${B}%) = ${sg(right)}`], right: sg(right), alts: [sg(w / 100 * (Bi - B)), sg((w - W) / 100 * B)] }; },
  G6() { const RP = rnd([9, 10, 11]), RB = rnd([7, 8]), sP = rnd([14, 16, 18]), TE = rnd([3, 4, 5]);
    return { stem: `A manager returned ${RP}% against a benchmark return of ${RB}%. Portfolio volatility was ${sP}% and tracking error ${TE}%. Calculate the information ratio.`,
      lines: [`IR = (${RP}% − ${RB}%) ÷ ${sP}% = ${n((RP - RB) / sP)}`], bad: [0], ans: n((RP - RB) / sP),
      fix: ['The information ratio divides active return by active risk, the tracking error', `IR = ${RP - RB} ÷ ${TE} = ${n((RP - RB) / TE)}`], right: n((RP - RB) / TE), alts: [n(RP / sP), n(RP / TE)] }; },

  H1() { const o = order();
    return { stem: `A trading desk is told to buy ${c(o.Q)} shares at a decision price of ${f2(o.Pd)}. When the order reaches the market the price is ${f2(o.P0)}. ${c(o.F)} shares are filled and the rest is cancelled. Calculate the delay cost.`,
      lines: [`Delay = ${c(o.Q)} × (${f2(o.P0)} − ${f2(o.Pd)}) = ${c(o.Q * (o.P0 - o.Pd))}`], bad: [0], ans: c(o.Q * (o.P0 - o.Pd)),
      fix: ['Delay applies only to the shares that were filled', `Delay = ${c(o.F)} × (${f2(o.P0)} − ${f2(o.Pd)}) = ${c(o.F * (o.P0 - o.Pd))}`], right: c(o.F * (o.P0 - o.Pd)), alts: [c((o.Q - o.F) * (o.P0 - o.Pd)), c(o.F * (o.Pn - o.Pd))] }; },
  H2() { const o = order(), U = o.Q - o.F;
    return { stem: `An order to buy ${c(o.Q)} shares is decided at ${f2(o.Pd)} and reaches the market at ${f2(o.P0)}. ${c(o.F)} shares are filled. The rest is cancelled when the price is ${f2(o.Pn)}. Calculate the opportunity cost.`,
      lines: [`Unfilled = ${c(o.Q)} − ${c(o.F)} = ${c(U)}`, `Opportunity = ${c(U)} × (${f2(o.Pn)} − ${f2(o.P0)}) = ${c(U * (o.Pn - o.P0))}`], bad: [1], ans: c(U * (o.Pn - o.P0)),
      fix: ['Opportunity cost runs from the decision price, the price of the paper portfolio', `Opportunity = ${c(U)} × (${f2(o.Pn)} − ${f2(o.Pd)}) = ${c(U * (o.Pn - o.Pd))}`], right: c(U * (o.Pn - o.Pd)), alts: [c(o.Q * (o.Pn - o.Pd)), c(o.F * (o.Pn - o.Pd))] }; },
  H3() { const o = order();
    return { stem: `An order to buy ${c(o.Q)} shares is decided at ${f2(o.Pd)} and reaches the market at ${f2(o.P0)}. ${c(o.F)} shares are filled for a total of ${c(o.paid)}. Calculate the trading cost.`,
      lines: [`Trading = ${c(o.paid)} − ${c(o.F)} × ${f2(o.Pd)} = ${c(o.paid - o.F * o.Pd)}`], bad: [0], ans: c(o.paid - o.F * o.Pd),
      fix: ['Trading cost is measured from the arrival price. The move from decision to arrival is the delay cost', `Trading = ${c(o.paid)} − ${c(o.F)} × ${f2(o.P0)} = ${c(o.paid - o.F * o.P0)}`], right: c(o.paid - o.F * o.P0), alts: [c(o.F * (o.P0 - o.Pd)), c(o.paid - o.F * o.Pn)] }; },
  H4() { const q = quote(), pr = q.mid + rnd([0.01, 0.02, 0.03]);
    return { stem: `A buy order fills at ${f2(pr)} when the quote is ${f2(q.B)} bid, ${f2(q.A)} ask. Calculate the effective spread.`,
      lines: [`Midquote = (${f2(q.B)} + ${f2(q.A)}) ÷ 2 = ${f2(q.mid)}`, `Effective spread = ${f2(pr)} − ${f2(q.mid)} = ${f2(pr - q.mid)}`], bad: [1], ans: f2(pr - q.mid),
      fix: ['The effective spread doubles the distance from the midquote, so it compares with the quoted spread', `Effective spread = 2 × (${f2(pr)} − ${f2(q.mid)}) = ${f2(2 * (pr - q.mid))}`], right: f2(2 * (pr - q.mid)), alts: [f2(q.A - q.B), f2(pr - q.B)] }; },
  H5() { const q = quote(), pr = q.mid - rnd([0.01, 0.02, 0.03]);
    return { stem: `A sell order fills at ${f2(pr)} when the quote is ${f2(q.B)} bid, ${f2(q.A)} ask. Calculate the effective spread.`,
      lines: [`Midquote = (${f2(q.B)} + ${f2(q.A)}) ÷ 2 = ${f2(q.mid)}`, `Effective spread = 2 × (${f2(pr)} − ${f2(q.mid)}) = ${f2(2 * (pr - q.mid))}`, 'A negative cost: the trade beat the market'], bad: [1, 2], ans: f2(2 * (pr - q.mid)),
      fix: ['For a sell the cost is how far below the midquote you sold', `Effective spread = 2 × (${f2(q.mid)} − ${f2(pr)}) = ${f2(2 * (q.mid - pr))}`], right: f2(2 * (q.mid - pr)), alts: [f2(q.A - q.B), f2(q.mid - pr)] }; },

  I1() { const k = credit();
    return { stem: `A corporate bond trades at a spread of ${p(k.s)} with spread duration ${k.SD}. Over one year the manager expects the spread to ${k.ds < 0 ? 'tighten' : 'widen'} by ${n(Math.abs(k.ds) * 100, 0)} bp, a default probability of ${k.pod}% and a loss given default of ${k.lgd}%. Estimate the excess spread return.`,
      lines: [`Spread earned = ${p(k.s)} × 1 = ${p(k.s)}`, `Spread change = −${k.SD} × (${sg(k.ds)}) = ${sg(-k.SD * k.ds)}`, `Excess spread return = ${p(k.s - k.SD * k.ds)}`], bad: [2], ans: p(k.s - k.SD * k.ds),
      fix: [`Subtract the expected loss: 1 × ${k.pod}% × ${k.lgd}% = ${p(k.el)}`, `Excess spread return = ${p(k.s)} ${plus(-k.SD * k.ds)}% − ${p(k.el)} = ${p(k.xsr)}`], right: p(k.xsr), alts: [p(k.s - k.el), p(k.s + k.SD * k.ds - k.el)] }; },
  I2() { const k = credit();
    return { stem: `A corporate bond trades at a spread of ${p(k.s)} with spread duration ${k.SD}. Over one year the manager expects the spread to ${k.ds < 0 ? 'tighten' : 'widen'} by ${n(Math.abs(k.ds) * 100, 0)} bp, a default probability of ${k.pod}% and a loss given default of ${k.lgd}%. Estimate the excess spread return.`,
      lines: [`Spread earned = ${p(k.s)}`, `Spread change = +${k.SD} × (${sg(k.ds)}) = ${sg(k.SD * k.ds)}`, `Expected loss = ${k.pod}% × ${k.lgd}% = ${p(k.el)}`, `Excess spread return = ${p(k.s + k.SD * k.ds - k.el)}`], bad: [1], ans: p(k.s + k.SD * k.ds - k.el),
      fix: [`The price effect is −SD × Δs: ${k.ds < 0 ? 'tightening raises' : 'widening lowers'} the price, so it is ${sg(-k.SD * k.ds)}`, `Excess spread return = ${p(k.s)} ${plus(-k.SD * k.ds)}% − ${p(k.el)} = ${p(k.xsr)}`], right: p(k.xsr), alts: [p(k.s - k.el), p(k.s - k.SD * k.ds)] }; },
  I3() { const s = rnd([2, 2.5, 3, 4]), SD = rnd([4, 5, 6]), pc = rnd([10, 20]), right = -SD * s * pc / 100, wrong = -SD * pc / 100;
    return { stem: `A bond with spread duration ${SD} trades at a spread of ${p(s)}. The manager expects spreads to widen by ${pc}% of their current level. Estimate the price effect.`,
      lines: [`Spread change = ${pc} bp = ${p(pc / 100)}`, `Price effect = −${SD} × ${p(pc / 100)} = ${sg(wrong)}`], bad: [0], ans: sg(wrong),
      fix: [`${pc}% of a ${p(s)} spread is ${p(s * pc / 100)}, or ${n(s * pc, 0)} bp. With DTS: ${SD} × ${n(s)} = ${n(SD * s)}`, `Price effect = −${n(SD * s)} × ${pc}% = ${sg(right)}`], right: sg(right), alts: [sg(right / 10), sg(-s * pc / 100)] }; },
  I4() { const krd = rnd([[0.5, 1.5, 2.5, 1.5], [1, 2, 2, 1], [0.5, 1, 2, 2.5], [1, 1.5, 2, 1.5]]), D = krd.reduce((a, b) => a + b, 0);
    let dr, right, wrong;
    for (let k = 0; k < 200; k++) { dr = krd.map(() => rnd([-0.2, -0.1, 0, 0.1, 0.2, 0.3])); right = -krd.reduce((a, v, i) => a + v * dr[i], 0); wrong = -D * dr.reduce((a, b) => a + b, 0) / 4;
      if (new Set(dr).size > 1 && Math.abs(right - wrong) >= 0.1) break; }
    const avg = dr.reduce((a, b) => a + b, 0) / 4, terms = krd.map((v, i) => `${n(v)} × ${dr[i] < 0 ? `(${n(dr[i])})` : n(dr[i])}`).join(' + ');
    return { stem: `A portfolio has key rate durations of ${krd.map(v => n(v)).join(', ')} at 2, 5, 10 and 30 years, so its effective duration is ${n(D)}. The curve moves by ${dr.map(v => sg(v)).join(', ')} at those maturities. Estimate the portfolio’s price change.`,
      lines: [`Average move = (${dr.map(v => v < 0 ? `(${n(v)})` : n(v)).join(' + ')}) ÷ 4 = ${sg(avg, 3)}`, `Price change = −${n(D)} × ${sg(avg, 3)} = ${sg(wrong)}`], bad: [0], ans: sg(wrong),
      fix: ['Each key rate duration meets its own rate change', `Price change = −(${terms}) = ${sg(right)}`], right: sg(right), alts: [sg(-right), sg(-D * Math.max(...dr))] }; },
  I5() { const D = rnd([5, 7, 9]), C = rnd([40, 60, 80, 100]), dy = rnd([0.5, -0.5, 1, -1]), dur = -D * dy, conv = 0.5 * C * (dy / 100) ** 2 * 100;
    return { stem: `A bond has modified duration ${D} and convexity ${C}. Yields ${dy > 0 ? 'rise' : 'fall'} by ${n(Math.abs(dy) * 100, 0)} bp. Estimate the percentage price change.`,
      lines: [`Duration effect = −${D} × (${sg(dy)}) = ${sg(dur)}`, `Convexity effect = −½ × ${C} × (${n(Math.abs(dy) / 100, 4)})² = ${sg(-conv, 3)}`, `Price change = ${sg(dur - conv, 3)}`], bad: [1], ans: sg(dur - conv, 3),
      fix: ['Convexity adds return whichever way yields move: + ½ × C × (Δy)²', `Price change = ${sg(dur)} + ${p(conv, 3)} = ${sg(dur + conv, 3)}`], right: sg(dur + conv, 3), alts: [sg(dur), sg(-dur + conv, 3)] }; },
};
function order() { const Pd = rnd([20, 40, 50]), P0 = Pd + rnd([0.1, 0.2]), Q = rnd([50000, 80000, 100000]), F = Q * rnd([0.6, 0.7, 0.8]), avgFill = P0 + rnd([0.05, 0.15, 0.25]), Pn = Pd + rnd([0.4, 0.5, 0.6]);
  return { Pd, P0, Q, F, Pn, paid: Math.round(F * avgFill) }; }
function quote() { const B = rnd([24.9, 25, 50]), s = rnd([0.08, 0.1, 0.12]); return { B, A: B + s, mid: B + s / 2 }; }
function credit() { const s = rnd([1.5, 2, 2.5, 3]), SD = rnd([4, 5, 6]), ds = rnd([-0.2, -0.1, 0.1, 0.2]), pod = rnd([1, 2, 3]), lgd = rnd([40, 60]);
  const el = pod * lgd / 100; return { s, SD, ds, pod, lgd, el, xsr: s - SD * ds - el }; }

// ---------- items where Marco is right ----------
const OKV = [
  { f: 'A', mod: 'cme2', g() { const l = rnd([0.4, 0.6, 0.7, 0.8]), R1 = rnd([2, 3, 4]), r = rnd([-12, -10, -8, -6]), v = (1 - l) * r + l * R1;
    return { stem: `A timberland fund is valued by appraisal, with a smoothing weight λ of ${l}. It reported ${sg(R1)} last quarter. The true market return this quarter was ${sg(r)}. What will the fund report this quarter?`,
      lines: [`${n(1 - l)} × (${sg(r)}) = ${sg((1 - l) * r)}`, `${l} × (${sg(R1)}) = ${sg(l * R1)}`, `Reported = ${sg(v)}`], ans: sg(v), fix: ['(1 − λ) on the true return, λ on the last reported one'] }; } },
  { f: 'A', mod: 'cme2', g() { const l = rnd([0.6, 0.8]), f = (1 + l) / (1 - l), v = rnd([4, 5, 6]);
    return { stem: `A private real estate fund reports volatility of ${v}%. Its returns are smoothed with λ = ${l}. Estimate the true volatility.`,
      lines: [`Variance factor = (1 + ${l}) ÷ (1 − ${l}) = ${n(f)}`, `True volatility = ${v}% × √${n(f)} = ${p(v * Math.sqrt(f))}`], ans: p(v * Math.sqrt(f)), fix: ['Right factor, and its square root for volatility'] }; } },
  { f: 'B', mod: 'rwc', g() { const t = rnd(TAX), k = 1 - t / 100, r = rnd([6, 8, 10, 12]), s = rnd([12, 16, 20]);
    return { stem: `Equities are expected to return ${r}% with volatility of ${s}%. They are held in a taxable account and the tax rate is ${t}%. Give the after-tax return and volatility.`,
      lines: [`After-tax return = ${r}% × (1 − ${n(t / 100)}) = ${p(r * k)}`, `After-tax volatility = ${s}% × (1 − ${n(t / 100)}) = ${p(s * k)}`], ans: `${p(r * k)} and ${p(s * k)}`, fix: ['Both the return and the risk shrink by (1 − t)'] }; } },
  { f: 'B', mod: 'rwc', g() { const t = rnd(TAX), k = 1 - t / 100, g = rnd([3, 4, 5, 6]);
    return { stem: `A tax-exempt fund rebalances equities when they drift ±${g}% from target. Marco sets the equivalent range for a taxable investor whose tax rate is ${t}%.`,
      lines: [`After-tax range = ${g}% ÷ (1 − ${n(t / 100)}) = ±${p(g / k)}`], ans: `±${p(g / k)}`, fix: ['Divide, so the taxable band is wider'] }; } },
  { f: 'C', mod: 'fi', g() { const [E, B] = rnd(PAIRS), A = E + B, neg = Math.random() < 0.5, rI = neg ? rnd([1, 2]) : rnd([5, 6, 7]), rB = neg ? rnd([3, 4]) : rnd([2, 3, 4]), v = rI + B / E * (rI - rB);
    return { stem: `A manager has ${E} million of equity and borrows ${B} million at ${rB}%. The ${A} million portfolio earns ${rI}%. Find the return on equity.`,
      lines: [`Leverage = ${B} ÷ ${E} = ${n(B / E)}`, `Return = ${rI}% + ${n(B / E)} × (${rI}% − ${rB}%) = ${p(v)}`], ans: p(v),
      fix: [neg ? 'A return below the unlevered one is correct here: the assets earn less than the loan costs' : 'Borrowed ÷ equity on the spread, loan cost included'] }; } },
  { f: 'D', mod: 'inst', g() { const k = bank(), sA = rnd([3, 4, 5]), sL = rnd([2, 3, 4]), r = rnd([0.5, 0.8, 0.9]);
    const t1 = k.a * k.a * sA * sA, t2 = k.b * k.b * sL * sL, t3 = 2 * k.a * k.b * r * sA * sL;
    return { stem: `A bank has ${sheet(k)}. The volatility of asset values is ${sA}%, of liability values ${sL}%, and their correlation is ${r}. Estimate the volatility of the bank’s equity.`,
      lines: [`A/E = ${k.a}, A/E − 1 = ${k.b}`, `Variance = ${cc(t1)} + ${cc(t2)} − ${cc(t3)} = ${cc(t1 + t2 - t3)}`, `Volatility = √${cc(t1 + t2 - t3)} = ${p(Math.sqrt(t1 + t2 - t3), 1)}`], ans: p(Math.sqrt(t1 + t2 - t3), 1),
      fix: ['Squared weights, and the covariance term subtracted because equity is short the liabilities'] }; } },
  { f: 'D', mod: 'inst', g() { const k = bank(), DA = rnd([4, 5, 6]), DL = rnd([2, 3, 4]), q = rnd([0.9, 1.1]), v = k.a * DA - k.b * DL * q;
    return { stem: `A bank has ${sheet(k)}. Asset duration is ${DA} and liability duration is ${DL}. Liability yields move ${q} basis points for every 1 basis point move in asset yields. Find the duration of equity.`,
      lines: [`A/E = ${k.a}, A/E − 1 = ${k.b}`, `D_E = ${k.a} × ${DA} − ${k.b} × ${DL} × ${q} = ${n(v)}`], ans: n(v), fix: ['Both weights and the yield ratio are in place'] }; } },
  { f: 'E', mod: 'cur', g() { const RFC = rnd([8, 10, 12, 15]), RFX = rnd([-6, -5, 5, 6, 8]), v = ((1 + RFC / 100) * (1 + RFX / 100) - 1) * 100;
    return { stem: `A euro-based fund holds US equities that returned ${RFC}% in US dollars. Over the same year the US dollar ${RFX > 0 ? 'rose' : 'fell'} ${Math.abs(RFX)}% against the euro. What was the return in euros?`,
      lines: [`R_DC = (1 + ${n(RFC / 100)}) × (1 ${plus(RFX / 100)}) − 1 = ${p(v)}`], ans: p(v), fix: ['The two returns compound'] }; } },
  { f: 'E', mod: 'cur', g() { const Sb = rnd([1.0850, 1.0920, 1.1040]), So = Sb + 0.0004, pb = rnd([-20, -14, 18, 22]), po = pb + 2;
    return { stem: `A US fund will sell EUR 20 million six months forward. The dealer quotes USD/EUR spot at ${f4(Sb)}/${f4(So)} and six-month points of ${n(pb)}/${n(po)}. What all-in forward rate does the fund get?`,
      lines: ['Selling euros, the base currency: bid side', `All-in = ${f4(Sb)} ${plus(pb, 0)} ÷ 10,000 = ${f4(Sb + pb / 1e4)}`], ans: f4(Sb + pb / 1e4), fix: ['Bid spot with bid points, scaled by 10,000'] }; } },
  { f: 'F', mod: 'sw', g() { const V = rnd([100000, 200000]), X = rnd([16, 20, 25]), s = X + rnd([-4, -3, 3, 5]), N = V / (2 * X);
    return { stem: `Linh is long a variance swap: vega notional USD ${c(V)}, strike ${X}. Realised volatility is ${s}. What does the swap settle for?`,
      lines: [`Variance notional = ${c(V)} ÷ (2 × ${X}) = ${c(N)}`, `Payoff = ${c(N)} × (${s * s} − ${X * X}) = ${usd(N * (s * s - X * X))}`], ans: usd(N * (s * s - X * X)),
      fix: [s < X ? 'A negative payoff is right: realised volatility finished below the strike' : 'Variance notional with the 2, and variances on both sides'] }; } },
  { f: 'G', mod: 'ppe', g() { const w = rnd([25, 30, 35]), W = rnd([15, 20]), Bi = rnd([4, 5, 6, 9, 10]), B = rnd([7, 8]), v = (w - W) / 100 * (Bi - B);
    return { stem: `Energy is ${w}% of the portfolio and ${W}% of the benchmark. The benchmark’s energy sector returned ${Bi}% and the whole benchmark ${B}%. Calculate the Brinson-Fachler allocation effect for energy.`,
      lines: [`Allocation = (${w}% − ${W}%) × (${Bi}% − ${B}%) = ${sg(v)}`], ans: sg(v), fix: [v < 0 ? 'A negative effect is right: the overweight sector lagged the benchmark' : 'Weight difference times the sector’s return over the whole benchmark'] }; } },
  { f: 'G', mod: 'gips', g() { const V0 = rnd([20, 40, 50]), CF = rnd([4, 5, 10]), d = rnd([6, 12, 18, 24]), gain = rnd([0.6, 0.9, 1.2]), w = (30 - d) / 30;
    return { stem: `An account starts a 30-day month at ${V0} million, receives a contribution of ${CF} million on day ${d} and ends the month at ${n(V0 + CF + gain)} million. Calculate the Modified Dietz return.`,
      lines: [`Weight = (30 − ${d}) ÷ 30 = ${n(w)}`, `Return = ${n(gain)} ÷ (${V0} + ${CF} × ${n(w)}) = ${p(gain / (V0 + CF * w) * 100)}`], ans: p(gain / (V0 + CF * w) * 100), fix: ['The flow is weighted by the time it was invested'] }; } },
  { f: 'H', mod: 'tse', g() { const o = order();
    return { stem: `An order to buy ${c(o.Q)} shares is decided at ${f2(o.Pd)} and reaches the market at ${f2(o.P0)}. ${c(o.F)} shares are filled and the rest is cancelled when the price is ${f2(o.Pn)}. Calculate the delay and opportunity costs.`,
      lines: [`Delay = ${c(o.F)} × (${f2(o.P0)} − ${f2(o.Pd)}) = ${c(o.F * (o.P0 - o.Pd))}`, `Opportunity = ${c(o.Q - o.F)} × (${f2(o.Pn)} − ${f2(o.Pd)}) = ${c((o.Q - o.F) * (o.Pn - o.Pd))}`], ans: `${c(o.F * (o.P0 - o.Pd))} and ${c((o.Q - o.F) * (o.Pn - o.Pd))}`,
      fix: ['Filled shares carry the delay, unfilled shares the opportunity cost from the decision price'] }; } },
  { f: 'H', mod: 'tc', g() { const q = quote(), pr = q.mid + rnd([0.01, 0.02, 0.03]);
    return { stem: `A buy order fills at ${f2(pr)} when the quote is ${f2(q.B)} bid, ${f2(q.A)} ask. Calculate the effective spread.`,
      lines: [`Midquote = (${f2(q.B)} + ${f2(q.A)}) ÷ 2 = ${f2(q.mid)}`, `Effective spread = 2 × (${f2(pr)} − ${f2(q.mid)}) = ${f2(2 * (pr - q.mid))}`], ans: f2(2 * (pr - q.mid)), fix: ['Doubled, and below the quoted spread: the order got price improvement'] }; } },
  { f: 'I', mod: 'cred', g() { const k = credit();
    return { stem: `A corporate bond trades at a spread of ${p(k.s)} with spread duration ${k.SD}. Over one year the manager expects the spread to ${k.ds < 0 ? 'tighten' : 'widen'} by ${n(Math.abs(k.ds) * 100, 0)} bp, a default probability of ${k.pod}% and a loss given default of ${k.lgd}%. Estimate the excess spread return.`,
      lines: [`Spread earned = ${p(k.s)}`, `Spread change = −${k.SD} × (${sg(k.ds)}) = ${sg(-k.SD * k.ds)}`, `Expected loss = ${k.pod}% × ${k.lgd}% = ${p(k.el)}`, `Excess spread return = ${p(k.xsr)}`], ans: p(k.xsr), fix: ['All three pieces, with the right signs'] }; } },
  { f: 'I', mod: 'ycs', g() { const D = rnd([5, 7, 9]), C = rnd([40, 60, 80, 100]), dy = rnd([0.5, -0.5, 1, -1]), dur = -D * dy, conv = 0.5 * C * (dy / 100) ** 2 * 100;
    return { stem: `A bond has modified duration ${D} and convexity ${C}. Yields ${dy > 0 ? 'rise' : 'fall'} by ${n(Math.abs(dy) * 100, 0)} bp. Estimate the percentage price change.`,
      lines: [`Duration effect = −${D} × (${sg(dy)}) = ${sg(dur)}`, `Convexity effect = +½ × ${C} × (${n(Math.abs(dy) / 100, 4)})² = ${sg(conv, 3)}`, `Price change = ${sg(dur + conv, 3)}`], ans: sg(dur + conv, 3), fix: ['Convexity adds in both directions'] }; } },
];

// ---------- storage (this browser only) ----------
let store = { best: {}, caught: {} };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') store = { best: typeof s.best === 'number' ? { all: s.best } : (s.best || {}), caught: s.caught || {} }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

// ---------- game state ----------
const DESKS = ['all', '1', '2', '3', '4', '6'];
const inDesk = (mod, desk) => desk === 'all' || String(MODS[mod][0]) === desk;
let S;
function make(spec) {
  if (spec.ok != null) {
    const v = OKV[spec.ok], g = v.g(), others = shuffle(Object.keys(TRAPS).filter(k => TRAPS[k].f === v.f)).slice(0, 3);
    return { id: 'OK', f: v.f, mod: v.mod, stem: g.stem, lines: g.lines, bad: [], ans: g.ans, fix: g.fix, right: '', opts: shuffle(others).concat('OK'), bonus: [], pick: null, result: null, bonusPick: null };
  }
  const id = spec.id, f = TRAPS[id].f, g = GEN[id]();
  const others = shuffle(Object.keys(TRAPS).filter(k => TRAPS[k].f === f && k !== id));
  let bonus = [];
  if (g.alts.length) { const seen = new Set([g.ans, g.right]); const al = g.alts.filter(a => !seen.has(a) && seen.add(a)); if (al.length) bonus = shuffle([g.right, ...al.slice(0, 2)]); }
  return { id, f, mod: modOf(id), stem: g.stem, lines: g.lines, bad: g.bad, ans: g.ans, fix: g.fix, right: g.right, opts: shuffle([id, ...others.slice(0, 2)]).concat('OK'), bonus, pick: null, result: null, bonusPick: null };
}
function newGame(drill, desk) {
  desk = desk || (S && S.desk) || 'all';
  let traps;
  if (drill && drill.length) traps = drill.slice(0, 9);
  else {
    const pool = shuffle(Object.keys(TRAPS).filter(k => inDesk(modOf(k), desk))), per = {};
    traps = [];
    for (const k of pool) { const f = TRAPS[k].f; if (desk === 'all' && per[f]) continue; per[f] = (per[f] || 0) + 1; traps.push(k); if (traps.length === 8) break; }
  }
  const okPool = shuffle(OKV.map((v, i) => i).filter(i => drill && drill.length ? drill.some(k => TRAPS[k].f === OKV[i].f) : inDesk(OKV[i].mod, desk)));
  const oks = okPool.slice(0, drill && drill.length ? 1 : 2).map(i => ({ ok: i }));
  S = { desk, deck: shuffle([...traps.map(id => ({ id })), ...oks]).map(make), i: 0, score: 0, streak: 0, lives: 3, phase: 'ask', missed: [], gain: 0, newBest: false, pressure: S ? S.pressure : false, drill: !!(drill && drill.length) };
}

// ---------- page skeleton ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
root.innerHTML = `
<div class="ts-bar">
  <div class="ts-desks" role="group" aria-label="${esc(T.desk)}"><span class="ts-lab">${esc(T.desk)}</span>${DESKS.map(d => `<button type="button" class="ts-chip" id="ts-desk-${d}" data-desk="${d}"${d === 'all' ? '' : ` title="${esc(BOOKS[d])}"`}>${esc(d === 'all' ? T.all : T.book(d))}</button>`).join('')}</div>
  <dl class="ts-hud" aria-live="polite">
    <div><dt>${esc(T.item)}</dt><dd id="ts-hud-item"></dd></div><div><dt>${esc(T.score)}</dt><dd id="ts-hud-score"></dd></div>
    <div><dt>${esc(T.streak)}</dt><dd id="ts-hud-streak"></dd></div><div><dt>${esc(T.pens)}</dt><dd class="ts-pens" id="ts-hud-pens"></dd></div>
  </dl>
</div>
<div class="ts-desk" id="ts-main">
  <section class="ts-item">
    <p class="ts-fam"><span>${esc(T.family)}</span><b id="ts-fam"></b></p>
    <p class="ts-where" id="ts-where" aria-label="${esc(T.where)}"></p>
    <p class="ts-stem" id="ts-stem" lang="en"></p>
    <div class="ts-sheet" lang="en"><p class="ts-who">${esc(T.working)}</p><ol id="ts-lines"></ol><p class="ts-ans" id="ts-ans"></p><span class="ts-stamp" id="ts-stamp" hidden></span></div>
    <details class="ts-formula" id="ts-fdet"><summary>${esc(T.showFormula)}</summary><p id="ts-formula" lang="en"></p></details>
  </section>
  <section class="ts-panel">
    <div class="ts-timer" id="ts-timer" hidden><div id="ts-timerbar"></div></div>
    <h3 id="ts-prompt"></h3>
    <div class="ts-opts" id="ts-opts"></div>
    <div class="ts-verdict" id="ts-verdict" hidden></div>
    <button type="button" class="ts-primary" id="ts-next" hidden></button>
    <label class="ts-pressure" for="ts-pressure"><input type="checkbox" id="ts-pressure"> ${esc(T.pressure)}</label>
  </section>
</div>
<section class="ts-end" id="ts-end" hidden></section>
<section class="ts-book"><h3>${esc(T.bookTitle)}</h3><p class="ts-muted" id="ts-bookcount"></p><div id="ts-book"></div></section>`;
const $ = id => document.getElementById('ts-' + id);

// ---------- timer ----------
let tick = null, left = 0;
function stopTimer() { if (tick) clearInterval(tick); tick = null; $('timer').hidden = true; }
function startTimer() {
  stopTimer(); if (!S.pressure || S.phase !== 'ask') return;
  left = 45; const bar = $('timerbar'); $('timer').hidden = false; bar.style.transition = 'none'; bar.style.width = '100%';
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = ''; bar.style.width = (100 * (left - 1) / 45) + '%'; }));
  tick = setInterval(() => { left--; bar.style.width = (100 * Math.max(left - 1, 0) / 45) + '%'; if (left <= 0) choose(null); }, 1000);
}

// ---------- actions ----------
function choose(id) {
  if (S.phase !== 'ask') return; stopTimer();
  const r = S.deck[S.i]; r.pick = id;
  if (id === r.id) { S.streak++; S.gain = 100 + Math.min(S.streak - 1, 5) * 20; S.score += S.gain; r.result = 'hit';
    if (r.id !== 'OK') { store.caught[r.id] = (store.caught[r.id] || 0) + 1; save(); }
    S.phase = r.bonus.length ? 'bonus' : 'reveal'; }
  else { S.streak = 0; S.lives--; S.gain = 0; r.result = id === null ? 'timeout' : 'miss'; if (r.id !== 'OK' && !S.missed.includes(r.id)) S.missed.push(r.id); S.phase = 'reveal'; }
  render(); if (S.phase === 'reveal') $('next').focus({ preventScroll: true });
}
function chooseBonus(v) {
  if (S.phase !== 'bonus') return; const r = S.deck[S.i]; r.bonusPick = v;
  if (v === r.right) { S.score += 50; S.gain += 50; }
  S.phase = 'reveal'; render(); $('next').focus({ preventScroll: true });
}
function finish() { S.phase = 'end'; if (!S.drill && S.score > (store.best[S.desk] || 0)) { store.best[S.desk] = S.score; S.newBest = true; save(); } }
function next() {
  if (S.phase !== 'reveal') return;
  if (S.lives <= 0 || S.i >= S.deck.length - 1) finish(); else { S.i++; S.phase = 'ask'; $('fdet').open = false; }
  render(); startTimer();
  if (S.phase === 'ask' && window.matchMedia('(max-width: 780px)').matches) $('main').scrollIntoView({ block: 'start' });
}
function switchDesk(d) { newGame(null, d); render(); startTimer(); }

// ---------- render ----------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const whereText = mod => `${BOOKS[MODS[mod][0]]} › ${MODS[mod][1]}`;
function fillWhere(node, mod) { node.textContent = ''; node.append(el('b', '', BOOKS[MODS[mod][0]]), document.createTextNode(' › '), el('span', '', MODS[mod][1])); }
function optButton(k, label, cls, onClick, disabled, mark) {
  const b = el('button', 'ts-opt' + (cls ? ' ' + cls : '')); b.type = 'button'; b.id = 'ts-opt-' + k; b.disabled = disabled;
  b.append(el('kbd', '', String(k + 1)), el('span', '', label)); if (mark) b.append(el('span', 'ts-mark', mark));
  if (!disabled) b.addEventListener('click', onClick); return b;
}
function render() {
  const end = S.phase === 'end';
  $('main').hidden = end; $('end').hidden = !end;
  DESKS.forEach(d => $('desk-' + d).setAttribute('aria-pressed', String(S.desk === d && !S.drill)));
  $('hud-item').textContent = Math.min(S.i + 1, S.deck.length) + ' / ' + S.deck.length;
  $('hud-score').textContent = S.score; $('hud-streak').textContent = S.streak;
  const pens = $('hud-pens'); pens.textContent = ''; for (let i = 0; i < 3; i++) pens.append(el('i', i < S.lives ? 'on' : '')); pens.setAttribute('aria-label', T.pensLeft(S.lives));
  renderBook();
  if (end) return renderEnd();
  const r = S.deck[S.i], rev = S.phase === 'reveal';
  $('fam').textContent = FORMULAS[r.f].name; fillWhere($('where'), r.mod); $('formula').innerHTML = FORMULAS[r.f].html; $('stem').textContent = r.stem;
  const ol = $('lines'); ol.textContent = ''; r.lines.forEach((t, k) => ol.append(el('li', rev && r.bad.includes(k) ? 'ts-bad' : '', t)));
  $('ans').textContent = T.answer + ': ' + r.ans;
  const st = $('stamp'); st.hidden = !rev; if (rev) { st.textContent = r.id === 'OK' ? T.stampPass : T.stampFlag; st.className = 'ts-stamp ' + (r.id === 'OK' ? 'ts-pass' : 'ts-flag'); }
  const opts = $('opts'); opts.textContent = '';
  if (S.phase === 'bonus') {
    $('prompt').textContent = T.bonusAsk;
    r.bonus.forEach((v, k) => opts.append(optButton(k, v, '', () => chooseBonus(v), false)));
  } else {
    $('prompt').textContent = rev ? T.call : T.ask;
    r.opts.forEach((id, k) => { const label = id === 'OK' ? T.signOff : TRAPS[id].name;
      let cls = id === 'OK' ? 'ts-signoff' : '', mark = '';
      if (rev) { if (id === r.id) { cls += ' ts-right'; mark = '✓'; } else if (id === r.pick) { cls += ' ts-wrong'; mark = '✗'; } }
      opts.append(optButton(k, label, cls, () => choose(id), rev, mark)); });
  }
  const v = $('verdict'); v.hidden = !rev; v.textContent = '';
  if (rev) {
    const good = r.result === 'hit'; v.className = 'ts-verdict ' + (good ? 'ts-good' : 'ts-badv');
    let head;
    if (r.id === 'OK') head = good ? T.rightSign : (r.result === 'timeout' ? T.timeOk : T.falseAlarm);
    else head = good ? T.caught : (r.result === 'timeout' ? T.timeUp : (r.pick === 'OK' ? T.signedWrong : T.notThat));
    v.append(el('h4', '', head));
    if (r.id !== 'OK') { if (!good) v.append(el('p', '', T.theTrap(TRAPS[r.id].name))); v.append(el('p', 'ts-rule', TRAPS[r.id].rule)); }
    r.fix.forEach(t => v.append(el('p', 'ts-fix' + (r.id === 'OK' ? ' ts-okfix' : ''), t)));
    if (r.bonusPick != null) v.append(el('p', '', r.bonusPick === r.right ? T.bonusRight(r.right) : T.bonusWrong(r.bonusPick, r.right)));
    v.append(el('p', 'ts-pts', good ? T.gain(S.gain, S.streak) : T.penLost(S.lives)));
  }
  const nx = $('next'); nx.hidden = !rev; nx.textContent = (S.lives <= 0 || S.i >= S.deck.length - 1) ? T.result : T.next;
  $('pressure').checked = !!S.pressure;
}
function renderEnd() {
  const e = $('end'); e.textContent = '';
  const played = S.deck.filter(r => r.result), hits = played.filter(r => r.result === 'hit').length, per = S.score / S.deck.length;
  const rank = T.ranks[per >= 170 ? 0 : per >= 130 ? 1 : per >= 90 ? 2 : per >= 50 ? 3 : 4];
  e.append(el('h3', '', S.lives <= 0 ? T.endOut : (S.drill ? T.endDrill : T.endClear)));
  e.append(el('p', 'ts-big', String(S.score)));
  if (!S.drill) e.append(el('p', 'ts-rank', rank));
  e.append(el('p', '', T.calls(hits, played.length) + (S.drill ? '' : (S.newBest ? T.newBest : T.bestSoFar(store.best[S.desk] || 0)))));
  if (S.missed.length) { e.append(el('h4', '', T.review));
    const ul = el('ul'); S.missed.forEach(id => { const li = el('li'); li.append(el('b', '', TRAPS[id].name + '. '), document.createTextNode(TRAPS[id].rule + ' '), el('span', 'ts-muted', whereText(modOf(id)) + '.')); ul.append(li); }); e.append(ul); }
  else e.append(el('p', 'ts-muted', T.clean));
  const row = el('div', 'ts-row'); const again = el('button', 'ts-primary', T.again); again.type = 'button'; again.id = 'ts-again'; again.addEventListener('click', () => { newGame(null, S.desk); render(); startTimer(); }); row.append(again);
  if (S.missed.length) { const d = el('button', 'ts-ghost', T.drill); d.type = 'button'; d.id = 'ts-drill'; const m = S.missed.slice(); d.addEventListener('click', () => { newGame(m, S.desk); render(); startTimer(); }); row.append(d); }
  e.append(row);
}
function renderBook() {
  const ids = Object.keys(TRAPS), got = ids.filter(k => store.caught[k]).length;
  $('bookcount').textContent = T.bookCount(got, ids.length);
  const box = $('book'); const open = {}; box.querySelectorAll('details').forEach(d => { open[d.id] = d.open; }); box.textContent = '';
  Object.keys(BOOKS).forEach(b => {
    const mine = ids.filter(k => String(bookOf(k)) === b); if (!mine.length) return;
    const d = el('details'); d.id = 'ts-book-' + b; d.open = !!open[d.id];
    const s = el('summary', '', BOOKS[b]); s.append(el('small', '', T.caughtOf(mine.filter(k => store.caught[k]).length, mine.length))); d.append(s);
    [...new Set(mine.map(k => TRAPS[k].f))].forEach(f => {
      d.append(el('h4', '', FORMULAS[f].name));
      const ul = el('ul'); mine.filter(k => TRAPS[k].f === f).forEach(k => { const li = el('li', store.caught[k] ? 'ts-got' : '');
        li.append(el('span', 'ts-tick', store.caught[k] ? '✓' : '○'), el('b', '', TRAPS[k].name), el('span', 'ts-r', TRAPS[k].rule), el('span', 'ts-m', T.module + ': ' + MODS[modOf(k)][1]));
        ul.append(li); }); d.append(ul); });
    box.append(d); });
}

// ---------- wiring ----------
$('next').addEventListener('click', next);
$('pressure').addEventListener('change', e => { S.pressure = e.target.checked; startTimer(); });
DESKS.forEach(d => $('desk-' + d).addEventListener('click', () => switchDesk(d)));
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || !S || S.phase === 'end') return;
  const tag = (e.target && e.target.tagName) || '';
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
  if (/^[1-4]$/.test(e.key)) { const b = $('opt-' + (+e.key - 1)); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  else if (e.key === 'Enter' && S.phase === 'reveal' && !/^(BUTTON|SUMMARY|A)$/.test(tag)) next();
});
root.__ts = { GEN, OKV, TRAPS, MODS, FORMULAS, modOf, state: () => S };   // read by the build's checks
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ S }));
const boot = d => { if (d && d.S && Array.isArray(d.S.deck) && d.S.deck.length && d.S.desk) S = d.S; else newGame(null, 'all'); render(); startTimer(); };
if (hot && hot.ready) hot.ready(boot); else boot((hot && hot.data) || {});
})();
