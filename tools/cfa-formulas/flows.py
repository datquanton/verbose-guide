"""Draws the flow charts that show how the formulas feed one another.
usage: python3 flows.py OUT_DIR      (writes flow-<id>.svg, prints each chart's size)

A chart is a 3-column grid. Nodes sit in cells; an edge joins two nodes (or groups) and is
routed straight across, straight down, or as a short diagonal between neighbouring columns.
Kinds of node: 'f' a formula, 'in' something given, 'out' the answer the chain leads to.
"""
import sys, html

W, CW, GX, NH, GY, Y0 = 820, 220, 80, 62, 46, 26
INK, MUTED, LINE = '#111827', '#475569', '#475569'
COL = {'aa': '#0f766e', 'fi': '#1d4ed8', 'eq': '#6d28d9', 'dv': '#c2410c', 'pe': '#be185d', 'in': '#a16207'}


def tint(hexc, k=0.9):
    r, g, b = (int(hexc[i:i + 2], 16) for i in (1, 3, 5))
    return '#%02x%02x%02x' % tuple(round(v + (255 - v) * k) for v in (r, g, b))


class Chart:
    def __init__(self, cid, topic, title):
        self.id, self.c, self.title = cid, COL[topic], title
        self.nodes, self.groups, self.edges = {}, {}, []

    def node(self, key, col, row, title, body, kind='f', span=1):
        w = CW * span + GX * (span - 1)
        assert len(title) * 7.3 <= w - 12, (self.id, title, len(title))
        for b in body:
            assert len(b) * 6.15 <= w - 10, (self.id, b, len(b))
        assert len(body) <= 2
        self.nodes[key] = dict(col=col, row=row, title=title, body=body, kind=kind, span=span)
        return self

    def group(self, key, col0, col1, row0, row1, caption):
        self.groups[key] = dict(col0=col0, col1=col1, row0=row0, row1=row1, caption=caption)
        return self

    def edge(self, a, b, label=''):
        self.edges.append((a, b, label))
        return self

    # geometry
    def box(self, key):
        if key in self.nodes:
            n = self.nodes[key]
            x = n['col'] * (CW + GX); y = Y0 + n['row'] * (NH + GY)
            return x, y, x + CW * n['span'] + GX * (n['span'] - 1), y + NH
        g = self.groups[key]; p = 9
        return (g['col0'] * (CW + GX) - p, Y0 + g['row0'] * (NH + GY) - p,
                g['col1'] * (CW + GX) + CW + p, Y0 + g['row1'] * (NH + GY) + NH + p)

    def route(self, a, b):
        ax0, ay0, ax1, ay1 = self.box(a); bx0, by0, bx1, by1 = self.box(b)
        acx, acy, bcx, bcy = (ax0 + ax1) / 2, (ay0 + ay1) / 2, (bx0 + bx1) / 2, (by0 + by1) / 2
        ga, gb = a in self.groups, b in self.groups
        xo = min(ax1, bx1) - max(ax0, bx0); yo = min(ay1, by1) - max(ay0, by0)
        if by0 >= ay1 and xo > 0:                      # straight down
            x = (max(ax0, bx0) + min(ax1, bx1)) / 2
            return [(x, ay1), (x, by0)], 'v'
        if ay0 >= by1 and xo > 0:                      # straight up
            x = (max(ax0, bx0) + min(ax1, bx1)) / 2
            return [(x, ay0), (x, by1)], 'v'
        if yo > 0:                                     # straight across
            y = bcy if (ga and not gb) else acy
            return ([(ax1, y), (bx0, y)] if bx0 >= ax1 else [(ax0, y), (bx1, y)]), 'h'
        if bx0 >= ax1: return [(ax1, acy), (bx0, bcy)], 'd'
        if ax0 >= bx1: return [(ax0, acy), (bx1, bcy)], 'd'
        raise ValueError((self.id, a, b))

    def svg(self):
        rows = 1 + max([n['row'] for n in self.nodes.values()])
        H = Y0 + rows * NH + (rows - 1) * GY + 16
        e = html.escape
        o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="DejaVu Sans, Arial, sans-serif">',
             f'<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{LINE}"/></marker></defs>',
             f'<title>{e(self.title)}</title>',
             f'<rect width="{W}" height="{H}" fill="#ffffff"/>']
        for g in self.groups:
            x0, y0, x1, y1 = self.box(g)
            x0, x1 = max(x0, 1), min(x1, W - 1)
            o.append(f'<rect x="{x0}" y="{y0}" width="{x1 - x0}" height="{y1 - y0}" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="5 4"/>')
            o.append(f'<text x="{x0 + 8}" y="{y0 - 5}" font-size="9.5" font-weight="bold" fill="#64748b" letter-spacing="0.4">{e(self.groups[g]["caption"].upper())}</text>')
        for a, b, label in self.edges:
            pts, kind = self.route(a, b)
            (x0, y0), (x1, y1) = pts
            o.append(f'<line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" stroke="{LINE}" stroke-width="1.4" marker-end="url(#a)"/>')
            if label:
                mx, my = (x0 + x1) / 2, (y0 + y1) / 2
                if kind == 'h':
                    assert len(label) * 5.9 <= abs(x1 - x0) + 4, (self.id, label)
                    tx, ty, anc = mx, my - 6, 'middle'
                elif kind == 'v': tx, ty, anc = mx + 7, my + 3.5, 'start'
                else: tx, ty, anc = mx, my - 8, 'middle'
                o.append(f'<text x="{tx:.1f}" y="{ty:.1f}" font-size="9.5" text-anchor="{anc}" fill="{MUTED}" stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round">{e(label)}</text>')
        for k, n in self.nodes.items():
            x0, y0, x1, y1 = self.box(k)
            if n['kind'] == 'out': fill, stroke, dash, tc, bc = self.c, self.c, '', '#ffffff', '#ffffff'
            elif n['kind'] == 'in': fill, stroke, dash, tc, bc = '#ffffff', '#94a3b8', ' stroke-dasharray="4 3"', INK, MUTED
            else: fill, stroke, dash, tc, bc = tint(self.c), self.c, '', INK, '#334155'
            o.append(f'<rect x="{x0}" y="{y0}" width="{x1 - x0}" height="{NH}" rx="9" fill="{fill}" stroke="{stroke}" stroke-width="1.3"{dash}/>')
            block = 13 + 12.5 * len(n['body'])
            ty = y0 + (NH - block) / 2 + 10.5
            cxm = (x0 + x1) / 2
            o.append(f'<text x="{cxm}" y="{ty:.1f}" font-size="11.5" font-weight="bold" text-anchor="middle" fill="{tc}">{e(n["title"])}</text>')
            for i, b in enumerate(n['body']):
                o.append(f'<text x="{cxm}" y="{ty + 14 + 12.5 * i:.1f}" font-size="10" text-anchor="middle" fill="{bc}">{e(b)}</text>')
        o.append('</svg>')
        return '\n'.join(o) + '\n', H


