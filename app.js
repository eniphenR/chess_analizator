{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}, VS='︎', F='abcdefgh';
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const ok=typeof Chess==='function';
/* плавный переход к разделу: мягкий разгон и торможение */
let glideId=0;
function glide(el){
  if(!el)return;
  const y0=scrollY,y1=Math.max(0,el.getBoundingClientRect().top+scrollY-16),d=y1-y0;
  if(reduce||Math.abs(d)<2){scrollTo(0,y1);return}
  const my=++glideId,dur=Math.min(1100,Math.max(500,Math.abs(d)*0.6)),t0=performance.now();
  const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  const step=n=>{if(my!==glideId)return;const k=Math.min(1,(n-t0)/dur);scrollTo(0,y0+d*ease(k));if(k<1)requestAnimationFrame(step);else el.classList.add('arrive')};
  el.classList.remove('arrive');requestAnimationFrame(step);
}
addEventListener('wheel',()=>glideId++,{passive:true});addEventListener('touchstart',()=>glideId++,{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();glide(t)});
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

const DEMO=[
 {white:'Пол Морфи',black:'Герцог и граф',wr:'',br:'',res:'1-0',date:'Париж, 1858',tc:'Классика',title:'Оперная партия',
  pgn:'1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0'},
 {white:'Кермюр де Легаль',black:'Сен-Бри',wr:'',br:'',res:'1-0',date:'Париж, 1750',tc:'Классика',title:'Мат Легаля',
  pgn:'1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5# 1-0'}
];

/* ---------- дебютная книга ---------- */
const OPEN=[
['Королевская пешка','e4'],['Ферзевая пешка','d4'],['Английское начало','c4'],['Дебют Рети','Nf3'],['Дебют Берда','f4'],['Венгерское начало','g3'],['Дебют Ларсена','b3'],
['Открытая игра','e4 e5'],['Дебют королевского коня','e4 e5 Nf3'],['Дебют королевского коня','e4 e5 Nf3 Nc6'],
['Итальянская партия','e4 e5 Nf3 Nc6 Bc4'],['Итальянская партия, Джуоко пиано','e4 e5 Nf3 Nc6 Bc4 Bc5'],['Итальянская партия, Джуоко пианиссимо','e4 e5 Nf3 Nc6 Bc4 Bc5 d3'],
['Итальянская партия, главная линия','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4'],['Гамбит Эванса','e4 e5 Nf3 Nc6 Bc4 Bc5 b4'],
['Защита двух коней','e4 e5 Nf3 Nc6 Bc4 Nf6'],['Защита двух коней, 4.Кg5','e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5'],['Защита двух коней, 4.d3','e4 e5 Nf3 Nc6 Bc4 Nf6 d3'],
['Испанская партия','e4 e5 Nf3 Nc6 Bb5'],['Испанская партия, закрытый вариант','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O'],
['Испанская партия, разменный вариант','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6'],['Испанская партия, берлинская защита','e4 e5 Nf3 Nc6 Bb5 Nf6'],
['Испанская партия, берлинский эндшпиль','e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8'],
['Шотландская партия','e4 e5 Nf3 Nc6 d4 exd4 Nxd4'],['Шотландский гамбит','e4 e5 Nf3 Nc6 d4 exd4 Bc4'],['Дебют Понциани','e4 e5 Nf3 Nc6 c3'],
['Дебют четырёх коней','e4 e5 Nf3 Nc6 Nc3 Nf6'],['Венская партия','e4 e5 Nc3'],['Дебют слона','e4 e5 Bc4'],['Центральный дебют','e4 e5 d4 exd4 Qxd4'],
['Защита Петрова','e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4'],['Защита Филидора','e4 e5 Nf3 d6 d4'],['Латышский гамбит','e4 e5 Nf3 f5'],
['Королевский гамбит','e4 e5 f4'],['Королевский гамбит принятый','e4 e5 f4 exf4'],
['Сицилианская защита','e4 c5'],['Сицилианская защита','e4 c5 Nf3'],['Сицилианская защита','e4 c5 Nf3 d6'],['Сицилианская защита','e4 c5 Nf3 Nc6'],['Сицилианская защита','e4 c5 Nf3 e6'],
['Сицилианская защита, открытый вариант','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3'],['Сицилианская защита, вариант Найдорфа','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6'],
['Сицилианская защита, вариант дракона','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6'],['Сицилианская защита, вариант Свешникова','e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5'],
['Сицилианская защита, вариант Алапина','e4 c5 c3'],['Сицилианская защита, закрытый вариант','e4 c5 Nc3'],['Сицилианская защита, вариант Россолимо','e4 c5 Nf3 Nc6 Bb5'],
['Сицилианская защита, гамбит Смит-Морра','e4 c5 d4 cxd4 c3'],
['Французская защита','e4 e6'],['Французская защита','e4 e6 d4 d5'],['Французская защита, вариант Винавера','e4 e6 d4 d5 Nc3 Bb4'],['Французская защита, вариант Тарраша','e4 e6 d4 d5 Nd2'],['Французская защита, система продвижения','e4 e6 d4 d5 e5'],
['Защита Каро-Канн','e4 c6'],['Защита Каро-Канн','e4 c6 d4 d5'],['Защита Каро-Канн, система продвижения','e4 c6 d4 d5 e5'],['Защита Каро-Канн, классический вариант','e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5'],['Защита Каро-Канн, разменный вариант','e4 c6 d4 d5 exd5 cxd5'],
['Скандинавская защита','e4 d5'],['Скандинавская защита','e4 d5 exd5 Qxd5'],['Скандинавская защита, современный вариант','e4 d5 exd5 Nf6'],
['Защита Пирца','e4 d6 d4 Nf6 Nc3 g6'],['Современная защита','e4 g6'],['Защита Алехина','e4 Nf6 e5 Nd5'],['Защита Нимцовича','e4 Nc6'],
['Закрытый дебют','d4 d5'],['Ферзевый гамбит','d4 d5 c4'],['Ферзевый гамбит принятый','d4 d5 c4 dxc4'],['Ферзевый гамбит отказанный','d4 d5 c4 e6'],
['Ферзевый гамбит отказанный, ортодоксальная защита','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7'],['Славянская защита','d4 d5 c4 c6'],['Полуславянская защита','d4 d5 c4 c6 Nf3 Nf6 Nc3 e6'],['Защита Чигорина','d4 d5 c4 Nc6'],
['Лондонская система','d4 d5 Bf4'],['Лондонская система','d4 Nf6 Bf4'],['Лондонская система','d4 d5 Nf3 Nf6 Bf4'],['Гамбит Блэкмара-Димера','d4 d5 e4'],
['Индийская защита','d4 Nf6'],['Индийская защита','d4 Nf6 c4'],['Защита Нимцовича (индийская)','d4 Nf6 c4 e6 Nc3 Bb4'],['Новоиндийская защита','d4 Nf6 c4 e6 Nf3 b6'],['Каталонское начало','d4 Nf6 c4 e6 g3'],
['Староиндийская защита','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6'],['Защита Грюнфельда','d4 Nf6 c4 g6 Nc3 d5'],['Защита Бенони','d4 Nf6 c4 c5 d5 e6'],['Будапештский гамбит','d4 Nf6 c4 e5'],
['Атака Тромповского','d4 Nf6 Bg5'],['Голландская защита','d4 f5'],
['Английское начало, симметричный вариант','c4 c5'],['Английское начало, обратная сицилианская','c4 e5'],['Дебют Рети','Nf3 d5 c4']];
const posKey=f=>f.split(' ').slice(0,4).join(' ');
let BOOK=null;
function buildBook(){
  BOOK=new Map();
  [...OPEN].sort((a,b)=>a[1].split(' ').length-b[1].split(' ').length).forEach(([name,line])=>{
    const c=new Chess(),mv=line.split(' ');
    mv.forEach((san,i)=>{if(!c.move(san))return;const k=posKey(c.fen());if(!BOOK.has(k)||i===mv.length-1)BOOK.set(k,name)});
  });
}
function bookInfo(g){
  let ply=0,name='',url=g.hd.ECOUrl||'';
  if(url){
    const slug=decodeURIComponent(url.split('/openings/')[1]||'').split('?')[0];
    const parts=slug.split('-');let words=[];
    parts.forEach(t=>{const m=t.match(/^(\d+)\.(\.\.)?[A-Za-z]/);if(m)ply=Math.max(ply,(+m[1]-1)*2+(m[2]?2:1));else if(!/^\d/.test(t))words.push(t)});
    name=words.join(' ');
  }
  if(!BOOK)buildBook();
  let t=0,tn='';
  for(let i=1;i<g.fens.length;i++){const n=BOOK.get(posKey(g.fens[i]));if(!n)break;t=i;tn=n}
  if(t>ply||!name)name=tn||name;
  return {ply:Math.min(Math.max(ply,t),g.moves.length),name};
}
const BOOKSVG='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.6c2-.8 4-.8 6 .6 2-1.4 4-1.4 6-.6v9c-2-.8-4-.8-6 .6-2-1.4-4-1.4-6-.6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 4.2v9" stroke="currentColor" stroke-width="1.7"/></svg>';
const K={
  brilliant:{n:'Блестящий',s:'!!',t:'Блестящий ход! Жертва материала, после которой позиция становится только лучше.'},
  great:{n:'Отличный',s:'!',t:'Отличный ход — единственный, который удерживает позицию.'},
  best:{n:'Лучший',s:'★',t:'Лучший ход по мнению движка.'},
  excellent:{n:'Точный',s:'✓',t:'Точный ход, почти не уступает лучшему.'},
  good:{n:'Хороший',s:'✓',t:'Хороший ход.'},
  book:{n:'Теория',s:BOOKSVG,t:'Теоретический ход.'},
  forced:{n:'Вынужденный',s:'→',t:'Вынужденный ход — других не было.'},
  inacc:{n:'Неточность',s:'?!',t:'Неточность: был ход сильнее.'},
  mist:{n:'Ошибка',s:'?',t:'Ошибка: позиция заметно ухудшилась.'},
  miss:{n:'Упущение',s:'×',t:'Упущенная возможность: соперник ошибся, а ты этим не воспользовался.'},
  blun:{n:'Зевок',s:'??',t:'Зевок: серьёзная ошибка, которая резко меняет оценку.'}
};
const ORDER=['brilliant','great','best','excellent','good','book','inacc','mist','miss','blun'];
const ico=k=>'<span class="ico k-'+k+'" title="'+K[k].n+'">'+K[k].s+'</span>';

