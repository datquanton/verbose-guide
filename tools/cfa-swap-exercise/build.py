"""Builds /huong-dan/bai-tap-mismatched-swap/ (Vietnamese) and its en/ page: an original exercise on
rolling a currency hedge with a mismatched FX swap, with a timeline drawn in both languages.
Then puts the page's card on /cfa/ and in the CFA section of both homepages. Safe to re-run.
usage (from the repository root): python3 tools/cfa-swap-exercise/build.py     (no packages needed)
"""
import html, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SLUG = 'bai-tap-mismatched-swap'
OUT = os.path.join(ROOT, 'huong-dan', SLUG)
e = html.escape

# ---------- the exercise (illustrative numbers; change them here only) ----------
OLD, GROWTH = 80_000_000, 0.04
BID, OFFER, P_BID, P_OFFER, P6_BID, P6_OFFER, SCALE = 26.40, 26.46, 18, 24, 30, 38, 100
NEW = round(OLD * (1 + GROWTH))                       # 83,200,000
FWD = round(OFFER + P_OFFER / SCALE, 2)               # 26.70
FWD_WRONG = round(BID + P_BID / SCALE, 2)             # 26.58
PAID, RECEIVED = round(OLD / BID), round(NEW / FWD)   # SGD today, SGD in three months
assert (NEW, FWD, PAID, RECEIVED) == (83_200_000, 26.70, 3_030_303, 3_116_105)


def num(x, lang, d=0):
    s = f'{x:,.{d}f}'
    return s if lang == 'en' else s.replace(',', ' ').replace('.', ',').replace(' ', '.')


def mil(x, lang):
    v = x / 1e6
    s = f'{v:g}'
    return f'THB {s}m' if lang == 'en' else f'{s.replace(".", ",")} triệu THB'


# ---------- timeline (one SVG per language) ----------
S = {
    'en': dict(ex='EXHIBIT · THB per 1 SGD', bid='Bid: you SELL SGD', offer='Offer: you BUY SGD', spot='Spot', p3='3-month points', p6='6-month points',
               rule='Giving SGD → lower number. Getting SGD → higher number.', unused='not used: the swap is three months',
               t=['Earlier', 'TODAY', 'In 3 months'], a=[f'assets {mil(OLD, "en")}', f'assets {mil(NEW, "en")} (up 4%)', 'assets still in THB'],
               old=['Old forward', f'promised: deliver {mil(OLD, "en")} today'],
               s=['Spot leg, done today', f'Buy {mil(OLD, "en")} = give SGD → bid side', f'Rate: {BID:.2f}, read straight from the exhibit', f'SGD paid = {num(OLD, "en")} ÷ {BID:.2f} = {num(PAID, "en")}'],
               f=['Forward leg, agreed today', f'Sell {mil(NEW, "en")} = get SGD → offer side', f'Rate = {OFFER:.2f} + {P_OFFER} ÷ {SCALE} = {FWD:.2f}', 'spot offer + offer points ÷ 100', 'A promise made today, settled in three months.'],
               ans='THE ANSWER', r=['Settles in 3 months', f'Deliver {mil(NEW, "en")}, get SGD', f'{num(NEW, "en")} ÷ {FWD:.2f}', f'= SGD {num(RECEIVED, "en")}']),
    'vi': dict(ex='BẢNG GIÁ · THB cho 1 SGD', bid='Giá mua: bạn BÁN SGD', offer='Giá bán: bạn MUA SGD', spot='Giao ngay', p3='Điểm kỳ hạn 3 tháng', p6='Điểm kỳ hạn 6 tháng',
               rule='Đưa SGD → số thấp hơn. Nhận SGD → số cao hơn.', unused='không dùng: hoán đổi kỳ hạn ba tháng',
               t=['Trước đó', 'HÔM NAY', 'Sau 3 tháng'], a=[f'tài sản {mil(OLD, "vi")}', f'tài sản {mil(NEW, "vi")} (tăng 4%)', 'tài sản vẫn bằng THB'],
               old=['Hợp đồng kỳ hạn cũ', f'phải giao {mil(OLD, "vi")} hôm nay'],
               s=['Vế giao ngay, làm hôm nay', f'Mua {mil(OLD, "vi")} = đưa SGD → giá mua (bid)', f'Tỷ giá: {num(BID, "vi", 2)}, lấy thẳng từ bảng', f'SGD trả = {num(OLD, "vi")} ÷ {num(BID, "vi", 2)} = {num(PAID, "vi")}'],
               f=['Vế kỳ hạn, chốt hôm nay', f'Bán {mil(NEW, "vi")} = nhận SGD → giá bán (offer)', f'Tỷ giá = {num(OFFER, "vi", 2)} + {P_OFFER} ÷ {SCALE} = {num(FWD, "vi", 2)}', 'giá bán giao ngay + điểm kỳ hạn bên bán ÷ 100', 'Cam kết hôm nay, thanh toán sau ba tháng.'],
               ans='ĐÁP ÁN', r=['Thanh toán sau 3 tháng', f'Giao {mil(NEW, "vi")}, nhận SGD', f'{num(NEW, "vi")} ÷ {num(FWD, "vi", 2)}', f'= {num(RECEIVED, "vi")} SGD']),
}


