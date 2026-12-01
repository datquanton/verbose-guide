// The flashcard game at the end of the formula page. It reads its cards from the formula
// tables already on the page, so there is no second copy of the formulas to keep in step.
// build.js calls css, html(lang, books) and js(lang).
const G = {
  en: {
    h: 'Flashcard game', kicker: 'Test yourself',
    intro: 'Two ways to play. <b>Flip cards:</b> say the formula before you turn the card, then mark yourself; a card you miss comes back until you get it. <b>Quick fire:</b> read the expression and pick its name before the 15 seconds run out. Right answers in a row multiply your points.',
    flip: 'Flip cards', quick: 'Quick fire', deck: 'Deck', all: 'All six books', round: 'Round', whole: 'Whole deck', cards: 'cards',
    start: 'Start', again: 'Play again', replay: 'Replay the ones I missed', next: 'Next', stop: 'End round',
    score: 'Score', combo: 'Combo', mastered: 'Cards known', rank: 'Rank', best: 'Best round',
    tap: 'Say the formula, then tap the card or press Space', which: 'Which formula is this?',
    miss: 'Missed', almost: 'Almost', got: 'Got it', where: 'Where',
    right: 'Correct', wrong: 'Not this one. It is', time: 'Time is up. It is',
    done: 'Round complete', acc: 'right first time', bestCombo: 'best combo', points: 'points this round', life: 'points in total',
    review: 'Review these in the tables', none: 'Nothing missed. Clean round.', newRank: 'New rank',
    reset: 'Reset my progress', resetQ: 'Erase your score and mastery on this device?', keys: 'Keys: Space flips, 1 2 3 mark the card; in quick fire 1 to 4 answer and Enter moves on.',
    saved: 'Progress is kept in this browser only.',
  },
  vi: {
    h: 'Trò chơi thẻ nhớ công thức', kicker: 'Tự kiểm tra',
    intro: 'Có hai cách chơi. <b>Lật thẻ:</b> đọc thầm công thức trước khi lật, rồi tự chấm; thẻ nào sai sẽ quay lại cho đến khi bạn nhớ. <b>Trả lời nhanh:</b> nhìn biểu thức và chọn đúng tên trước khi hết 15 giây. Trả lời đúng liên tiếp sẽ nhân điểm.',
    flip: 'Lật thẻ', quick: 'Trả lời nhanh', deck: 'Bộ thẻ', all: 'Cả sáu cuốn', round: 'Mỗi lượt', whole: 'Cả bộ', cards: 'thẻ',
    start: 'Bắt đầu', again: 'Chơi lại', replay: 'Chơi lại các thẻ đã sai', next: 'Tiếp', stop: 'Kết thúc lượt',
    score: 'Điểm', combo: 'Chuỗi', mastered: 'Thẻ đã nhớ', rank: 'Hạng', best: 'Lượt cao nhất',
    tap: 'Đọc thầm công thức, rồi chạm vào thẻ hoặc nhấn phím cách', which: 'Đây là công thức nào?',
    miss: 'Sai', almost: 'Gần đúng', got: 'Nhớ rồi', where: 'Trong đó',
    right: 'Đúng', wrong: 'Chưa đúng. Đáp án là', time: 'Hết giờ. Đáp án là',
    done: 'Xong một lượt', acc: 'đúng ngay lần đầu', bestCombo: 'chuỗi dài nhất', points: 'điểm lượt này', life: 'điểm tổng cộng',
    review: 'Xem lại các công thức này trong bảng', none: 'Không sai thẻ nào. Một lượt hoàn hảo.', newRank: 'Hạng mới',
    reset: 'Xóa tiến độ của tôi', resetQ: 'Xóa điểm và tiến độ đã lưu trên thiết bị này?', keys: 'Phím tắt: phím cách để lật, 1 2 3 để chấm; ở chế độ trả lời nhanh, 1 đến 4 để chọn và Enter để sang câu sau.',
    saved: 'Tiến độ chỉ lưu trong trình duyệt này.',
  },
};
exports.strings = G;

