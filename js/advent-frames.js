/* Twenty-four paper-cut display cases, drawn for the original advent ornaments. */
window.H = window.H || {};
H.adventFrames = (function () {
  const frames = [
    {key:"theatre",name:"تئاتر اسباب‌بازی",bg:"#f4dccb",accent:"#8f1226",box:[25,25,50,53],path:"M48 412V144Q48 92 94 78L94 48 128 65 151 25 180 55 209 25 232 65 266 48 266 78Q312 92 312 144V412Z",detail:'<path d="M64 150q116-84 232 0M72 159v220m216-220v220M48 386h264M122 89l58-12 58 12"/><path d="m94 148 24 42-24 34m172-76-24 42 24 34"/>'},
    {key:"cat",name:"گربهٔ گوش‌تیز",bg:"#efdfee",accent:"#6c356d",box:[22,30,56,40],path:"M44 195 37 62 127 119Q180 91 233 119L323 62 316 195Q345 229 326 297Q305 390 180 411Q55 390 34 297Q15 229 44 195Z",detail:'<path d="m57 98 57 42m189-42-57 42M44 239l40 8m-48 18 42-4m238-22-40 8m48 18-42-4M135 373q45 20 90 0"/>'},
    {key:"mushroom",name:"قارچ خال‌خالی",bg:"#f9dfd4",accent:"#b12d3d",box:[27,31,46,46],path:"M31 193Q25 37 180 27Q335 37 329 193Q300 223 268 215L280 397Q180 432 80 397L92 215Q60 223 31 193Z",detail:'<path d="M48 180q132 54 264 0M110 245l-8 128m148-128 8 128"/><circle cx="103" cy="112" r="17"/><circle cx="185" cy="70" r="12"/><circle cx="260" cy="116" r="21"/>'},
    {key:"moon",name:"مدالیون مهتاب",bg:"#dfe5fa",accent:"#334d91",box:[19,26,62,54],path:"M180 24C267 24 331 112 331 220S267 416 180 416 29 328 29 220 93 24 180 24Z",detail:'<path d="M207 52c-50 26-40 76 2 87-61 7-78-63-31-88M54 199l11 11-11 11-11-11ZM303 261l10 12-10 12-10-12ZM124 383q56 19 112 0"/>'},
    {key:"carousel",name:"چرخ‌وفلک خاطره‌ها",bg:"#f9e3be",accent:"#9b3b32",box:[17,30,66,42],path:"M180 24 327 125 306 151 306 361 333 386 321 414 39 414 27 386 54 361 54 151 33 125Z",detail:'<path d="M49 129h262M180 35v87M106 78l-22 49m170-49 22 49M68 156v204m224-204v204M44 385h272M72 402h216"/>'},
    {key:"tag",name:"برچسب سوراخ‌دار",bg:"#e2ecda",accent:"#10503a",box:[30,30,40,48],path:"M120 30H240L305 109V408H55V109Z",detail:'<circle cx="180" cy="78" r="16"/><path d="M180 18v44M74 135h212M78 371h204M88 388h184"/>'},
    {key:"fish",name:"ماهی و موج",bg:"#d8eceb",accent:"#276f78",box:[29,27,56,48],path:"M100 149Q186 40 277 95Q343 137 340 226Q338 327 247 354Q167 379 100 289L23 346 43 219 23 93Z",detail:'<path d="m42 132 28 87-28 87M105 149q-34 70 0 140M146 113q49-34 98-18M167 349q56 19 98-13"/><circle cx="308" cy="134" r="7"/><circle cx="320" cy="101" r="10"/>'},
    {key:"candy",name:"آب‌نبات پیچیده",bg:"#f7d8df",accent:"#a42f48",box:[26,30,48,42],path:"M84 23 126 43 158 24 180 47 202 24 234 43 276 23 260 107Q311 146 311 221T260 335L276 417 234 397 202 416 180 393 158 416 126 397 84 417 100 335Q49 296 49 221T100 107Z",detail:'<path d="M100 108h160M100 333h160M118 54l14 40m48-33v33m62-40-14 40M118 385l14-40m48 33v-33m62 40-14-40"/>'},
    {key:"cloud",name:"ابر خواب‌آلود",bg:"#e9e4f6",accent:"#5d4d8c",box:[22,28,56,44],path:"M63 150Q19 81 85 61Q117 12 168 48Q216 9 250 61Q321 51 310 127Q362 165 321 219Q352 280 307 315Q318 383 254 382Q218 438 169 400Q105 434 80 377Q14 375 40 308Q4 254 49 216Q17 180 63 150Z",detail:'<path d="M82 116q16-14 32 0m125-16q16-14 32 0M95 350q20 16 40 0m92 3q20 16 40 0"/><path d="m173 63 9 13-9 13-9-13ZM50 250l10 12-10 12-10-12Z"/>'},
    {key:"berry",name:"توت‌فرنگی کاغذی",bg:"#f9dce0",accent:"#ac354b",box:[27,28,46,48],path:"M180 61 136 24 124 69 75 55 89 101Q21 144 54 243Q83 343 180 416Q277 343 306 243Q339 144 271 101L285 55 236 69 224 24Z",detail:'<path d="m94 106 44 15 42-37 42 37 44-15M79 188l8 13m-2 57 8 13m34 59 8 13m150-155-8 13m2 57-8 13m-34 59-8 13M160 384l20 15 20-15"/>'},
    {key:"teapot",name:"قوری دسته‌دار",bg:"#fae7bd",accent:"#94622b",box:[20,28,60,44],path:"M88 128 80 98 130 73 148 73Q139 36 180 35Q221 36 212 73H230L280 98 272 128Q327 118 336 164Q350 221 302 248L275 276Q261 351 216 370L240 400H100L118 370Q66 346 61 279L20 192 24 132 74 179Z",detail:'<path d="M91 130h179M104 108q76-32 152 0M296 143q40-4 22 63l-15 17M77 265q-20-26-26-57M121 372h93M111 391h119"/>'},
    {key:"wings",name:"بال‌های فرشته",bg:"#f2e7d4",accent:"#826844",box:[30,26,40,48],path:"M180 28Q234 35 244 111L310 83Q342 115 308 155Q355 181 313 222Q347 263 294 289Q319 335 260 347L235 401 180 416 125 401 100 347Q41 335 66 289Q13 263 47 222Q5 181 52 155Q18 115 50 83L116 111Q126 35 180 28Z",detail:'<path d="M132 100q48-40 96 0M52 157l37 37m-40 30 43 28m-25 37 38 18m203-150-37 37m40 30-43 28m25 37-38 18M145 382h70"/>'},
    {key:"heart",name:"قلب نامه‌دار",bg:"#f6d8d8",accent:"#9c2943",box:[25,27,50,43],path:"M180 413C137 366 29 283 25 158C21 53 130 18 180 102C230 18 339 53 335 158C331 283 223 366 180 413Z",detail:'<path d="M58 157q0-67 58-67M302 157q0-67-58-67M139 352l41 36 41-36"/><path d="m58 240 13 14-13 14-13-14Zm244 0 13 14-13 14-13-14Z"/>'},
    {key:"stocking",name:"جوراب شومینه",bg:"#e5e9d8",accent:"#476246",box:[32,18,40,58],path:"M93 27H294V252Q337 278 326 337Q315 399 241 413L73 408Q19 400 28 349Q34 316 86 290L111 264V98H93Z",detail:'<path d="M111 92h183M132 45v28m31-28v28m31-28v28m31-28v28m31-28v28M69 345q-23 23 2 42M274 292q33 28 15 62M99 389h115"/>'},
    {key:"globe",name:"گوی روی پایه",bg:"#dae8f2",accent:"#326d89",box:[25,25,50,48],path:"M180 26C264 26 327 93 327 181Q327 286 246 322L266 358 298 379V414H62V379L94 358 114 322Q33 286 33 181C33 93 96 26 180 26Z",detail:'<path d="M114 323h132M97 357h166M76 382h208M100 399h160M68 154q4-68 58-91"/><path d="m278 100 8 12-8 12-8-12Z"/>'},
    {key:"rocket",name:"موشک سفر",bg:"#e1e3f7",accent:"#4a4b92",box:[30,30,40,46],path:"M180 21Q280 80 280 190V270L327 332V390L252 363 225 409H135L108 363 33 390V332L80 270V190Q80 80 180 21Z",detail:'<path d="M110 109q70-24 140 0M84 273l25 89m167-89-25 89M138 383h84M143 406l-10 23m47-20v25m37-28 10 23"/><circle cx="180" cy="98" r="14"/>'},
    {key:"gift",name:"بستهٔ روبان‌دار",bg:"#f6dbd5",accent:"#9e3440",box:[24,31,52,48],path:"M39 124H128Q60 104 83 52Q110 9 180 94Q250 9 277 52Q300 104 232 124H321V175H305V412H55V175H39Z",detail:'<path d="M55 175h250M155 175v232m50-232v232M142 112q-57-42-38-50 15-8 57 46m57 4q57-42 38-50-15-8-57 46M75 390h60m90 0h60"/>'},
    {key:"lantern",name:"فانوس شمع",bg:"#fae5c4",accent:"#8f5637",box:[29,25,42,54],path:"M180 22 217 66 256 84 294 139 279 164V355L305 382 292 415H68L55 382 81 355V164L66 139 104 84 143 66Z",detail:'<path d="M80 142h200M103 96h154M106 168v183m148-183v183M83 360h194M71 390h218M156 69h48"/><path d="M180 40v20"/>'},
    {key:"bell",name:"ناقوس جشن",bg:"#f8e9be",accent:"#8b642c",box:[27,28,46,48],path:"M151 64Q142 24 180 24Q218 24 209 64Q281 86 282 178L299 312 329 358V391H216Q212 420 180 421Q148 420 144 391H31V358L61 312 78 178Q79 86 151 64Z",detail:'<path d="M151 65h58M72 312q108 38 216 0M42 362h276M147 392h66M102 164q2-52 40-68M167 410h26"/>'},
    {key:"biscuit",name:"بیسکویت دالبری",bg:"#eddbbd",accent:"#855432",box:[27,25,46,50],path:"M180 30Q219 5 241 46Q291 30 301 80Q348 88 327 137Q368 171 335 210Q365 250 327 283Q344 332 299 343Q288 392 240 376Q218 425 180 401Q140 427 118 382Q66 396 57 347Q8 336 30 287Q-7 252 25 212Q-8 174 32 140Q10 93 58 80Q67 32 117 48Q139 6 180 30Z",detail:'<path d="M78 106q12-23 35-24M263 89l18 18M65 180v30m232 0v30M93 332l21 14m139 1 17-17M163 377h34"/><circle cx="80" cy="271" r="4"/><circle cx="277" cy="155" r="4"/>'},
    {key:"diamond",name:"الماس تراش‌خورده",bg:"#e3ddf8",accent:"#66509a",box:[29,25,42,48],path:"M94 30H266L335 153 180 418 25 153Z",detail:'<path d="M26 153h308M94 30l27 123 59 264 59-264 27-123M121 153l59-123 59 123M55 163l85 144m165-144-85 144"/>'},
    {key:"birdhouse",name:"خانهٔ پرنده",bg:"#dcebdc",accent:"#386b55",box:[22,30,56,44],path:"M180 25 333 154 310 181 286 160V412H74V160L50 181 27 154Z",detail:'<path d="m48 153 132-109 132 109M93 165v226m174-226v226M91 389h178"/><circle cx="180" cy="108" r="22"/><path d="M145 140h70M163 405h34"/>'},
    {key:"crystal",name:"بلور شش‌پر",bg:"#dfedf5",accent:"#38718a",box:[30,29,40,42],path:"M180 20 211 81 269 54 266 121 329 127 300 190 342 220 300 250 329 313 266 319 269 386 211 359 180 420 149 359 91 386 94 319 31 313 60 250 18 220 60 190 31 127 94 121 91 54 149 81Z",detail:'<path d="M180 42v49m0 260v47M45 219h38m194 0h38M105 79l25 45m100 190 24 46m1-282-25 46M130 314l-25 46"/>'},
    {key:"star",name:"ستارهٔ کریسمس",bg:"#fae9bb",accent:"#956326",box:[28,30,44,40],path:"M180 17 221 108 309 63 282 163 343 220 282 277 309 377 221 332 180 423 139 332 51 377 78 277 17 220 78 163 51 63 139 108Z",detail:'<path d="M180 44v52m0 248v52M45 220h43m184 0h43M75 91l34 42m142 174 34 42m0-258-34 42M109 307l-34 42"/><circle cx="180" cy="116" r="4"/>'}
  ];
  let serial = 0;
  // Quantize the actual outline, rather than flattening every frame to a square.
  function pixelPath(d) {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d); const length = p.getTotalLength(), points = [];
    for (let at = 0; at < length; at += 4) {
      const q = p.getPointAtLength(at), x = Math.round(q.x / 8) * 8, y = Math.round(q.y / 8) * 8, last = points[points.length - 1];
      if (!last || x !== last[0] || y !== last[1]) { if (last && x !== last[0] && y !== last[1]) points.push([x, last[1]]); points.push([x, y]); }
    }
    const first = points[0], last = points[points.length - 1];
    if (first[0] !== last[0] && first[1] !== last[1]) points.push([first[0], last[1]]);
    return "M" + points.map(p => p.join(" ")).join("L") + "Z";
  }
  function render(d, content) {
    const f = frames[d - 1], id = "advent-frame-" + ++serial;
    f.pixel ||= pixelPath(f.path);
    const shape = (path, cls) => `<g class="${cls}"><path d="${path}" transform="translate(5 6)" fill="#1c2147"/><path class="frame-outline" d="${path}" fill="${f.bg}" stroke="#1c2147" stroke-width="6"/><path d="${path}" transform="translate(10.8 13.2) scale(.94)" fill="none" stroke="${f.accent}" stroke-width="2" opacity=".55"/></g>`;
    const [x,y,w,h] = f.box;
    return `<div class="dwin dwin-shaped frame-${f.key}" data-frame="${f.key}" style="--frame-bg:${f.bg};--frame-accent:${f.accent};--orn-x:${x}%;--orn-y:${y}%;--orn-w:${w}%;--orn-h:${h}%;--orn-anchor:${x+w/2}%;--frame-clip:url(#${id});--frame-pixel-clip:url(#${id}-px)">
      <svg class="frame-art" viewBox="0 0 360 440" aria-hidden="true"><defs><clipPath id="${id}" clipPathUnits="objectBoundingBox"><path d="${f.path}" transform="scale(.0027777778 .0022727273)"/></clipPath><clipPath id="${id}-px" clipPathUnits="objectBoundingBox"><path d="${f.pixel}" transform="scale(.0027777778 .0022727273)"/></clipPath></defs>${shape(f.path,"frame-smooth")}${shape(f.pixel,"frame-pixel")}<g class="frame-detail" fill="none" stroke="${f.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${f.detail}</g></svg>
      <div class="dwin-clip">${content}</div>
    </div>`;
  }
  return { render };
})();