def timeline(lang):
    L = S[lang]
    W, H = 900, 440
    INK, MUTED, LINE, GRID = '#191919', '#52514e', '#6f6e69', '#d6d5cf'
    AQ, AQ_T, OR, OR_T = '#00a383', '#dff5ef', '#f47230', '#fdebe1'
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="DejaVu Sans, Arial, sans-serif">',
         '<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6f6e69"/></marker></defs>',
         f'<rect width="{W}" height="{H}" fill="#ffffff"/>']

    def T(x, y, s, size=11.5, w='normal', fill=INK, anchor='start'):
        o.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}">{e(s)}</text>')

    def R(x, y, w, h, fill, stroke, rx=9, sw=1.3):
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')

    def arrow(x1, y1, x2, y2):
        o.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{LINE}" stroke-width="1.5" marker-end="url(#a)"/>')

    def tag(x, y, n, col):
        o.append(f'<circle cx="{x}" cy="{y}" r="9" fill="{col}"/>'); T(x, y + 4, str(n), 11, 'bold', '#ffffff', 'middle')

    f2 = (lambda v: f'{v:.2f}') if lang == 'en' else (lambda v: f'{v:.2f}'.replace('.', ','))
    ex, ey, cw = 20, 6, [160, 160, 160]
    T(ex, ey + 12, L['ex'], 10, 'bold', MUTED)
    rows = [('', L['bid'], L['offer']), (L['spot'], f2(BID), f2(OFFER)), (L['p3'], str(P_BID), str(P_OFFER)), (L['p6'], str(P6_BID), str(P6_OFFER))]
    y = ey + 20
    for i, r in enumerate(rows):
        x = ex
        for j, c in enumerate(r):
            fill, st = '#ffffff', GRID
            if (i, j) == (1, 1): fill, st = AQ_T, AQ
            if (i, j) in ((1, 2), (2, 2)): fill, st = OR_T, OR
            R(x, y, cw[j], 24, fill, st, 0, 1)
            grey = i == 3 or (i == 2 and j == 1)
            T(x + (8 if j == 0 else cw[j] / 2), y + 16, c, 11 if i else 10.5, 'bold' if (i == 0 or fill != '#ffffff') else 'normal',
              MUTED if (i == 0 or grey) else INK, 'start' if j == 0 else 'middle')
            x += cw[j]
        y += 24
    tag(ex + cw[0] + cw[1] - 14, ey + 56, 1, AQ); tag(ex + sum(cw) - 14, ey + 56, 2, OR); tag(ex + sum(cw) - 14, ey + 80, 2, OR)
    T(ex + sum(cw) + 14, ey + 60, L['rule'], 10.5, 'normal', MUTED)
    T(ex + sum(cw) + 14, ey + 108, L['unused'], 10.5, 'normal', MUTED)

    X, TY = [140, 460, 770], 192
    o.append(f'<line x1="40" y1="{TY}" x2="{W - 30}" y2="{TY}" stroke="{INK}" stroke-width="2" marker-end="url(#a)"/>')
    for i, x in enumerate(X):
        o.append(f'<circle cx="{x}" cy="{TY}" r="{7 if i == 1 else 5}" fill="{INK if i == 1 else "#ffffff"}" stroke="{INK}" stroke-width="2"/>')
        T(x, TY - 30, L['t'][i], 12.5, 'bold', INK, 'middle'); T(x, TY - 14, L['a'][i], 10.5, 'normal', MUTED, 'middle')
    for x, y1 in ((X[0], 228), (X[1], 220), (X[2], 336)):
        o.append(f'<line x1="{x}" y1="{TY + 8}" x2="{x}" y2="{y1}" stroke="#c3c2b7" stroke-dasharray="3 3"/>')

    R(X[0] - 115, 230, 230, 62, '#f4f4f2', '#a3a29b')
    T(X[0], 254, L['old'][0], 11.5, 'bold', INK, 'middle'); T(X[0], 271, L['old'][1], 10.5, 'normal', MUTED, 'middle')
    arrow(X[0] + 115, 261, X[1] - 172, 261)
    bx, bw = X[1] - 170, 340
    R(bx, 222, bw, 88, AQ_T, AQ); tag(bx + 18, 240, 1, AQ)
    T(bx + 34, 244, L['s'][0], 12, 'bold'); T(bx + 14, 263, L['s'][1], 11); T(bx + 14, 280, L['s'][2], 11); T(bx + 14, 297, L['s'][3], 11, 'normal', MUTED)
    R(bx, 324, bw, 104, OR_T, OR, 9, 2); tag(bx + 18, 342, 2, OR)
    T(bx + 34, 346, L['f'][0], 12, 'bold')
    R(bx + bw - 100, 332, 88, 20, OR, OR, 10); T(bx + bw - 56, 346, L['ans'], 9.5, 'bold', '#ffffff', 'middle')
    T(bx + 14, 365, L['f'][1], 11); T(bx + 14, 386, L['f'][2], 12.5, 'bold'); T(bx + 14, 405, L['f'][3], 10.5, 'normal', MUTED); T(bx + 14, 420, L['f'][4], 10.5, 'normal', MUTED)
    R(X[2] - 110, 338, 220, 86, OR_T, OR); tag(X[2] - 92, 356, 2, OR)
    T(X[2] - 76, 360, L['r'][0], 12, 'bold'); T(X[2] - 96, 380, L['r'][1], 11); T(X[2] - 96, 397, L['r'][2], 11, 'normal', MUTED); T(X[2] - 96, 413, L['r'][3], 11, 'normal', MUTED)
    arrow(bx + bw, 376, X[2] - 112, 376)
    o.append('</svg>')
    return '\n'.join(o) + '\n', W, H


# ---------- page text ----------
def n(x, lang, d=0): return num(x, lang, d)

P = {
    'en': dict(
        site='Vietnam Equity Research', kicker='CFA study · Currency', date='8 Dec 2026',
        title='Mismatched swap exercise: rolling a currency hedge',
        dek='A forward hedge comes due while the assets it protects have grown. One FX swap closes the old hedge and opens a larger one. The only calculation is the forward rate, and it turns on choosing the right side of the quote.',
        card='A forward hedge comes due while the assets it protects have grown. One FX swap closes the old hedge and opens a larger one; a timeline shows where each number from the exhibit is used.',
        byline='Updated 8 Dec 2026 · illustrative numbers, not market prices · source: standard FX swap mechanics',
        pointsH='Key points',
        points=['<b>A roll is two legs in one trade:</b> buy the foreign currency spot to settle the old forward, and sell it forward again so the hedge continues.',
                '<b>Mismatched means the legs differ in size:</b> the forward leg is sized to what the assets are worth today, not to the old hedge.',
                '<b>The side of the quote decides the rate:</b> ask what you do to the base currency. Giving the base uses the bid. Getting the base uses the offer, for spot and for points alike.'],
        h1='1 · The question',
        q=[f'A fund based in Singapore holds Thai equities. To hedge the baht it sold THB {n(OLD, "en")} forward against the Singapore dollar, and that forward is due today.',
           'Since the hedge was set, the Thai assets have risen 4% in baht terms. The manager has no view on the direction of the baht and wants to stay fully hedged for another three months. Forward points are scaled by 100.'],
        exH=['THB/SGD', 'Bid', 'Offer'], exR=['Spot', 'Three-month forward points', 'Six-month forward points'],
        ask=['<b>A.</b> <b>Construct</b> the three-month swap that rolls the hedge.', '<b>B.</b> <b>Calculate</b> the all-in forward rate for the forward leg of the swap.'],
        h2='2 · The timeline', figcap='Follow the numbered tags: 1 is the spot leg, 2 is the forward leg, and the same tags mark the cells of the exhibit that each leg uses.',
        h3='3 · Solution, step by step',
        steps=[('Size the new hedge', f'The assets are now worth {n(OLD, "en")} × 1.04 = <b>THB {n(NEW, "en")}</b>. That is the amount to hedge for the next three months.'),
               ('Construct the swap', f'<b>Spot leg:</b> buy THB {n(OLD, "en")} against SGD today. These are the baht the old forward obliges the fund to deliver, so this leg closes the old hedge. <b>Forward leg:</b> sell THB {n(NEW, "en")} against SGD three months forward. This is the new hedge. The legs differ in size, so the swap is mismatched.'),
               ('Pick the side of the quote', 'THB/SGD means baht per 1 Singapore dollar, so the Singapore dollar is the base currency. On the forward leg the fund sells baht, which is the same as buying Singapore dollars. You buy the base at the dealer\'s offer.'),
               ('Calculate the rate', f'All-in forward rate = spot offer + offer points ÷ 100 = {OFFER:.2f} + {P_OFFER} ÷ 100 = <b>{FWD:.2f} THB/SGD</b>.')],
        checkH='A check in cash (not needed for the marks)',
        checkT=['Leg', 'When', 'Calculation', 'SGD'],
        check=[('Spot', 'Today', f'{n(OLD, "en")} ÷ {BID:.2f}', f'{n(PAID, "en")} paid'), ('Forward', 'In three months', f'{n(NEW, "en")} ÷ {FWD:.2f}', f'{n(RECEIVED, "en")} received')],
        checkP='The spot leg has no rate to work out: the fund gives Singapore dollars, so it deals at the bid printed in the exhibit. A forward rate is not printed, which is why it has to be built from spot plus points.',
        h4='4 · Where marks are lost',
        errT=['Tempting answer', 'Why it is wrong'],
        err=[('"The fund is short baht, so it should simply buy baht."', 'Buying baht is only the spot leg. On its own it settles the old forward and leaves the assets unhedged.'),
             (f'Rolling THB {n(OLD, "en")} again', f'The assets are now THB {n(NEW, "en")}, so THB {n(NEW - OLD, "en")} would be left exposed.'),
             (f'{BID:.2f} + {P_BID} ÷ 100 = {FWD_WRONG:.2f}', 'That is the bid side, the rate for selling Singapore dollars forward. The fund is buying them.'),
             (f'{OFFER:.2f} + {P_BID} ÷ 100', 'Bid points with an offer spot. The two sides are never mixed.'),
             (f'{OFFER:.2f} + {P6_OFFER} ÷ 100', 'Six-month points. The swap is for three months.'),
             (f'{OFFER:.2f} + {P_OFFER} = {OFFER + P_OFFER:.2f}', 'The points were not scaled. Here they are divided by 100.')],
        methodH='Method and sources',
        method=['The exercise was written for this page and its numbers were chosen for illustration.',
                'The mechanics follow the standard treatment of rolling a forward hedge with an FX swap in the currency management chapter of the CFA Level III curriculum.',
                'Related pages: <a href="../../quan-tri-tien-te/en/">currency management, step by step</a> and <a href="../../cong-thuc-cfa-cap-3/en/">Level III formulas by book and chapter</a>.'],
        disclaimer='Personal study notes that may contain errors; check them against the official curriculum before relying on them. Not investment advice. CFA Institute does not endorse, promote or warrant the accuracy or quality of the content on this page. CFA® and Chartered Financial Analyst® are registered trademarks owned by CFA Institute.',
        foot="Personal research, not investment advice. Views are the author's own and may change without notice.",
        nav=['Macro', 'Sectors', 'Earnings', 'CFA'], other='Tiếng Việt', theme='Switch light/dark theme', step='Step', full='Open the timeline full size'),
    'vi': dict(
        site='Nghiên cứu cổ phiếu Việt Nam', kicker='Học CFA · Tiền tệ', date='08/12/2026',
        title='Bài tập mismatched swap: gia hạn phòng hộ tiền tệ',
        dek='Hợp đồng kỳ hạn phòng hộ đến hạn trong khi tài sản được phòng hộ đã tăng giá trị. Một giao dịch hoán đổi ngoại hối đóng lớp phòng hộ cũ và mở lớp mới lớn hơn. Phép tính duy nhất là tỷ giá kỳ hạn, và mấu chốt là chọn đúng phía của bảng giá.',
        card='Hợp đồng kỳ hạn phòng hộ đến hạn trong khi tài sản đã tăng giá trị. Một giao dịch hoán đổi ngoại hối đóng lớp phòng hộ cũ và mở lớp mới lớn hơn; sơ đồ thời gian chỉ rõ từng con số trong bảng giá được dùng ở đâu.',
        byline='Cập nhật 08/12/2026 · số liệu minh họa, không phải giá thị trường · nguồn: cơ chế chuẩn của hoán đổi ngoại hối',
        pointsH='Điểm chính',
        points=['<b>Gia hạn là hai vế trong một giao dịch:</b> mua ngoại tệ giao ngay để thanh toán hợp đồng kỳ hạn cũ, rồi bán kỳ hạn lần nữa để lớp phòng hộ tiếp tục.',
                '<b>Mismatched nghĩa là hai vế khác khối lượng:</b> vế kỳ hạn tính theo giá trị tài sản hôm nay, không theo lớp phòng hộ cũ.',
                '<b>Phía của bảng giá quyết định tỷ giá:</b> hãy hỏi bạn làm gì với đồng tiền cơ sở. Đưa đồng cơ sở thì dùng giá mua (bid). Nhận đồng cơ sở thì dùng giá bán (offer), cho cả giá giao ngay lẫn điểm kỳ hạn.'],
        h1='1 · Đề bài',
        q=[f'Một quỹ đặt tại Singapore nắm cổ phiếu Thái Lan. Để phòng hộ đồng baht, quỹ đã bán kỳ hạn {n(OLD, "vi")} THB lấy đô la Singapore, và hợp đồng kỳ hạn đó đến hạn hôm nay.',
           'Từ khi đặt phòng hộ, tài sản Thái Lan đã tăng 4% tính theo baht. Nhà quản lý không có quan điểm về hướng đi của đồng baht và muốn tiếp tục phòng hộ toàn bộ thêm ba tháng. Điểm kỳ hạn được chia cho 100.'],
        exH=['THB/SGD', 'Giá mua (bid)', 'Giá bán (offer)'], exR=['Giao ngay', 'Điểm kỳ hạn ba tháng', 'Điểm kỳ hạn sáu tháng'],
        ask=['<b>A.</b> <b>Dựng</b> (construct) giao dịch hoán đổi ba tháng để gia hạn phòng hộ.', '<b>B.</b> <b>Tính</b> (calculate) tỷ giá kỳ hạn all-in của vế kỳ hạn.'],
        h2='2 · Sơ đồ thời gian', figcap='Đi theo các nhãn số: 1 là vế giao ngay, 2 là vế kỳ hạn, và chính các nhãn đó đánh dấu những ô trong bảng giá mà mỗi vế sử dụng.',
        h3='3 · Lời giải từng bước',
        steps=[('Xác định quy mô phòng hộ mới', f'Tài sản hiện có giá trị {n(OLD, "vi")} × 1,04 = <b>{n(NEW, "vi")} THB</b>. Đây là số cần phòng hộ cho ba tháng tới.'),
               ('Dựng giao dịch hoán đổi', f'<b>Vế giao ngay:</b> mua {n(OLD, "vi")} THB bằng SGD ngay hôm nay. Đây là số baht mà hợp đồng kỳ hạn cũ buộc quỹ phải giao, nên vế này đóng lớp phòng hộ cũ. <b>Vế kỳ hạn:</b> bán {n(NEW, "vi")} THB lấy SGD, kỳ hạn ba tháng. Đây là lớp phòng hộ mới. Hai vế khác khối lượng nên gọi là mismatched swap.'),
               ('Chọn phía của bảng giá', 'THB/SGD nghĩa là số baht cho 1 đô la Singapore, nên đô la Singapore là đồng tiền cơ sở. Ở vế kỳ hạn quỹ bán baht, tức là mua đô la Singapore. Mua đồng cơ sở thì giao dịch ở giá bán (offer) của nhà tạo lập.'),
               ('Tính tỷ giá', f'Tỷ giá kỳ hạn all-in = giá bán giao ngay + điểm kỳ hạn bên bán ÷ 100 = {n(OFFER, "vi", 2)} + {P_OFFER} ÷ 100 = <b>{n(FWD, "vi", 2)} THB/SGD</b>.')],
        checkH='Kiểm tra bằng dòng tiền (không cần để lấy điểm)',
        checkT=['Vế', 'Thời điểm', 'Phép tính', 'SGD'],
        check=[('Giao ngay', 'Hôm nay', f'{n(OLD, "vi")} ÷ {n(BID, "vi", 2)}', f'trả {n(PAID, "vi")}'), ('Kỳ hạn', 'Sau ba tháng', f'{n(NEW, "vi")} ÷ {n(FWD, "vi", 2)}', f'nhận {n(RECEIVED, "vi")}')],
        checkP='Vế giao ngay không có tỷ giá nào phải tính: quỹ đưa đô la Singapore nên giao dịch ở giá mua (bid) đã in sẵn trong bảng. Tỷ giá kỳ hạn thì không in sẵn, nên phải dựng từ giá giao ngay cộng điểm kỳ hạn.',
        h4='4 · Những chỗ dễ mất điểm',
        errT=['Câu trả lời dễ chọn nhầm', 'Vì sao sai'],
        err=[('«Quỹ đang bán khống baht, vậy chỉ cần mua lại baht.»', 'Mua baht mới chỉ là vế giao ngay. Nếu dừng ở đó, hợp đồng cũ được thanh toán nhưng tài sản không còn được phòng hộ.'),
             (f'Gia hạn lại {n(OLD, "vi")} THB', f'Tài sản nay là {n(NEW, "vi")} THB, nên {n(NEW - OLD, "vi")} THB sẽ không được phòng hộ.'),
             (f'{n(BID, "vi", 2)} + {P_BID} ÷ 100 = {n(FWD_WRONG, "vi", 2)}', 'Đó là phía giá mua (bid), tức tỷ giá khi bán kỳ hạn đô la Singapore. Quỹ đang mua.'),
             (f'{n(OFFER, "vi", 2)} + {P_BID} ÷ 100', 'Điểm bên mua ghép với giá giao ngay bên bán. Không bao giờ trộn hai phía.'),
             (f'{n(OFFER, "vi", 2)} + {P6_OFFER} ÷ 100', 'Điểm kỳ hạn sáu tháng. Giao dịch hoán đổi chỉ ba tháng.'),
             (f'{n(OFFER, "vi", 2)} + {P_OFFER} = {n(OFFER + P_OFFER, "vi", 2)}', 'Chưa chia điểm kỳ hạn. Ở đây điểm được chia cho 100.')],
        methodH='Phương pháp và nguồn',
        method=['Bài tập được viết riêng cho trang này, số liệu do tác giả đặt ra để minh họa.',
                'Cơ chế theo cách trình bày chuẩn về gia hạn hợp đồng kỳ hạn phòng hộ bằng hoán đổi ngoại hối trong chương quản trị tiền tệ của chương trình CFA cấp III.',
                'Trang liên quan: <a href="../quan-tri-tien-te/">quản trị rủi ro tiền tệ, cơ chế từng bước</a> và <a href="../cong-thuc-cfa-cap-3/">công thức CFA cấp III theo sách và chương</a>.'],
        disclaimer='Ghi chép ôn thi cá nhân, có thể còn sai sót; hãy đối chiếu với giáo trình chính thức trước khi dùng. Không phải khuyến nghị đầu tư. CFA Institute không xác nhận, quảng bá hay bảo đảm tính chính xác hoặc chất lượng của nội dung trên trang này. CFA® và Chartered Financial Analyst® là các nhãn hiệu thuộc sở hữu của CFA Institute.',
        foot='Nghiên cứu cá nhân, không phải khuyến nghị đầu tư. Quan điểm là của riêng tác giả và có thể thay đổi mà không cần báo trước.',
        nav=['Vĩ mô', 'Ngành', 'Kết quả kinh doanh', 'CFA'], other='English', theme='Đổi giao diện sáng/tối', step='Bước', full='Mở sơ đồ cỡ lớn'),
}

CSS = """
.q{border:1px solid var(--border);border-radius:12px;background:var(--surface-1);padding:6px 20px 12px;margin:14px 0}
.q p{max-width:none}
.ask{margin:8px 0 0;padding-left:0;list-style:none}.ask li{margin:6px 0;max-width:none}
figure.tl{margin:18px 0 8px;border:1px solid var(--border);border-radius:12px;overflow:hidden;background:#fff}
figure.tl .scroll{overflow-x:auto}
figure.tl img{display:block;width:100%;min-width:760px;border:0;border-radius:0;margin:0;padding:14px 14px 10px;background:#fff}
figure.tl figcaption{padding:10px 18px 12px;font-size:14px;line-height:1.55;color:var(--text-secondary);background:var(--surface-1);border-top:1px solid var(--border)}
ol.steps{list-style:none;padding:0;margin:14px 0;counter-reset:s}
ol.steps li{counter-increment:s;border-left:3px solid var(--series-1);background:var(--surface-1);border-radius:0 10px 10px 0;padding:10px 16px;margin:10px 0;max-width:none;border-top:1px solid var(--border);border-right:1px solid var(--border);border-bottom:1px solid var(--border)}
ol.steps li b.h{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted);margin-bottom:3px}
.tablewrap td.c{font-variant-numeric:tabular-nums;white-space:nowrap}
"""
ICON = '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" style="vertical-align:-2px"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg>'


def page(lang, w, h):
    L, vi = P[lang], lang == 'vi'
    root = '../../' if vi else '../../../'
    up = '' if vi else '../'
    home = root if vi else root + 'en/'
    hrefs = [root + 'vi-mo/', root + 'nganh/', root + 'ket-qua-kinh-doanh/', root + 'cfa/'] if vi else [home + '#vi-mo', home + '#nganh', home + '#ket-qua-kinh-doanh', home + '#cfa']
    cur = ' aria-current="page"'
    nav = ''.join(f'<a href="{hrefs[i]}"{cur if i == 3 else ""}>{t}</a>' for i, t in enumerate(L['nav']))
    f2 = lambda v: num(v, lang, 2)
    ex = (f'<div class="tablewrap"><table><thead><tr><th>{L["exH"][0]}</th><th class="num">{L["exH"][1]}</th><th class="num">{L["exH"][2]}</th></tr></thead><tbody>'
          f'<tr><td>{L["exR"][0]}</td><td class="num">{f2(BID)}</td><td class="num">{f2(OFFER)}</td></tr>'
          f'<tr><td>{L["exR"][1]}</td><td class="num">{P_BID}</td><td class="num">{P_OFFER}</td></tr>'
          f'<tr><td>{L["exR"][2]}</td><td class="num">{P6_BID}</td><td class="num">{P6_OFFER}</td></tr></tbody></table></div>')
    steps = ''.join(f'<li><b class="h">{L["step"]} {i + 1} · {t}</b>{b}</li>' for i, (t, b) in enumerate(L['steps']))
    check = ('<div class="tablewrap"><table><thead><tr>' + ''.join(f'<th>{x}</th>' for x in L['checkT']) + '</tr></thead><tbody>'
             + ''.join('<tr>' + ''.join(f'<td class="c">{c}</td>' for c in r) + '</tr>' for r in L['check']) + '</tbody></table></div>')
    err = ('<div class="tablewrap"><table><thead><tr>' + ''.join(f'<th>{x}</th>' for x in L['errT']) + '</tr></thead><tbody>'
           + ''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a, b in L['err']) + '</tbody></table></div>')
    img = f'{up}so-do/{lang}-timeline.svg'
    return f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(L["title"])} · {L["site"]}</title><meta name="description" content="{e(L["dek"])}">
