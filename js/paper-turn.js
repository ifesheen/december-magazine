/* Warm image resources only. Page turns use compositor-backed DOM leaves.
   No hidden-page rendering or asynchronous texture jobs can race navigation. */
window.H=window.H||{};
H.paper=(()=>{
 const warmed=new WeakSet();
 function warm(page){if(!page||warmed.has(page))return;warmed.add(page);page.querySelectorAll('img').forEach(image=>{image.loading='eager';if(image.decode)image.decode().catch(()=>{});});}
 return {warm,invalidate(){},get(){return null;}};
})();