CHARTS = []
def chart(*a):
    c = Chart(*a); CHARTS.append(c); return c


# ---- Book 1 ----
(chart('cme', 'aa', 'From the economy to the inputs of asset allocation')
 .group('g1', 0, 0, 0, 2, 'Growth, policy, currency').group('g2', 1, 1, 0, 2, 'Expected return').group('g3', 2, 2, 0, 2, 'Risk')
 .node('tg', 0, 0, 'Trend growth', ['labour inputs + productivity'])
 .node('ty', 0, 1, 'Taylor rule', ['neutral rate + inflation', '+ ½ output gap + ½ inflation gap'])
 .node('fx', 0, 2, 'Forward exchange rate', ['spot × (1 + i_P) ÷ (1 + i_B)'])
 .node('gk', 1, 0, 'Grinold-Kroner (equities)', ['D/P − ΔS + (i + g) + Δ(P/E)'])
 .node('bb', 1, 1, 'Building blocks (bonds)', ['real rate + inflation, term,', 'credit and liquidity premiums'])
 .node('st', 1, 2, 'Singer-Terhaar (any asset)', ['Rf + blend of integrated and', 'segmented risk premiums'])
 .node('ar', 2, 0, 'ARCH volatility', ['next σ² from last σ²', 'and the latest surprise'])
 .node('tv', 2, 1, 'True variance', ['reported variance', '× (1 + λ) ÷ (1 − λ)'])
 .node('fc', 2, 2, 'Factor covariance', ['N × K sensitivities', 'instead of N(N − 1)/2 pairs'])
 .node('out', 0, 3, 'Inputs to asset allocation', ['expected returns, volatilities, correlations, currency views'], 'out', 3)
 .edge('tg', 'gk', 'real growth g').edge('ty', 'bb', 'short rate')
 .edge('g1', 'out').edge('g2', 'out').edge('g3', 'out'))

