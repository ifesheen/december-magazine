/* v8 illustration system: ink outlines, warm paper, winter red and Persian indigo. */
window.H = window.H || {};
(function () {
  const A = H.art, ink = '#1c2147', K = `stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
  const svg = (cls, body, label, vb = '0 0 400 460') => A.xml(`<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`);
  const star = (x,y,r,c='#ffc53d') => `<path d="${A.starPath(x,y,r,r*.35,4)}" fill="${c}"/>`;
  H.chars.santa = () => svg('chr chr-santa', `
    <ellipse cx="202" cy="436" rx="136" ry="14" fill="#1c214718"/>
    <path d="M278 196q77-43 92 44l-9 124-82 24Z" fill="#17855c" ${K}/><path d="m300 191 20-30 20 30M299 214q20-16 42 0" fill="none" ${K}/>
    <path d="m119 367-12 57q30 19 75 4v-56m45 0 2 56q43 14 75-6l-18-54" fill="#243043" ${K}/>
    <path d="M103 231q-8-50 47-73h109q62 27 49 81l-17 153q-95 34-188-2Z" fill="#e63946" ${K}/>
    <path d="M197 200v177" stroke="#fff3dc" stroke-width="26"/><path d="M106 353q98 23 191 0v37q-95 30-191-2Z" fill="#fff3dc" ${K}/>
    <path d="M109 306q91 19 189 0v27q-95 22-190-1Z" fill="#243043" ${K}/><rect x="176" y="304" width="52" height="39" rx="8" fill="#ffc53d" ${K}/><rect x="189" y="316" width="26" height="15" rx="2" fill="#243043"/>
    <g class="c-wave"><path d="M133 210q-19-33-46-27l-17 51 39 42" fill="#e63946" ${K}/><path d="m68 227 41 16-10 27-43-20Z" fill="#fff3dc" ${K}/><path d="M70 239q-38-2-42-31-5-17 11-22 11-2 17 13l-1-31q0-15 13-13 12 1 11 18l7 34Z" fill="#243043" ${K}/></g>
    <path d="M273 210q38 8 44 49l-25 46-39-22 17-28" fill="#e63946" ${K}/><path d="m265 267 37 17-15 29-34-19Z" fill="#fff3dc" ${K}/><path d="M259 292q-23 5-15 25 8 17 29 5l15-14" fill="#243043" ${K}/>
    <path d="M126 119q5-63 76-61 71-1 75 64l-12 73q-64 75-128 0Z" fill="#f2bd99" ${K}/>
    <path d="M133 137q-28-10-25 20 1 18 24 20M269 137q28-10 25 20-1 18-24 20" fill="#f2bd99" ${K}/>
    <path d="M129 157q10 40 39 24l34 13 32-13q29 17 40-24 14 69-22 87l-50 24-50-24q-37-22-23-87Z" fill="#fffaf0" ${K}/>
    <path d="M177 180q-22-18-38 4 21 21 42 4m44-8q22-18 38 4-21 21-42 4" fill="#fffaf0" ${K}/><ellipse cx="201" cy="171" rx="19" ry="13" fill="#e98d7d" ${K}/>
    <g class="c-eyes" fill="${ink}"><ellipse cx="166" cy="146" rx="5" ry="8"/><ellipse cx="235" cy="146" rx="5" ry="8"/></g><path d="m153 128 23-5m50 0 22 5M188 208q13 10 27-1" fill="none" ${K}/>
    <path d="M124 103q16-81 101-83 60-2 81 62l-39 16q-14-31-41-34l-14 40Z" fill="#e63946" ${K}/><path d="M120 97q82-21 158 3l-5 29q-78-21-150 0Z" fill="#fffaf0" ${K}/><circle cx="300" cy="93" r="23" fill="#fffaf0" ${K}/>
    <rect x="290" y="335" width="57" height="50" rx="5" fill="#ffc53d" ${K}/><path d="M318 335v50m-28-27h57" stroke="#e63946" stroke-width="9"/>
  `, 'بابانوئل با کت قرمز، دستکش سرمه‌ای و کیسهٔ سبز');
  H.chars.naneh = () => svg('chr chr-naneh', `
    <ellipse cx="201" cy="436" rx="139" ry="14" fill="#1c214718"/>
    <path d="M100 356q-12 50-7 70l83 3 6-70m46 0 1 67 83-1q6-23-12-71" fill="#8f1226" ${K}/>
    <path d="M130 186q-70 26-75 113l21 112q123 36 250-4l8-110q-3-80-77-109Z" fill="#334d91" ${K}/>
    <path d="M128 183 94 312l51-22 57 60 59-60 50 21-46-128Z" fill="#fff3dc" ${K}/><path d="m199 231 3 119" stroke="#d7b688" stroke-width="4"/>
    <path d="M73 372q128 35 253 0v34q-124 44-252 4Z" fill="#8f1226" ${K}/>
    ${[100,141,182,223,264,305].map(x=>`<path d="m${x} 389 10 10-10 10-10-10Z" fill="#ffc53d"/>`).join('')}
    <path d="M101 239q-31-34-60-6L28 332l71 18 16-79" fill="#79b5b3" ${K}/><path d="M42 246q27 3 36 22m-44 13 43 12m-48 18 53 10" fill="none" stroke="#fff3dc" stroke-width="6"/>
    ${[[52,264],[59,302]].map(([x,y])=>star(x,y,9)).join('')}
    <path d="M107 121q-4-79 93-83 95 5 94 83l-24 82H127Z" fill="#e4e6e1" ${K}/>
    <path d="M134 102q19-39 66-39 48 0 68 39l-2 65q-13 55-65 59-52-4-66-59Z" fill="#efc4a4" ${K}/>
    <path d="M117 129q-13 34 8 68l-13 65 34-20-10-59m148-54q14 34-8 68l13 65-34-20 10-59" fill="#e4e6e1" ${K}/>
    <path d="M95 115q13-92 105-103 91 12 105 102l-31 16q-21-54-74-58-54 4-76 58Z" fill="#8f1226" ${K}/><path d="M121 89q80-68 160 1" fill="none" stroke="#ffc53d" stroke-width="7"/>
    <g class="c-eyes" fill="${ink}"><ellipse cx="168" cy="147" rx="4" ry="6"/><ellipse cx="231" cy="147" rx="4" ry="6"/></g>
    <g fill="none" ${K}><circle cx="165" cy="148" r="22"/><circle cx="234" cy="148" r="22"/><path d="M187 145q12-9 25 0M141 146l-12-4m129 4 12-4m-80 32q10 8 20 0m-24 19q15 9 29-1"/></g>
    <ellipse cx="147" cy="174" rx="13" ry="7" fill="#e79383"/><ellipse cx="253" cy="174" rx="13" ry="7" fill="#e79383"/>
    <path d="M282 232q35-14 48 22l-5 53-36 12-20-36" fill="#334d91" ${K}/>
    <path d="M120 302q79-17 162 0l15 38q-94 32-192-1Z" fill="#ffc53d" ${K}/><path d="M110 326q91 26 181-1" fill="none" ${K}/>
    <path d="M139 276q7-35 33-34 25 3 27 33-6 28-29 29-24-1-31-28Z" fill="#e63946" ${K}/><path d="m159 244-1-16 11 7 11-8-2 17" fill="#8f1226" ${K}/>
    <path d="M224 286v-47h24v47" fill="#fff3dc" ${K}/><path d="M237 233q-17-19 0-35 15 20 0 35Z" fill="#ffc53d" ${K}/>
    <path d="M104 309q-23-5-23 15 3 18 27 12m184-27q25-4 23 15-3 18-24 12" fill="#efc4a4" ${K}/>
    ${[[109,61],[281,68]].map(([x,y])=>star(x,y,9)).join('')}
  `, 'ننه سرما با عینک، گیسوی سپید، کت نیلی و سینی انار');

  H.scenes.events.yalda = () => svg('mg mg-yalda v8-yalda-art', `
    <rect x="6" y="6" width="348" height="288" rx="24" fill="#fff3dc" ${K}/>
    <path d="M37 265V136a143 110 0 0 1 286 0v129Z" fill="#8f1226" ${K}/><path d="M56 251V137a124 91 0 0 1 248 0v114" fill="none" stroke="#ffc53d" stroke-width="3"/>
    <path d="M112 59a29 29 0 1 0 26 42 25 25 0 0 1-26-42" fill="#ffc53d"/>
    ${[[170,72,8],[255,90,7],[204,119,5],[74,130,5]].map(([x,y,r])=>star(x,y,r)).join('')}
    <path d="M23 257q157 54 314 0l-11 27H34Z" fill="#334d91" ${K}/><ellipse cx="181" cy="251" rx="157" ry="24" fill="#ffc53d" ${K}/>
    <path d="m206 169 66-12 9 90-64 9Z" fill="#17855c" ${K}/><path d="m217 179 45-7 7 62-44 8Z" fill="none" stroke="#fff3dc" stroke-width="3"/>
    <path d="M79 191q9-36 37-35 33 0 39 35-5 45-37 47-34-2-39-47Z" fill="#e63946" ${K}/><path d="m103 158-2-17 14 8 14-9-3 19" fill="#8f1226" ${K}/><path d="M94 181q8-11 17-12" stroke="#ffb5a7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M127 235a66 66 0 0 0 104 0l-52-58Z" fill="#17855c" ${K}/><path d="M137 235q42 49 84 0l-42-46Z" fill="#e63946" ${K}/><path d="m167 220 2 5m19-8-2 5m-8 17v4m-27-10 2 5m48-2-2 5" fill="none" ${K}/>
    <path d="M277 212v-76h18v76m-28 3h38m-19 0v26m-16 1h32" fill="#fff3dc" ${K}/><path d="M285 129q-16-22 1-43 19 23-1 43Z" fill="#ffc53d" ${K}/>
  `, 'انار، هندوانه، دیوان و شمع زیر طاق شب یلدا', '0 0 360 300');

  H.cozy.gramophone = () => svg('gm-scene gm-scene-v8', `
    <image class="gm-standard" href="assets/img/gramophone-illustrated-v8.png" width="1200" height="1200"/>
    <image class="gm-pixel" href="assets/img/gramophone-pixel-v8.png" width="1200" height="1200"/>
    <defs><radialGradient id="gm-candle-warm"><stop stop-color="#ffdb75" stop-opacity=".52"/><stop offset="1" stop-color="#ffbc4c" stop-opacity="0"/></radialGradient></defs>
    <g class="gm-atmosphere" aria-hidden="true" pointer-events="none">
      <g class="gm-steam-live" fill="none" stroke="#fff3dc" stroke-linecap="round">
        <path class="gm-steam-wisp" style="--delay:0s" d="M588 866c22-24-24-34-4-62s23-35 2-57" stroke-width="9"/>
        <path class="gm-steam-wisp" style="--delay:-1.4s" d="M618 866c-23-23 23-38 4-65s-20-35 3-60" stroke-width="11"/>
        <path class="gm-steam-wisp" style="--delay:-2.7s" d="M603 857c17-17-20-32-3-52s17-26 4-47" stroke-width="6"/>
      </g>
      <g class="gm-candle-light"><ellipse cx="97" cy="925" rx="99" ry="115" fill="url(#gm-candle-warm)"/><ellipse cx="97" cy="988" rx="62" ry="21" fill="#ffda73" opacity=".14"/></g>
      <g class="gm-candle-flame"><path d="M98 952C74 940 89 923 94 914C95 925 103 925 103 908C119 929 123 942 109 951Z" fill="#ffc53d"/><path d="M99 950C89 944 99 932 100 927C105 938 111 945 104 951Z" fill="#fff7de"/></g>
    </g>
    <clipPath id="gm-snow-v8"><rect x="205" y="30" width="850" height="660"/></clipPath>
    <g clip-path="url(#gm-snow-v8)" fill="#fff3dc"><g class="gm-flakes near">${Array.from({length:28},(_,i)=>`<circle cx="${230+(i*137)%800}" cy="${(i*97)%600-20}" r="${i%3+2}"/>`).join('')}</g></g>
    <g class="gm-notes" fill="#ffc53d">${[0,1,2].map((i)=>`<path style="--i:${i}" d="M${960+i*27} ${480-i*28}v-35l19-5v28m-19 9a9 6 0 1 1-1-1m20-8a9 6 0 1 1-1-1" stroke="#1c2147" stroke-width="3"/>`).join('')}</g>
    <ellipse class="gm-disc" cx="1028" cy="755" rx="42" ry="10" fill="#e63946"/>
    <text class="gm-label" x="300" y="1185" font-family="Estedad" font-size="20" fill="#fff3dc">یه صفحه انتخاب کن</text>
    <g class="gm-item gm-mug" data-sip tabindex="0" role="button" aria-label="یه قلپ قهوه بنوش"><rect class="gm-hit" x="446" y="837" width="347" height="259" rx="40" fill="transparent"/><g class="gm-in"><path d="M567 831q-21-36 7-68m31 53q-21-34 7-63" fill="none" stroke="#fff3dc" stroke-width="8" stroke-linecap="round" opacity=".8"/></g></g>
  `, 'گرامافون کنار پنجرهٔ میدان برفی', '0 0 1200 1200');

  const mini = (body) => svg('festive-spot',body,'تصویرسازی فکت زمستانی','0 0 200 160');
  const line = 'fill="none" stroke="#1c2147" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  const spots = [
    `<path d="m52 65 12 80h73l12-80Z" fill="#e63946" ${K}/><path d="m65 66 7 79m51-79-7 79" stroke="#fff3dc" stroke-width="13"/><path d="M65 64Q49 36 70 29q15-9 25 7 12-17 30-7 19 0 18 35" fill="#ffc53d" ${K}/><path d="m79 87 22 14 23-14v34l-23-11-22 11Z" fill="#17855c" ${K}/>${star(154,35,13)}`,
    `<path d="M44 120 52 51l28 20q20-11 42 0l28-20 8 69q-54 37-114 0Z" fill="#243043" ${K}/><path d="M46 111q51 31 109-1l-5 26q-48 29-105-1Z" fill="#e63946" ${K}/><path d="m68 94 15 2m35 0 14-2m-30 11v9" stroke="#ffc53d" stroke-width="5" stroke-linecap="round"/>${star(162,34,13)}`,
    `<path d="m46 112 22-64 52 4 23 50-19 15H61Z" fill="#ffc53d" ${K}/><path d="m119 57 19-28 20 15-6 32-12 18M67 112l-8 33m31-29 4 31m28-31 10 31M67 48l-8-19m15 19 3-23" ${line}/><path d="m87 49-7 66m47-46-43 5" stroke="#e63946" stroke-width="10"/>${star(35,38,10)}`,
    `<path d="M39 72h112v60H39Z" fill="#b9783f" ${K}/><ellipse cx="150" cy="102" rx="20" ry="30" fill="#ffc53d" ${K}/><path d="M55 71q18-53 77-24l8 24Z" fill="#e63946" ${K}/><path d="M53 69h90v14H53Z" fill="#fff3dc" ${K}/><path d="m60 131-9 16m77-16 9 16m-60-48v5m28-5v5m-25 12q12 11 24-1" ${line}/>${star(161,31,11)}`,
    `<path d="M46 142V36h115M57 48l92 86m0-86-92 86M103 33v109m-62-51h116" ${line}/><path d="M68 58q37 28 71 0M61 75q44 40 85 0M61 110q44-37 85 0" fill="none" stroke="#ffc53d" stroke-width="5"/>${star(106,91,21,'#e63946')}`,
    `<path d="m121 27-39 72M61 83l45 25-32 40-40-23Z" fill="#ffc53d" ${K}/><path d="m60 102-11 28m26-19-12 29m26-23-12 28" ${line}/><path d="m90 70 28 9-22 20-23-8Z" fill="#17855c" ${K}/><path d="m99 70-6-18m9 17 16-10" ${line}/>${star(150,41,15)}`,
    `<ellipse cx="103" cy="86" rx="72" ry="34" fill="#334d91" ${K}/><circle cx="103" cy="86" r="48" fill="#2f55c4" ${K}/><path d="m80 61 48 50m0-50-48 50" stroke="#ffc53d" stroke-width="8"/><rect x="67" y="75" width="71" height="28" rx="6" fill="#fff3dc" ${K}/><path d="m78 82v14m13-14v14m13-14v14m13-14v14m12-14v14" stroke="#e63946" stroke-width="4"/>${star(163,33,12)}`,
    `<path d="M32 43q37-15 69 0 35-15 68 0v94q-36-16-68 0-35-16-69 0Z" fill="#fff3dc" ${K}/><path d="M101 43v94m-52-75h32m-32 15h32m-32 15h25m44-29h29m-29 15h29" ${line}/><path d="M134 40v60l-10-8-10 8V42" fill="#e63946" ${K}/>${star(40,25,11)}`,
    `<path d="M143 37a51 51 0 1 0 18 81 46 46 0 0 1-18-81Z" fill="#ffc53d" ${K}/><path d="M66 38h67m-67 102h67M78 40q0 39 22 48-24 15-22 50m42-98q0 39-20 48 23 15 20 50" ${line}/><path d="m83 123 17-18 18 18Z" fill="#e63946"/>${star(159,30,11)}`,
    `<path d="M37 80a66 66 0 0 0 126 0l-63-51Z" fill="#17855c" ${K}/><path d="M47 80q54 62 105 0l-52-42Z" fill="#e63946" ${K}/><path d="m76 70 2 5m24-10v7m20 1-2 5m-17 16v5" ${line}/><path d="M48 117q51 17 106-1v22q-54 21-106 0Z" fill="#334d91" ${K}/>${star(160,34,12)}`
  ];
  H.festive = { fact: (i) => mini(spots[i%spots.length]) };
  const originalIcon = A.icon;
  A.icon = (name, cls='') => {
    if(name==='ornament') return svg(`ic ${cls}`,`<path d="M43 23V9h14v14" fill="#ffc53d" ${K}/><circle cx="50" cy="59" r="34" fill="#e63946" ${K}/><path d="m21 57 15-11 14 12 15-12 14 11" fill="none" stroke="#fff3dc" stroke-width="6"/>${star(50,74,9)}`,'گوی یادگاری زمستان','0 0 100 100');
    if(name==='snowglobe') return svg(`ic ${cls}`,`<circle cx="50" cy="43" r="34" fill="#a8dcff" ${K}/><path d="M32 58 50 24l18 34Z" fill="#17855c" ${K}/><path d="M22 76h56l7 17H15Z" fill="#e63946" ${K}/>${star(69,29,6)}`,'گوی برفی فکت‌ها','0 0 100 100');
    return originalIcon(name,cls);
  };

  // Approved burgundy storybook cover, 2 December 2026: full-bleed pixel winter cover.
  const face=document.querySelector('#open-front .face.front');
  face.innerHTML='<img class="book-cover-approved" src="assets/img/cover.jpg" alt="مجله‌ی دیسمبر، شب‌های برفی؛ جلد زرشکی و طلایی با پنجره‌ی شب برفی">';
})();
