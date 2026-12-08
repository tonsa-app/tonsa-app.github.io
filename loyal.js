// بطاقة الولاء: تستخدمها تذكرة الطلب (/o/) وصفحة البطاقة (/l/) والملصق وبوست انستقرام
// الأشكال من ci/stamp-art.py (نفسها في التطبيق)
const ART={"cup":[["r","a",16,8,68,13,6],["p","m",[21,21,79,21,71,95,29,95]],["p","a",[24,43,76,43,73,68,27,68]],["c","m",50,55.5,6]],"iced":[["r","m",47,0,7,26,3.5],["p","a",[20.0,34.0,20.5,29.8,21.8,25.8,24.0,22.0,27.0,18.6,30.7,15.6,35.0,13.2,39.7,11.4,44.8,10.4,50.0,10.0,55.2,10.4,60.3,11.4,65.0,13.2,69.3,15.6,73.0,18.6,76.0,22.0,78.2,25.8,79.5,29.8,80.0,34.0]],["r","a",16,32,68,8,4],["p","m",[21,40,79,40,71,96,29,96]],["p","a",[25,58,75,58,72,78,28,78]]],"burger":[["p","m",[10.0,48.0,10.6,42.1,12.4,36.4,15.4,31.0,19.4,26.1,24.3,22.0,30.0,18.6,36.3,16.1,43.1,14.5,50.0,14.0,56.9,14.5,63.7,16.1,70.0,18.6,75.7,22.0,80.6,26.1,84.6,31.0,87.6,36.4,89.4,42.1,90.0,48.0]],["c","a",36,30,2.6],["c","a",52,24,2.6],["c","a",64,33,2.6],["r","a",6,50,88,9,4.5],["r","a",12,62,76,12,6],["r","m",12,77,76,15,7]],"pizza":[["r","a",14,8,72,15,7.5],["p","m",[19,22,81,22,50,95]],["c","a",39,36,6.5],["c","a",61,38,6],["c","a",50,58,5.5]],"croissant":[["p","m",[5.6,59.6,7.8,53.0,10.8,46.8,14.8,41.1,19.4,36.1,24.7,31.9,30.6,28.5,36.8,26.0,43.3,24.5,50.0,24.0,56.7,24.5,63.2,26.0,69.4,28.5,75.3,31.9,80.6,36.1,85.2,41.1,89.2,46.8,92.2,53.0,94.4,59.6,74.4,69.1,73.0,65.9,71.2,62.9,68.9,60.2,66.3,57.8,63.4,55.7,60.3,54.1,57.0,53.0,53.5,52.2,50.0,52.0,46.5,52.2,43.0,53.0,39.7,54.1,36.6,55.7,33.7,57.8,31.1,60.2,28.8,62.9,27.0,65.9,25.6,69.1]],["p","a",[30,30,36,26,42,46,36,48]],["p","a",[47,22,54,22,53,44,47,44]],["p","a",[64,26,70,30,64,48,58,46]]],"donut":[["c","a",50,52,42],["p","m",[86.0,49.5,85.5,60.8,83.8,61.8,81.2,72.5,77.6,72.6,73.1,82.1,68.0,80.7,62.3,88.3,56.3,85.0,50.0,90.5,43.7,85.0,37.7,88.3,32.0,80.7,26.9,82.1,22.4,72.6,18.8,72.5,16.2,61.8,14.5,60.8,14.0,49.5,14.5,48.2,16.2,37.2,18.8,36.5,22.4,26.4,26.9,26.9,32.0,18.3,37.7,20.7,43.7,14.0,50.0,18.5,56.3,14.0,62.3,20.7,68.0,18.3,73.1,26.9,77.6,26.4,81.2,36.5,83.8,37.2,85.5,48.2,86.0,49.5]],["c","h",50,52,13],["r","a",30,30,9,4,2],["r","a",62,32,4,9,2],["r","a",68,58,9,4,2],["r","a",30,64,4,9,2],["r","a",46,76,9,4,2]],"icecream":[["p","a",[29,50,71,50,50,98]],["c","m",50,36,25],["c","m",33,50,8],["c","m",50,53,8],["c","m",67,50,8]],"car":[["p","m",[24,48,35,26,65,26,78,48]],["p","h",[31,46,39,31,48,31,48,46]],["p","h",[52,46,52,31,61,31,71,46]],["r","m",6,44,88,28,12],["c","a",27,72,12],["c","a",73,72,12],["c","h",27,72,4.5],["c","h",73,72,4.5]],"drop":[["p","m",[50,4,75.4,45.2,78.2,50.1,80.1,55.4,80.9,61.0,80.8,66.6,79.6,72.1,77.5,77.3,74.5,82.0,70.6,86.2,66.1,89.5,61.0,92.0,55.6,93.5,50.0,94.0,44.4,93.5,39.0,92.0,33.9,89.5,29.4,86.2,25.5,82.0,22.5,77.3,20.4,72.1,19.2,66.6,19.1,61.0,19.9,55.4,21.8,50.1,24.6,45.2]],["c","a",39,66,6]],"sparkle":[["p","m",[44.0,16.0,50.4,49.6,84.0,56.0,50.4,62.4,44.0,96.0,37.6,62.4,4.0,56.0,37.6,49.6]],["p","a",[80.0,3.0,83.2,16.8,97.0,20.0,83.2,23.2,80.0,37.0,76.8,23.2,63.0,20.0,76.8,16.8]]],"star":[["p","m",[50.0,8.0,61.8,37.8,93.7,39.8,69.0,60.2,77.0,91.2,50.0,74.0,23.0,91.2,31.0,60.2,6.3,39.8,38.2,37.8]]],"gift":[["r","m",12,40,76,56,6],["r","a",6,28,88,16,5],["r","a",44,28,12,68,2],["c","a",38,22,10],["c","a",62,22,10],["c","h",38,22,4],["c","h",62,22,4]],"heart":[["p","m",[50.0,35.4,50.1,34.5,50.7,32.1,52.2,28.6,55.0,24.7,59.0,21.0,64.1,18.4,70.0,17.3,76.0,18.1,81.5,20.6,86.0,24.8,89.0,30.2,90.0,36.4,89.0,43.0,86.0,49.6,81.5,56.1,76.0,62.2,70.0,68.0,64.1,73.4,59.0,78.4,55.0,82.9,52.2,86.7,50.7,89.6,50.1,91.5,50.0,92.1,49.9,91.5,49.3,89.6,47.8,86.7,45.0,82.9,41.0,78.4,35.9,73.4,30.0,68.0,24.0,62.2,18.5,56.1,14.0,49.6,11.0,43.0,10.0,36.5,11.0,30.2,14.0,24.8,18.5,20.6,24.0,18.1,30.0,17.3,35.9,18.4,41.0,21.0,45.0,24.7,47.8,28.6,49.3,32.1,49.9,34.5]]]};
const LoyalCard=(()=>{
  const hex=h=>{const v=parseInt(h.slice(1),16);return[(v>>16)&255,(v>>8)&255,v&255]};
  const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((c,i)=>Math.round(c+(y[i]-c)*t).toString(16).padStart(2,'0')).join('')};
  const lum=h=>{const[r,g,b]=hex(h);return(0.299*r+0.587*g+0.114*b)/255};
  const ok=h=>/^#[0-9a-fA-F]{6}$/.test(h||'');
  const esc=t=>String(t??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const STORE='https://mqwtgwqyohrrvfjqwtgm.supabase.co/storage/v1/object/public/loyalty/';
  const img=u=>(u||'').startsWith(STORE)?u:'';
  const lr=h=>{const c=hex(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
  const cr=(x,y)=>{const A=lr(x),B=lr(y);return(Math.max(A,B)+.05)/(Math.min(A,B)+.05)};

  // ألوان البطاقة (نفس LoyaltyPalette في التطبيق)
  // bg: البطاقة، strip: شريط الأختام، m: لون الختم، label: العناوين الصغيرة، ghost: الخانات الفاضية
  function palette(bg,accent,inkC){
    bg=ok(bg)?bg:'#121715';
    const light=lum(bg)>0.6;
    const ink=ok(inkC)?inkC:(light?'#1A1715':'#FFFFFF');
    const m=ok(accent)?accent:(light?'#1F1A17':'#F4EDE0');
    const a=lum(m)>0.5?mix(m,'#000000',0.32):mix(m,'#FFFFFF',0.38);
    const strip=mix(bg,ink,light?0.06:0.075);
    const lab=ok(accent)?m:(light?'#8A6424':'#D9BC84');
    return{bg,light,m,a,ink,strip,
      label:cr(lab,bg)>=3?lab:mix(ink,bg,0.3),
      ghost:mix(strip,ink,0.2),line:mix(strip,ink,0.34),
      dim:mix(bg,light?'#000000':'#FFFFFF',light?0.09:0.1)};
  }

  // الخطوط (كلها مجانية للاستخدام التجاري)
  const FONTS={plex:["IBM Plex Sans Arabic","IBM+Plex+Sans+Arabic:wght@400;600;700"],kufi:["Reem Kufi","Reem+Kufi:wght@400;700"],
    ruqaa:["Aref Ruqaa","Aref+Ruqaa:wght@400;700"],amiri:["Amiri","Amiri:wght@400;700"],cairo:["Cairo","Cairo:wght@400;700"],hand:["Marhey","Marhey:wght@400;700"]};
  const loaded={};
  function font(k){
    const f=FONTS[k]; if(!f) return '';
    if(!loaded[k]){loaded[k]=1;const l=document.createElement('link');l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${f[1]}&display=swap`;document.head.appendChild(l);}
    return `'${f[0]}'`;
  }

  // النقشات: مربع ٤٠×٤٠ يتكرر (تطلع في شريط الأختام بس)
  const PAT={
    dots:'<circle cx="10" cy="10" r="2.2"/><circle cx="30" cy="30" r="2.2"/>',
    checks:'<rect width="20" height="20"/><rect x="20" y="20" width="20" height="20"/>',
    beans:'<ellipse cx="12" cy="13" rx="5" ry="7.5" transform="rotate(30 12 13)"/><ellipse cx="32" cy="33" rx="5" ry="7.5" transform="rotate(-25 32 33)"/>',
    sadu:'<path d="M0 40L10 28L20 40ZM20 40L30 28L40 40Z"/><path d="M20 6L27 13L20 20L13 13Z"/><rect y="22" width="40" height="2"/>',
    najdi:'<path d="M0 0H20L10 12ZM20 40H40L30 28Z"/><rect x="17" y="17" width="6" height="6" transform="rotate(45 20 20)"/>',
    waves:'<path d="M0 12Q10 4 20 12T40 12M0 32Q10 24 20 32T40 32" fill="none" stroke-width="2.4"/>'
  };
  function patternUrl(k,ink){
    if(!PAT[k]) return '';
    const s=`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="${ink}" stroke="${ink}" opacity="0.1">${PAT[k]}</svg>`;
    return `url('data:image/svg+xml,${encodeURIComponent(s).replace(/'/g,'%27')}')`;
  }

  // المستويات (بعدد البطاقات اللي كمّلها): شارة معدنية بدون إيموجي
  const TIERS=[{min:6,ar:'ذهبي',en:'Gold',g:'#F7E7B0,#C9982F'},{min:3,ar:'فضي',en:'Silver',g:'#F4F6F8,#A7AFB9'},{min:1,ar:'برونزي',en:'Bronze',g:'#F0C29A,#9A582A'}];
  const tierOf=c=>{const done=(c.redeemed||0)+(c.rewards||0);return TIERS.find(t=>done>=t.min)||null};
  const nextTier=c=>{const done=(c.redeemed||0)+(c.rewards||0);const t=[...TIERS].reverse().find(t=>done<t.min);return t?{t,left:t.min-done}:null};
  const badgesOf=()=>[];

  // مفتوح الحين؟ (يدعم الدوام اللي يعدّي نص الليل)
  function hoursState(h){
    const m=/^(\d\d):(\d\d)-(\d\d):(\d\d)$/.exec(h||''); if(!m) return null;
    const o=+m[1]*60+ +m[2], c=+m[3]*60+ +m[4], d=new Date(), t=d.getHours()*60+d.getMinutes();
    const open=c>o?(t>=o&&t<c):(t>=o||t<c);
    return{open,from:m[1]+':'+m[2],to:m[3]+':'+m[4]};
  }

  // opt: {m, a, h} ألوان الأجزاء. h:'none' يشيل الثقوب
  function glyph(icon,on,p,size,opt){
    const parts=ART[icon]||ART.cup; let s='';
    for(const q of parts){
      const role=q[1];
      const fill=role==='h'?(opt&&opt.h||p.bg):(on?(role==='a'?(opt&&opt.a||p.a):(opt&&opt.m||p.m)):p.dim);
      if(fill==='none') continue;
      if(q[0]==='p'){let d='';for(let i=0;i<q[2].length;i+=2)d+=(i?'L':'M')+q[2][i]+' '+q[2][i+1];s+=`<path d="${d}Z" fill="${fill}"/>`}
      else if(q[0]==='c')s+=`<circle cx="${q[2]}" cy="${q[3]}" r="${q[4]}" fill="${fill}"/>`;
      else s+=`<rect x="${q[2]}" y="${q[3]}" width="${q[4]}" height="${q[5]}" rx="${q[6]}" fill="${fill}"/>`;
    }
    return `<svg viewBox="-2 -2 104 104" width="${size}" height="${size}" aria-hidden="true">${s}</svg>`;
  }

  // ميلان كل ختم (ثابت) عشان يبان مختوم باليد
  const ROT=[-6,4,-3,7,-5,2,-8,5,-2,6,-4,3,-7,1,-5,8,-3,4,-6,2];

  // خانة ختم: مختوم، فاضي، أو خانة المكافأة
  function stamp(i,n,goal,cfg,p,size,prev){
    const on=i<n, isLast=i===goal-1, last=cfg.last||'gift';
    const anim=on&&prev!=null&&i>=prev?` lc-in-${cfg.anim||'pop'}`:'';
    const on1=img(cfg.stamp_img), off1=img(cfg.stamp_off_img);
    let inner, cls='lc-st', st=`width:${size}px;height:${size}px`;
    if(on1){
      inner=`<img src="${esc(!on&&off1?off1:on1)}" alt="" class="lc-img${!on&&!off1?' lc-off':''}">`; cls+=' lc-st-img';
      if(on) st+=`;transform:rotate(${ROT[i%20]}deg)`;
    }else if(on){
      inner=glyph(cfg.icon,true,p,Math.round(size*.56),{m:p.bg,a:mix(p.bg,p.m,.42),h:p.m}); cls+=' lc-st-on';
      st+=`;transform:rotate(${ROT[i%20]}deg)`;
    }else if(isLast&&last!=='same'){
      inner=glyph(last==='star'?'star':'gift',true,p,Math.round(size*.5),{m:p.label,a:p.label,h:'none'}); cls+=' lc-st-goal'+(last==='star'?' lc-glow':'');
    }else{
      inner=glyph(cfg.icon,true,p,Math.round(size*.5),{m:p.ghost,a:p.ghost,h:'none'}); cls+=' lc-st-off';
    }
    return `<span class="${cls}${anim}" style="${st}">${inner}</span>`;
  }

  function stampsHTML(c,cfg,p,o,W){
    const goal=cfg.goal, n=Math.min(c.stamps,goal), lay=cfg.layout||'rows';
    if(lay==='circle'){
      const D=Math.min(W,236), r=D/2-22, size=Math.max(22,Math.min(40,Math.floor(2*Math.PI*r/goal*0.74)));
      let s=`<div class="lc-ring" style="width:${D}px;height:${D}px">`;
      for(let i=0;i<goal;i++){const a=-Math.PI/2+(o.ar?-1:1)*2*Math.PI*i/goal;s+=`<div class="lc-pos" style="left:${D/2+r*Math.cos(a)-size/2}px;top:${D/2+r*Math.sin(a)-size/2}px">${stamp(i,n,goal,cfg,p,size,o.prev)}</div>`;}
      return s+`<div class="lc-ring-mid"><b>${o.D(n)}</b><small>${o.ar?'من '+o.D(goal):'of '+goal}</small></div></div>`;
    }
    if(lay==='road'){
      const cols=5, rows=Math.ceil(goal/cols), pad=22, step=(W-pad*2)/(cols-1), H=rows*60, size=36;
      const P=[...Array(goal)].map((_,i)=>{const r=Math.floor(i/cols);let cc=r%2?cols-1-(i%cols):i%cols;if(o.ar)cc=cols-1-cc;return[pad+cc*step,30+r*60]});
      let d=`M${P[0][0]} ${P[0][1]}`;
      for(let i=1;i<P.length;i++){const[a,b]=[P[i-1],P[i]];if(a[1]!==b[1]){const k=a[0]>W/2?30:-30;d+=` C${a[0]+k} ${a[1]} ${b[0]+k} ${b[1]} ${b[0]} ${b[1]}`}else d+=` L${b[0]} ${b[1]}`}
      let s=`<div class="lc-road" style="width:${W}px;height:${H}px"><svg width="${W}" height="${H}" aria-hidden="true"><path d="${d}" fill="none" stroke="${p.line}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/></svg>`;
      P.forEach(([x,y],i)=>{s+=`<div class="lc-pos" style="left:${x-size/2}px;top:${y-size/2}px">${stamp(i,n,goal,cfg,p,size,o.prev)}</div>`});
      return s+'</div>';
    }
    const rows=goal<=5?1:goal<=12?2:3, per=Math.ceil(goal/rows), gap=10, size=Math.min(50,Math.floor((W-(per-1)*gap)/per));
    let g='<div class="lc-grid">';
    for(let r=0,i=0;r<rows;r++){g+='<div class="lc-row">';for(let k=0;k<per&&i<goal;k++,i++)g+=stamp(i,n,goal,cfg,p,size,o.prev);g+='</div>';}
    return g+'</div>';
  }

  const INFO='<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="5.6" r="1.4" fill="currentColor"/><rect x="8.8" y="8.4" width="2.4" height="7.6" rx="1.2" fill="currentColor"/></svg>';
  const BACK='<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

  // c: نتيجة get_card / loyalty_join / loyalty_shop. o: {ar, qr, prev, wash, width}
  function html(c,o){
    const cfg=c.cfg, goal=cfg.goal, n=Math.min(c.stamps||0,goal), ar=o.ar, p=palette(cfg.color,cfg.accent,cfg.ink);
    const D=x=>ar?String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):String(x);
    const ff=font(cfg.font);
    const shop=c.shop||{}, reward=(ar?cfg.reward_ar:cfg.reward_en)||(ar?'مشروبك علينا':'Your drink is on us'), left=goal-n, wash=o.wash??!!shop.wash;
    const tier=cfg.tiers?tierOf(c):null;
    const unit=wash?['غسلة','غسلتين','غسلات']:['طلب','طلبين','طلبات'];
    const arCount=left===1?(wash?'غسلة وحدة':'طلب واحد'):left===2?unit[1]:`${D(left)} ${left<11?unit[2]:unit[0]}`;
    const ready=c.rewards>0;
    const leftTxt=ready?(ar?'مكافأتك جاهزة':'Reward ready'):(ar?arCount:`${left} ${wash?(left===1?'wash':'washes'):(left===1?'order':'orders')}`);
    const logo=shop.logo&&/^data:image\//.test(shop.logo)?`<img class="lc-logo" src="${esc(shop.logo)}" alt="">`:`<span class="lc-logo" style="background:${p.m}">${glyph(cfg.icon,true,p,24,{m:p.bg,a:mix(p.bg,p.m,.42),h:p.m})}</span>`;
    const title=cfg.title||shop.name||(ar?'بطاقة الأختام':'Stamp card');
    const sub=cfg.title&&shop.name&&cfg.title!==shop.name?shop.name:'';
    // شريط الأختام: صورة أو تدرّج أو لون، وفوقه النقشة
    const layers=[];
    const pat=patternUrl(cfg.pattern,p.ink); if(pat) layers.push(pat);
    const bgi=img(cfg.bg_img);
    if(bgi) layers.push(`linear-gradient(${p.bg}8c,${p.bg}8c)`,`url('${esc(bgi)}')`);
    else if(ok(cfg.color2)) layers.push(`linear-gradient(135deg,${mix(p.strip,cfg.color2,.25)},${cfg.color2})`);
    else layers.push(p.strip);
    const sizes=layers.map(l=>l===pat?'40px 40px':'cover').join(',');
    const corners=cfg.corners||'round';
    const shine=cfg.shine||(tier&&tier.min===6);
    const style=`--lc-bg:${p.bg};--lc-ink:${p.ink};--lc-label:${p.label};--lc-m:${p.m};--lc-ring:${mix(p.m,p.bg,.3)};--lc-line:${p.line};--lc-ghost:${p.ghost};--lc-font:${ff||'inherit'};background:${p.bg}`;
    const cls=`lc lc-c-${corners}${shine?' lc-shine':''}`;
    const W=Math.min(o.width||304,304);
    let qr='';
    if(o.qr&&c.member&&window.qrcode) qr=`<div class="lc-qr">${qrInner(c)}</div>`;
    const head=`<div class="lc-top">${logo}<div class="lc-tt"><b class="lc-name">${esc(title)}</b>${sub?`<small>${esc(sub)}</small>`:''}</div>`;
    const front=`<div class="${cls} lc-front" style="${style}">
      ${head}<div class="lc-count"><small>${ar?'الأختام':'Stamps'}</small><bdi dir="ltr"><b>${D(n)}</b><i>/${D(goal)}</i></bdi></div></div>
      <div class="lc-strip" style="background:${layers.join(',')};background-size:${sizes};background-position:center" role="img" aria-label="${ar?`${n} أختام من ${goal}`:`${n} of ${goal} stamps`}">${stampsHTML(c,cfg,p,{...o,D},W)}</div>
      <div class="lc-fields"><div class="lc-f"><small>${ar?'المكافأة':'Reward'}</small><span class="lc-v">${esc(reward)}</span></div><div class="lc-f lc-end"><small>${ready?(ar?'عندك':'You have'):(ar?'باقي':'Left')}</small><span${ready?' class="lc-ready"':''}>${leftTxt}</span></div></div>
      ${c.name||tier?`<div class="lc-fields lc-f2">${c.name?`<div class="lc-f"><small>${ar?'العضو':'Member'}</small><span class="lc-v">${esc(c.name)}</span></div>`:'<span></span>'}${tier?`<div class="lc-f lc-end"><small>${ar?'المستوى':'Level'}</small><span><em class="lc-tier" style="background:linear-gradient(135deg,${tier.g})">${ar?tier.ar:tier.en}</em></span></div>`:''}</div>`:''}
      ${qr}
      <div class="lc-foot"><p class="lc-msg">${esc(cfg.message||'')}</p><button type="button" class="lc-flipbtn" aria-label="${ar?'تفاصيل البطاقة':'Card details'}">${INFO}</button></div>
    </div>`;
    // ظهر البطاقة: الدوام والتواصل والمستوى والشروط
    const hs=hoursState(cfg.hours), nt=cfg.tiers?nextTier(c):null;
    const row=(k,v)=>`<div class="lc-brow"><small>${k}</small><span>${v}</span></div>`;
    const back=`<div class="${cls} lc-back" style="${style}">
      <div class="lc-top">${logo}<div class="lc-tt"><b class="lc-name">${esc(shop.name||title)}</b><small>${ar?'تفاصيل البطاقة':'Card details'}</small></div><button type="button" class="lc-flipbtn lc-x" aria-label="${ar?'ارجع للبطاقة':'Back to card'}">${BACK}</button></div>
      <div class="lc-list">
      ${row(ar?'طريقة الأختام':'How it works',ar?`كل ${D(goal)} أختام = ${esc(reward)}`:`Every ${goal} stamps = ${esc(reward)}`)}
      ${hs?row(ar?'الدوام':'Hours',`<span class="lc-dot" style="background:${hs.open?'#34C759':'#FF453A'}"></span>${hs.open?(ar?'مفتوح الحين':'Open now'):(ar?'مقفل الحين':'Closed now')} · <bdi>${hs.from} – ${hs.to}</bdi>`):''}
      ${cfg.phone?row(ar?'الجوال':'Phone',`<a href="tel:${esc(cfg.phone)}"><bdi>${esc(cfg.phone)}</bdi></a>`):''}
      ${cfg.maps?row(ar?'الموقع':'Location',`<a href="${esc(cfg.maps)}" target="_blank" rel="noopener">${ar?'افتح في الخريطة':'Open in Maps'}</a>`):''}
      ${cfg.tiers?row(ar?'مستواك':'Your level',(tier?(ar?tier.ar:tier.en):(ar?'عضو':'Member'))+(nt?` <span class="lc-note">· ${ar?`باقي ${D(nt.left)} ${nt.left===1?'بطاقة':'بطاقات'} وتصير ${nt.t.ar}`:`${nt.left} more cards to ${nt.t.en}`}</span>`:'')):''}
      ${c.visits?row(ar?'زياراتك':'Visits',D(c.visits)):''}
      ${cfg.terms?row(ar?'الشروط':'Terms',esc(cfg.terms)):''}
      </div>
    </div>`;
    return `<div class="lc-wrap"><div class="lc-flip">${front}${back}</div></div>`;
  }

  // يربط زر القلب واللمعة مع حركة الجوال
  function attach(root){
    root.querySelectorAll('.lc-flipbtn').forEach(b=>b.onclick=()=>{const f=b.closest('.lc-flip');f.classList.toggle('lc-flipped');});
    if(!attach.tilt&&window.DeviceOrientationEvent){attach.tilt=1;window.addEventListener('deviceorientation',e=>{const x=Math.max(-30,Math.min(30,e.gamma||0));document.documentElement.style.setProperty('--lc-sx',(50+x*1.6)+'%')});}
  }

  const css=`.lc-wrap{width:100%;max-width:340px;perspective:1400px;text-align:start}
.lc-flip{display:grid;transition:transform .7s cubic-bezier(.3,1.1,.4,1);transform-style:preserve-3d}
.lc-flip>.lc{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.lc-back{transform:rotateY(180deg)}.lc-flipped{transform:rotateY(180deg)}
.lc{position:relative;color:var(--lc-ink);border-radius:22px;overflow:hidden;box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 18px 40px -12px rgba(0,0,0,.45),0 2px 6px rgba(0,0,0,.12);display:flex;flex-direction:column}
.lc-c-sharp{border-radius:6px}
.lc-c-ticket{border-radius:16px;-webkit-mask:radial-gradient(circle 11px at 0 72px,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 11px at 100% 72px,#0000 98%,#000) right/51% 100% no-repeat;mask:radial-gradient(circle 11px at 0 72px,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 11px at 100% 72px,#0000 98%,#000) right/51% 100% no-repeat}
.lc-shine::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.22) 48%,rgba(255,255,255,.05) 55%,transparent 68%);background-size:260% 100%;background-position:var(--lc-sx,50%) 0;animation:lcsweep 6s ease-in-out infinite}
@keyframes lcsweep{0%,100%{background-position:100% 0}50%{background-position:0 0}}
.lc-top{display:flex;align-items:center;gap:11px;height:72px;padding:0 18px;box-sizing:border-box;position:relative}
.lc-logo{width:40px;height:40px;border-radius:11px;object-fit:cover;display:grid;place-items:center;flex:none}
.lc-tt{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;line-height:1.2}
.lc-name{font-size:17px;font-weight:700;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lc-tt small{font-size:12px;opacity:.62;margin-top:2px}
.lc-count{display:flex;flex-direction:column;align-items:flex-end;line-height:1.1}.lc-count small,.lc-f small,.lc-brow small{color:var(--lc-label);font-size:11px;font-weight:700;letter-spacing:.02em}
.lc-count bdi{font-variant-numeric:tabular-nums;white-space:nowrap}.lc-count b{font-size:26px;font-weight:700}.lc-count i{font-style:normal;font-size:15px;opacity:.55;font-weight:600}
.lc-strip{padding:20px 18px;display:flex;justify-content:center;position:relative}
.lc-grid{display:flex;flex-direction:column;gap:10px}.lc-row{display:flex;justify-content:center;gap:10px}
.lc-st{display:grid;place-items:center;flex:none;border-radius:50%;box-sizing:border-box;position:relative}.lc-st svg{display:block}
.lc-st-on{background:var(--lc-m);box-shadow:0 2px 5px rgba(0,0,0,.25),inset 0 -2px 0 rgba(0,0,0,.12)}
.lc-st-on::after{content:"";position:absolute;inset:3px;border-radius:50%;border:1.2px solid var(--lc-ring);opacity:.55}
.lc-st-off{border:1.5px dashed var(--lc-line)}
.lc-st-goal{border:1.5px solid var(--lc-label);background:color-mix(in srgb,var(--lc-label) 12%,transparent)}
.lc-glow{box-shadow:0 0 14px color-mix(in srgb,var(--lc-label) 55%,transparent)}
.lc-st-img{border-radius:0}.lc-img{object-fit:contain;display:block;width:100%;height:100%}.lc-off{filter:grayscale(1);opacity:.25}
.lc-ring,.lc-road{position:relative}.lc-road>svg{position:absolute;inset:0}.lc-pos{position:absolute}
.lc-ring-mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.lc-ring-mid b{font-size:40px;line-height:1;font-weight:700}.lc-ring-mid small{color:var(--lc-label);font-weight:700;font-size:12px;margin-top:2px}
.lc-in-pop{animation:lcpop .6s cubic-bezier(.3,1.6,.5,1) both}@keyframes lcpop{0%{scale:.2;opacity:0}100%{scale:1;opacity:1}}
.lc-in-ink{animation:lcink .55s cubic-bezier(.2,1.4,.4,1) both}@keyframes lcink{0%{scale:1.9;opacity:0;filter:blur(3px)}70%{scale:.92;opacity:1;filter:none}100%{scale:1}}
.lc-in-shine{animation:lcglow 1s ease-out both}@keyframes lcglow{0%{scale:.6;opacity:0;filter:brightness(3) drop-shadow(0 0 12px #fff)}100%{scale:1;opacity:1;filter:none}}
.lc-fields{display:flex;justify-content:space-between;gap:14px;padding:16px 18px 0}.lc-f2{padding-top:12px}
.lc-f{display:flex;flex-direction:column;line-height:1.3;min-width:0}.lc-f span{font-size:17px;font-weight:600;font-variant-numeric:tabular-nums;margin-top:2px}
.lc-v,.lc-name{font-family:var(--lc-font)}.lc-end{text-align:end;align-items:flex-end}.lc-ready{color:var(--lc-label)}
.lc-tier{display:inline-block;font-style:normal;font-size:12px;font-weight:800;color:#24180a;border-radius:99px;padding:2px 10px;box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}
.lc-qr{margin:18px auto 0;background:#fff;border-radius:14px;padding:12px 12px 4px;width:150px;text-align:center;color:#111;box-shadow:0 1px 2px rgba(0,0,0,.15)}
.lc-qr svg{display:block;width:100%;height:auto}.lc-qr b{display:block;font:600 13px/2 ui-monospace,Menlo,monospace;letter-spacing:.06em;direction:ltr}
.lc-foot{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 18px;min-height:30px}
[dir=rtl] .lc-foot{padding:12px 18px 12px 12px}
.lc-msg{flex:1;margin:0;font-family:var(--lc-font);font-size:13px;opacity:.7;line-height:1.35}
.lc-flipbtn{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:transparent;border:1.2px solid var(--lc-line);color:var(--lc-ink);cursor:pointer;padding:0;position:relative;opacity:.85}
.lc-flipbtn::before{content:"";position:absolute;inset:-8px}
.lc-x{margin-inline-start:auto}
.lc-list{padding:4px 18px 18px;flex:1}
.lc-brow{display:flex;flex-direction:column;gap:3px;padding:12px 0;border-top:1px solid color-mix(in srgb,var(--lc-ink) 12%,transparent)}.lc-brow span,.lc-brow a{font-size:15px;color:inherit;line-height:1.4}
.lc-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-inline-end:6px;vertical-align:1px}
.lc-note{opacity:.7;font-size:13px!important}
@media (prefers-reduced-motion:reduce){.lc-in-pop,.lc-in-ink,.lc-in-shine,.lc-shine::after{animation:none}.lc-flip{transition:none}}`;
  // باركود البطاقة: رقم العضوية + ٦ أرقام تتغير كل ٣٠ ثانية (عشان صورة الشاشة ما تنفع)
  function qrInner(c){const code=String(c.member)+(c.otp||'');const q=qrcode(0,'M');q.addData('TONSA:'+code);q.make();
    return `${q.createSvgTag({cellSize:4,margin:0,scalable:true})}<b>${esc(code.replace(/(\d{3})(?=\d)/g,'$1 '))}</b>`;}
  function refreshQR(el,c){if(!el||!c||!c.member||!window.qrcode)return;el.querySelectorAll('.lc-qr').forEach(x=>x.innerHTML=qrInner(c));}
  // زر "أضف إلى Apple Wallet" (للآيفون بس)
  function walletBtn(shop,dev,ar){
    const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    if(!ios||!shop||!dev)return'';
    const u='https://mqwtgwqyohrrvfjqwtgm.supabase.co/functions/v1/pass/card?s='+encodeURIComponent(shop)+'&d='+encodeURIComponent(dev);
    return `<a class="lc-wallet" href="${u}" aria-label="${ar?'أضف البطاقة إلى Apple Wallet':'Add to Apple Wallet'}"><svg viewBox="0 0 32 24" width="30" height="22" aria-hidden="true"><rect x="1" y="1" width="30" height="22" rx="4" fill="#fff"/><rect x="1" y="4" width="30" height="5" fill="#3E8EDE"/><rect x="1" y="8" width="30" height="5" fill="#F5B82E"/><rect x="1" y="12" width="30" height="5" fill="#2DB46E"/><rect x="1" y="16" width="30" height="7" rx="3" fill="#E5303C"/></svg><span><small>${ar?'أضف إلى':'Add to'}</small><b dir="ltr">Apple Wallet</b></span></a>`;
  }

  // ---------- بطاقة بنفس شكل بطاقة المحفظة بالضبط (اللي يشوفه العميل هنا = اللي في Apple Wallet) ----------
  const hexOk=h=>/^#[0-9a-f]{6}$/i.test(h||'');
  const lumOf=h=>{const n=parseInt(h.slice(1),16);return(0.299*(n>>16)+0.587*((n>>8)&255)+0.114*(n&255))/255;};
  function passGlyph(icon){return ['cup','iced'].includes(icon)?'bean':['car','drop','sparkle','star','heart'].includes(icon)?'star':'cup';}
  function stampSVG(kind,on,ac,bg){
    const R=40,lw=R*0.085,op=on?1:0.55, f=on?ac:'none', st=on?'none':ac;
    if(kind==='bean'){
      const A=R*0.6,B=R*0.86,pts=[];
      for(let k=0;k<=24;k++){const t=k/24,v=-0.86+1.72*t;pts.push(`${(Math.sin((t-.5)*Math.PI*1.6)*A*0.28).toFixed(2)},${(v*B*0.92).toFixed(2)}`);}
      return `<g transform="rotate(35.5)" opacity="${op}"><ellipse rx="${A-(on?0:lw/2)}" ry="${B-(on?0:lw/2)}" fill="${f}" stroke="${st}" stroke-width="${lw}"/><polyline points="${pts.join(' ')}" fill="none" stroke="${on?bg:ac}" stroke-width="${lw*(on?1.05:1)}" stroke-linecap="round"/></g>`;
    }
    if(kind==='star'){
      const P=[];for(let k=0;k<10;k++){const r=k%2?R*0.42:R*0.95,a=-Math.PI/2+k*Math.PI/5;P.push(`${(Math.cos(a)*r).toFixed(2)},${(Math.sin(a)*r+R*0.05).toFixed(2)}`);}
      return `<polygon points="${P.join(' ')}" fill="${f}" stroke="${st}" stroke-width="${lw*1.2}" stroke-linejoin="round" opacity="${op}"/>`;
    }
    const pl=a=>a.map(([x,y])=>`${(x*R).toFixed(2)},${(y*R).toFixed(2)}`).join(' ');
    const body=[[-.5,-.42],[.5,-.42],[.38,.9],[-.38,.9]],lid=[[-.62,-.62],[.62,-.62],[.62,-.42],[-.62,-.42]],top=[[-.42,-.62],[-.34,-.82],[.34,-.82],[.42,-.62]],band=[[-.465,-.05],[.465,-.05],[.43,.32],[-.43,.32]];
    if(on) return `<g fill="${ac}"><polygon points="${pl(body)}"/><polygon points="${pl(lid)}"/><polygon points="${pl(top)}"/><polygon points="${pl(band)}" fill="${bg}"/></g>`;
    return `<g fill="none" stroke="${ac}" stroke-width="${lw}" stroke-linejoin="round" opacity="${op}"><polygon points="${pl(body)}"/><polygon points="${pl(lid)}"/><polyline points="${pl(top)}"/><polygon points="${pl(band)}" stroke-width="${lw*.8}"/></g>`;
  }
  function pass(c,o){
    o=o||{}; const ar=o.ar!==false, cfg=c.cfg||{};
    const bg=hexOk(cfg.color)?cfg.color:'#121715', light=lumOf(bg)>0.6;
    const fg=hexOk(cfg.ink)?cfg.ink:(light?'#1B1418':'#FFFFFF');
    const ac=hexOk(cfg.accent)?cfg.accent:(light?'#B81F3A':'#F5B82E');
    const goal=Math.max(1,Math.min(20,Number(cfg.goal)||10)), n=Math.max(0,Math.min(goal,c.stamps||0)), prev=o.prev==null?n:o.prev;
    const rows=goal<=5?1:goal<=12?2:3, per=Math.ceil(goal/rows), kind=passGlyph(cfg.icon||'cup');
    const W=375,H=144,cell=Math.min((W-44)/per,(H-24)/rows);
    let g='';
    for(let i=0;i<goal;i++){
      const row=Math.floor(i/per), inRow=row===rows-1?goal-per*(rows-1):per, col=i%per;
      const x0=(W+inRow*cell)/2, y0=(H-rows*cell)/2, cx=x0-(col+.5)*cell, cy=y0+(row+.5)*cell, s=(cell*0.42)/40;
      const fresh=i<n&&i>=prev;
      g+=`<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s.toFixed(3)})"><g class="${fresh?'pc-new':''}" style="animation-delay:${fresh?(i-prev)*.18:0}s">${stampSVG(kind,i<n,ac,bg)}</g></g>`;
    }
    const logo=c.shop&&c.shop.logo, name=cfg.title||(c.shop&&c.shop.name)||'Tonsa';
    const reward=(ar?cfg.reward_ar:(cfg.reward_en||cfg.reward_ar))||(ar?'مشروبك علينا':'Your treat');
    const ready=(c.rewards||0)>0;
    const T=(a,e)=>ar?a:e;
    return `<div class="pc" style="--pbg:${bg};--pfg:${fg};--pac:${ac}">
      <div class="pc-top"><div class="pc-logo">${logo?`<img src="${esc(logo)}" alt="">`:`<img src="/icon.png" alt=""><b>${esc(name)}</b>`}</div>
        <div class="pc-h"><small>${T('أختام','Stamps')}</small><b dir="ltr">${n}/${goal}</b></div></div>
      <svg class="pc-strip" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T(`${n} من ${goal} أختام`,`${n} of ${goal} stamps`)}">${g}</svg>
      <div class="pc-f">${c.name?`<div><small>${T('الاسم','Name')}</small><b>${esc(c.name)}</b></div>`:''}
        <div><small>${ready?T('مكافأتك جاهزة','Reward ready'):T('المكافأة','Reward')}</small><b>${ready?'🎉 ':''}${esc(reward)}</b></div></div>
      ${o.qr===false?'':`<div class="pc-qr lc-qr">${window.qrcode&&c.member?qrInner(c):''}</div>`}
    </div>`;
  }
  const passCss=`.pc{width:100%;max-width:340px;border-radius:16px;background:var(--pbg);color:var(--pfg);padding:14px 0 18px;box-shadow:0 22px 50px -22px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.06);font-family:-apple-system,"SF Arabic","IBM Plex Sans Arabic",system-ui,sans-serif;text-align:start}
.pc-top{display:flex;justify-content:space-between;align-items:flex-start;padding:0 16px;min-height:50px}
.pc-logo{display:flex;align-items:center;gap:10px;max-width:70%}.pc-logo img{height:46px;max-width:160px;object-fit:contain;border-radius:8px}.pc-logo b{font-weight:600;font-size:19px}
.pc-h{text-align:end;line-height:1.1}.pc-h small{display:block;color:var(--pac);font-size:13px}.pc-h b{font:500 22px/1.1 ui-monospace,"SF Mono",monospace;letter-spacing:.02em}
.pc-strip{display:block;width:100%;height:auto;margin:10px 0 4px}
.pc-f{display:flex;justify-content:space-between;gap:12px;padding:6px 16px 0}.pc-f>div{min-width:0}.pc-f>div:last-child{text-align:end}.pc-f>div:only-child{text-align:start}
.pc-f small{display:block;color:var(--pac);font-size:13px;letter-spacing:.02em}.pc-f b{display:block;font-weight:400;font-size:21px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-qr{background:#fff;color:#111;border-radius:10px;width:178px;margin:26px auto 0;padding:12px 12px 8px;text-align:center}.pc-qr svg{width:100%;height:auto;display:block}.pc-qr b{display:block;font:500 12px/1.4 -apple-system,system-ui,sans-serif;margin-top:6px;direction:ltr;letter-spacing:.03em}
.pc-new{animation:pcstamp .6s cubic-bezier(.2,1.5,.4,1) both;transform-box:fill-box;transform-origin:center}@keyframes pcstamp{0%{transform:scale(2.2);opacity:0}65%{transform:scale(.9);opacity:1}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.pc-new{animation:none}}`;
  return{html,css:css+passCss,pass,attach,palette,glyph,tierOf,badgesOf,hoursState,refreshQR,walletBtn};
})();
window.LoyalCard=LoyalCard;