/* ---------- доска ---------- */
function makeBoard(el){
  el.innerHTML='<div class="sqs">'+'<div class="sq"></div>'.repeat(64)+'</div><div class="pcs"></div><svg class="arr" viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="'+el.id+'H" viewBox="0 0 4 4" refX="1.5" refY="2" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0,0L4,2L0,4z" fill="currentColor"/></marker></defs><g></g></svg>';
  const sqs=[...el.querySelectorAll('.sq')], pcs=el.querySelector('.pcs'), ag=el.querySelector('.arr g');
  const B={flip:false,fen:null,opt:{},el};
  el.addEventListener('click',e=>{const d=e.target.closest('.sq');if(d&&B.onSquare)B.onSquare(d.dataset.sq)});
  const xy=s=>{const f=F.indexOf(s[0]),r=+s[1];return B.flip?[7-f,r-1]:[f,8-r]};
  const nm=(x,y)=>B.flip?F[7-x]+(y+1):F[x]+(8-y);
  const sqEl=s=>sqs.find(d=>d.dataset.sq===s);
  const paint=()=>sqs.forEach((d,i)=>{const x=i%8,y=(i/8)|0,n=nm(x,y);d.dataset.sq=n;d.className='sq '+((x+y)%2?'d':'l');d.innerHTML=(x===0?'<b class="cr">'+n[1]+'</b>':'')+(y===7?'<b class="cf">'+n[0]+'</b>':'')});
  paint();
  B.set=(fen,opt={})=>{
    B.fen=fen;B.opt={hl:opt.hl,check:opt.check,arrow:opt.arrow};
    let h='';
    fen.split(' ')[0].split('/').forEach((row,ri)=>{let fi=0;for(const ch of row){if(/\d/.test(ch)){fi+=+ch;continue}const s=F[fi]+(8-ri),[x,y]=xy(s),c=ch===ch.toUpperCase()?'w':'b';h+='<div class="pc '+c+'" data-sq="'+s+'" style="left:'+x*12.5+'%;top:'+y*12.5+'%">'+G[ch.toLowerCase()]+VS+'</div>';fi++}});
    pcs.innerHTML=h;
    sqs.forEach(d=>d.classList.remove('hl','ck','sel','dot'));
    if(opt.sel)sqEl(opt.sel)?.classList.add('sel');(opt.dots||[]).forEach(s=>sqEl(s)?.classList.add('dot'));
    (opt.hl||[]).forEach(s=>sqEl(s)?.classList.add('hl'));
    if(opt.check)sqEl(opt.check)?.classList.add('ck');
    if(opt.anim&&!reduce)for(const [f,t] of opt.anim){const p=pcs.querySelector('[data-sq="'+t+'"]');if(!p)continue;const [fx,fy]=xy(f),[tx,ty]=xy(t);p.style.transition='none';p.style.transform='translate('+(fx-tx)*100+'%,'+(fy-ty)*100+'%)';p.getBoundingClientRect();p.style.transition='';p.style.transform=''}
    if(opt.badge){const [x,y]=xy(opt.badge[0]),b=document.createElement('div');b.className='bdg k-'+opt.badge[1];b.innerHTML=K[opt.badge[1]].s;b.style.left='calc('+(x+1)*12.5+'% - 5.2cqw)';b.style.top='calc('+y*12.5+'% + .4cqw)';pcs.append(b)}
    ag.innerHTML='';
    if(opt.arrow){const [a,b]=opt.arrow.map(xy),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,k=(L-.42)/L;ag.innerHTML='<line x1="'+(a[0]+.5)+'" y1="'+(a[1]+.5)+'" x2="'+(a[0]+.5+dx*k)+'" y2="'+(a[1]+.5+dy*k)+'" stroke="currentColor" stroke-width=".16" stroke-linecap="round" marker-end="url(#'+el.id+'H)"/>'}
  };
  B.toggle=()=>{B.flip=!B.flip;paint();if(B.fen)B.set(B.fen,B.opt)};
  return B;
}
function kingSq(fen){const want=fen.split(' ')[1]==='w'?'K':'k';const rows=fen.split(' ')[0].split('/');for(let ri=0;ri<8;ri++){let fi=0;for(const ch of rows[ri]){if(/\d/.test(ch)){fi+=+ch;continue}if(ch===want)return F[fi]+(8-ri);fi++}}return null}
function animFor(m,back){const a=[[m.from,m.to]];const r=m.color==='w'?1:8;if(m.flags.includes('k'))a.push(['h'+r,'f'+r]);if(m.flags.includes('q'))a.push(['a'+r,'d'+r]);return back?a.map(([f,t])=>[t,f]):a}