<link rel="stylesheet" href="{root}assets/site.css"><script>try{{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t)}}catch(e){{}}</script><script src="{root}assets/site.js" defer></script><style>{CSS}</style></head>
<body><header class="topbar"><div class="inner"><a class="brand" href="{home}">{L["site"]}</a><nav>{nav}</nav><span class="right"><a href="{"en/" if vi else "../"}" hreflang="{"en" if vi else "vi"}">{L["other"]}</a><button class="theme" type="button" aria-label="{L["theme"]}" title="{L["theme"]}">{ICON}</button></span></div></header>
<main class="wrap">
<p class="kicker">{L["kicker"]}</p><h1>{e(L["title"])}</h1><p class="dek">{e(L["dek"])}</p>
<p class="byline">{L["byline"]}</p>
<div class="points"><h2>{L["pointsH"]}</h2><ul>{"".join(f"<li>{x}</li>" for x in L["points"])}</ul></div>
<h2>{L["h1"]}</h2>
<div class="q">{"".join(f"<p>{x}</p>" for x in L["q"])}
{ex}
<ul class="ask">{"".join(f"<li>{x}</li>" for x in L["ask"])}</ul></div>
<h2>{L["h2"]}</h2>
<figure class="tl"><div class="scroll"><a href="{img}"><img src="{img}" width="{w}" height="{h}" alt="{e(L["h2"])}"></a></div><figcaption>{L["figcap"]} <a href="{img}">{L["full"]}</a></figcaption></figure>
<h2>{L["h3"]}</h2>
<ol class="steps">{steps}</ol>
<h3>{L["checkH"]}</h3>
{check}
<p>{L["checkP"]}</p>
<h2>{L["h4"]}</h2>
{err}
<h2>{L["methodH"]}</h2>
<ul class="srcs">{"".join(f"<li>{x}</li>" for x in L["method"])}</ul>
<p class="disclaimer">{L["disclaimer"]}</p>
</main>
<footer class="foot"><div class="inner"><p><a href="{home}">{L["site"]}</a> · {L["foot"]}</p></div></footer>
</body></html>
'''


os.makedirs(os.path.join(OUT, 'en'), exist_ok=True); os.makedirs(os.path.join(OUT, 'so-do'), exist_ok=True)
for lang in ('vi', 'en'):
    svg, w, h = timeline(lang)
    open(os.path.join(OUT, 'so-do', f'{lang}-timeline.svg'), 'w', encoding='utf-8').write(svg)
    open(os.path.join(OUT, 'index.html' if lang == 'vi' else os.path.join('en', 'index.html')), 'w', encoding='utf-8').write(page(lang, w, h))


# ---------- cards on /cfa/ and both homepages ----------
def put_card(file, lang, href, anchor):
    p = os.path.join(ROOT, file); s = open(p, encoding='utf-8').read(); L = P[lang]
    card = f'<a class="card" href="{href}"><p class="label">{L["kicker"]}</p><h3>{e(L["title"])}</h3><p class="sum">{e(L["card"])}</p><p class="meta">{L["date"]}</p></a>'
    s = re.sub(r'<a class="card" href="' + re.escape(href) + r'">.*?</a>\n?', '', s)
    i = s.find(anchor); j = s.find('<div class="cards">', i)
    if i < 0 or j < 0 or j - i > 600: raise SystemExit(f'{file}: the CFA card list was not found; add the card by hand')
    k = j + len('<div class="cards">')
    s = s[:k] + '\n' + card + '\n' + s[k:].lstrip('\n')
    open(p, 'w', encoding='utf-8').write(s)

put_card('index.html', 'vi', f'huong-dan/{SLUG}/', 'id="cfa"')
put_card('en/index.html', 'en', f'../huong-dan/{SLUG}/en/', 'id="cfa"')
put_card('cfa/index.html', 'vi', f'../huong-dan/{SLUG}/', '<h1>CFA</h1>')
p = os.path.join(ROOT, 'cfa/index.html'); s = open(p, encoding='utf-8').read()
count = s.count('<a class="card"')
s = re.sub(r'<p>\d+ bài · cập nhật [^<]*</p>', f'<p>{count} bài · cập nhật {P["vi"]["date"]}</p>', s)
open(p, 'w', encoding='utf-8').write(s)
print(f'built {SLUG}: forward rate {FWD:.2f}, hedge THB {NEW:,}')