(chart('aa', 'aa', 'From inputs to weights, to a risk budget, to rebalancing')
 .group('g1', 0, 0, 0, 2, 'Three ways to set weights').group('g2', 1, 1, 0, 2, 'Check the risk budget').group('g3', 2, 2, 0, 2, 'Keep the allocation')
 .node('u', 0, 0, 'Utility (asset-only)', ['E(R) − 0.005 × λ × σ²'])
 .node('s', 0, 1, 'Surplus utility', ['the same, on surplus return', '(ΔA − ΔL) ÷ A₀'])
 .node('p', 0, 2, 'Risk parity', ['w × Cov(R_i, R_P) = σ²_P ÷ n'])
 .node('m', 1, 0, 'Marginal contribution', ['MCTR = β(i,P) × σ_P'])
 .node('a', 1, 1, 'Absolute contribution', ['ACTR = weight × MCTR', 'sums to portfolio σ'])
 .node('x', 1, 2, 'Excess return ÷ MCTR', ['equal across assets', '= portfolio Sharpe ratio'])
 .node('t', 2, 0, 'After-tax return and risk', ['r × (1 − t) and σ × (1 − t)'])
 .node('r', 2, 1, 'After-tax rebalancing range', ['pre-tax range ÷ (1 − t)'])
 .node('k', 2, 2, 'Rebalancing corridor', ['wider: cost, risk tolerance', 'narrower: volatility'], 'out')
 .edge('u', 'm', 'weights').edge('m', 'a', '× weight').edge('a', 'x', 'is it optimal?')
 .edge('x', 'k', 'target set').edge('t', 'r', 'taxable account').edge('r', 'k', 'sets the band'))

# ---- Book 2 ----
(chart('fi-return', 'fi', "Building a bond's expected return, then levering it")
 .node('y', 0, 0, 'Yield income', ['annual coupon ÷ price'])
 .node('r', 0, 1, 'Rolldown return', ['(P_end − P₀) ÷ P₀', 'curve unchanged'])
 .node('d', 0, 2, 'Duration and convexity', ['from the duration chart', '(Book 6, Chapter 4)'], 'in')
 .node('ry', 1, 0, 'Rolling yield', ['yield income + rolldown'])
 .node('py', 1, 1, 'Price change from yields', ['−ModDur × Δy + ½ Conv × Δy²'])
 .node('ps', 1, 2, 'Price change from spreads', ['−SpreadDur × Δs', '+ ½ SpreadCon × Δs²'])
 .node('cl', 2, 0, 'Credit losses, currency', ['− POD × LGD', '± currency return'], 'in')
 .node('er', 2, 1, 'Expected return', ['sum of the six parts'], 'out')
 .node('lv', 2, 2, 'Leveraged return', ['r_I + (V_B ÷ V_E) × (r_I − r_B)'])
 .edge('y', 'ry').edge('r', 'ry').edge('d', 'py').edge('d', 'ps')
 .edge('ry', 'er').edge('py', 'er').edge('ps', 'er').edge('cl', 'er').edge('er', 'lv', 'add borrowing'))

(chart('institutions', 'in', 'Three institutions, three chains')
 .group('g1', 0, 2, 0, 0, 'Pension plan').group('g2', 0, 2, 1, 1, 'Endowment or foundation').group('g3', 0, 2, 2, 2, 'Bank or insurer')
 .node('pa', 0, 0, 'Assets and obligations', ['fair value of assets,', 'PV of promised benefits'], 'in')
 .node('fs', 1, 0, 'Funded status', ['assets − PV(obligations)'])
 .node('fr', 2, 0, 'Funded ratio', ['assets ÷ PV(obligations)'])
 .node('cg', 0, 1, 'Constant-growth rule', ['last spending × (1 + inflation)'])
 .node('hy', 1, 1, 'Hybrid rule', ['w × constant growth', '+ (1 − w) × market value'], 'out')
 .node('mv', 2, 1, 'Market-value rule', ['spending rate × average AUM'])
 .node('ec', 0, 2, 'Equity capital ratio', ['E ÷ A; leverage is A ÷ E'])
 .node('de', 1, 2, 'Duration of equity', ['(A/E) × D_A', '− (A/E − 1) × D_L × (Δi ÷ Δy)'])
 .node('ve', 2, 2, 'Variance of equity', ['leverage² × asset and liability', 'risk, less their covariance'])
 .edge('pa', 'fs', 'in money').edge('fs', 'fr', 'as a ratio')
 .edge('cg', 'hy', 'weight w').edge('mv', 'hy', 'weight 1 − w')
 .edge('ec', 'de', 'leverage').edge('de', 've', 'same leverage'))

