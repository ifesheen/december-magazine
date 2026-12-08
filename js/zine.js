/* Connected paper folds: transforms only, one settled state, no width tween or delayed scroll jump. */
window.H = window.H || {};
H.zine = (function () {
  let live = null;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('calm');
  const HINT = ['روی کارت بزن تا صاف باز شه و بخونیش.', 'کارت باز شد. یه بار دیگه بزن تا صاف شه و بخونیش.', 'به چپ و راست بکش یا از دکمه‌ها استفاده کن.'];
  const NEXT = ['باز کن و بخون', 'صافش کن و بخون', 'دوباره تاش کن'];
  function open({title, color='#e63946', cover, panels, cls=''}, from) {
    close(true);
    const back=document.activeElement, o=document.createElement('div');
    o.className='zv '+cls; o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true'); o.setAttribute('aria-label',title); o.style.setProperty('--c',color);
    o.innerHTML=`<header><h2>${title}</h2><p class="zv-hint" aria-live="polite"></p><button type="button" class="zv-btn zv-close">بستن ✕</button></header><div class="zv-scroll" tabindex="0" aria-label="کارت ${title}"><div class="zv-fit"><div class="zv-strip">${[cover,...panels].map((p,i)=>`<section class="zv-panel${i?'':' is-cover'}">${p}</section>`).join('')}</div></div></div><footer><button type="button" class="zv-btn zv-right" aria-label="صفحه‌ی قبلی کارت">→</button><button type="button" class="zv-btn zv-main"></button><button type="button" class="zv-btn zv-left" aria-label="صفحه‌ی بعدی کارت">←</button></footer>`;
    document.body.appendChild(o);
    const sc=o.querySelector('.zv-scroll'), fit=o.querySelector('.zv-fit'), strip=o.querySelector('.zv-strip'), P=[...strip.children], main=o.querySelector('.zv-main');
    let step=0, w=0, h=0, vw=0, flat=0, x=0, scale=1, busy=false, destroyed=false, timer, settleAnimation=null, down=null;
    const owned=new Set();
    const animate=(node,frames,options)=>{ const a=node.animate(frames,options); owned.add(a); return a; };
    const clearAnimations=()=>{ for(const a of owned)a.cancel(); owned.clear(); };
    function geometry() {
      vw=sc.clientWidth; h=Math.max(220,Math.min(560,sc.clientHeight-32)); w=Math.max(160,Math.min(Math.round(h*.74),vw-32)); flat=w*P.length;
      P.forEach(p=>{p.style.width=w+'px';p.style.height=h+'px';});
      fit.style.width=Math.max(vw,flat+40)+'px'; strip.style.width=flat+'px';strip.style.height=h+'px';strip.style.top=Math.max(0,(sc.clientHeight-h)/2)+'px';
    }
    function go(to, instant=false) {
      if(destroyed)return;
      if(busy){ if(instant&&settleAnimation)settleAnimation(); else return; }
      step=to; o.dataset.step=step;
      const angle=step===1?(vw<700?56:38):0, cos=Math.cos(angle*Math.PI/180), total=step===0?w:step===1?w*cos*P.length:flat;
      const targetScale=step===1?Math.min(1,(vw-32)/total):1;
      const targetX=step===2?vw-flat-40:(vw-total*targetScale)/2-20;
      const startX=x-sc.scrollLeft;
      sc.scrollLeft=0; strip.style.transform=`translate3d(${startX}px,0,0) scale(${scale})`;
      const targets=P.map((p,i)=>({transform:step===0?'translate3d(0,0,0) rotateY(0deg)':`translate3d(${step===1?total-(i+1)*w*cos-(w-w*cos)/2:flat-(i+1)*w}px,0,0) rotateY(${(i%2?-1:1)*angle}deg)`,opacity:step===0&&i?0:1}));
      P.forEach((p,i)=>{p.inert=step===0&&i>0;p.style.zIndex=step===0?P.length-i:1;p.style.pointerEvents=step===0&&i?'none':'';p.classList.toggle('shade',step===1&&i%2===1);});
      o.querySelector('.zv-hint').textContent=HINT[step];main.textContent=NEXT[step];o.querySelectorAll('.zv-left,.zv-right').forEach(b=>b.hidden=step!==2);
      let ended=false;
      const finish=()=>{
        if(ended||destroyed)return;ended=true;clearTimeout(timer);settleAnimation=null;
        P.forEach((p,i)=>{p.style.transform=targets[i].transform;p.style.opacity=targets[i].opacity;});
        x=step===2?0:targetX;scale=targetScale;strip.style.transform=`translate3d(${x}px,0,0) scale(${scale})`;
        clearAnimations();sc.scrollLeft=step===2?Math.max(0,flat+40-vw):0;
        busy=false;o.classList.remove('animating');o.removeAttribute('aria-busy');
      };
      if(instant||reduce()){finish();return;}
      busy=true;settleAnimation=finish;o.classList.add('animating');o.setAttribute('aria-busy','true');
      const options={duration:420,easing:'cubic-bezier(.77,0,.175,1)',fill:'forwards'};
      P.forEach((p,i)=>animate(p,[{transform:getComputedStyle(p).transform,opacity:getComputedStyle(p).opacity},targets[i]],options));
      const moving=animate(strip,[{transform:strip.style.transform},{transform:`translate3d(${targetX}px,0,0) scale(${targetScale})`}],options);
      moving.finished.then(finish,finish);timer=setTimeout(finish,620);
    }
    const advance=(instant=false)=>{if(!busy){H.audio.sfx('page');go(step===2?0:2,instant);}};
    const slide=d=>sc.scrollBy({left:d*w,behavior:reduce()?'auto':'smooth'});
    geometry();go(0,true);H.pixel?.apply(o);
    if(!reduce())animate(P[0],[{opacity:0,transform:'translate3d(0,12px,0) scale(.97)'},{opacity:1,transform:'translate3d(0,0,0) scale(1)'}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'});
    main.onclick=()=>advance();o.querySelector('.zv-close').onclick=()=>close();o.querySelector('.zv-left').onclick=()=>slide(-1);o.querySelector('.zv-right').onclick=()=>slide(1);
    sc.addEventListener('pointerdown',e=>{if(step===2&&e.pointerType==='mouse'&&!e.target.closest('a,button'))down={x:e.clientX,s:sc.scrollLeft};});
    sc.addEventListener('pointermove',e=>{if(down)sc.scrollLeft=down.s-(e.clientX-down.x);});
    const up=()=>down=null;addEventListener('pointerup',up);
    sc.addEventListener('click',e=>{if(step<2&&e.target.closest('.zv-strip')&&!e.target.closest('a,button'))advance();});
    sc.addEventListener('wheel',e=>{if(step===2&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&!e.target.closest('.zp.scrolls')){sc.scrollLeft-=e.deltaY;e.preventDefault();}},{passive:false});
    const key=e=>{
      if(e.key==='Escape'){e.stopPropagation();close();}
      else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.stopPropagation();e.preventDefault();if(step<2)advance(true);else sc.scrollBy({left:(e.key==='ArrowLeft'?-1:1)*w,behavior:'auto'});}
      else if(e.key==='Tab'){const f=[...o.querySelectorAll('a[href],button:not([hidden]),.zv-scroll')].filter(el=>!el.closest('[inert]'));const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1)?.focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0]?.focus();}}
    };
    const resize=()=>{if(settleAnimation)settleAnimation();geometry();go(step,true);};
    addEventListener('keydown',key,true);addEventListener('resize',resize);
    o.addEventListener('click',e=>{if(e.target.closest('[data-goto]'))close(true);});
    live={destroy(now){
      if(destroyed)return;destroyed=true;clearTimeout(timer);clearAnimations();removeEventListener('keydown',key,true);removeEventListener('resize',resize);removeEventListener('pointerup',up);live=null;
      const gone=()=>{o.remove();if(back?.isConnected)back.focus({preventScroll:true});};
      if(now||reduce()){gone();return;}
      const a=o.animate([{opacity:1},{opacity:0}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'});a.finished.then(gone,gone);
    }};
    main.focus({preventScroll:true});
  }
  function close(now){live?.destroy(now);}
  const art=(icon,h,text='')=>`<div class="zp"><div class="zp-art">${icon.startsWith('<')?icon:H.art.icon(icon)}</div><h3>${h}</h3>${text?`<p>${text}</p>`:''}</div>`;
  return {open,close,art};
})();
