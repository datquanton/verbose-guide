"""Builds /huong-dan/tro-choi-bay-cong-thuc/ (Vietnamese) and its en/ page: Trap Spotter, a game in which
you mark worked answers to CFA Level III formula questions and name the classic mistake in each.
Copies the game script, its stylesheet and the self-hosted Kalam font next to the pages, then puts the
page's card on /cfa/ and in the CFA section of both homepages. Safe to re-run.
usage (from the repository root): python3 tools/trap-spotter/build.py [path to @fontsource/kalam files/]
The font is copied only when a path is given; the copies already in the page folder are kept otherwise.
"""
import html, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SLUG = 'tro-choi-bay-cong-thuc'
OUT = os.path.join(ROOT, 'huong-dan', SLUG)
e = html.escape

# ---------- count what the game holds, from the script itself ----------
JS = open(os.path.join(HERE, 'game.js'), encoding='utf-8').read()
TRAPS = len(re.findall(r"^\s+[A-I]\d: \{ f: '[A-I]'", JS, re.M))
FAMS = len(re.findall(r"^\s+[A-I]: \{ name: '", JS, re.M))
assert TRAPS >= 40 and FAMS == 9, (TRAPS, FAMS)

P = {
    'en': dict(
        site='Vietnam Equity Research', kicker='CFA study · Game', date='11 Dec 2026',
        title='Trap Spotter: mark Marco’s formula working',
        dek=f'Marco works through Level III calculations and usually makes one classic mistake. Find the line, name the trap, then work out the right answer. {TRAPS} traps across {FAMS} formula families in Books 1, 2, 3, 4 and 6.',
        card=f'A marking game: each item shows a worked Level III calculation with one classic mistake, or none. Name the trap before the timer runs out. {TRAPS} traps across {FAMS} formula families.',
        byline=f'Updated 11 Dec 2026 · {TRAPS} traps · numbers are generated afresh each round · items are in English, as in the exam',
        howH='How to play',
        how=['<b>Pick a desk.</b> "All books" mixes one trap from each formula family; a book desk drills only that book.',
             '<b>Read the question and Marco’s working,</b> then choose what he did wrong, or sign it off when he is right. Two items a round are correct, so do not flag everything.',
             '<b>A catch scores 100,</b> plus 20 for each item in a streak (up to 100 more). Name the right answer in the bonus for another 50. A wrong call or a timeout costs one of three red pens.',
             '<b>Keys:</b> 1 to 4 choose an option, Enter moves on. Tick "Exam pressure" for 45 seconds an item.',
             '<b>The trap book</b> below the game lists every trap with its rule and module, and ticks the ones you have caught. Progress stays in this browser only.'],
        noscript='The game needs JavaScript. The trap book with every rule is in the formula pages linked below.',
        methodH='Method and sources',
        method=['The questions, numbers and the character Marco were written for this page. Each item is generated with fresh numbers every round, so answers cannot be memorised.',
                'The formulas and the module names follow the 2027 CFA Level III curriculum, Portfolio Management pathway.',
                'Related pages: <a href="../../cong-thuc-cfa-cap-3/en/">Level III formulas by book and chapter</a>, <a href="../../bai-tap-mismatched-swap/en/">mismatched swap exercise</a> and <a href="../../quan-tri-tien-te/en/">currency management, step by step</a>.',
                'The handwriting font is Kalam (SIL Open Font License 1.1), served from this site.'],
        disclaimer='Personal study notes that may contain errors; check them against the official curriculum before relying on them. Not investment advice. CFA Institute does not endorse, promote or warrant the accuracy or quality of the content on this page. CFA® and Chartered Financial Analyst® are registered trademarks owned by CFA Institute.',
        foot="Personal research, not investment advice. Views are the author's own and may change without notice.",
        nav=['Macro', 'Sectors', 'Earnings', 'CFA'], other='Tiếng Việt', theme='Switch light/dark theme'),
    'vi': dict(
        site='Nghiên cứu cổ phiếu Việt Nam', kicker='Học CFA · Trò chơi', date='11/12/2026',
        title='Săn bẫy công thức: chấm bài của Marco',
        dek=f'Marco giải các bài tính toán cấp III và thường mắc một lỗi kinh điển. Hãy tìm dòng sai, gọi đúng tên cái bẫy, rồi tính ra đáp số đúng. {TRAPS} cái bẫy trong {FAMS} nhóm công thức thuộc sách 1, 2, 3, 4 và 6.',
        card=f'Trò chơi chấm bài: mỗi câu là một lời giải cấp III có một lỗi kinh điển, hoặc không có lỗi nào. Gọi tên cái bẫy trước khi hết giờ. {TRAPS} cái bẫy trong {FAMS} nhóm công thức.',
        byline=f'Cập nhật 11/12/2026 · {TRAPS} cái bẫy · số liệu được tạo mới mỗi lượt · đề bài bằng tiếng Anh như trong phòng thi',
        howH='Cách chơi',
        how=['<b>Chọn bàn chấm.</b> "Tất cả các sách" trộn mỗi nhóm công thức một cái bẫy; bàn theo sách chỉ luyện riêng sách đó.',
             '<b>Đọc đề và bài làm của Marco,</b> rồi chọn lỗi anh ấy mắc, hoặc ký duyệt khi anh ấy làm đúng. Mỗi lượt có hai câu đúng, nên đừng bắt lỗi mọi câu.',
             '<b>Bắt đúng được 100 điểm,</b> cộng thêm 20 cho mỗi câu trong chuỗi (tối đa thêm 100). Chọn đúng đáp số ở câu thưởng được thêm 50. Phán sai hoặc hết giờ mất một trong ba bút đỏ.',
             '<b>Phím tắt:</b> 1 đến 4 để chọn, Enter để sang câu tiếp. Bật "Áp lực phòng thi" để có 45 giây mỗi câu.',
             '<b>Sổ tay bẫy</b> bên dưới liệt kê mọi cái bẫy kèm quy tắc và học phần, đánh dấu những cái bạn đã bắt được. Tiến độ chỉ lưu trong trình duyệt này.'],
        noscript='Trò chơi cần JavaScript. Các quy tắc có trong trang công thức liên kết bên dưới.',
        methodH='Phương pháp và nguồn',
        method=['Đề bài, số liệu và nhân vật Marco được viết riêng cho trang này. Mỗi câu được tạo với số liệu mới ở từng lượt, nên không thể học thuộc đáp án.',
                'Công thức và tên học phần theo chương trình CFA cấp III năm 2027, hướng Portfolio Management.',
                'Trang liên quan: <a href="../cong-thuc-cfa-cap-3/">công thức CFA cấp III theo sách và chương</a>, <a href="../bai-tap-mismatched-swap/">bài tập mismatched swap</a> và <a href="../quan-tri-tien-te/">quản trị rủi ro tiền tệ, cơ chế từng bước</a>.',
                'Phông chữ viết tay là Kalam (giấy phép SIL Open Font License 1.1), tải từ chính trang này.'],
        disclaimer='Ghi chép ôn thi cá nhân, có thể còn sai sót; hãy đối chiếu với giáo trình chính thức trước khi dùng. Không phải khuyến nghị đầu tư. CFA Institute không xác nhận, quảng bá hay bảo đảm tính chính xác hoặc chất lượng của nội dung trên trang này. CFA® và Chartered Financial Analyst® là các nhãn hiệu thuộc sở hữu của CFA Institute.',
        foot='Nghiên cứu cá nhân, không phải khuyến nghị đầu tư. Quan điểm là của riêng tác giả và có thể thay đổi mà không cần báo trước.',
        nav=['Vĩ mô', 'Ngành', 'Kết quả kinh doanh', 'CFA'], other='English', theme='Đổi giao diện sáng/tối'),
}
ICON = '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" style="vertical-align:-2px"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg>'
CSS = '.how{margin:8px 0 0}.how li{margin:7px 0}'


