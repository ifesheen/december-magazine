/* Clean vector ornaments replace low-resolution poster crops in advent dialogs. */
(() => {
 const shapes={
  1:'<path d="M43 40V15h42v25" fill="#243b67"/><path d="M47 22h34M64 16v18" stroke="#e9bb55"/><rect x="43" y="39" width="42" height="32" rx="13" fill="#f2c99e"/><path d="M45 56q9-10 19 0 10-10 19 0" fill="#263245"/><circle cx="54" cy="47" r="2"/><circle cx="74" cy="47" r="2"/><path d="M43 72h42v32H43Z" fill="#b62639"/><path d="M64 73v31M43 81h42" stroke="#e9bb55"/><path d="M48 104v13m30-13v13" stroke="#243b67" stroke-width="10"/>',
  2:'<path d="M30 50 29 22 51 35Q64 29 77 35L99 22 98 50Q113 98 64 105 15 98 30 50Z" fill="#263245"/><path d="m40 59 16-3-7 12Zm32-3 16 3-9 9Z" fill="#edc85d"/><path d="m58 75 6 6 6-6M64 81v7m-13-3-29-4m55 4 29-4" fill="none" stroke="#f8e9c9"/><path d="M28 34Q45-5 91 19l17 15Z" fill="#ba293b"/><path d="M30 36h68" stroke="#fff0d6" stroke-width="12"/><circle cx="108" cy="35" r="10" fill="#fff0d6"/>',
  3:'<path d="M55 65 47 108Q65 120 83 108L75 65" fill="#f5d6a5"/><path d="M18 65Q23 19 64 18 105 19 110 65Q64 83 18 65Z" fill="#c83845"/><g fill="#fff1d2"><circle cx="43" cy="43" r="8"/><circle cx="77" cy="37" r="8"/><circle cx="93" cy="59" r="6"/><circle cx="63" cy="62" r="5"/></g>',
  5:'<path d="M27 92q35 24 76-5M33 95l10-25 34 3 12 23M43 72 35 50 27 50 36 29 49 32 59 58 86 58 96 76 81 80 74 71 52 72" fill="#d5a25e"/><path d="M57 55v20h19V57" fill="#ba293b"/><circle cx="41" cy="42" r="2"/><path d="M20 98q44 30 88-3" fill="none" stroke="#b62639" stroke-width="8"/>',
  6:'<path d="M38 20h52v86H38L20 63Z" fill="#f6dfb1"/><circle cx="34" cy="63" r="5" fill="#243b67"/><path d="m56 41 8 13 15-3-8 12 8 12-15-3-8 13V70l-12-7 12-7Z" fill="#c83845"/>',
  7:'<path d="M91 46 115 31v65L91 80Q49 112 18 63 49 15 91 46Z" fill="#edbb55"/><path d="M62 36q-22 29 0 56M78 42Q58 63 78 85" fill="none" stroke="#d58b39"/><circle cx="37" cy="57" r="4"/>',
  10:'<path d="M27 49Q64 26 101 49 99 90 64 117 29 90 27 49Z" fill="#d43b48"/><path d="m64 40-28 9 10-19 18 7 15-17 1 21 18 7Z" fill="#3d7357"/><g stroke="#f5d779"><path d="m46 65 2 5m26-8 2 5m-15 9 2 5m-17 3 2 5m27-4 2 5m-13 9 2 5"/></g>',
  12:'<path d="M47 60Q6 35 15 78L48 92m33-32q41-25 32 18L80 92" fill="#fff1d2"/><circle cx="64" cy="41" r="20" fill="#f3c298"/><path d="M43 36q19-39 42 0L64 25Z" fill="#dfac4d"/><ellipse cx="64" cy="12" rx="22" ry="6" fill="none" stroke="#dfac4d"/><path d="M48 62h32l11 48H37Z" fill="#fff1d2"/><path d="m48 76 16 12 16-12" fill="none" stroke="#dfac4d"/><circle cx="57" cy="42" r="2"/><circle cx="71" cy="42" r="2"/>',
  14:'<path d="M35 21h49v52l25 18q13 20-9 22H30Q16 110 24 92l11-18Z" fill="#bc3041"/><path d="M32 24h55" stroke="#fff0d6" stroke-width="15"/><path d="m48 48 10 5 10-5m-14 3v23" fill="none" stroke="#e8ba59"/>',
  16:'<rect x="31" y="18" width="66" height="60" rx="29" fill="#fff0d6"/><rect x="40" y="27" width="48" height="36" rx="16" fill="#243b67"/><path d="M37 73h54l12 29-13 7-7-21v26H45V88l-7 21-13-7Z" fill="#fff0d6"/><path d="M51 83h26v18H51Z" fill="#ba293b"/><path d="M45 114v7m38-7v7" stroke="#243b67" stroke-width="15"/><path d="m52 35 8-3" stroke="#fff"/>',
  21:'<path d="m17 42 25-24h44l25 24-47 73Z" fill="#9abce0"/><path d="m17 42 47 73 47-73ZM42 18 32 42l32 73 32-73-10-24M17 42h94M42 18l22 24 22-24" fill="none" stroke="#fff0d6"/>',
  22:'<path d="M27 82Q25 37 62 43 68 19 89 32L103 47 88 50Q96 95 59 99L24 112 39 88Z" fill="#83a8cf"/><path d="M45 65q5 30 33 8Q55 56 45 65Z" fill="#c18f99"/><circle cx="84" cy="38" r="3"/><path d="m90 43 15 4-15 6" fill="#e9bb55"/>'
 };
 const keys={4:'moon',8:'candy',9:'house',11:'teapot',13:'heart',15:'snowglobe',17:'gift',18:'candle',19:'bell',20:'cookie',23:'snowflake',24:'star'};
 H.cleanOrnament=(d,label='')=>shapes[d]?`<svg class="clean-ornament" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${H.esc(label)}"><g stroke="#263245" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${shapes[d]}</g></svg>`:H.art.icon(keys[d]||'star').replace('class="ic','class="clean-ornament ic');
})();
/* Keep the first film's poster local, like the rest of the winter selection. */
H.watch.movie.forEach(m=>{if(m.t==='Home Alone')m.img='assets/img/posters/home-alone.jpg';});
if(location.hash==='#cozy')history.replaceState(null,'','#shelf');