exports.css = `
.game{border:1px solid var(--border);border-radius:14px;background:var(--surface-1);padding:18px 20px 16px;margin:18px 0 8px}
.game p{max-width:none}
.g-intro{font-size:15px;color:var(--text-secondary);margin:0 0 14px}
.g-top{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}
.g-seg{display:inline-flex;border:1px solid var(--baseline);border-radius:10px;overflow:hidden}
.g-seg button{font:inherit;font-size:14px;font-weight:600;padding:8px 14px;border:0;background:transparent;color:var(--text-secondary);cursor:pointer}
.g-seg button.on{background:var(--series-1);color:#fff}
.g-top label{font-size:13px;color:var(--text-muted);display:inline-flex;align-items:center;gap:6px}
.g-top select{font:inherit;font-size:14px;padding:7px 8px;border:1px solid var(--baseline);border-radius:8px;background:var(--page);color:var(--text-primary);max-width:230px}
.g-go,.g-btn{font:inherit;font-size:15px;font-weight:700;padding:9px 18px;border-radius:10px;border:1px solid var(--series-1);background:var(--series-1);color:#fff;cursor:pointer}
.g-btn.ghost{background:transparent;color:var(--series-1)}
.g-go:focus-visible,.g-btn:focus-visible,.g-seg button:focus-visible,.g-card:focus-visible,.g-opt:focus-visible,.g-grade button:focus-visible{outline:3px solid var(--series-1);outline-offset:2px}
.g-stats{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px;color:var(--text-muted);margin:14px 0 8px}
.g-stats b{color:var(--text-primary);font-variant-numeric:tabular-nums;font-size:15px}
.g-stats .hot b{color:#c2410c}
.g-bar{height:6px;border-radius:3px;background:var(--grid);overflow:hidden}
.g-bar i{display:block;height:100%;width:0;background:var(--series-1);transition:width .25s}
.g-stage{margin-top:14px}
.g-card{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;width:100%;min-height:230px;padding:22px 18px;border:1px solid var(--border);border-radius:14px;background:var(--page);color:var(--text-primary);font:inherit;text-align:center;cursor:pointer}
.g-card.back{cursor:default;align-items:stretch;text-align:left;justify-content:flex-start}
.g-card.turn{animation:gturn .28s ease}
@keyframes gturn{0%{transform:rotateX(0)}50%{transform:rotateX(88deg)}100%{transform:rotateX(0)}}
@media (prefers-reduced-motion:reduce){.g-card.turn{animation:none}.g-bar i,.g-timer i{transition:none}}
.g-where{font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted)}
.g-name{font-size:clamp(22px,4vw,30px);font-weight:700;line-height:1.2}
.g-card.back .g-name{font-size:18px}
.g-hint{font-size:13px;color:var(--text-muted)}
.g-expr{font-size:18px;overflow-x:auto;overflow-y:hidden;padding:8px 0 4px}
.g-expr .katex{font-size:1.15em}
.g-sym{font-size:13px;line-height:1.5;color:var(--text-muted)}
.g-why{font-size:14.5px;line-height:1.55;color:var(--text-secondary);border-top:1px solid var(--grid);padding-top:8px;margin-top:6px}
.g-grade{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}
.g-grade button{font:inherit;font-size:15px;font-weight:700;padding:11px 8px;border-radius:10px;border:1px solid var(--baseline);background:var(--page);color:var(--text-primary);cursor:pointer}
.g-grade button small{display:block;font-weight:400;font-size:11.5px;color:var(--text-muted)}
.g-grade .g0{border-color:var(--critical);color:var(--critical)}
.g-grade .g2{border-color:var(--good);color:var(--good)}
.g-timer{height:5px;border-radius:3px;background:var(--grid);overflow:hidden;margin:0 0 12px}
.g-timer i{display:block;height:100%;width:100%;background:#c2410c;transition:width .1s linear}
.g-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
.g-opt{font:inherit;font-size:15px;font-weight:600;text-align:left;padding:12px 14px;border-radius:10px;border:1px solid var(--baseline);background:var(--page);color:var(--text-primary);cursor:pointer}
.g-opt i{font-style:normal;color:var(--text-muted);margin-right:8px;font-weight:400}
.g-opt.ok{border-color:var(--good);box-shadow:inset 0 0 0 1px var(--good);color:var(--good)}
.g-opt.no{border-color:var(--critical);color:var(--critical)}
.g-opt[disabled]{cursor:default}
.g-verdict{font-size:15px;margin:12px 0 4px}
.g-verdict b.ok{color:var(--good)}.g-verdict b.no{color:var(--critical)}
.g-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;align-items:center}
.g-end h3{margin:4px 0 10px;font-size:22px}
.g-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.g-tiles div{border:1px solid var(--border);border-radius:10px;background:var(--page);padding:10px 12px;font-size:12.5px;color:var(--text-muted)}
.g-tiles b{display:block;font-size:24px;color:var(--text-primary);font-variant-numeric:tabular-nums;line-height:1.2}
.g-newrank{margin:12px 0 0;font-size:15px;font-weight:700;color:#c2410c}
.g-missed{font-size:14px;margin:12px 0 0}.g-missed ul{margin:6px 0 0;columns:2;column-gap:24px}.g-missed li{margin:3px 0;break-inside:avoid}
.g-foot{font-size:12px;color:var(--text-muted);margin:14px 0 0}
.g-foot button{font:inherit;font-size:12px;color:var(--text-muted);background:none;border:0;text-decoration:underline;cursor:pointer;padding:0}
.playlink{display:inline-block;font-weight:700;border:1px solid var(--series-1);border-radius:10px;padding:7px 14px}
.playlink:hover{text-decoration:none;background:color-mix(in srgb,var(--series-1) 8%,transparent)}
@media (max-width:640px){.g-opts{grid-template-columns:1fr}.g-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.g-missed ul{columns:1}.game{padding:14px 14px 12px}.g-card{min-height:200px}}
body.filtering .game{display:none}
`;