def page(lang, ver):
    L, vi = P[lang], lang == 'vi'
    root = '../../' if vi else '../../../'
    up = '' if vi else '../'
    home = root if vi else root + 'en/'
    hrefs = [root + 'vi-mo/', root + 'nganh/', root + 'ket-qua-kinh-doanh/', root + 'cfa/'] if vi else [home + '#vi-mo', home + '#nganh', home + '#ket-qua-kinh-doanh', home + '#cfa']
    cur = ' aria-current="page"'
    nav = ''.join(f'<a href="{hrefs[i]}"{cur if i == 3 else ""}>{t}</a>' for i, t in enumerate(L['nav']))
    return f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(L["title"])} · {L["site"]}</title><meta name="description" content="{e(L["dek"])}">
<link rel="stylesheet" href="{root}assets/site.css"><link rel="stylesheet" href="{up}tro-choi.css?v={ver}"><script>try{{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t)}}catch(e){{}}</script><script src="{root}assets/site.js" defer></script><script src="{up}tro-choi.js?v={ver}" defer></script><style>{CSS}</style></head>
<body><header class="topbar"><div class="inner"><a class="brand" href="{home}">{L["site"]}</a><nav>{nav}</nav><span class="right"><a href="{"en/" if vi else "../"}" hreflang="{"en" if vi else "vi"}">{L["other"]}</a><button class="theme" type="button" aria-label="{L["theme"]}" title="{L["theme"]}">{ICON}</button></span></div></header>
<main class="wrap">
<p class="kicker">{L["kicker"]}</p><h1>{e(L["title"])}</h1><p class="dek">{e(L["dek"])}</p>
<p class="byline">{L["byline"]}</p>
<div id="ts" data-lang="{lang}" data-store="cfa3-trap-spotter"><noscript><p>{L["noscript"]}</p></noscript></div>
<div class="points"><h2>{L["howH"]}</h2><ul class="how">{"".join(f"<li>{x}</li>" for x in L["how"])}</ul></div>
<h2>{L["methodH"]}</h2>
<ul class="srcs">{"".join(f"<li>{x}</li>" for x in L["method"])}</ul>
<p class="disclaimer">{L["disclaimer"]}</p>
</main>
<footer class="foot"><div class="inner"><p><a href="{home}">{L["site"]}</a> · {L["foot"]}</p></div></footer>
</body></html>
'''


os.makedirs(os.path.join(OUT, 'en'), exist_ok=True)
shutil.copyfile(os.path.join(HERE, 'game.js'), os.path.join(OUT, 'tro-choi.js'))
shutil.copyfile(os.path.join(HERE, 'game.css'), os.path.join(OUT, 'tro-choi.css'))
if len(sys.argv) > 1:
    src = sys.argv[1]
    os.makedirs(os.path.join(OUT, 'font'), exist_ok=True)
    for f in ('kalam-latin-400-normal.woff2', 'kalam-latin-700-normal.woff2'):
        shutil.copyfile(os.path.join(src, f), os.path.join(OUT, 'font', f))
    lic = os.path.join(src, '..', 'LICENSE')
    if os.path.exists(lic): shutil.copyfile(lic, os.path.join(OUT, 'font', 'LICENSE-OFL.txt'))
for f in ('kalam-latin-400-normal.woff2', 'kalam-latin-700-normal.woff2'):
    if not os.path.exists(os.path.join(OUT, 'font', f)): raise SystemExit(f'font/{f} is missing: pass the path to the @fontsource/kalam files/ folder')
import hashlib
VER = hashlib.sha1((JS + open(os.path.join(HERE, 'game.css'), encoding='utf-8').read()).encode()).hexdigest()[:8]
for lang in ('vi', 'en'):
    open(os.path.join(OUT, 'index.html' if lang == 'vi' else os.path.join('en', 'index.html')), 'w', encoding='utf-8').write(page(lang, VER))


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
print(f'built {SLUG}: {TRAPS} traps in {FAMS} families, version {VER}')
