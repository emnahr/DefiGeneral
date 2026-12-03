import{j as e,r as n,u as w}from"./index-Bmspc0Gr.js";const k=[{year:2006,label:{fr:"Repère initial · une ville de brique, de quais et de tours familières",en:"Starting point · a city of brick, river docks and familiar towers"}},{year:2015,label:{fr:"2015 · nouvelles tours et transformations du front d’eau",en:"2015 · new towers and a changing riverfront"}},{year:2020,label:{fr:"2020 · la ville s’adapte à une crise sanitaire mondiale",en:"2020 · the city adapts to a global health crisis"}},{year:2026,label:{fr:"Présent · les repères bâtis coexistent avec de nouveaux usages",en:"Present · established landmarks coexist with new ways of living"}},{year:2027,speculative:!0,label:{fr:"À partir de 2027 · les changements visibles deviennent des scénarios",en:"From 2027 · visible changes become scenarios, not facts"}}];function y(r){return k.reduce((h,o)=>o.year<=r?o:h,k[0])}const x=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">\r
  <defs>\r
    <linearGradient id="sky" x1="800" y1="0" x2="800" y2="560" gradientUnits="userSpaceOnUse">\r
      <stop stop-color="#f8e9c9"/>\r
      <stop offset=".58" stop-color="#f5d9bb"/>\r
      <stop offset="1" stop-color="#eab99b"/>\r
    </linearGradient>\r
    <linearGradient id="river" x1="220" y1="470" x2="1420" y2="650" gradientUnits="userSpaceOnUse">\r
      <stop stop-color="#789fa8"/>\r
      <stop offset=".5" stop-color="#8bb4bb"/>\r
      <stop offset="1" stop-color="#6e969f"/>\r
    </linearGradient>\r
    <linearGradient id="road" x1="800" y1="650" x2="800" y2="900" gradientUnits="userSpaceOnUse">\r
      <stop stop-color="#837b70"/>\r
      <stop offset="1" stop-color="#6d6a63"/>\r
    </linearGradient>\r
    <filter id="paper-shadow" x="-25%" y="-25%" width="150%" height="160%" color-interpolation-filters="sRGB">\r
      <feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#51463b" flood-opacity=".2"/>\r
    </filter>\r
    <filter id="small-shadow" x="-25%" y="-25%" width="150%" height="160%" color-interpolation-filters="sRGB">\r
      <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#51463b" flood-opacity=".22"/>\r
    </filter>\r
    <pattern id="paper-fibers" width="72" height="64" patternUnits="userSpaceOnUse">\r
      <path d="M5 11h13M42 8h7M24 33h17M53 51h12M5 57h6M61 27h5" stroke="#76695d" stroke-opacity=".12" stroke-width="1"/>\r
      <path d="m31 4 2 3m-20 27 3-2m39 20 2-2m-5-36 2 2" stroke="#fff9e9" stroke-opacity=".4" stroke-width="1.2"/>\r
    </pattern>\r
    <pattern id="road-speckle" width="38" height="34" patternUnits="userSpaceOnUse">\r
      <path d="M8 8h2m17 16h1M5 29h1m27-23h1" stroke="#e9ddc9" stroke-opacity=".28" stroke-width="2" stroke-linecap="round"/>\r
    </pattern>\r
    <symbol id="paper-house" viewBox="0 0 130 145">\r
      <path d="m8 55 56-34 59 34-3 78H11L8 55Z" fill="currentColor" stroke="#745c4d" stroke-opacity=".42" stroke-width="2"/>\r
      <path d="m3 55 61-39 64 39-8 7-56-34L10 62l-7-7Z" fill="var(--roof,#b66f60)" stroke="#785c4d" stroke-opacity=".48" stroke-width="2"/>\r
      <path d="m64 16 1 43-55 3 54-37Z" fill="#fff5df" fill-opacity=".16"/>\r
      <path d="M20 70h22v24H20zm66 0h22v24H86z" fill="#dbe4d7" stroke="#745c4d" stroke-width="2"/>\r
      <path d="M31 70v24m66-24v24M20 81h22m66 0H86" stroke="#b48164" stroke-width="2"/>\r
      <path d="M52 96h25v37H52z" fill="#9b6655" stroke="#745c4d" stroke-width="2"/>\r
      <circle cx="71" cy="115" r="2" fill="#f3d795"/>\r
      <path d="M13 132h106" stroke="#fff0d2" stroke-opacity=".55" stroke-width="3"/>\r
      <path d="M49 58h30" stroke="#fff5df" stroke-opacity=".42" stroke-width="2"/>\r
    </symbol>\r
    <symbol id="shop-house" viewBox="0 0 150 150">\r
      <path d="M12 52h126v84H12z" fill="currentColor" stroke="#745c4d" stroke-opacity=".46" stroke-width="2"/>\r
      <path d="m5 52 15-31h110l15 31-8 7H13l-8-7Z" fill="var(--roof,#c78361)" stroke="#745c4d" stroke-opacity=".5" stroke-width="2"/>\r
      <path d="M17 59h116v15H17z" fill="#f1d39a" stroke="#745c4d" stroke-width="2"/>\r
      <path d="M17 59h19v15H17zm38 0h20v15H55zm40 0h20v15H95z" fill="#d28369"/>\r
      <path d="M26 81h98v39H26z" fill="#a9c5bd" stroke="#745c4d" stroke-width="2"/>\r
      <path d="M26 101h98m-67-20v39m34-39v39" stroke="#f4e3bf" stroke-width="3"/>\r
      <path d="M54 120h43v16H54z" fill="#f2d89e"/>\r
      <circle cx="76" cy="128" r="2" fill="#8c6954"/>\r
      <path d="M19 140h115" stroke="#fff0d2" stroke-opacity=".58" stroke-width="3"/>\r
    </symbol>\r
    <symbol id="tree" viewBox="0 0 80 130">\r
      <path d="M35 72h13v55H35z" fill="#9c7156" stroke="#70594b" stroke-width="2"/>\r
      <path d="M41 3c-15 0-23 12-20 24C7 31 7 50 20 55c-8 13 1 26 15 24 6 13 24 13 30 0 14-1 20-16 12-27 12-11 5-28-8-30C67 8 54 1 41 3Z" fill="currentColor" stroke="#55755f" stroke-opacity=".56" stroke-width="2"/>\r
      <path d="M28 30c5-7 11-10 18-9m-29 31c6-5 11-5 17-2m14 21c7-5 10-10 11-16" stroke="#f6e8bd" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/>\r
    </symbol>\r
    <symbol id="car" viewBox="0 0 120 62">\r
      <path d="M12 39 20 22c2-5 6-8 11-8h44c6 0 10 3 14 9l12 16 8 3v12H9V42l3-3Z" fill="currentColor" stroke="#554e49" stroke-width="2"/>\r
      <path d="m35 18-9 17h27V17H35Zm23-1v18h34L80 20c-2-2-4-3-7-3H58Z" fill="#c7ded6" stroke="#554e49" stroke-width="2"/>\r
      <path d="M11 41h98" stroke="#f7e6bd" stroke-opacity=".6" stroke-width="2"/>\r
      <circle cx="31" cy="52" r="8" fill="#454440" stroke="#d7ccb6" stroke-width="3"/>\r
      <circle cx="88" cy="52" r="8" fill="#454440" stroke="#d7ccb6" stroke-width="3"/>\r
      <path d="M5 39h9m94 0h7" stroke="#f3d58f" stroke-width="4" stroke-linecap="round"/>\r
    </symbol>\r
    <symbol id="person" viewBox="0 0 34 68">\r
      <circle cx="17" cy="10" r="8" fill="var(--skin,#d79b78)"/>\r
      <path d="M9 22h16l5 23-6 2-2-13-1 31h-8l-1-25-3 22H2l5-30-4 12-3-2 4-18c1-3 2-4 5-4Z" fill="currentColor" stroke="#62564e" stroke-opacity=".45" stroke-width="1.5"/>\r
      <path d="m10 24 7 7 7-7" stroke="#f7e8cb" stroke-opacity=".6" stroke-width="2"/>\r
    </symbol>\r
  </defs>\r