function parseGame(pgn){
  let s=pgn.replace(/\{[^}]*\}/g,' ').replace(/\$\d+/g,' '),p;
  do{p=s;s=s.replace(/\([^()]*\)/g,' ')}while(s!==p);
  const c=new Chess();
  if(!c.load_pgn(s,{sloppy:true}))throw new Error('pgn');
  const hd=c.header(),moves=c.history({verbose:true});
  if(!moves.length)throw new Error('pgn');
  const r=hd.FEN?new Chess(hd.FEN):new Chess(),fens=[r.fen()];
  moves.forEach(m=>{r.move({from:m.from,to:m.to,promotion:m.promotion});fens.push(r.fen())});
  return {hd,moves,fens};
}

/* ---------- главная: доска сама играет ---------- */
const hero=makeBoard($('#heroBoard'));
hero.set(START);
if(ok){
  const g=parseGame(DEMO[0].pgn),tk=$('#ticker');let i=0;
  const tick=()=>{
    if(i>=g.moves.length){setTimeout(()=>{i=0;tk.innerHTML='';hero.set(g.fens[0]);setTimeout(tick,1000)},2800);return}
    const m=g.moves[i];i++;
    hero.set(g.fens[i],{hl:[m.from,m.to],anim:animFor(m),check:/[+#]$/.test(m.san)?kingSq(g.fens[i]):null});
    const sp=document.createElement('span');sp.textContent=(m.color==='w'?Math.ceil(i/2)+'. ':'')+m.san;tk.append(sp);
    while(tk.children.length>5)tk.firstElementChild.remove();
    setTimeout(tick,1150);
  };
  setTimeout(tick,1400);
}

/* ---------- движок ---------- */
const Eng={w:null,ready:null,h:null,q:Promise.resolve(),
  init(){
    if(this.ready)return this.ready;
    this.ready=new Promise((res,rej)=>{
      const t=setTimeout(()=>rej(new Error('timeout')),30000);
      try{
        const src="importScripts('https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js');";
        this.w=new Worker(URL.createObjectURL(new Blob([src],{type:'application/javascript'})));
      }catch(e){clearTimeout(t);rej(e);return}
      this.w.onerror=e=>{clearTimeout(t);rej(e)};
      this.w.onmessage=e=>{const l=String(e.data);if(l.startsWith('uciok')){clearTimeout(t);this.w.postMessage('setoption name MultiPV value 2');res()}else if(this.h)this.h(l)};
      this.w.postMessage('uci');
    });
    return this.ready;
  },
  eval(fen,depth){
    const run=()=>new Promise(res=>{
      const L={};
      this.h=l=>{
        if(l.startsWith('info')&&l.includes(' score ')){
          const m=l.match(/score (cp|mate) (-?\d+)/);if(!m)return;
          const mp=+((l.match(/ multipv (\d+)/)||[0,1])[1]),pv=((l.match(/ pv (.+)$/)||[0,''])[1]).trim().split(/\s+/).filter(Boolean);
          L[mp]={cp:m[1]==='cp'?+m[2]:0,mate:m[1]==='mate'?+m[2]:null,pv};
        }
        else if(l.startsWith('bestmove')){this.h=null;const a=L[1]||{cp:0,mate:null,pv:[]};res({...a,best:l.split(' ')[1],second:L[2]||null})}
      };
      this.w.postMessage('position fen '+fen);
      this.w.postMessage('go depth '+depth+' movetime 1500');
    });
    const p=this.q.then(run);this.q=p.catch(()=>{});return p;
  }
};
const term=fen=>{const c=new Chess(fen);if(c.in_checkmate())return{mate:0,best:null,pv:[],second:null};if(c.in_stalemate()||c.insufficient_material())return{cp:0,mate:null,best:null,pv:[],second:null};return null};
function winW(fen,r){const stm=fen.split(' ')[1];if(r.mate!==null&&r.mate!==undefined)return (r.mate>0)===(stm==='w')?100:0;const cp=r.cp*(stm==='w'?1:-1);return 50+50*(2/(1+Math.exp(-0.00368208*cp))-1)}
function evTxt(fen,r){const s=fen.split(' ')[1]==='w'?1:-1;if(r.mate!==null&&r.mate!==undefined){if(r.mate===0)return s>0?'0-1':'1-0';const m=r.mate*s;return (m>0?'+M':'-M')+Math.abs(m)}const v=r.cp*s/100;return (v>0?'+':'')+v.toFixed(1)}
function sanOf(fen,uci){if(!uci||uci==='(none)')return null;const c=new Chess(fen);const m=c.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||'q'});return m?m.san:null}
const VAL={p:1,n:3,b:3,r:5,q:9,k:0};
function mat(fen,c){let s=0;for(const ch of fen.split(' ')[0]){const l=ch.toLowerCase();if(!(l in VAL))continue;s+=((ch===l)===(c==='b')?1:-1)*VAL[l]}return s}
function playPv(fen,pv,n){const c=new Chess(fen);for(const u of pv.slice(0,n))if(!c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}))break;return c.fen()}

/* ---------- разбор ---------- */
const board=makeBoard($('#board'));
let A=null,ply=0,token=0,MODE=null,vTimer=0;
const refresh=()=>{if(MODE)info();else go(ply,false)};

