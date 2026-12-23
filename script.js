const $ = selector => document.querySelector(selector);
const root = document.documentElement;
let en = navigator.language.slice(0,2) !== 'es';
try {
  const saved = localStorage.getItem('portfolio_lang');
  if (saved) en = saved === 'en';
} catch {}
const t = (es, english) => en ? english : es;
const git = 'https://github.com/ifernandez89/';
const web = 'https://ifernandez89.github.io/';
const questions = projects.filter(p => p[9]);
let current = 0, filter = 'all';

function showQuestion(step = 0) {
  current = (current + step + questions.length) % questions.length;
  const p = questions[current];
  $('#position').textContent = '0'+(current+1)+' / 06  ·  '+p[1];
  $('#question').textContent = t(p[9],p[10])+' ↘';
  $('#question').href = '#'+p[0];
  $('aside').style.setProperty('--ink',p[3]);
  draw($('canvas'),0);
}
$('#next').onclick = () => showQuestion(1);
$('#prev').onclick = () => showQuestion(-1);
let startX;
$('aside').addEventListener('touchstart', e => startX = e.touches[0].clientX,{passive:true});
$('aside').addEventListener('touchend', e => {
  const dx = startX - e.changedTouches[0].clientX;
  if (Math.abs(dx)>52) showQuestion(Math.sign(dx));
});
$('#question').onclick = () => select('all');
function select(key) {
  filter = key;
  document.querySelectorAll('#filters button').forEach(b => b.setAttribute('aria-pressed',b.value === key));
  projects.forEach(([id,,tags]) => {
    $('#'+id).hidden = key !== 'all' && !tags.split(' ').includes(key);
  });
}
function links(id,repo,demo) {
  const a = (href,label) => '<a href="'+href+'">'+label+' ↗</a>';
  const extras = {
    jarbees:a(git+'productos_crud_frd','Frontend'),
    archeoscope:a('https://www.youtube.com/watch?v=t3qUjLpuhYc',t('Tráiler','Trailer'))+a('https://www.behance.net/gallery/191229561/Portfolio-artistico',t('Arte · Paola Quagliano','Art · Paola Quagliano')),
    mate:a(web+'mate/','Mate'),
    origins:a(git+repo+'/tree/main/benchmarks/tf-002','TF-002')
  };
  return (demo ? a(web+demo,id==='mate'?t('Jugar en PC','Play on PC'):t('Abrir','Open')):'')+
    a(git+repo,['night','retro'].includes(id)?t('Código y créditos','Code & credits'):t('Código','Code'))+(extras[id]||'');
}
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const visible = new Set();
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      visible.add(entry.target);
      draw(entry.target,0);
    } else visible.delete(entry.target);
  }
  schedule();
});
observer.observe($('canvas'));
function render() {
  root.lang = root.dataset.lang = t('es','en');
  $('#lang').textContent = t('EN','ES');
  $('#lang').lang = t('en','es');
  document.querySelectorAll('[data-placeholder-en]').forEach(el => el.placeholder = t(el.dataset.placeholderEs,el.dataset.placeholderEn));
  $('#filters').replaceChildren();
  const labels = {all:t('Todos','All'),ai:t('IA','AI'),worlds:'3D',games:t('Juegos','Games'),research:t('Investigación','Research'),media:'Multimedia',apps:'Apps'};
  for (const [key,label] of Object.entries(labels)) {
    const button = document.createElement('button');
    button.value = key;
    button.textContent = label;
    button.onclick = () => select(key);
    $('#filters').append(button);
  }
  document.querySelectorAll('#grid canvas').forEach(c => {observer.unobserve(c); visible.delete(c)});
  $('#grid').replaceChildren();
  for (const [id,name,,color,repo,demo,stack,es,english,q,qe] of projects) {
    const card = document.createElement('article');
    card.id = id;
    card.style.setProperty('--ink',color);
    const art = id==='archeoscope' ? '<img src="fotos/archeoscope_1.jpg" alt="" loading="lazy">' : '<canvas width="640" height="320" aria-hidden="true"></canvas>';
    card.innerHTML = '<a class="art" aria-label="'+name+'" href="'+(demo?web+demo:git+repo)+'">'+art+
      (['bee','pulse'].includes(id)?'<b>'+t('En desarrollo','In development')+'</b>':'')+'</a>'+
      '<div class="copy"><small>'+stack+'</small><h3>'+name+'</h3><p>'+t(es,english)+'</p>'+
      (q?'<blockquote>'+t(q,qe)+'</blockquote>':'')+'<div class="links">'+links(id,repo,demo)+'</div></div>';
    $('#grid').append(card);
    if (card.querySelector('canvas')) observer.observe(card.querySelector('canvas'));
  }
  showQuestion();
  select(filter);
}
$('#lang').onclick = () => {
  en = !en;
  try {localStorage.setItem('portfolio_lang',t('es','en'))} catch {}
  render();
};
$('#pdf').onclick = () => window.print();
$('#about').ontoggle = () => {
  if (!$('#about').open || $('#viewer')) return;
  const script = document.createElement('script');
  script.type = 'module';
  script.id = 'viewer';
  script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js';
  document.head.append(script);
};