\r
  <g id="background-layer">\r
    <path d="M0 0h1600v526H0z" fill="url(#sky)"/>\r
    <circle cx="1325" cy="142" r="68" fill="#f4c76f" opacity=".8"/>\r
    <circle cx="1325" cy="142" r="83" stroke="#f4c76f" stroke-opacity=".22" stroke-width="2"/>\r
    <g id="cloud-drift-one"><path d="M88 188c12-25 43-34 67-19 9-28 47-35 65-10 28-7 51 9 54 32 19 4 27 18 25 31H74c-2-17 3-28 14-34Z" fill="#fff4dd" filter="url(#small-shadow)"/></g>\r
    <g id="cloud-drift-two"><path d="M390 113c10-20 35-27 54-15 8-22 37-29 52-8 23-5 39 8 42 27 16 3 22 14 20 25H378c-1-13 3-23 12-29Z" fill="#f8edda" filter="url(#small-shadow)"/></g>\r
    <g id="cloud-drift-three"><path d="M1071 245c9-19 31-25 49-14 7-20 33-25 47-7 21-4 36 8 38 25 14 2 20 12 18 23h-164c-1-12 3-21 12-27Z" fill="#fff0d6" filter="url(#small-shadow)"/></g>\r
    <path d="M206 282c15-7 25 3 35 0 10-3 18-13 31-8m18 8c14-7 23 3 33 0 10-3 17-12 29-8" stroke="#e6b889" stroke-opacity=".48" stroke-width="3" stroke-linecap="round"/>\r
    <g fill="#735f59">\r
      <path d="m817 206 13-7-12 3 8-12-13 9-3-15-2 15-12-8 8 12-15 2 14 3-8 11 13-8 3 14 2-14 12 8-8-12 14-2-14-2Z"/>\r
      <path d="m911 169 10-6-9 2 6-9-10 7-2-11-2 11-9-6 6 9-11 2 10 2-6 9 10-6 2 10 2-10 9 6-6-9 10-2-10-2Z"/>\r
      <path d="m968 215 8-5-7 2 5-8-8 5-2-9-1 9-8-5 5 8-9 1 8 2-5 7 8-5 2 9 1-9 8 5-5-7 9-2-9-1Z"/>\r
      <path d="m696 142 8-5-7 2 5-8-8 5-2-9-1 9-8-5 5 8-9 1 8 2-5 7 8-5 2 9 1-9 8 5-5-7 9-2-9-1Z"/>\r
    </g>\r
    <g transform="translate(118 356) rotate(-5)" filter="url(#small-shadow)">\r
      <path d="M0 10 98 0 114 7 16 18Z" fill="#f4dfb9" stroke="#876d5d" stroke-width="2"/>\r
      <path d="m35 7 16-2 4 2-16 2zm27-3 15-1 4 2-16 2z" fill="#809ca0"/>\r
      <path d="m42 8 4 0-3 3h-4zm45-4 3 0-3 3h-3z" fill="#d58a70"/>\r
      <path d="M17 18 7 27m94-10 11 8" stroke="#876d5d" stroke-width="2"/>\r
    </g>\r
\r
    <path d="M0 468c145-42 257-22 374-54 106-28 176-20 276 4 91 22 164-12 264-29 131-22 218 6 324 29 123 26 223 3 362-28v137H0V468Z" fill="#a2b38b"/>\r
    <path d="M0 501c137-34 264-3 372-38 118-38 210-19 302 4 92 23 156-14 260-25 121-13 194 24 298 34 125 12 218-17 368-37v124H0V501Z" fill="#869e7d"/>\r
    <path d="M0 524c115-28 217-3 333-16 127-14 194-47 321-17 104 25 162 44 274 22 109-21 193-36 292-13 109 26 216 12 380-20v95H0v-51Z" fill="#bdad83"/>\r
    <path d="M0 533c147-19 261 7 390-12 133-20 197-28 286-3 109 30 176 49 289 21 112-28 178-20 270 3 114 29 240 13 365-13v75H0v-71Z" fill="#d3bd91"/>\r