exports.html = (lang, books, bookWord) => {
  const t = G[lang];
  const opts = books.map(b => `<option value="${b.id}">${bookWord} ${b.n} · ${b.title.replace(/&/g, '&amp;')}</option>`).join('');
  return `<section class="game" id="game" aria-label="${t.h}">
<p class="g-intro">${t.intro}</p>
<div class="g-top">
<div class="g-seg" role="group"><button type="button" data-mode="flip" class="on" aria-pressed="true">${t.flip}</button><button type="button" data-mode="quick" aria-pressed="false">${t.quick}</button></div>
<label>${t.deck} <select id="g-deck"><option value="all">${t.all}</option>${opts}</select></label>
<label>${t.round} <select id="g-n"><option value="10">10 ${t.cards}</option><option value="20">20 ${t.cards}</option><option value="0">${t.whole}</option></select></label>
<button type="button" class="g-go" id="g-start">${t.start}</button>
</div>
<div class="g-stats"><span>${t.score} <b id="g-score">0</b></span><span id="g-combo-w">${t.combo} <b id="g-combo">×1</b></span><span>${t.mastered} <b id="g-mast">0</b></span><span>${t.rank} <b id="g-rank"></b></span><span>${t.best} <b id="g-best">0</b></span></div>
<div class="g-bar" aria-hidden="true"><i id="g-prog"></i></div>
<div class="g-stage" id="g-stage" aria-live="polite"></div>
<p class="g-foot">${t.keys} ${t.saved} <button type="button" id="g-reset">${t.reset}</button></p>
</section>`;
};