function openGame(meta,flipBlack){
  if(!ok){$('#pgnErr').textContent='Не загрузилась библиотека chess.js';return}
  let g;try{g=parseGame(meta.pgn)}catch(e){$('#pgnErr').textContent='Не получилось прочитать PGN. Проверь, что скопирована вся партия.';return false}
  token++;Eng.w&&Eng.w.postMessage('stop');clearTimeout(vTimer);MODE=null;board.el.classList.remove('try');
  A={...g,meta,ev:[],cls:[],loss:[],done:false};A.book=bookInfo(g);for(let i=0;i<A.book.ply;i++)A.cls[i]='book';ply=0;
  if(!!flipBlack!==board.flip)board.toggle();
  const W=meta.white||g.hd.White||'Белые',Bk=meta.black||g.hd.Black||'Чёрные';
  $('#aTitle').textContent=meta.title||(W+' — '+Bk);
  $('#aMeta').textContent=[A.book.name,meta.tc,meta.date,meta.res||g.hd.Result].filter(Boolean).join(' · ');
  renderPlayers();renderMoves();go(0,false);drawGraph();
  if(started)analyze();
  return true;
}
function renderPlayers(){
  const g=A,m=g.meta,acc=g.acc||{},cn=g.cnt||{w:{},b:{}};
  const card=(c,name,elo)=>'<div class="pl"><div class="nm">'+(c==='w'?'Белые':'Чёрные')+': '+esc(name)+(elo?' ('+esc(elo)+')':'')+'</div><div class="acc" data-v="'+(acc[c]??'')+'">'+(acc[c]!=null?'0':'—')+'</div><div class="small">точность</div>'+(g.done?(g.rating[c]!=null?'<div class="gr"><span class="small">Рейтинг за партию</span><b data-r="'+g.rating[c]+'">≈ '+g.rating[c]+'</b></div>':'<div class="gr"><span class="small">Слишком мало своих ходов, чтобы оценить рейтинг</span></div>'):'')+'</div>';
  let h='<div class="players">'+card('w',m.white||g.hd.White||'Белые',m.wr||g.hd.WhiteElo)+card('b',m.black||g.hd.Black||'Чёрные',m.br||g.hd.BlackElo)+'</div>';
  if(g.done)h+='<table class="rev"><tbody>'+ORDER.map(k=>{const w=cn.w[k]||0,b=cn.b[k]||0;return '<tr class="'+(w||b?'':'z')+'"><td class="n'+(w?' c-'+k:'')+'">'+w+'</td><td><span class="lb">'+ico(k)+K[k].n+'</span></td><td class="n'+(b?' c-'+k:'')+'">'+b+'</td></tr>'}).join('')+'</tbody></table>';
  $('#players').innerHTML=h;
  $$('.acc[data-v]').forEach(el=>{const v=parseFloat(el.dataset.v);if(isNaN(v))return;if(reduce){el.textContent=v.toFixed(1)+'%';return}const t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/900);el.textContent=(v*(1-Math.pow(1-k,3))).toFixed(1)+'%';if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)});
  if(!reduce)$$('.gr b[data-r]').forEach(el=>{const v=+el.dataset.r,t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/1100);el.textContent='≈ '+Math.round(v*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)});
}
const SHOW=new Set(['brilliant','great','best','book','inacc','mist','miss','blun']);
function renderMoves(){
  let h='';const mv=A.moves,off=mv[0].color==='b'?1:0;
  const cell=i=>{const c=A.cls[i];return '<button class="mv'+(ply===i+1?' on':'')+'" data-p="'+(i+1)+'">'+(c&&SHOW.has(c)?ico(c):'<span class="ico0"></span>')+esc(mv[i].san)+'</button>'};
  for(let i=-off;i<mv.length;i+=2){h+='<div class="mr"><span class="mn">'+(Math.floor((i+off)/2)+1)+'.</span>'+(i<0?'<span class="mn">…</span>':cell(i))+(i+1<mv.length?cell(i+1):'<span></span>')+'</div>'}
  $('#moves').innerHTML=h;
}
function go(p,anim=true){
  if(!A)return;p=Math.max(0,Math.min(A.fens.length-1,p));
  if(MODE){clearTimeout(vTimer);MODE=null;board.el.classList.remove('try')}
  const prev=ply;ply=p;
  const o={};
  if(p>0){const m=A.moves[p-1];o.hl=[m.from,m.to];if(/[+#]$/.test(m.san))o.check=kingSq(A.fens[p]);if(A.cls[p-1])o.badge=[m.to,A.cls[p-1]]}
  if(anim&&p===prev+1)o.anim=animFor(A.moves[p-1]);
  if(anim&&p===prev-1)o.anim=animFor(A.moves[prev-1],true);
  const e=A.ev[p];
  if($('#showBest').checked&&e&&e.best&&e.best!=='(none)')o.arrow=[e.best.slice(0,2),e.best.slice(2,4)];
  board.set(A.fens[p],o);
  $$('.mv').forEach(b=>b.classList.toggle('on',+b.dataset.p===p));
  const on=$('.mv.on');if(on){const box=$('#moves'),t=on.offsetTop-box.clientHeight/2;box.scrollTo({top:t,behavior:reduce?'auto':'smooth'})}
  const bar=$('#ebar');bar.classList.toggle('fl',board.flip);bar.firstElementChild.style.height=(e?e.win:50)+'%';
  info();drawGraph();
}
function info(){
  const el=$('#info');let h;
  if(MODE&&MODE.type==='play'){h=playInfo()}
  else if(MODE&&MODE.type==='var'){
    const V=MODE;
    const chips=V.mv.map((m,j)=>{const num=V.fens[j].split(' ')[5];return '<button class="chip'+(V.k===j+1?' on':'')+'" data-vk="'+(j+1)+'">'+(m.color==='w'?num+'. ':(j===0?num+'… ':''))+esc(m.san)+'</button>'}).join('');
    h='<div class="ih">'+ico('best')+'<b>Вариант движка</b><span class="ev">'+esc(A.ev[V.i].txt)+'</span></div><div class="ib">Так сыграл бы Stockfish вместо <b>'+esc(A.moves[V.i].san)+'</b>.</div><div class="chips">'+chips+'</div>'
     +'<div class="acts"><button class="ghost" data-act="vprev" aria-label="Ход назад в варианте">&lsaquo;</button><button class="ghost" data-act="vnext" aria-label="Ход вперёд в варианте">&rsaquo;</button><button class="ghost" data-act="vplay">Проиграть заново</button><button class="btn" data-act="exit">Вернуться к партии</button></div>';
  }else if(MODE&&MODE.type==='try'){
    const T=MODE,side=A.moves[T.i].color==='w'?'белых':'чёрных';let st;
    if(T.state==='wait')st='Найди лучший ход за '+side+'. Нажми на фигуру, потом на клетку.';
    else if(T.state==='check')st='Движок оценивает твой ход…';
    else if(T.k==='best')st='<b class="c-best">Верно!</b> Это лучший ход.';
    else if(T.ok)st='<b class="c-excellent">Почти!</b> Ход хороший, но движок предпочитает другой.';
    else st='<b class="c-'+T.k+'">'+K[T.k].n+'.</b> Шансы на победу падают на '+T.loss.toFixed(1)+' п.п. Попробуй ещё.';
    h='<div class="ih"><b>Найди лучший ход</b>'+(T.played?'<span class="lbl">'+esc(T.played.san)+'</span>':'')+'</div><div class="ib">'+st+'</div><div class="acts">'+(T.state==='done'?'<button class="ghost" data-act="retry">Ещё раз</button>':'')+'<button class="ghost" data-act="showbest">Показать лучший ход</button><button class="btn" data-act="exit">Вернуться к партии</button></div>';
  }else if(ply===0)h='<div class="ih"><b>Начальная позиция</b></div><div class="small">'+(A.book.name?'Дебют: '+esc(A.book.name)+'. ':'')+'Листай ходы стрелками ← → или кликай по ходу и по графику. Нажми на фигуру на доске, чтобы сходить самому.</div>';
  else{
    const i=ply-1,m=A.moves[i],n=Math.floor(i/2)+1,c=A.cls[i],e=A.ev[ply];
    const head='<div class="ih">'+(c?ico(c):'')+'<b>'+n+(m.color==='w'?'. ':'… ')+esc(m.san)+'</b>'+(c?'<span class="lbl c-'+c+'">'+K[c].n+'</span>':'')+(e?'<span class="ev">'+esc(e.txt)+'</span>':'')+'</div>';
    let body;
    if(!c)body='<span class="small">Ход ждёт оценки движка…</span>';
    else if(c==='book')body='Теоретический ход'+(A.book.name?': '+esc(A.book.name)+'.':'.');
    else{
      body=K[c].t;
      if(['inacc','mist','miss','blun'].includes(c)){const bs=sanOf(A.fens[i],A.ev[i]&&A.ev[i].best);body+=' Шансы на победу упали на '+A.loss[i].toFixed(1)+' п.п.'+(bs?' Лучше было <b>'+esc(bs)+'</b>.':'')}
      if(c==='brilliant'||c==='great'){const nx=A.ev[ply]&&A.ev[ply].pv&&A.ev[ply].pv[0];const s=nx?sanOf(A.fens[ply],nx):null;if(s)body+=' Лучший ответ соперника: <b>'+esc(s)+'</b>.'}
    }
    const e0=A.ev[i],can=e0&&e0.pv&&e0.pv.length&&c&&c!=='book'&&c!=='forced',top=['best','brilliant','great'].includes(c);
    const acts=can?'<div class="acts">'+(top?'<button class="ghost" data-act="var">&#9654; Вариант движка</button>':'<button class="btn" data-act="var">&#9654; Лучший ход</button><button class="ghost" data-act="try">Найти самому</button>')+'</div>':'';
    h=head+'<div class="ib">'+body+'</div>'+acts;
  }
  el.innerHTML=h;el.style.animation='none';el.offsetWidth;el.style.animation='';
}
/* вариант движка: разыгрываем лучший ход и продолжение */
function startVar(i){
  const e=A.ev[i];if(!e||!e.pv||!e.pv.length)return;
  clearTimeout(vTimer);board.el.classList.remove('try');
  const c=new Chess(A.fens[i]),fens=[A.fens[i]],mv=[];
  for(const u of e.pv.slice(0,10)){const m=c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});if(!m)break;mv.push(m);fens.push(c.fen())}
  if(!mv.length)return;
  MODE={type:'var',i,fens,mv,k:0};
  const bar=$('#ebar');bar.firstElementChild.style.height=e.win+'%';
  vgo(0,false);autoplay();
}
function autoplay(){clearTimeout(vTimer);const st=()=>{if(!MODE||MODE.type!=='var'||MODE.k>=MODE.mv.length)return;vgo(MODE.k+1);vTimer=setTimeout(st,950)};vTimer=setTimeout(st,700)}
function vgo(k,anim=true){
  const V=MODE;k=Math.max(0,Math.min(V.mv.length,k));const prev=V.k;V.k=k;const o={};
  if(k>0){const m=V.mv[k-1];o.hl=[m.from,m.to];if(/[+#]$/.test(m.san))o.check=kingSq(V.fens[k]);if(k===1)o.badge=[m.to,'best'];if(anim&&k===prev+1)o.anim=animFor(m)}
  if(anim&&k===prev-1)o.anim=animFor(V.mv[prev-1],true);
  if(k===0)o.arrow=[V.mv[0].from,V.mv[0].to];
  board.set(V.fens[k],o);info();
}
/* найди лучший ход сам */
function startTry(i){clearTimeout(vTimer);MODE={type:'try',i,sel:null,state:'wait',fen:null,played:null};board.el.classList.add('try');tryRender();info()}
function tryRender(){const T=MODE,fen=T.fen||A.fens[T.i],o={};if(T.sel){o.sel=T.sel;o.dots=new Chess(fen).moves({square:T.sel,verbose:true}).map(m=>m.to)}if(T.played)o.hl=[T.played.from,T.played.to];board.set(fen,o)}
board.onSquare=sq=>{
  if(!A)return;
  if(MODE&&MODE.type==='try'){
    if(MODE.state!=='wait')return;
    const T=MODE,fen=A.fens[T.i],c=new Chess(fen),turn=fen.split(' ')[1];
    if(T.sel&&c.moves({square:T.sel,verbose:true}).some(m=>m.to===sq)){
      const m=c.move({from:T.sel,to:sq,promotion:'q'});T.sel=null;T.state='check';T.fen=c.fen();T.played=m;
      board.set(T.fen,{hl:[m.from,m.to],anim:animFor(m)});info();judgeTry(T);return;
    }
    const p=c.get(sq);T.sel=p&&p.color===turn&&T.sel!==sq?sq:null;tryRender();return;
  }
  if(!MODE||MODE.type==='var'){
    const fen=MODE?MODE.fens[MODE.k]:A.fens[ply],c=new Chess(fen),p=c.get(sq);
    if(!p||p.color!==fen.split(' ')[1]||c.game_over())return;
    const bookOk=!MODE&&(ply===0||A.cls[ply-1]==='book');
    startPlay(fen,bookOk,MODE?null:A.ev[ply]);MODE.sel=sq;prender();return;
  }
  if(MODE.type==='play'){
    const P=MODE;if(P.thinking)return;
    const fen=P.fens[P.k],c=new Chess(fen);
    if(P.sel&&c.moves({square:P.sel,verbose:true}).some(m=>m.to===sq)){const m=c.move({from:P.sel,to:sq,promotion:'q'});doMove(P,m,c.fen(),false);return}
    const p=c.get(sq);P.sel=p&&p.color===fen.split(' ')[1]&&P.sel!==sq?sq:null;prender();
  }
};
/* ---------- своя игра: ходишь сам, движок сразу оценивает ---------- */
const EVN=new Map(),EVP=new Map();
function ensureEv(fen){
  if(!EVP.has(fen))EVP.set(fen,(async()=>{
    await Eng.init();
    const r=term(fen)||await Eng.eval(fen,Math.min(12,+$('#depth').value));
    const e={win:winW(fen,r),txt:evTxt(fen,r),best:r.best,pv:r.pv||[],win2:r.second?winW(fen,r.second):null};
    EVN.set(fen,e);return e;
  })().catch(err=>{EVP.delete(fen);throw err}));
  return EVP.get(fen);
}
let autoReply=store.get('autoReply')==='1';
function startPlay(fen,bookOk,seed){
  clearTimeout(vTimer);
  if(seed&&!EVN.has(fen)){EVN.set(fen,seed);EVP.set(fen,Promise.resolve(seed))}
  const P={type:'play',fens:[fen],moves:[],k:0,sel:null,baseBook:bookOk,thinking:false};
  MODE=P;board.el.classList.add('try');prender();
  ensureEv(fen).then(()=>{if(MODE===P&&P.k===0)prender()}).catch(()=>{P.err=true;if(MODE===P)info()});
}
function prender(anim){
  const P=MODE,k=P.k,fen=P.fens[k],o={},e=EVN.get(fen);
  if(k>0){const m=P.moves[k-1];o.hl=[m.from,m.to];if(/[+#]$/.test(m.san))o.check=kingSq(fen);if(m._k)o.badge=[m.to,m._k]}
  if(anim)o.anim=anim;
  if(P.sel){o.sel=P.sel;o.dots=new Chess(fen).moves({square:P.sel,verbose:true}).map(x=>x.to)}
  else if($('#showBest').checked&&e&&e.best&&e.best!=='(none)'&&!P.thinking)o.arrow=[e.best.slice(0,2),e.best.slice(2,4)];
  board.set(fen,o);
  const bar=$('#ebar');bar.classList.toggle('fl',board.flip);if(e)bar.firstElementChild.style.height=e.win+'%';
  info();
}
function pgo(k){
  const P=MODE;k=Math.max(0,Math.min(P.moves.length,k));const prev=P.k;if(k===prev)return;P.k=k;P.sel=null;
  prender(k===prev+1?animFor(P.moves[k-1]):k===prev-1?animFor(P.moves[prev-1],true):null);
}
async function doMove(P,m,fa,byEngine){
  const j=P.k;P.fens.length=j+1;P.moves.length=j;P.moves.push(m);P.fens.push(fa);P.k=j+1;P.sel=null;m._eng=byEngine;
  prender(animFor(m));
  const fb=P.fens[j];
  try{await ensureEv(fb);await ensureEv(fa)}catch(e){P.err=true;if(MODE===P)info();return}
  if(MODE!==P||P.moves[j]!==m)return;
  const prevK=j?P.moves[j-1]._k:null,bookOk=(j===0?P.baseBook:prevK==='book')&&BOOK&&BOOK.has(posKey(fa));
  const r=rate(m,fb,EVN.get(fb),fa,EVN.get(fa),prevK,bookOk);m._k=r.k;m._loss=r.loss;
  if(P.k===j+1)prender();else info();
  if(!byEngine&&autoReply&&P.k===j+1&&!new Chess(fa).game_over())engineMove(P);
}
async function engineMove(P){
  const fen=P.fens[P.k];if(new Chess(fen).game_over())return;
  P.thinking=true;P.sel=null;info();
  let e;try{e=await ensureEv(fen)}catch(err){P.thinking=false;P.err=true;if(MODE===P)info();return}
  P.thinking=false;
  if(MODE!==P||P.fens[P.k]!==fen||!e.best||e.best==='(none)'){if(MODE===P)info();return}
  const c=new Chess(fen),m=c.move({from:e.best.slice(0,2),to:e.best.slice(2,4),promotion:e.best[4]});
  if(m)doMove(P,m,c.fen(),true);
}
function undoMove(P){
  if(!P.k)return;
  let back=1;if(autoReply&&P.moves[P.k-1]._eng&&P.k>1)back=2;
  const last=P.moves[P.k-1];P.k-=back;P.fens.length=P.k+1;P.moves.length=P.k;P.sel=null;
  prender(back===1?animFor(last,true):null);
}
function playInfo(){
  const P=MODE,k=P.k,fen=P.fens[k],e=EVN.get(fen),g=new Chess(fen),side=fen.split(' ')[1]==='w'?'белых':'чёрных';
  const evs=e?'<span class="ev">'+esc(e.txt)+'</span>':'';
  let head,body;
  if(k===0){head='<b>Своя игра</b>'+evs;body='Нажми на фигуру и сходи — движок сразу оценит ход. Ходить можно за обе стороны. Сейчас ход '+side+'.'}
  else{
    const m=P.moves[k-1],c=m._k,n=P.fens[k-1].split(' ')[5];
    head=(c?ico(c):'')+'<b>'+n+(m.color==='w'?'. ':'… ')+esc(m.san)+'</b>'+(c?'<span class="lbl c-'+c+'">'+K[c].n+'</span>':'')+evs;
    if(!c)body='<span class="small">Движок оценивает ход…</span>';
    else if(c==='book')body='Теоретический ход.';
    else{
      body=(m._eng?'Ход движка. ':'')+K[c].t;
      if(['inacc','mist','miss','blun'].includes(c)){const pe=EVN.get(P.fens[k-1]),bs=pe&&sanOf(P.fens[k-1],pe.best);body+=' Шансы на победу упали на '+m._loss.toFixed(1)+' п.п.'+(bs?' Лучше было <b>'+esc(bs)+'</b>.':'')}
    }
  }
  if(g.in_checkmate())body+=' <b>Мат.</b>';else if(g.in_stalemate())body+=' <b>Пат.</b>';else if(g.in_draw())body+=' <b>Ничья.</b>';
  else if(k>0&&!P.thinking)body+=' <span class="small">Ход '+side+'.</span>';
  if(P.thinking)body+=' <span class="small">Движок думает над ответом…</span>';
  if(P.err)body+=' <span class="small">Движок не запустился — проверь интернет.</span>';
  const chips=P.moves.map((m,j)=>{const n=P.fens[j].split(' ')[5];return '<button class="chip'+(P.k===j+1?' on':'')+'" data-pk="'+(j+1)+'">'+(m._k&&SHOW.has(m._k)?ico(m._k):'')+(m.color==='w'?n+'. ':(j===0?n+'… ':''))+esc(m.san)+'</button>'}).join('');
  return '<div class="ih">'+head+'</div><div class="ib">'+body+'</div>'+(chips?'<div class="chips">'+chips+'</div>':'')
   +'<div class="acts"><button class="ghost" data-act="pprev" aria-label="Ход назад">&lsaquo;</button><button class="ghost" data-act="pnext" aria-label="Ход вперёд">&rsaquo;</button>'
   +'<button class="ghost" data-act="pundo"'+(k?'':' disabled')+'>Отменить ход</button><button class="ghost" data-act="peng"'+(g.game_over()||P.thinking?' disabled':'')+'>Ход движка</button>'
   +'<label class="tgl"><input type="checkbox" data-act="pauto"'+(autoReply?' checked':'')+'> Движок отвечает</label>'
   +'<button class="btn" data-act="exit">Вернуться к партии</button></div>';
}
async function judgeTry(T){
  const i=T.i,e0=A.ev[i],m=T.played,uci=m.from+m.to+(m.promotion||'');
  let k,loss=0;
  if(uci===e0.best)k='best';
  else{
    try{await Eng.init()}catch(e){T.state='wait';info();return}
    const r=term(T.fen)||await Eng.eval(T.fen,10);if(MODE!==T)return;
    const pov=x=>m.color==='w'?x:100-x;loss=Math.max(0,pov(e0.win)-pov(winW(T.fen,r)));
    k=loss<2?'excellent':loss<5?'good':loss<10?'inacc':loss<20?'mist':'blun';
  }
  T.state='done';T.k=k;T.loss=loss;T.ok=loss<2;
  board.set(T.fen,{hl:[m.from,m.to],badge:[m.to,k]});info();
}
$('#info').addEventListener('change',e=>{if(e.target.dataset.act!=='pauto')return;autoReply=e.target.checked;store.set('autoReply',autoReply?'1':'0');const P=MODE;if(autoReply&&P&&P.type==='play'&&P.k>0&&!P.thinking&&!P.moves[P.k-1]._eng&&P.k===P.moves.length)engineMove(P)});
$('#info').addEventListener('click',e=>{
  const b=e.target.closest('[data-act],[data-vk],[data-pk]');if(!b||!A)return;
  if(b.dataset.vk){clearTimeout(vTimer);vgo(+b.dataset.vk,false);return}
  if(b.dataset.pk){pgo(+b.dataset.pk);return}
  const a=b.dataset.act;
  if(a==='pauto')return;
  if(MODE&&MODE.type==='play'){const P=MODE;if(a==='pprev'){pgo(P.k-1);return}if(a==='pnext'){pgo(P.k+1);return}if(a==='pundo'){undoMove(P);return}if(a==='peng'){engineMove(P);return}}
  if(a==='var')startVar(ply-1);
  else if(a==='try')startTry(ply-1);
  else if(a==='exit')go(ply,false);
  else if(a==='vprev'){clearTimeout(vTimer);vgo(MODE.k-1)}
  else if(a==='vnext'){clearTimeout(vTimer);vgo(MODE.k+1)}
  else if(a==='vplay'){vgo(0,false);autoplay()}
  else if(a==='retry'){Object.assign(MODE,{state:'wait',fen:null,sel:null,played:null});tryRender();info()}
  else if(a==='showbest')startVar(MODE.i);
});
/* примерный рейтинг по точности (своя шкала, не формула chess.com) */
const RP=[[0,100],[40,300],[50,500],[60,800],[70,1200],[80,1700],[85,2000],[90,2350],[95,2750],[100,3100]];
function estRating(a){for(let j=1;j<RP.length;j++)if(a<=RP[j][0]){const [x0,y0]=RP[j-1],[x1,y1]=RP[j];return Math.round((y0+(y1-y0)*(a-x0)/(x1-x0))/50)*50}return 3100}
/* категория одного хода: m — ход, fb/fa — позиции до и после, e0/e1 — их оценки */
function rate(m,fb,e0,fa,e1,prevK,isBook){
  const c=m.color,pov=w=>c==='w'?w:100-w;
  const before=pov(e0.win),after=pov(e1.win),loss=Math.max(0,before-after);
  const isBest=m.from+m.to+(m.promotion||'')===e0.best;
  let k;
  if(isBook)k='book';
  else if(new Chess(fb).moves().length===1)k='forced';
  else{
    const sac=(isBest||loss<2)&&before<97&&after>=45&&mat(playPv(fa,e1.pv||[],6),c)-mat(fb,c)<=-2;
    const second=e0.win2==null?null:pov(e0.win2);
    if(sac)k='brilliant';
    else if(isBest&&second!=null&&before-second>=15&&before>=30)k='great';
    else if(isBest)k='best';
    else if(loss<2)k='excellent';
    else if(loss<5)k='good';
    else if((prevK==='mist'||prevK==='blun'||prevK==='miss')&&loss>=10&&after>=30)k='miss';
    else k=loss<10?'inacc':loss<20?'mist':'blun';
  }
  return {k,loss};
}
function classify(){
  const cnt={w:{},b:{}},sum={w:[],b:[]},own={w:[],b:[]};
  A.moves.forEach((m,i)=>{
    const c=m.color,{k,loss}=rate(m,A.fens[i],A.ev[i],A.fens[i+1],A.ev[i+1],A.cls[i-1],i<A.book.ply);
    A.cls[i]=k;A.loss[i]=loss;cnt[c][k]=(cnt[c][k]||0)+1;
    const ac=Math.max(0,Math.min(100,103.1668*Math.exp(-0.04354*loss)-3.1669));sum[c].push(ac);if(k!=='book'&&k!=='forced')own[c].push(ac);
  });
  const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
  A.acc={w:avg(sum.w),b:avg(sum.b)};A.rating={w:own.w.length>=6?estRating(avg(own.w)):null,b:own.b.length>=6?estRating(avg(own.b)):null};A.cnt=cnt;A.done=true;
}
const cache=new Map();
async function analyze(){
  const my=++token,G=A,key=G.meta.pgn+'|'+$('#depth').value;
  if(cache.has(key)){G.ev=cache.get(key);done(G);return}
  const pr=$('#prog i'),pt=$('#progTxt');pr.style.width='0';pt.textContent='Загружаю Stockfish…';
  try{await Eng.init()}catch(e){pt.textContent='Не удалось запустить движок. Проверь интернет и обнови страницу.';return}
  const d=+$('#depth').value,N=G.fens.length;
  for(let i=0;i<N;i++){
    const fen=G.fens[i];const r=term(fen)||await Eng.eval(fen,d);
    if(my!==token)return;
    G.ev[i]={win:winW(fen,r),txt:evTxt(fen,r),best:r.best,pv:r.pv||[],win2:r.second?winW(fen,r.second):null};
    pr.style.width=(100*(i+1)/N)+'%';pt.textContent='Stockfish оценивает позицию '+(i+1)+' из '+N;
    drawGraph();if(i===ply)refresh();
  }
  cache.set(key,G.ev);done(G);
}
function done(G){classify();$('#prog i').style.width='100%';$('#progTxt').textContent='Готово: '+G.moves.length+' ходов оценено на глубине '+$('#depth').value;renderPlayers();renderMoves();refresh()}

/* график */
const gsv=$('#graph');
function drawGraph(){
  const W=gsv.clientWidth,H=gsv.clientHeight;if(!A||!W)return;
  const N=A.fens.length-1||1,pts=A.ev.map((e,i)=>[i/N*W,H*(1-e.win/100)]);
  const line=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
  const area=pts.length?line+'L'+pts[pts.length-1][0].toFixed(1)+' '+H+'L0 '+H+'Z':'';
  let dots='';A.cls.forEach((c,i)=>{if(['brilliant','great','inacc','mist','miss','blun'].includes(c)&&pts[i+1])dots+='<circle cx="'+pts[i+1][0].toFixed(1)+'" cy="'+pts[i+1][1].toFixed(1)+'" r="5" fill="var(--k-'+c+')" stroke="#2b2019" stroke-width="2"/>'});
  const cx=(ply/N*W).toFixed(1);
  gsv.innerHTML='<rect width="'+W+'" height="'+H+'" class="gb"/><path d="'+area+'" class="ga"/><line x1="0" x2="'+W+'" y1="'+H/2+'" y2="'+H/2+'" class="gm"/><path d="'+line+'" class="gl"/>'+dots+'<line class="gc" x1="'+cx+'" x2="'+cx+'" y1="0" y2="'+H+'"/>';
}
const gro=new ResizeObserver(drawGraph);gro.observe(gsv);
$('#gfig').addEventListener('click',e=>{if(!A)return;const r=gsv.getBoundingClientRect();go(Math.round((e.clientX-r.left)/r.width*(A.fens.length-1)))});

/* управление */
$('#moves').addEventListener('click',e=>{const b=e.target.closest('.mv');if(b)go(+b.dataset.p)});
$('#bStart').onclick=()=>go(0,false);$('#bEnd').onclick=()=>go(A?A.fens.length-1:0,false);
const step=d=>{if(MODE&&MODE.type==='var'){clearTimeout(vTimer);vgo(MODE.k+d)}else if(MODE&&MODE.type==='play')pgo(MODE.k+d);else go(ply+d)};
$('#bPrev').onclick=()=>step(-1);$('#bNext').onclick=()=>step(1);
{let sx=0,sy=0,st=0;const bd=$('#board');
 bd.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now()},{passive:true});
 bd.addEventListener('touchend',e=>{if(!A||(MODE&&MODE.type==='try'))return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Date.now()-st<600&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1)},{passive:true});}
$('#bFree').onclick=()=>{if(!A)return;startPlay(START,true,null)};
$('#bFlip').onclick=()=>{board.toggle();if(!MODE)go(ply,false);else if(MODE.type==='var')vgo(MODE.k,false);else if(MODE.type==='play')prender();else tryRender()};
$('#showBest').onchange=()=>{if(!MODE)go(ply,false);else if(MODE.type==='play')prender()};
$('#depth').onchange=()=>{if(A&&started){clearTimeout(vTimer);MODE=null;board.el.classList.remove('try');A.ev=[];A.cls=[];for(let i=0;i<A.book.ply;i++)A.cls[i]='book';A.done=false;A.acc=null;renderPlayers();renderMoves();analyze()}};
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='Escape'&&MODE){go(ply,false);return}if(MODE&&MODE.type==='try')return;if(e.key==='ArrowRight'){step(1);e.preventDefault()}else if(e.key==='ArrowLeft'){step(-1);e.preventDefault()}else if(MODE&&MODE.type==='play'){if(e.key==='Home')pgo(0);else if(e.key==='End')pgo(MODE.moves.length)}else if(e.key==='Home')go(0,false);else if(e.key==='End'&&A)go(A.fens.length-1,false)});

/* список партий */
function renderList(list){
  $('#glist').innerHTML=list.map((g,i)=>'<button class="gm-card '+(g.out||'')+'" data-i="'+i+'" style="animation-delay:'+(i*0.05)+'s"><span class="small">'+esc([g.tc,g.date].filter(Boolean).join(' · '))+'</span><strong>'+esc(g.title||(g.white+' — '+g.black))+'</strong><span>'+esc(g.white)+(g.wr?' ('+esc(g.wr)+')':'')+' — '+esc(g.black)+(g.br?' ('+esc(g.br)+')':'')+'</span><span class="r">'+esc(g.outTxt||g.res)+'</span></button>').join('');
  $('#glist').onclick=e=>{const b=e.target.closest('.gm-card');if(!b)return;const g=list[+b.dataset.i];if(openGame(g,g.me==='b')!==false)glide($('#analysis'))};
}
renderList(DEMO);

const DRAWS=['agreed','repetition','stalemate','insufficient','50move','timevsinsufficient'];
const TC={bullet:'Пуля',blitz:'Блиц',rapid:'Рапид',daily:'Заочные',classical:'Классика'};
function fromApi(g,nick){
  const me=g.white.username.toLowerCase()===nick?'w':'b',mine=me==='w'?g.white:g.black,opp=me==='w'?g.black:g.white;
  const out=mine.result==='win'?'win':DRAWS.includes(mine.result)?'draw':'loss';
  const d=new Date(g.end_time*1000);
  return {white:g.white.username,black:g.black.username,wr:String(g.white.rating||''),br:String(g.black.rating||''),pgn:g.pgn,me,out,
    outTxt:{win:'Победа',draw:'Ничья',loss:'Поражение'}[out]+(me==='w'?' белыми':' чёрными'),
    title:'против '+opp.username,tc:TC[g.time_class]||g.time_class,date:d.toLocaleDateString('ru-RU',{day:'numeric',month:'short',year:'numeric'})};
}
function cleanNick(raw){
  let s=String(raw||'').normalize('NFKC').replace(/[​-‍﻿ ]/g,'').trim();
  const m=s.match(/chess\.com\/(?:[a-z]{2}\/)?(?:member|profile|games\/archive|stats\/[a-z\/]+)\/([^\/?#\s]+)/i);
  if(m)s=decodeURIComponent(m[1]);
  return s.replace(/^@/,'').trim().toLowerCase();
}
async function getJSON(url){
  let r;
  try{r=await fetch(url,{cache:'no-store'})}catch(e){const x=new Error('net');x.url=url;throw x}
  if(!r.ok){const x=new Error('http');x.status=r.status;x.url=url;throw x}
  return r.json();
}
async function loadNick(raw){
  const nick=cleanNick(raw),st=$('#status');
  const say=(t,url)=>{st.innerHTML=esc(t)+(url?' <a href="'+esc(url)+'" target="_blank" rel="noopener">Открыть ответ chess.com</a>':'')};
  if(!/^[a-z0-9_-]{3,25}$/.test(nick)){say('Ник на chess.com — от 3 до 25 латинских букв, цифр, _ или -. Можно вставить и ссылку на профиль.');return}
  $('#nick').value=nick;store.set('nick',nick);say('Ищу игрока '+nick+'…');
  const api='https://api.chess.com/pub/player/'+encodeURIComponent(nick);
  try{
    try{await getJSON(api)}catch(e){
      if(e.status===404){say('chess.com ответил «404 — нет такого игрока» для ника «'+nick+'». Проверь написание: это имя из адреса профиля chess.com/member/…, а не отображаемое имя.',api);return}
      throw e;
    }
    say('Игрок найден, загружаю архив партий…');
    let arc;
    try{arc=(await getJSON(api+'/games/archives')).archives||[]}catch(e){
      if(e.status===404){say('Профиль есть, но chess.com не отдаёт архив партий (ошибка 404 на их стороне). Попробуй позже или вставь PGN ниже.',api+'/games/archives');return}
      throw e;
    }
    if(!arc.length){say('У игрока пока нет сыгранных партий');return}
    let games=[];
    for(const u of arc.slice(-3).reverse()){const j=await getJSON(u);games=games.concat((j.games||[]).filter(x=>x.rules==='chess'&&x.pgn).reverse());if(games.length>=30)break}
    if(!games.length){say('За последние месяцы нет партий в обычные шахматы');return}
    games=games.slice(0,30).map(g=>fromApi(g,nick));
    $('#gTitle').textContent='Последние партии '+nick;$('#gNote').textContent='Нажми на партию, чтобы разобрать её.';
    renderList(games);say('Загружено партий: '+games.length);
    glide($('#games'));
  }catch(e){
    if(e.status===403)say('chess.com отклонил запрос (403). Обычно так бывает без User-Agent с контактами разработчика — понадобится сервер-прослойка.',e.url);
    else if(e.status===429)say('chess.com просит подождать (слишком много запросов). Попробуй через минуту.');
    else if(e.status)say('chess.com ответил ошибкой '+e.status+'.',e.url);
    else say('Не получилось связаться с chess.com. В окне Claude страница работает в песочнице без доступа к другим сайтам: открой index.html в браузере, или вставь PGN партии ниже.');
  }
}
$('#nickForm').addEventListener('submit',e=>{e.preventDefault();loadNick($('#nick').value)});
const saved=store.get('nick');if(saved)$('#nick').value=saved;
$('#pgnGo').onclick=()=>{const t=$('#pgnIn').value.trim();$('#pgnErr').textContent='';if(!t){$('#pgnErr').textContent='Вставь текст PGN';return}
  if(openGame({pgn:t,tc:'Своя партия'})!==false)glide($('#analysis'))};

/* появление и автозапуск */
let started=false;
const rvo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvo.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>rvo.observe(el));
if(ok){
  openGame(DEMO[0],false);
  const ao=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&!started){started=true;ao.disconnect();analyze()}},{threshold:.2});
  ao.observe($('#board'));
}else{$('#progTxt').textContent='Не загрузилась библиотека chess.js — проверь интернет.'}
}