\r
    <g opacity=".95" filter="url(#paper-shadow)">\r
      <path d="M34 372h63v151H34z" fill="#c99676" stroke="#806c5b" stroke-width="2"/>\r
      <path d="m25 372 38-25 42 25v10H25z" fill="#a8675c" stroke="#806c5b" stroke-width="2"/>\r
      <path d="M45 391h12v18H45zm28 0h12v18H73zm-28 35h12v18H45zm28 0h12v18H73z" fill="#f0d7a4"/>\r
      <path d="M121 339h53v184h-53z" fill="#d0a67e" stroke="#806c5b" stroke-width="2"/>\r
      <path d="m112 339 35-22 37 22v9h-72z" fill="#c37d66" stroke="#806c5b" stroke-width="2"/>\r
      <path d="M132 358h10v16h-10zm20 0h10v16h-10zm-20 30h10v16h-10zm20 0h10v16h-10zm-20 30h10v16h-10zm20 0h10v16h-10z" fill="#edf0d5"/>\r
      <path d="M205 388h77v136h-77z" fill="#a9b79a" stroke="#806c5b" stroke-width="2"/>\r
      <path d="m196 388 48-31 48 31v10h-96z" fill="#d1a26d" stroke="#806c5b" stroke-width="2"/>\r
      <path d="M218 407h13v18h-13zm37 0h13v18h-13zm-37 33h13v18h-13zm37 0h13v18h-13z" fill="#e9d8ae"/>\r
      <path d="M308 356h78v168h-78z" fill="#d8b27f" stroke="#806c5b" stroke-width="2"/>\r
      <path d="m298 356 48-32 49 32v11h-97z" fill="#a9655a" stroke="#806c5b" stroke-width="2"/>\r
      <path d="M322 377h13v19h-13zm37 0h13v19h-13zm-37 35h13v19h-13zm37 0h13v19h-13zm-16 65h19v47h-19z" fill="#e8e4c4"/>\r
      <path d="M1328 374h77v149h-77z" fill="#d3a878" stroke="#806c5b" stroke-width="2"/>\r
      <path d="m1318 374 49-32 49 32v10h-98z" fill="#b97060" stroke="#806c5b" stroke-width="2"/>\r
      <path d="M1342 394h13v19h-13zm38 0h13v19h-13zm-38 35h13v19h-13zm38 0h13v19h-13z" fill="#eff0d4"/>\r
      <path d="M1424 347h76v176h-76z" fill="#a8b598" stroke="#806c5b" stroke-width="2"/>\r
      <path d="m1415 347 47-30 48 30v10h-95z" fill="#d69c69" stroke="#806c5b" stroke-width="2"/>\r
      <path d="M1437 368h13v18h-13zm37 0h13v18h-13zm-37 34h13v18h-13zm37 0h13v18h-13zm-18 68h20v53h-20z" fill="#e8d5a5"/>\r
      <path d="M1525 391h59v132h-59z" fill="#d6ad85" stroke="#806c5b" stroke-width="2"/>\r
      <path d="m1517 391 37-25 38 25v9h-75z" fill="#a9665a" stroke="#806c5b" stroke-width="2"/>\r
      <path d="M1537 410h11v17h-11zm25 0h11v17h-11zm-25 32h11v17h-11zm25 0h11v17h-11z" fill="#f1e4c1"/>\r
    </g>\r
  </g>\r
\r
  <g id="middle-ground-layer">\r
    <path d="M0 540c98-27 202-2 307-20 112-19 198-67 319-43 105 21 163 66 284 47 104-17 171-57 286-27 120 31 218 31 404-11v228H0V540Z" fill="#789174" filter="url(#paper-shadow)"/>\r
    <path d="M0 570c138-26 234 12 362-12 136-26 197-48 303-16 111 34 178 56 293 25 126-34 185-30 278-5 127 35 234 18 364-8v204H0V570Z" fill="#c5b18a"/>\r
\r
    <g filter="url(#paper-shadow)">\r
      <path d="M542 306h86v202h-86z" fill="#d6b38d" stroke="#816c5a" stroke-width="3"/>\r
      <path d="m531 306 53-39 55 39v13H531z" fill="#ad6c60" stroke="#816c5a" stroke-width="3"/>\r
      <path d="M558 328h18v27h-18zm42 0h18v27h-18zm-42 47h18v27h-18zm42 0h18v27h-18zm-42 47h18v27h-18zm42 0h18v27h-18z" fill="#f1dcae" stroke="#816c5a" stroke-width="2"/>\r
      <path d="M567 462h35v46h-35z" fill="#976456" stroke="#816c5a" stroke-width="2"/>\r
\r
      <path d="M641 246h102v263H641z" fill="#a9b7a3" stroke="#6e6b5b" stroke-width="3"/>\r
      <path d="m632 246 60-47 60 47v12H632z" fill="#c98768" stroke="#6e6b5b" stroke-width="3"/>\r
      <path d="M657 270h20v30h-20zm45 0h20v30h-20zm-45 49h20v30h-20zm45 0h20v30h-20zm-45 49h20v30h-20zm45 0h20v30h-20zm-45 49h20v30h-20zm45 0h20v30h-20z" fill="#e9e9d2" stroke="#71817b" stroke-width="2"/>\r
      <path d="M674 461h37v48h-37z" fill="#9c6a59" stroke="#6e6b5b" stroke-width="2"/>\r
      <path d="M692 198v-20m-8 10h16" stroke="#8f6c59" stroke-width="3"/>\r
\r
      <path d="M765 282h105v227H765z" fill="#c78e70" stroke="#7b675a" stroke-width="3"/>\r
      <path d="m756 282 62-43 61 43v13H756z" fill="#d4a36d" stroke="#7b675a" stroke-width="3"/>\r
      <path d="M781 306h18v27h-18zm45 0h18v27h-18zm-45 47h18v27h-18zm45 0h18v27h-18zm-45 47h18v27h-18zm45 0h18v27h-18z" fill="#f3e5c4" stroke="#7b675a" stroke-width="2"/>\r
      <path d="M798 462h39v47h-39z" fill="#896556" stroke="#7b675a" stroke-width="2"/>\r
\r
      <path d="M892 222h86v287h-86z" fill="#83999b" stroke="#586b6d" stroke-width="3"/>\r
      <path d="m885 222 50-42 50 42v11h-100z" fill="#b9c9b8" stroke="#586b6d" stroke-width="3"/>\r
      <path d="M907 246h17v29h-17zm39 0h17v29h-17zm-39 47h17v29h-17zm39 0h17v29h-17zm-39 47h17v29h-17zm39 0h17v29h-17zm-39 47h17v29h-17zm39 0h17v29h-17z" fill="#e8ead5" stroke="#738e8c" stroke-width="2"/>\r
      <path d="M914 431h41v78h-41z" fill="#6d7f79" stroke="#586b6d" stroke-width="2"/>\r