exports.js = lang => `
(function(){
var root=document.getElementById('game');if(!root)return;
var T=${JSON.stringify(G[lang])};
var RANKS=[[0,'Curriculum Tourist'],[150,'Formula Apprentice'],[400,'Duration Wrangler'],[900,'Convexity Collector'],[1800,'Alpha Hunter'],[3500,'Charterholder-in-Waiting']];
var $=function(id){return document.getElementById(id)};
var stage=$('g-stage'),KEY='cfa3-flashcards';
var cards=[];
[].forEach.call(document.querySelectorAll('table.fm.two tbody tr'),function(r){
  var c=r.querySelector('td.x').cloneNode(true),s=c.querySelector('.sym'),sym='';
  if(s){sym=s.innerHTML;s.parentNode.removeChild(s);}
  if(/no formula|Table of six/i.test(c.textContent))return;
  var bk=r.closest('section.bk'),ch=r.closest('section.ch');
  cards.push({id:r.id,name:r.cells[0].textContent,expr:c.innerHTML,sym:sym,why:r.querySelector('td.y').textContent,book:bk.id,where:(ch||bk).getAttribute('data-t')});
});
var S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||typeof S!=='object')S={};S.pts=S.pts||0;S.best=S.best||0;S.m=S.m||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function rank(p){var r=RANKS[0][1];RANKS.forEach(function(x){if(p>=x[0])r=x[1]});return r}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var mode='flip',R=null;
function deck(){var d=$('g-deck').value;return cards.filter(function(c){return d==='all'||c.book===d})}
function hud(){
  $('g-score').textContent=R?R.pts:0;
  var mult=R?Math.min(4,1+Math.floor(R.combo/3)):1;
  $('g-combo').textContent='×'+mult+(R&&R.combo?' ('+R.combo+')':'');
  $('g-combo-w').className=mult>1?'hot':'';
  var d=deck();$('g-mast').textContent=d.filter(function(c){return (S.m[c.id]||0)>=1}).length+' / '+d.length;
  $('g-rank').textContent=rank(S.pts);$('g-best').textContent=S.best;
  $('g-prog').style.width=R&&R.total?Math.round(100*R.cleared/R.total)+'%':'0';
}
function start(only){
  var pool=only||shuffle(deck().slice()).sort(function(a,b){return (S.m[a.id]||0)-(S.m[b.id]||0)});
  var n=+$('g-n').value;if(!only&&n>0)pool=pool.slice(0,n);
  shuffle(pool);
  R={mode:mode,queue:pool.slice(),total:pool.length,cleared:0,pts:0,combo:0,bestCombo:0,first:0,seen:{},missed:{},rank0:rank(S.pts)};
  next();
}
function award(base){var mult=Math.min(4,1+Math.floor(R.combo/3));var p=base*mult;R.pts+=p;S.pts+=p;R.combo++;if(R.combo>R.bestCombo)R.bestCombo=R.combo}
function next(){
  hud();
  if(!R.queue.length)return finish();
  R.cur=R.queue.shift();
  if(R.mode==='flip')front();else ask();
}
function front(){
  var c=R.cur;
  stage.innerHTML='<button type="button" class="g-card" id="g-card"><span class="g-where">'+esc(c.where)+'</span><span class="g-name">'+esc(c.name)+'</span><span class="g-hint">'+T.tap+'</span></button><div class="g-row"><button type="button" class="g-btn ghost" id="g-stop">'+T.stop+'</button></div>';
  $('g-card').onclick=back;$('g-stop').onclick=finish;$('g-card').focus({preventScroll:true});
}
function body(c){return '<div class="g-expr">'+c.expr+'</div>'+(c.sym?'<div class="g-sym">'+c.sym+'</div>':'')+'<div class="g-why">'+esc(c.why)+'</div>'}
function back(){
  var c=R.cur;if(R.flipped)return;R.flipped=true;
  stage.innerHTML='<div class="g-card back turn" tabindex="-1" id="g-card"><span class="g-where">'+esc(c.where)+'</span><span class="g-name">'+esc(c.name)+'</span>'+body(c)+'</div>'+
    '<div class="g-grade"><button type="button" class="g0" data-g="0">'+T.miss+'<small>1</small></button><button type="button" class="g1" data-g="1">'+T.almost+'<small>2</small></button><button type="button" class="g2" data-g="2">'+T.got+'<small>3</small></button></div>';
  [].forEach.call(stage.querySelectorAll('.g-grade button'),function(b){b.onclick=function(){grade(+b.getAttribute('data-g'))}});
  $('g-card').focus({preventScroll:true});
}
function grade(g){
  var c=R.cur,firstTime=!R.seen[c.id];R.seen[c.id]=1;R.flipped=false;
  if(g===2){if(firstTime)R.first++;award(10);S.m[c.id]=Math.min(3,(S.m[c.id]||0)+1);R.cleared++;}
  else{R.combo=0;R.missed[c.id]=c;if(g===1){R.pts+=4;S.pts+=4;R.queue.splice(Math.min(4,R.queue.length),0,c);}else{S.m[c.id]=0;R.queue.splice(Math.min(2,R.queue.length),0,c);}}
  save();next();
}
function ask(){
  var c=R.cur,pool=cards.filter(function(x){return x.name!==c.name&&x.book===c.book});
  if(pool.length<3)pool=cards.filter(function(x){return x.name!==c.name});
  var names=[],seen={};shuffle(pool).forEach(function(x){if(names.length<3&&!seen[x.name]){seen[x.name]=1;names.push(x.name)}});
  var opts=shuffle(names.concat([c.name]));
  stage.innerHTML='<div class="g-timer" aria-hidden="true"><i id="g-time"></i></div><div class="g-card back" id="g-card"><span class="g-where">'+T.which+'</span><div class="g-expr">'+c.expr+'</div></div>'+
    '<div class="g-opts">'+opts.map(function(o,i){return '<button type="button" class="g-opt" data-n="'+esc(o)+'"><i>'+(i+1)+'</i>'+esc(o)+'</button>'}).join('')+'</div><div id="g-after"></div>';
  [].forEach.call(stage.querySelectorAll('.g-opt'),function(b){b.onclick=function(){answer(b.getAttribute('data-n'))}});
  R.t0=Date.now();R.open=true;clearInterval(R.tick);
  R.tick=setInterval(function(){var left=15-(Date.now()-R.t0)/1000;var el=$('g-time');if(!el){clearInterval(R.tick);return}el.style.width=Math.max(0,left/15*100)+'%';if(left<=0)answer(null)},100);
  stage.querySelector('.g-opt').focus({preventScroll:true});
}
function answer(name){
  if(!R.open)return;R.open=false;clearInterval(R.tick);
  var c=R.cur,ok=name===c.name,left=Math.max(0,15-(Date.now()-R.t0)/1000);
  [].forEach.call(stage.querySelectorAll('.g-opt'),function(b){b.disabled=true;var n=b.getAttribute('data-n');if(n===c.name)b.className+=' ok';else if(n===name)b.className+=' no'});
  if(ok){R.first++;award(10+Math.ceil(left/3));S.m[c.id]=Math.min(3,(S.m[c.id]||0)+1);}else{R.combo=0;R.missed[c.id]=c;S.m[c.id]=0;}
  R.cleared++;save();hud();
  $('g-after').innerHTML='<p class="g-verdict">'+(ok?'<b class="ok">'+T.right+'</b>':'<b class="no">'+(name===null?T.time:T.wrong)+'</b> '+esc(c.name))+'</p>'+(c.sym?'<div class="g-sym">'+c.sym+'</div>':'')+'<div class="g-why">'+esc(c.why)+'</div><div class="g-row"><button type="button" class="g-btn" id="g-next">'+T.next+'</button><button type="button" class="g-btn ghost" id="g-stop">'+T.stop+'</button></div>';
  $('g-next').onclick=next;$('g-stop').onclick=finish;$('g-next').focus({preventScroll:true});
}
function finish(){
  if(!R)return;clearInterval(R.tick);
  var r=R,done=Object.keys(r.seen).length||r.cleared,miss=Object.keys(r.missed).map(function(k){return r.missed[k]});
  if(r.pts>S.best)S.best=r.pts;save();
  var nr=rank(S.pts),acc=r.cleared||done?Math.round(100*r.first/Math.max(1,r.mode==='flip'?done:r.cleared)):0;
  var h='<div class="g-end"><h3>'+T.done+'</h3><div class="g-tiles"><div><b>'+r.pts+'</b>'+T.points+'</div><div><b>'+acc+'%</b>'+T.acc+'</div><div><b>'+r.bestCombo+'</b>'+T.bestCombo+'</div><div><b>'+S.pts+'</b>'+T.life+'</div></div>';
  if(nr!==r.rank0)h+='<p class="g-newrank">'+T.newRank+': '+nr+'</p>';
  h+='<div class="g-missed">'+(miss.length?'<b>'+T.review+':</b><ul>'+miss.map(function(c){return '<li><a href="#'+c.id+'">'+esc(c.name)+'</a></li>'}).join('')+'</ul>':T.none)+'</div>';
  h+='<div class="g-row"><button type="button" class="g-btn" id="g-again">'+T.again+'</button>'+(miss.length?'<button type="button" class="g-btn ghost" id="g-replay">'+T.replay+'</button>':'')+'</div></div>';
  stage.innerHTML=h;R=null;hud();$('g-prog').style.width='100%';
  $('g-again').onclick=function(){start()};if(miss.length)$('g-replay').onclick=function(){start(miss)};
  $('g-again').focus({preventScroll:true});
}
[].forEach.call(root.querySelectorAll('.g-seg button'),function(b){b.onclick=function(){mode=b.getAttribute('data-mode');[].forEach.call(root.querySelectorAll('.g-seg button'),function(x){var on=x===b;x.className=on?'on':'';x.setAttribute('aria-pressed',on)});if(R){clearInterval(R.tick);R=null;stage.innerHTML='';hud()}}});
$('g-start').onclick=function(){start()};
$('g-deck').onchange=function(){if(!R)hud()};
$('g-reset').onclick=function(){if(confirm(T.resetQ)){S={pts:0,best:0,m:{}};save();if(R){clearInterval(R.tick);R=null;stage.innerHTML=''}hud()}};
root.addEventListener('keydown',function(e){
  if(!R||e.target.tagName==='SELECT')return;var k=e.key;
  if(R.mode==='flip'){
    if((k===' '||k==='Enter')&&!R.flipped){e.preventDefault();back()}
    else if(R.flipped&&(k==='1'||k==='2'||k==='3')){e.preventDefault();grade(+k-1)}
  }else{
    if(R.open&&k>='1'&&k<='4'){var b=stage.querySelectorAll('.g-opt')[+k-1];if(b){e.preventDefault();answer(b.getAttribute('data-n'))}}
  }
});
hud();
})();
`;