// Original procedural covers. Draw only visible canvases, at most 24 fps.
function draw(canvas,time) {
  const ctx = canvas.getContext('2d');
  const id = canvas.closest('article')?.id || 'hero';
  const ink = getComputedStyle(canvas).getPropertyValue('--ink').trim();
  const {PI,sin,cos} = Math;
  ctx.setTransform(canvas.width/640,0,0,canvas.width/640,canvas.width/2,canvas.height/2);
  ctx.clearRect(-320,-160,640,320);
  ctx.strokeStyle = ctx.fillStyle = ink;
  ctx.lineWidth = 2;
  function oval(x,y,w,h=w,r=0,fill=false) {
    ctx.beginPath();ctx.ellipse(x,y,w,h,r,0,2*PI);
    fill ? ctx.fill() : ctx.stroke();
  }
  function line(x,y,a,b) {
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();
  }
  ctx.globalAlpha=.4;
  for(let i=0;i<90;i++) oval((i*149)%640-320,150*sin(i*37),i%3*.55+.4,1,0,true);
  ctx.globalAlpha=1;
  if (id==='hero'||id==='pulse'||id==='jarbees') {
    const count = id==='jarbees'?43:460;
    for(let i=0;i<count;i++) {
      const a=i*2.4+time*.32, z=1-2*i/count, r=Math.sqrt(1-z*z);
      const x=135*r*cos(a), y=z*121+24*r*sin(a);
      ctx.globalAlpha=.6+.38*sin(a);
      if (id==='jarbees') {
        line(x,y,135*r*cos(a+2.4),y+24*r*(sin(a+2.4)-sin(a))-6);
        line(x,y,0,0);
        oval(x,y,5,5,0,true);
      } else if(id==='pulse') {
        const radius=85+32*sin(5*a+time)+19*cos(3*a-time)+i%13;
        oval(radius*cos(a),radius*sin(a),2.5,2.5,0,true);
      } else oval(x,y,2.6,2.6,0,true);
    }
    ctx.globalAlpha=.8;
    if(id==='hero') oval(0,0,213,54,-.34+.1*sin(time));
  } else if(id==='herbarium') {
    ctx.rotate(-.33+.04*sin(time));
    line(0,143,0,-112);
    for(let i=0;i<6;i++) for(const side of [-1,1]) {
      const y=102-i*38,w=110-i*12;
      ctx.beginPath();ctx.moveTo(0,y);
      ctx.quadraticCurveTo(side*w*.4,y-60,side*w,y-49);
      ctx.quadraticCurveTo(side*w*.56,y+10,0,y);ctx.stroke();
      line(0,y,side*w*.78,y-39);
    }
    oval(0,-120,10,26);
  } else if(id==='bee') {
    oval(115,-62,53,53,0,true);
    for(let i=0;i<5;i++) for(let x=-320;x<320;x+=4) {
      const y=45+i*24+24*sin(x*.019+i+time*.24)+12*cos(x*.035+i);
      ctx.globalAlpha=.2+i*.13;line(x,y,x,160);
    }
    ctx.globalAlpha=1;ctx.translate(-38,-25+8*sin(time*2));
    oval(-20,-35,19,40,-.7+.25*sin(time*12));
    oval(12,-35,17,37,.6);oval(0,0,45,26);oval(42,-6,16,16,0,true);
    ctx.lineWidth=10;line(-17,-21,-17,21);line(6,-24,6,24);
  } else if(id==='mate') {
    for(let i=0;i<64;i++) if((i+Math.floor(i/8))%2===0) {
      ctx.globalAlpha=.28;ctx.fillRect(i%8*36-144,Math.floor(i/8)*36-144,36,36);
    }
    ctx.globalAlpha=1;ctx.font='76px serif';
    ctx.fillText('♞',-104+72*(.5+.5*cos(time)),86-36*(.5+.5*cos(time)));
    ctx.fillText('♚',29,-42);
  } else if(id==='radio') {
    for(let i=-40;i<=40;i++){
      const h=5+105*Math.exp(-i*i/600)*Math.abs(sin(i*.3+time)*cos(i*.17-time));
      ctx.fillRect(i*7,-h,4,2*h);
    }
  } else if(id==='retro'||id==='tv') {
    ctx.lineWidth=6;ctx.beginPath();ctx.roundRect(-145,-95,290,180,23);ctx.stroke();
    line(-65,108,65,108);
    ctx.font='bold 44px monospace';ctx.textAlign='center';
    ctx.fillText(id==='tv'?'▶':'PLAY',0,11);
    ctx.globalAlpha=.25;
    for(let i=-85;i<80;i+=7)line(-135,i+time*10%7,135,i+time*10%7);
  } else if(id==='night') {
    for(let i=0;i<26;i++) {
      const w=150-i*5;ctx.globalAlpha=.3+.25*sin(i*.3-time);
      ctx.beginPath();ctx.moveTo(-w,160);ctx.lineTo(-w,35);
      ctx.quadraticCurveTo(-w,-w*.4,0,-w);ctx.quadraticCurveTo(w,-w*.4,w,35);
      ctx.lineTo(w,160);ctx.stroke();
    }
  } else {
    for(let i=0;i<42;i++){
      ctx.globalAlpha=.5+.4*cos(i*.22+time);
      if(id==='walls') oval(0,0,16+i*6,10+i*2,i*.055+time*.18);
      else {
        ctx.beginPath();
        for(let j=0;j<=150;j++){
          const a=j*2*PI/150,r=(i+1)*(5+sin(3*a)+.6*cos(6*a+time*.25));
          ctx.lineTo(r*cos(a)*1.35,r*sin(a));
        }
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha=1;
}
let pending=false,last=0;
function schedule(){
  if(pending||motion.matches||!visible.size||document.hidden)return;
  pending=true;
  requestAnimationFrame(now=>{
    pending=false;
    if(now-last>=1000/24){
      for(const c of visible)draw(c,now/1000);
      last=now;
    }
    schedule();
  });
}
motion.addEventListener('change',schedule);
document.addEventListener('visibilitychange',schedule);
render();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
if ('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('./sw.js');
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();
  $('#install').hidden=false;
  $('#install').onclick=()=>{event.prompt(); $('#install').hidden=true};
});