\r
      <path d="M1001 306h95v203h-95z" fill="#d5aa7d" stroke="#806955" stroke-width="3"/>\r
      <path d="m991 306 57-37 59 37v12H991z" fill="#a8675e" stroke="#806955" stroke-width="3"/>\r
      <path d="M1018 329h17v26h-17zm43 0h17v26h-17zm-43 46h17v26h-17zm43 0h17v26h-17zm-43 46h17v26h-17zm43 0h17v26h-17z" fill="#f3e7c7" stroke="#806955" stroke-width="2"/>\r
      <path d="M1025 462h41v47h-41z" fill="#956653"/>\r
\r
      <path d="M1110 264h117v245h-117z" fill="#9aac9a" stroke="#6b7364" stroke-width="3"/>\r
      <path d="m1100 264 67-45 69 45v13h-136z" fill="#c67e63" stroke="#6b7364" stroke-width="3"/>\r
      <path d="M1128 289h20v29h-20zm50 0h20v29h-20zm-50 47h20v29h-20zm50 0h20v29h-20zm-50 47h20v29h-20zm50 0h20v29h-20zm-50 47h20v29h-20zm50 0h20v29h-20z" fill="#efe9ca" stroke="#78857b" stroke-width="2"/>\r
      <path d="M1148 462h42v47h-42z" fill="#8d6856"/>\r
      <path d="M1167 220v-18m-8 9h16" stroke="#806955" stroke-width="3"/>\r
    </g>\r
\r
    <g filter="url(#small-shadow)">\r
      <use href="#paper-house" x="202" y="431" width="118" height="132" color="#d59471" style="--roof:#a9655e"/>\r
      <use href="#paper-house" x="310" y="454" width="107" height="120" color="#e1bd82" style="--roof:#a97960"/>\r
      <use href="#shop-house" x="422" y="419" width="126" height="126" color="#9daf91" style="--roof:#c67d61"/>\r
      <use href="#paper-house" x="1067" y="431" width="117" height="131" color="#d69b72" style="--roof:#9d665d"/>\r
      <use href="#paper-house" x="1180" y="451" width="110" height="123" color="#dfc18d" style="--roof:#b5785f"/>\r
      <use href="#shop-house" x="1283" y="419" width="130" height="130" color="#a8b998" style="--roof:#c98667"/>\r
      <use href="#paper-house" x="1403" y="445" width="118" height="132" color="#d99c78" style="--roof:#a4685e"/>\r
      <use href="#paper-house" x="80" y="467" width="96" height="107" color="#c6a27a" style="--roof:#b66e5e"/>\r
      <use href="#paper-house" x="1500" y="467" width="94" height="105" color="#c6a27a" style="--roof:#b66e5e"/>\r
    </g>\r
\r
    <path d="M-20 563c118-42 233-30 339-3 104 27 179 40 270 11 103-34 180-46 275-11 101 37 169 46 278 17 111-30 205-17 302 4 65 15 121 16 176 5v147H-20V563Z" fill="#668b92" filter="url(#paper-shadow)"/>\r
    <path d="M-20 552c118-42 233-30 339-3 104 27 179 40 270 11 103-34 180-46 275-11 101 37 169 46 278 17 111-30 205-17 302 4 65 15 121 16 176 5v147H-20V552Z" fill="url(#river)"/>\r
    <path d="M-20 552c118-42 233-30 339-3 104 27 179 40 270 11 103-34 180-46 275-11 101 37 169 46 278 17 111-30 205-17 302 4 65 15 121 16 176 5" stroke="#d4e4d7" stroke-opacity=".72" stroke-width="7"/>\r
    <path d="M39 582c72-24 134-13 204 1m152 19c50 10 92 14 136 2m143-38c43-10 81-10 119 2m168 38c50 10 100 8 145-5m120-5c66 13 118 16 175 7" stroke="#e1eee0" stroke-opacity=".52" stroke-width="4" stroke-linecap="round"/>\r
    <path d="M122 609c27-7 51-4 75 4m539-43c27-8 56-6 81 4m380 19c34 8 63 8 91 2" stroke="#517f87" stroke-opacity=".44" stroke-width="3" stroke-linecap="round"/>\r
\r
    <g filter="url(#paper-shadow)">\r
      <path d="m462 476 28-13 105 182-28 15L462 476Z" fill="#b66d60" stroke="#785a4d" stroke-width="3"/>\r
      <path d="m476 470 22-10 104 182-21 11L476 470Z" fill="#d0a46e"/>\r
      <path d="m455 460 38-18 12 20-38 19z" fill="#eee0bf" stroke="#785a4d" stroke-width="2"/>\r
      <path d="m560 646 35-19 13 23-35 18z" fill="#eee0bf" stroke="#785a4d" stroke-width="2"/>\r
      <path d="M490 505c27-4 48 4 66 21m-47-10c25-3 45 4 62 20m-45-8c22-2 41 4 58 18" stroke="#f1d59d" stroke-width="4" stroke-linecap="round"/>\r
      <path d="M509 531c-3 12 2 23 13 29m11-10c-4 14 2 26 14 33m11-8c-3 10 1 19 10 24" stroke="#8b6555" stroke-width="4" stroke-linecap="round"/>\r
      <path d="m1081 476 29-13 105 182-28 15-106-184Z" fill="#a8675c" stroke="#785a4d" stroke-width="3"/>\r
      <path d="m1096 470 21-10 104 182-21 11-104-183Z" fill="#d2a872"/>\r
      <path d="m1075 460 38-18 12 20-38 19z" fill="#efe0bf" stroke="#785a4d" stroke-width="2"/>\r
      <path d="m1180 646 35-19 13 23-35 18z" fill="#efe0bf" stroke="#785a4d" stroke-width="2"/>\r
      <path d="M1110 505c27-4 48 4 66 21m-47-10c25-3 45 4 62 20m-45-8c22-2 41 4 58 18" stroke="#f1d59d" stroke-width="4" stroke-linecap="round"/>\r
      <path d="M1129 531c-3 12 2 23 13 29m11-10c-4 14 2 26 14 33m11-8c-3 10 1 19 10 24" stroke="#815f51" stroke-width="4" stroke-linecap="round"/>\r
    </g>\r
