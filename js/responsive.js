/* Keep focused fields reachable when mobile keyboards reduce the visible area. */
(() => {
  const viewport=window.visualViewport;
  if(viewport){let raf;const update=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{document.documentElement.style.setProperty('--visual-height',viewport.height+'px');const field=document.activeElement;if(field?.matches('input,textarea,select')&&viewport.height<innerHeight*.8)field.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});});};viewport.addEventListener('resize',update);update();}
})();