# ---- Book 3 ----
(chart('performance', 'pe', 'From returns to a verdict on the manager')
 .group('g1', 0, 2, 1, 1, 'Attribution: the three effects sum to the excess return')
 .group('g2', 0, 2, 2, 2, 'Appraisal: return per unit of risk')
 .node('tw', 0, 0, 'Portfolio return', ['time-weighted: link the', 'sub-period returns'])
 .node('ex', 1, 0, 'Excess return', ['R − B, or (R − B) ÷ (1 + B)'])
 .node('rd', 2, 0, 'Return decomposition', ['market + style + active'])
 .node('al', 0, 1, 'Allocation', ['(w − W) × (B_i − B)'])
 .node('se', 1, 1, 'Selection', ['W × (R_i − B_i)'])
 .node('it', 2, 1, 'Interaction', ['(w − W) × (R_i − B_i)'])
 .node('sh', 0, 2, 'Sharpe, Treynor', ['(R_P − R_f) ÷ σ, or ÷ β'])
 .node('ir', 1, 2, 'Information ratio', ['(R_P − R_B) ÷ tracking error'])
 .node('ap', 2, 2, 'Appraisal ratio', ['alpha ÷ residual risk'])
 .node('so', 0, 3, 'Sortino, capture, drawdown', ['risk measured below a target', 'or from a peak'])
 .node('ma', 1, 3, 'Manager assessment', ['skill or luck, keep or replace'], 'out')
 .node('fe', 2, 3, 'Fee structure', ['base fee + share of', 'performance, capped or not'])
 .edge('tw', 'ex', '− benchmark').edge('ex', 'rd', 'by source').edge('ex', 'g1', 'explain it')
 .edge('g1', 'g2', 'then risk-adjust').edge('g2', 'ma').edge('so', 'ma', 'downside').edge('ma', 'fe', 'sets'))

(chart('gips', 'pe', 'From cash flows to a composite return')
 .node('cw', 0, 0, 'Cash-flow weight', ['(days in period − day of flow)', '÷ days in period'])
 .node('md', 1, 0, 'Modified Dietz', ['(V₁ − V₀ − CF)', '÷ (V₀ + Σ CF × weight)'])
 .node('tw', 2, 0, 'Time-weighted return', ['(1 + r₁)(1 + r₂)…(1 + r_n) − 1'])
 .node('mi', 0, 1, 'Modified IRR', ['money-weighted: one rate that', 'fits all the cash flows'])
 .node('cr', 1, 1, 'Composite return', ['portfolios weighted by', 'beginning value'], 'out')
 .node('di', 2, 1, 'Dispersion', ['spread of portfolio returns', 'around the composite'])
 .edge('cw', 'md', 'weights').edge('md', 'tw', 'link periods').edge('tw', 'cr', 'per portfolio')
 .edge('cr', 'di', 'how alike').edge('cw', 'mi', 'same weights'))

# ---- Book 4 ----
(chart('options', 'dv', 'Parity ties the option formulas together')
 .node('pcp', 0, 0, 'Put-call parity', ['S + p = c + PV(X)'])
 .node('pcf', 1, 0, 'Put-call-forward parity', ['PV(F) + p = c + PV(X)'])
 .node('sf', 2, 0, 'Synthetic long forward', ['c − p = PV(F − X)'])
 .node('pp', 0, 1, 'Protective put', ['S + p: loss floored at X'])
 .node('co', 1, 1, 'Collar', ['S + p − c: floor and cap'])
 .node('cc', 2, 1, 'Covered call', ['S − c: gain capped at X'])
 .node('be', 0, 2, 'Breakeven', ['price where profit = 0'], 'out')
 .node('pr', 1, 2, 'Profit at expiry', ['value at expiry − initial cost'])
 .node('mx', 2, 2, 'Max gain, max loss', ['the flat ends of the payoff'], 'out')
 .edge('pcp', 'pcf', 'S = PV(F)').edge('pcf', 'sf', 'rearrange').edge('pcp', 'pp', 'its left side')
 .edge('pp', 'co', '+ short call').edge('cc', 'co', '+ long put').edge('co', 'pr', 'any strategy')
 .edge('pr', 'be', 'set to 0').edge('pr', 'mx', 'extremes'))