\r
    <g filter="url(#small-shadow)">\r
      <use class="paper-tree" href="#tree" x="21" y="459" width="69" height="112" color="#718b66"/>\r
      <use class="paper-tree" href="#tree" x="166" y="445" width="67" height="108" color="#819a6c"/>\r
      <use class="paper-tree" href="#tree" x="553" y="443" width="65" height="105" color="#809b6c"/>\r
      <use class="paper-tree" href="#tree" x="982" y="437" width="70" height="114" color="#6e8e68"/>\r
      <use class="paper-tree" href="#tree" x="1288" y="437" width="67" height="109" color="#859b6e"/>\r
      <use class="paper-tree" href="#tree" x="1504" y="445" width="73" height="118" color="#718e65"/>\r
    </g>\r
\r
    <g transform="translate(690 515)" filter="url(#small-shadow)">\r
      <path d="M0 0h126v27H0z" fill="#a35f56" stroke="#70594b" stroke-width="2"/>\r
      <path d="m-8 0 17-15h107l18 15" fill="#d39a6f" stroke="#70594b" stroke-width="2"/>\r
      <path d="M14 9h19v15H14zm38 0h19v15H52zm38 0h19v15H90z" fill="#f3e3bf"/>\r
      <path d="M58-16v-16m-11 6h22" stroke="#70594b" stroke-width="3"/>\r
      <circle cx="58" cy="-25" r="8" fill="#f4e6c6" stroke="#70594b" stroke-width="2"/>\r
      <path d="M58-25v-5m0 5 4 2" stroke="#70594b" stroke-width="1.5"/>\r
    </g>\r
\r
    <g transform="translate(835 578)" filter="url(#small-shadow)">\r
      <path d="m0 12 90 0-13 22H17L0 12Z" fill="#a9675d" stroke="#665b51" stroke-width="2"/>\r
      <path d="M17 8h55V-9H17z" fill="#d7b16e" stroke="#665b51" stroke-width="2"/>\r
      <path d="M27-7h14V5H27zm22 0h15V5H49z" fill="#b9d1c9" stroke="#665b51" stroke-width="1.5"/>\r
      <path d="M44-9v-22m0 0 16 8-16 7" fill="#d88869" stroke="#665b51" stroke-width="2" stroke-linejoin="round"/>\r
      <path d="M10 15h65" stroke="#f2d89e" stroke-width="3"/>\r
      <path d="M25 35v7m40-7v7" stroke="#75685c" stroke-width="3" stroke-linecap="round"/>\r
    </g>\r
  </g>\r
\r
  <g id="foreground-layer">\r
    <path d="M0 680c151-32 258-6 398 17 138 22 234-10 346-26 138-20 214 26 337 32 142 8 303-32 519-15v212H0V680Z" fill="#839776" filter="url(#paper-shadow)"/>\r
\r
    <path d="M-32 779c185-75 303-49 434-13 152 42 230 32 355-8 145-46 220-29 360 12 143 42 273 18 515-60v101c-206 83-368 96-532 49-150-44-217-46-341-4-160 54-265 54-399 15-165-49-259-57-392-1v-91Z" fill="url(#road)" stroke="#5b5954" stroke-width="5"/>\r
    <path d="M-22 787c169-65 288-45 418-9 153 43 242 37 369-5 143-48 219-29 352 11 147 45 285 16 509-58" stroke="#e8d9ba" stroke-opacity=".62" stroke-width="5" stroke-dasharray="31 25"/>\r
    <path d="M0 814c116-47 205-46 298-25m720 42c154 44 255 29 374-5" stroke="#f2e4c8" stroke-opacity=".28" stroke-width="3"/>\r
\r
    <g filter="url(#paper-shadow)">\r
      <use href="#shop-house" x="84" y="618" width="150" height="150" color="#d18e6d" style="--roof:#a96159"/>\r
      <use href="#paper-house" x="220" y="648" width="123" height="137" color="#e0b778" style="--roof:#a9665c"/>\r
      <use href="#paper-house" x="319" y="621" width="128" height="143" color="#a7b593" style="--roof:#bc785f"/>\r
      <use href="#shop-house" x="1210" y="624" width="151" height="151" color="#c98f71" style="--roof:#a46358"/>\r
      <use href="#paper-house" x="1342" y="647" width="124" height="139" color="#e3c28a" style="--roof:#b37860"/>\r
      <use href="#paper-house" x="1454" y="622" width="132" height="147" color="#a4b294" style="--roof:#bd785e"/>\r
      <path d="M468 729h123v42H468z" fill="#b57863" stroke="#735d4e" stroke-width="2"/>\r
      <path d="m458 729 71-45 73 45v10H458z" fill="#d6a172" stroke="#735d4e" stroke-width="2"/>\r
      <path d="M484 743h22v20h-22zm39 0h22v20h-22z" fill="#ecdfc0"/>\r
      <path d="M547 749h20v22h-20z" fill="#8b6254"/>\r
      <path d="M1006 726h123v45h-123z" fill="#9aa98e" stroke="#735d4e" stroke-width="2"/>\r
      <path d="m996 726 71-46 73 46v10h-144z" fill="#ad6e60" stroke="#735d4e" stroke-width="2"/>\r
      <path d="M1022 742h22v20h-22zm39 0h22v20h-22z" fill="#eee2c3"/>\r
      <path d="M1085 749h20v22h-20z" fill="#8b6254"/>\r
    </g>\r
\r
    <g filter="url(#small-shadow)">\r
      <use class="paper-tree" href="#tree" x="-4" y="600" width="100" height="164" color="#6f8e68"/>\r
      <use class="paper-tree" href="#tree" x="38" y="641" width="75" height="122" color="#8ba176"/>\r
      <use class="paper-tree" href="#tree" x="420" y="605" width="87" height="141" color="#81996b"/>\r
      <use class="paper-tree" href="#tree" x="589" y="641" width="69" height="112" color="#718b63"/>\r
      <use class="paper-tree" href="#tree" x="906" y="619" width="91" height="148" color="#7f9b72"/>\r
      <use class="paper-tree" href="#tree" x="1123" y="600" width="98" height="159" color="#6e8965"/>\r
      <use class="paper-tree" href="#tree" x="1470" y="598" width="96" height="156" color="#839a6c"/>\r
      <use class="paper-tree" href="#tree" x="1530" y="645" width="75" height="123" color="#6d8d68"/>\r
    </g>\r
