/* Fit desktop spreads after using their available width, without clipping content. */
window.H = window.H || {};
H.pageFit = (function () {
  const media = matchMedia("(min-width:1000px) and (min-height:600px)");
  let queued = 0;
  let observed=null;
  const resizeObserver=new ResizeObserver(()=>refresh());
  function prepare(id, article) {
    let host, groups;
    if (id === "recipe") { host=article.querySelector(".kit"); groups=[["غذاها",[".kit-seg",".kit-grid"]],["فهرست خرید",[".kit-table"]],["تزیین کوکی",[".deco"]]]; }
    if (id === "library") { host=article.querySelector(".sheet-card>.body");groups=[["کتاب‌ها",[".books"]],["پادکست",[".podcast"]],["میم‌خونه",["h3",".memes"]]]; }
    if (id === "postcard") { host=article.querySelector(".pc-form"); if(host)host.querySelectorAll(":scope>fieldset").forEach((f,i)=>f.dataset.pcSection=i); groups=[["ظاهر کارت",[0,1,2,4].map(i=>`[data-pc-section="${i}"]`)],["نوشته",['[data-pc-section="3"]']],["استیکرها",['[data-pc-section="5"]']]]; }
    if (!host || host.querySelector(".feature-deck")) return;
    const deck=document.createElement("div"), tabs=document.createElement("div");deck.className="feature-deck";tabs.className="feature-tabs";tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label","بخش‌های صفحه");deck.append(tabs);
    groups.forEach(([label, selectors],i)=>{const panel=document.createElement("div"),button=document.createElement("button");panel.className="feature-pane";panel.id=`${id}-feature-${i}`;panel.hidden=!!i;panel.setAttribute("role","tabpanel");panel.setAttribute("aria-labelledby",`${panel.id}-tab`);selectors.forEach(sel=>host.querySelectorAll(":scope>"+sel).forEach(n=>panel.append(n)));button.type="button";button.className="pill";button.id=`${panel.id}-tab`;button.textContent=label;button.dataset.featurePanel=panel.id;button.setAttribute("role","tab");button.setAttribute("aria-controls",panel.id);button.setAttribute("aria-selected",!i);button.tabIndex=i?-1:0;tabs.append(button);deck.append(panel);});host.append(deck);if(id==="recipe"){const filters=deck.querySelector('.kit-seg');if(filters){const toolbar=document.createElement('div');toolbar.className='kitchen-toolbar';host.prepend(toolbar);toolbar.append(tabs,filters);}}const save=host.querySelector(":scope>.pc-save");if(save)host.append(save);
    const pick=b=>{tabs.querySelectorAll("button").forEach(t=>{t.setAttribute("aria-selected",t===b);t.tabIndex=t===b?0:-1;});deck.querySelectorAll(".feature-pane").forEach(p=>p.hidden=p.id!==b.dataset.featurePanel);refresh(article);};
    tabs.onclick=e=>{const b=e.target.closest("[data-feature-panel]");if(b)pick(b);};
    tabs.onkeydown=e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();e.stopPropagation();const all=[...tabs.children],i=all.indexOf(document.activeElement),n=e.key==="Home"?0:e.key==="End"?all.length-1:(i+(e.key==="ArrowLeft"?1:-1)+all.length)%all.length;pick(all[n]);all[n].focus();};
  }
  function fit(article) {
    const p=article?.querySelector(".page-scroll"),inner=p?.firstElementChild;
    if(!p||!inner||article.hidden)return;
    const active=article.classList.contains("on");
    if(active&&observed!==inner){resizeObserver.disconnect();resizeObserver.observe(inner);const heading=article.querySelector(".sheet-card>.band");if(heading)resizeObserver.observe(heading);observed=inner;}
    for(const n of ["zoom","transform","width","margin"])inner.style.removeProperty(n);
    p.classList.remove("fit-complete");inner.classList.remove("readable-scroll");delete inner.dataset.fitScale;
    const box=article.querySelector(".sheet-content"),body=box?.parentElement;
    if(box){box.style.setProperty("--content-scale",1);for(const n of ["zoom","transform","width","height","min-height"])box.style.removeProperty(n);}
    if(!media.matches||+document.documentElement.dataset.zoom>0)return;
    inner.style.setProperty("--page-room",(p.clientHeight-24)+"px");
    if(box&&body){
      const cs=getComputedStyle(body),room=body.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
      inner.style.setProperty("--body-room",Math.max(100,room)+"px");
      box.style.zoom="1";box.style.transform="none";box.style.width="100%";box.style.minHeight="0";box.style.height="auto";
      if(article.id==="s-story")box.style.height=room+"px";
      let height=Math.max(box.offsetHeight,box.scrollHeight),scale=Math.min(1,room/Math.max(1,height));
      for(let pass=0;pass<3;pass++){
        box.style.width=(100/scale)+"%";
        height=Math.max(box.offsetHeight,box.scrollHeight);
        if(height*scale<=room+1)break;
        scale=Math.min(scale,room/height);
      }
      if(scale<.88){
        scale=1;box.style.width="100%";box.style.height="auto";box.style.minHeight="0";box.style.transform="none";inner.classList.add("readable-scroll");inner.dataset.fitScale="1.000";
        p.classList.add("fit-complete");return;
      }
      box.style.minHeight=(room/scale)+"px";
      box.style.transform=`scale(${scale})`;inner.dataset.fitScale=scale.toFixed(3);
    }else inner.dataset.fitScale="1.000";
    p.classList.add("fit-complete");
  }
  function refresh(article) {
    document.body.classList.toggle("desktop-fit", media.matches);
    if (article?.matches?.(".spread.on")) return fit(article);
    cancelAnimationFrame(queued); queued = requestAnimationFrame(() => { if (!document.body.classList.contains("turning")) fit(document.querySelector("#spreads>.spread.on")); });
  }
  addEventListener("resize", () => refresh());
  document.addEventListener("mag:turned", () => refresh());
  const wrap = document.querySelector("#spreads");
  new MutationObserver(records => { if(records.some(r=>r.target.closest?.(".spread.on") && !r.target.closest?.("#clock")))refresh(); }).observe(wrap,{childList:true,subtree:true,characterData:true});
  wrap.addEventListener("load", () => refresh(),true);
  /* opening a <details> changes the height without changing the DOM, so re-fit or its content is clipped */
  wrap.addEventListener("toggle", () => refresh(),true);
  document.fonts.ready.then(() => refresh());
  return { refresh, prepare, layout:fit };
})();