(chart('hedge', 'dv', 'Sizing a hedge: the same recipe for beta, duration and currency')
 .group('g1', 0, 2, 0, 0, 'Equity market risk').group('g2', 0, 2, 1, 1, 'Interest rate risk').group('g3', 0, 2, 2, 3, 'Currency risk')
 .node('bg', 0, 0, 'Beta gap', ['target β − current β'], 'in')
 .node('ef', 1, 0, 'Equity futures needed', ['(β_T − β_S) ÷ β_f × (S ÷ F)'], 'out')
 .node('eb', 2, 0, 'Effective beta', ['%Δ portfolio ÷ %Δ index'])
 .node('dg', 0, 1, 'BPV gap', ['target BPV − portfolio BPV'], 'in')
 .node('bf', 1, 1, 'Bond futures needed', ['gap ÷ BPV of CTD × CF'], 'out')
 .node('sn', 2, 1, 'Swap notional', ['(MDUR_T − MDUR_P) ÷ MDUR_S', '× portfolio value'])
 .node('dr', 0, 2, 'Domestic-currency return', ['(1 + R_FC) × (1 + R_FX) − 1'])
 .node('dv', 1, 2, 'Domestic-currency variance', ['σ²_FC + σ²_FX + 2ρ σ_FC σ_FX'])
 .node('hr', 2, 2, 'Min-variance hedge ratio', ['ρ × σ_DC ÷ σ_FX'])
 .node('ry', 0, 3, 'Roll yield', ['gain if the currency sold', 'trades at a forward premium'])
 .node('cf', 1, 3, 'Currency futures needed', ['hedge notional ÷ contract size'], 'out')
 .node('hn', 2, 3, 'Hedge notional', ['foreign value × hedge ratio'])
 .edge('bg', 'ef', '÷ contract').edge('ef', 'eb', 'check').edge('dg', 'bf', '÷ contract').edge('bf', 'sn', 'or a swap')
 .edge('dr', 'dv', 'its risk').edge('dv', 'hr', 'minimise').edge('hr', 'hn', '× exposure')
 .edge('hn', 'cf', '÷ size').edge('cf', 'ry', 'cost or gain'))

# ---- Book 6 ----
(chart('equity', 'eq', 'From active bets to expected active return')
 .node('aw', 0, 0, 'Active weights', ['portfolio weight − benchmark', 'weight'], 'in')
 .node('as', 1, 0, 'Active share', ['½ × Σ |active weight|'])
 .node('av', 2, 0, 'Active variance', ['from factor tilts', '+ from specific risk'])
 .node('ar', 0, 1, 'Active return', ['Σ active weight × return'])
 .node('rk', 1, 1, 'Active risk', ['standard deviation of', 'active return'])
 .node('ir', 2, 1, 'Information ratio', ['active return ÷ active risk'])
 .node('sk', 0, 2, 'Skill, breadth, freedom', ['IC, BR, TC'], 'in')
 .node('fl', 1, 2, 'Fundamental law', ['IC × √BR × σ_A × TC'])
 .node('ea', 2, 2, 'Expected active return', ['what the bets should earn'], 'out')
 .edge('aw', 'as', 'how different').edge('aw', 'ar', '× returns').edge('ar', 'rk', 'variability')
 .edge('rk', 'ir', 'per unit').edge('rk', 'av', 'by source').edge('rk', 'fl', 'σ_A').edge('sk', 'fl').edge('fl', 'ea', '=')
 .edge('ir', 'ea', '× active risk'))