\r
    <g filter="url(#small-shadow)">\r
      <path d="M653 703c27-31 65-39 98-18 22 15 30 39 18 61-26 20-80 22-114 1-11-12-12-29-2-44Z" fill="#b5bd83" stroke="#778568" stroke-width="2"/>\r
      <path d="M675 716c14-12 36-11 47 1 10-12 29-10 37 3" stroke="#f5e2bd" stroke-width="3" stroke-linecap="round"/>\r
      <path d="M695 732h10m20 6h10m19-22h8" stroke="#e88e73" stroke-width="4" stroke-linecap="round"/>\r
      <path d="M728 694v-24m0 0-10-9m10 9 11-9" stroke="#82644d" stroke-width="3" stroke-linecap="round"/>\r
      <circle cx="728" cy="670" r="7" fill="#d98668"/>\r
      <path d="M146 772c13-23 30-28 50-12 12 11 13 25 7 37h-68c-1-10 3-19 11-25Z" fill="#a8b884"/>\r
      <path d="M156 785h8m18-4h8m5 14h8" stroke="#f1d785" stroke-width="4" stroke-linecap="round"/>\r
    </g>\r
\r
    <g transform="translate(724 778) rotate(-4)" filter="url(#small-shadow)">\r
      <use href="#car" width="126" height="65" color="#d17d64"/>\r
    </g>\r
    <g transform="translate(1088 752) rotate(7)" filter="url(#small-shadow)">\r
      <use href="#car" width="116" height="60" color="#a8b79a"/>\r
    </g>\r
    <g transform="translate(339 807) rotate(-8)" filter="url(#small-shadow)">\r
      <path d="M0 13h152v48H0z" fill="#d5a45f" stroke="#5e574e" stroke-width="2"/>\r
      <path d="m18 13 17-22h74l21 22" fill="#a8c3b9" stroke="#5e574e" stroke-width="2"/>\r
      <path d="M42-6v18m32-18v18m33-18v18" stroke="#f4e4c2" stroke-width="2"/>\r
      <path d="M7 25h10m129 0h8" stroke="#f2d581" stroke-width="4" stroke-linecap="round"/>\r
      <circle cx="34" cy="60" r="9" fill="#454440" stroke="#e6d7bd" stroke-width="3"/>\r
      <circle cx="121" cy="60" r="9" fill="#454440" stroke="#e6d7bd" stroke-width="3"/>\r
      <path d="M9 37h134" stroke="#f4ddaa" stroke-opacity=".5" stroke-width="2"/>\r
    </g>\r
\r
    <g filter="url(#small-shadow)">\r
      <use href="#person" x="283" y="746" width="26" height="52" color="#718d7a" style="--skin:#d49773"/>\r
      <use href="#person" x="307" y="749" width="24" height="49" color="#c77763" style="--skin:#b77d63"/>\r
      <use href="#person" x="886" y="743" width="25" height="51" color="#7b8f9a" style="--skin:#d99a77"/>\r
      <use href="#person" x="912" y="746" width="23" height="48" color="#d09462" style="--skin:#9e6d58"/>\r
      <use href="#person" x="1265" y="741" width="26" height="53" color="#718c73" style="--skin:#dba17f"/>\r
      <use href="#person" x="1292" y="746" width="23" height="47" color="#9b7280" style="--skin:#b77961"/>\r
    </g>\r
\r
    <g fill="#d9896b" stroke="#fff0d2" stroke-width="1.5">\r
      <path d="m62 605 6 12 13 2-10 9 3 13-12-7-11 7 2-13-10-9 13-2 6-12Z"/>\r
      <path d="m526 633 5 10 11 2-8 8 2 11-10-6-9 6 2-11-8-8 11-2 4-10Z"/>\r
      <path d="m1367 596 6 12 12 2-9 8 3 12-12-6-10 6 2-12-9-8 12-2 5-12Z"/>\r
    </g>\r
    <g fill="#e9c76f">\r
      <circle cx="104" cy="628" r="4"/><circle cx="493" cy="652" r="4"/><circle cx="1396" cy="623" r="4"/>\r
      <circle cx="1070" cy="642" r="4"/><circle cx="648" cy="672" r="3"/><circle cx="956" cy="671" r="3"/>\r
    </g>\r
  </g>\r
\r
  <g id="paper-texture" opacity=".2" pointer-events="none">\r
    <path d="M0 0h1600v900H0z" fill="url(#paper-fibers)"/>\r
  </g>\r
</svg>\r
`;function g(r){return r<2010?"early":r<2020?"growth":r<=2026?"present":"possible"}const m=[{id:"brick-tower",type:"building",availableFrom:2006,bounds:"M 532 252 H 640 V 511 H 532 Z",label:{fr:"Tour de brique, repère du quartier",en:"Brick tower, a neighborhood landmark"},title:{fr:"Une tour qui reste",en:"A tower that stays"},story:{fr:"Sa silhouette veille sur le quai. Les façades et les usages changent autour d’elle, mais son emplacement reste familier.",en:"Its silhouette watches over the riverbank. Facades and daily life change around it, while its place remains familiar."}},{id:"river-market",type:"building",availableFrom:2006,bounds:"M 411 414 H 552 V 552 H 411 Z",label:{fr:"Marché au bord du fleuve",en:"Riverside market"},title:{fr:"Le marché du quai",en:"The riverbank market"},story:{fr:"Les volets se lèvent tôt ici. Le marché devient peu à peu un lieu de rencontre, de réparation et de partage.",en:"The shutters open early here. Over time, the market becomes a place to meet, repair, and share."}},{id:"garden-roof",type:"building",availableFrom:2022,bounds:"M 1088 249 H 1232 V 515 H 1088 Z",label:{fr:"Toit-jardin au-dessus du quai",en:"Riverside rooftop garden"},title:{fr:"Un toit qui fleurit",en:"A roof that blooms"},story:{fr:"Des jardins gagnent les toits et les terrasses. À partir de 2027, leur développement devient un scénario possible.",en:"Gardens spread across roofs and terraces. From 2027 onward, their growth is a possible scenario."}},{id:"little-car",type:"vehicle",availableFrom:2006,bounds:"M 689 686 H 866 V 790 H 689 Z",label:{fr:"Voiture sur la route du premier plan",en:"Car on the foreground road"},title:{fr:"Un trajet quotidien",en:"An everyday journey"},story:{fr:"Les véhicules changent avec leur époque : moteurs thermiques, mobilité électrique, puis de nouvelles formes encore incertaines.",en:"Vehicles change with their era: combustion engines, electric mobility, and then forms of transport still uncertain."}},{id:"little-plane",type:"aircraft",availableFrom:2006,label:{fr:"Petit avion en papier dans le ciel",en:"Little paper airplane in the sky"},title:{fr:"À vos marques…",en:"Ready for take-off…"},story:{fr:"Touchez l’avion pour le voir filer au-dessus de la ville.",en:"Tap the airplane and watch it sail over the city."}}];function z({year:r}){return e.jsxs("svg",{className:"paper-city__evolution",viewBox:"0 0 1600 900",preserveAspectRatio:"xMidYMid slice","aria-hidden":"true",children:[e.jsx("defs",{children:e.jsx("filter",{id:"paper-city-building-shadow",x:"-25%",y:"-20%",width:"150%",height:"150%",children:e.jsx("feDropShadow",{dx:"0",dy:"7",stdDeviation:"5",floodColor:"#50463b",floodOpacity:".24"})})}),r>=2012&&e.jsxs("g",{className:"paper-city__new-building paper-city__new-building--glass",filter:"url(#paper-city-building-shadow)",children:[e.jsx("path",{d:"m356 437 12-140 38-42 41 36 11 146Z",fill:"#829ea0",stroke:"#586d6a",strokeWidth:"4"}),e.jsx("path",{d:"m368 300 38-45 41 36 1 17-40-28-39 40Z",fill:"#d6b77d",stroke:"#586d6a",strokeWidth:"3"}),e.jsx("path",{d:"m380 322 51 3m-54 34 56 3m-59 32 61 3m-63 31 64 3",stroke:"#e9e9d1",strokeWidth:"9",strokeDasharray:"13 10"}),e.jsx("path",{d:"M386 304v122m24-123v125m24-124v126",stroke:"#d7e5d7",strokeOpacity:".7",strokeWidth:"3"}),e.jsx("path",{d:"M375 437h78",stroke:"#f0ddba",strokeWidth:"5"})]}),r>=2018&&e.jsxs("g",{className:"paper-city__new-building paper-city__new-building--terraces",filter:"url(#paper-city-building-shadow)",children:[e.jsx("path",{d:"M1240 421V311l18-20h84v130Z",fill:"#9eaa8b",stroke:"#697762",strokeWidth:"4"}),e.jsx("path",{d:"M1233 311h115v16h-115zm7 34h98v12h-98zm-4 38h108v12h-108z",fill:"#e1c98d",stroke:"#697762",strokeWidth:"3"}),e.jsx("path",{d:"M1247 299h36l-9-24h-20Zm42 0h44l-10-25h-24Z",fill:"#6c8c68",stroke:"#65785d",strokeWidth:"3"}),e.jsx("path",{d:"M1244 306c10-15 18-16 28-4 9-15 20-16 31-4 10-13 22-13 35 1",stroke:"#748f68",strokeWidth:"7",strokeLinecap:"round"}),e.jsx("path",{d:"M1256 335v79m28-79v79m28-79v79",stroke:"#f0e2bf",strokeWidth:"5"})]}),r>=2022&&e.jsxs("g",{className:"paper-city__rooftop-greenery",children:[e.jsx("path",{d:"M649 237h89m-76-12c-4-18 10-29 22-18 2-17 20-20 27-4 13-7 26 1 24 16",stroke:"#638361",strokeWidth:"7",strokeLinecap:"round"}),e.jsx("path",{d:"M1110 207h112m-95-7c-5-16 8-25 20-16 3-17 20-19 27-3 14-7 25 2 22 17",stroke:"#718d68",strokeWidth:"7",strokeLinecap:"round"}),e.jsx("path",{d:"m667 228 3-15m35 18 2-20m414 0 4-16m45 17 2-18",stroke:"#9eaf77",strokeWidth:"3",strokeLinecap:"round"})]}),r>=2027&&e.jsxs("g",{className:"paper-city__future-buildings",filter:"url(#paper-city-building-shadow)",children:[e.jsx("path",{d:"M277 448V327l17-19h39l14 19v121Z",fill:"#8caeaa",stroke:"#597a78",strokeWidth:"4"}),e.jsx("path",{d:"m277 327 36-79 34 79Z",fill:"#b9c9a0",stroke:"#597a78",strokeWidth:"4"}),e.jsx("path",{d:"M293 354h16v24h-16zm24 0h16v24h-16zm-24 42h16v24h-16zm24 0h16v24h-16z",fill:"#f3e4c4"}),e.jsx("path",{d:"M1361 433V285l19-24h39l17 24v148Z",fill:"#839eaa",stroke:"#5d7781",strokeWidth:"4"}),e.jsx("path",{d:"m1361 285 39-77 36 77Z",fill:"#d7b979",stroke:"#5d7781",strokeWidth:"4"}),e.jsx("path",{d:"M1377 318h17v24h-17zm25 0h17v24h-17zm-25 43h17v24h-17zm25 0h17v24h-17z",fill:"#f4e4c6"}),e.jsx("path",{d:"M282 306h62m1030-20h112",stroke:"#ebdba9",strokeWidth:"4"})]}),r>=2036&&e.jsxs("g",{className:"paper-city__sky-bridges",fill:"none",children:[e.jsx("path",{d:"M332 360c204-105 353-106 509-38m83 1c182-75 327-50 442 23",stroke:"#d3b77c",strokeWidth:"8",strokeDasharray:"1 18",strokeLinecap:"round"}),e.jsx("path",{d:"M332 368c204-105 353-106 509-38m83 1c182-75 327-50 442 23",stroke:"#f5e6c6",strokeWidth:"3",strokeDasharray:"1 18",strokeLinecap:"round"})]})]})}function M({year:r,fastFlight:h,lang:o,onDiscover:i}){const a=m.find(s=>s.type==="aircraft");function t(s){if(s.type==="keydown"){if(s.key!=="Enter"&&s.key!==" ")return;s.preventDefault()}i(a)}return e.jsxs("svg",{className:"paper-city__motion",viewBox:"0 0 1600 900",preserveAspectRatio:"xMidYMid slice",children:[e.jsxs("g",{className:`paper-city__airplane${h?" is-boosted":""}`,role:"button",tabIndex:"0","aria-label":a.label[o],onClick:t,onKeyDown:t,children:[e.jsx("path",{d:"m0 0 35-8 17-28 9 2-7 24 27 3 22-13 7 3-13 21 9 14-6 4-17-10-27 4-14 20-8-2 4-21L0 7Z",fill:"#f6e5c4",stroke:"#806a58",strokeWidth:"3"}),e.jsx("path",{d:"m14 2 48-5m-8 10 18 5",stroke:"#c58a67",strokeWidth:"3",strokeLinecap:"round"})]}),e.jsx("g",{className:"paper-city__bird-flock","aria-hidden":"true",children:e.jsx("path",{d:"m0 9 13-9 12 9m15-3 11-8 12 8m16 4 12-8 12 8",stroke:"#715e54",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})}),e.jsxs("g",{className:"paper-city__moving-car","aria-hidden":"true",children:[e.jsx("path",{d:"M0 13 8-4c2-5 5-7 10-7h34c5 0 9 3 12 8l8 15 7 3v10H-4v-9l4-3Z",fill:"#cd8066",stroke:"#65584d",strokeWidth:"3"}),e.jsx("path",{d:"m17-7-7 15h19V-8H17Zm17-1V8h26L53-5c-1-2-3-3-6-3H34Z",fill:"#c8dfd6",stroke:"#65584d",strokeWidth:"2"}),e.jsx("circle",{cx:"14",cy:"24",r:"7",fill:"#494743",stroke:"#e9ddc7",strokeWidth:"3"}),e.jsx("circle",{cx:"58",cy:"24",r:"7",fill:"#494743",stroke:"#e9ddc7",strokeWidth:"3"})]}),r>=2010&&e.jsxs("g",{className:"paper-city__moving-bus","aria-hidden":"true",children:[e.jsx("path",{d:"M0 0h91v34H0z",fill:"#d8ae68",stroke:"#665a4d",strokeWidth:"3"}),e.jsx("path",{d:"M9 5h20v15H9zm28 0h20v15H37zm28 0h18v15H65z",fill:"#c8dfd6",stroke:"#665a4d",strokeWidth:"2"}),e.jsx("circle",{cx:"20",cy:"34",r:"6",fill:"#494743",stroke:"#e9ddc7",strokeWidth:"2"}),e.jsx("circle",{cx:"72",cy:"34",r:"6",fill:"#494743",stroke:"#e9ddc7",strokeWidth:"2"})]}),r>=2027&&e.jsxs("g",{className:"paper-city__autonomous-pod","aria-hidden":"true",children:[e.jsx("path",{d:"M0 18c5-13 18-21 38-21h41c13 0 24 7 28 20v12H0V18Z",fill:"#93b9ad",stroke:"#5d7974",strokeWidth:"3"}),e.jsx("path",{d:"M27 1H70c11 0 17 4 22 13H18C20 7 23 3 27 1Z",fill:"#d7e8d7",stroke:"#5d7974",strokeWidth:"2"}),e.jsx("path",{d:"M13 21h82",stroke:"#f4e3bf",strokeWidth:"3"}),e.jsx("circle",{cx:"24",cy:"30",r:"6",fill:"#494743",stroke:"#e9ddc7",strokeWidth:"2"}),e.jsx("circle",{cx:"82",cy:"30",r:"6",fill:"#494743",stroke:"#e9ddc7",strokeWidth:"2"})]}),h&&e.jsx("circle",{className:"paper-city__flight-spark",cx:"800",cy:"188",r:"20","aria-hidden":"true"})]})}function j({year:r,lang:h,onDiscover:o}){const i=m.filter(t=>r>=t.availableFrom&&t.type!=="aircraft");function a(t){return s=>{if(s.type==="keydown"){if(s.key!=="Enter"&&s.key!==" ")return;s.preventDefault()}o(t)}}return e.jsx("svg",{className:"paper-city__hotspots",viewBox:"0 0 1600 900",preserveAspectRatio:"xMidYMid slice","aria-label":"Interactive city details",children:i.map(t=>e.jsxs("g",{className:`paper-city__hotspot paper-city__hotspot--${t.type}`,role:"button",tabIndex:"0","aria-label":t.label[h],onClick:a(t),onKeyDown:a(t),children:[e.jsx("path",{d:t.bounds,className:"paper-city__hotspot-hit"}),e.jsx("path",{d:t.bounds,className:"paper-city__hotspot-ring"}),e.jsx("title",{children:t.label[h]})]},t.id))})}function H({year:r,lang:h,onDiscover:o,fastFlight:i}){const a=g(r);return e.jsxs("div",{className:"paper-city","data-era":a,"data-year":r,children:[e.jsx("div",{className:"paper-city__art","aria-hidden":"true",dangerouslySetInnerHTML:{__html:x}}),e.jsx(z,{year:r}),e.jsx(M,{year:r,fastFlight:i,lang:h,onDiscover:t=>o(t)}),e.jsx(j,{year:r,lang:h,onDiscover:o})]})}function Z({selectedYear:r,copy:h,onOpenLegacy:o}){const[i,a]=n.useState(null),[t,s]=n.useState(!1),[u,p]=n.useState(""),l=n.useRef(null),{lang:d}=w(),v=y(r),f=r>2026;n.useEffect(()=>()=>{l.current&&clearTimeout(l.current)},[]);function b(c){if(c.type==="aircraft"){a(null),p(c.story[d]),s(!0),l.current&&clearTimeout(l.current),l.current=setTimeout(()=>{s(!1),p("")},5200);return}a(c)}return e.jsxs("div",{className:"time-machine time-machine--paper",children:[e.jsx(H,{year:r,lang:d,onDiscover:b,fastFlight:t}),e.jsxs("section",{className:"time-machine__readout","aria-live":"polite",children:[e.jsx("p",{children:h.machine.locationLabel}),e.jsx("strong",{children:r}),e.jsx("span",{className:f?"is-speculative":"",children:f?h.machine.speculativeLabel:h.machine.historicalLabel})]}),e.jsxs("button",{type:"button",className:"time-machine__legacy-link",onClick:o,children:[e.jsx("span",{"aria-hidden":"true",children:"↗"}),h.machine.openLegacy]}),i&&e.jsxs("aside",{className:`time-machine__discovery time-machine__discovery--${i.type}`,role:"status","aria-live":"polite",children:[e.jsx("button",{type:"button",className:"time-machine__discovery-close",onClick:()=>a(null),"aria-label":h.world.close,children:"×"}),e.jsx("p",{className:"time-machine__discovery-date",children:i.type==="building"?v.label[d]:h.machine.timeReadout}),e.jsx("h2",{children:i.title[d]}),e.jsx("p",{children:i.story[d]})]},i.id),t&&e.jsx("p",{className:"time-machine__flight-note",role:"status","aria-live":"polite",children:u})]})}export{Z as TimeMachineExperience};