(chart('duration', 'fi', 'From duration to the number of contracts')
 .node('mac', 0, 0, 'Macaulay duration', ['Σ PV weight × time'])
 .node('mod', 0, 1, 'Modified duration', ['MacDur ÷ (1 + yield)'])
 .node('mon', 0, 2, 'Money duration', ['market value × ModDur'])
 .node('bpv', 0, 3, 'BPV', ['money duration × 0.0001'])
 .node('dis', 1, 0, 'Dispersion', ['Σ PV weight × (t − MacDur)²'])
 .node('con', 1, 1, 'Convexity', ['(MacDur² + MacDur + Disp)', '÷ (1 + yield)²'])
 .node('imm', 1, 2, 'Immunization', ['PV(A) ≥ PV(L), same duration,', 'convexity a little higher'])
 .node('gap', 1, 3, 'Duration gap', ['asset BPV − liability BPV'])
 .node('swp', 1, 4, 'Swap notional', ['gap ÷ (swap BPV ÷ 100)'], 'out')
 .node('pc', 2, 1, 'Price change', ['−ModDur × Δy + ½ Conv × Δy²'])
 .node('fb', 2, 2, 'Futures BPV', ['BPV of CTD ÷ conversion factor'])
 .node('fut', 2, 3, 'Futures needed', ['gap ÷ futures BPV'], 'out')
 .edge('mac', 'mod', '÷ (1 + y)').edge('mod', 'mon', '× market value').edge('mon', 'bpv', '× 0.0001')
 .edge('mac', 'dis', 'spread').edge('dis', 'con').edge('mac', 'con').edge('con', 'pc', 'curvature')
 .edge('con', 'imm', 'third condition').edge('mon', 'imm', 'match').edge('bpv', 'gap', 'A and L')
 .edge('gap', 'fut', '÷').edge('fb', 'fut').edge('gap', 'swp', 'or a swap'))

(chart('credit', 'fi', 'From default risk to credit return')
 .node('pd', 0, 0, 'Spread ≈ POD × LGD', ['what the spread must repay'])
 .node('sm', 1, 0, 'Spread measures', ['yield, G, I, asset swap, OAS'])
 .node('dts', 2, 0, 'Duration times spread', ['DTS = spread duration × spread'])
 .node('sd', 0, 1, 'Effective spread duration', ['(PV₋ − PV₊) ÷ (2 × Δs × PV₀)'])
 .node('ps', 1, 1, 'Price change from spreads', ['−SpreadDur × Δs', '+ ½ SpreadCon × Δs²'])
 .node('pd2', 2, 1, 'Price change from DTS', ['−DTS × %Δspread'])
 .node('cds', 0, 2, 'CDS upfront and gain', ['(spread − coupon) × SpreadDur', 'Δspread × SpreadDur × notional'])
 .node('xs', 1, 2, 'Excess spread return', ['s × t − SpreadDur × Δs', '− t × POD × LGD'], 'out')
 .edge('pd', 'sm', 'observed as').edge('sm', 'dts', '× duration').edge('dts', 'pd2', '× %Δspread')
 .edge('sd', 'ps', '× Δs').edge('sm', 'ps', 'spread view').edge('ps', 'xs', 'price effect').edge('sd', 'cds', '× spread gap'))

(chart('trading', 'eq', 'Where implementation shortfall comes from')
 .node('pd', 0, 0, 'Decision price P_d', ['manager decides to trade'], 'in')
 .node('pa', 1, 0, 'Arrival price P₀', ['order reaches the market'], 'in')
 .node('pn', 2, 0, 'Final price P_n', ['end of the trading horizon'], 'in')
 .node('dl', 0, 1, 'Delay cost', ['filled × (P₀ − P_d)'])
 .node('tr', 1, 1, 'Trading cost', ['Σ s × p − filled × P₀'])
 .node('op', 2, 1, 'Opportunity cost', ['unfilled × (P_n − P_d)'])
 .node('is', 1, 2, 'Implementation shortfall', ['delay + trading + opportunity', '+ fees = paper − actual return'], 'out')
 .node('av', 0, 3, 'Added value', ['arrival cost − pre-trade', 'estimate'])
 .node('ac', 1, 3, 'Arrival cost, bp', ['side × (P̄ − P₀) ÷ P₀ × 10⁴'])
 .node('ma', 2, 3, 'Market-adjusted cost', ['arrival cost − β × index cost'])
 .edge('pd', 'dl', 'price drifts').edge('pa', 'tr', 'market impact').edge('pn', 'op', 'what was missed')
 .edge('dl', 'is').edge('tr', 'is').edge('op', 'is').edge('is', 'ac', 'one trade, in bp')
 .edge('ac', 'av', 'vs estimate').edge('ac', 'ma', 'less market'))

if __name__ == '__main__':
    out = sys.argv[1]
    for c in CHARTS:
        s, h = c.svg()
        open(f'{out}/flow-{c.id}.svg', 'w', encoding='utf-8').write(s)
        print(f'flow-{c.id} {W} {h}')
