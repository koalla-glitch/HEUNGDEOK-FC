/* 메뉴는 이 파일 한 곳에서만 수정합니다. 모든 페이지의 상단 메뉴·소제목·푸터가 함께 바뀝니다. */
const SITE={name:'(사)청주흥덕FC 꿈나무 장학회',
 addr:'(28549) 충청북도 청주시 서원구 사북로 87 수빈빌딩 4층',tel:'010-5461-0057',mail:'p323500@nate.com'};
const MENU=[
 {t:'장학회 소개',s:[['장학회 소개','about-purpose.html'],['이사장 인사말','about-greeting.html'],['함께하는 사람들','about-people.html'],['찾아오시는 길','about-map.html']]},
 {t:'장학사업',u:'program.html'},
 {t:'지원 안내',u:'apply.html'},
 {t:'소식',s:[['공지사항','news.html'],['활동스토리','story.html'],['자료실','archive.html']]}];
(function(){
 const cur=location.pathname.split('/').pop()||'index.html';
 const own=m=>m.u===cur||(m.s&&m.s.some(x=>x[1]===cur));
 const link=m=>m.s?m.s[0][1]:m.u;
 const nav=MENU.map(m=>`<div class="m${own(m)?' on':''}"><a href="${link(m)}">${m.t}</a>`+
  (m.s?`<div class="sub">${m.s.map(x=>`<a href="${x[1]}"${x[1]===cur?' class="on"':''}>${x[0]}</a>`).join('')}</div>`:'')+`</div>`).join('');
 document.body.insertAdjacentHTML('afterbegin',
  `<header><div class="wrap nav"><a class="logo" href="index.html"><i></i>${SITE.name}</a>
  <nav id="nav">${nav}<div class="m pwa"><a href="#" onclick="pwaInstall();return false">📲 앱으로 설치</a></div></nav><a class="cta" href="index.html#join">후원하기</a><a class="adm" href="admin.html">관리자</a>
  <button class="burger" aria-label="메뉴" onclick="document.getElementById('nav').classList.toggle('open')">☰</button></div></header>`);
 const grp=MENU.find(own);
 if(document.body.dataset.title&&grp){
  const tabs=grp.s?`<div class="subnav">${grp.s.map(x=>`<a href="${x[1]}"${x[1]===cur?' class="on"':''}>${x[0]}</a>`).join('')}</div>`:'';
  document.querySelector('header').insertAdjacentHTML('afterend',
   `<div class="subhero"><div class="ring"></div><div class="wrap"><div class="crumb">HOME › ${grp.t}</div><h1>${document.body.dataset.title}</h1>${tabs}</div></div>`);}
 document.body.insertAdjacentHTML('beforeend',
  `<footer><div class="wrap"><b>${SITE.name}</b>${SITE.addr} · Tel: ${SITE.tel} · E-mail: ${SITE.mail}<br>
  <p style="margin:12px 0">${MENU.map(m=>`<a href="${link(m)}">${m.t}</a>`).join('')}</p>
  Copyright © ${SITE.name}. All rights reserved. <a href="admin.html" style="margin:0 0 0 10px;text-decoration:underline">관리자</a></div></footer>`);
})();

/* 홈 화면에 추가(앱 설치): 안드로이드는 설치 창, 아이폰은 방법 안내, 카카오톡 등 앱 안 브라우저는 외부 브라우저 열기를 안내합니다. */
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
(function(){
 const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua),kakao=/KAKAOTALK/i.test(ua),inapp=/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|; wv\)/i.test(ua),
  app=matchMedia('(display-mode: standalone)').matches||navigator.standalone,
  tip=ios?'Safari 하단의 공유 버튼(□↑)을 누르고 "홈 화면에 추가"를 선택하세요.':'브라우저 메뉴(⋮)에서 "홈 화면에 추가" 또는 "앱 설치"를 선택하세요.';
 const ext=()=>kakao?(location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href)):alert('앱 안의 브라우저에서는 설치할 수 없습니다.\n메뉴에서 "다른 브라우저로 열기"를 선택해 '+(ios?'Safari':'Chrome')+'에서 다시 열어 주세요.');
 window.pwaClose=()=>{const b=document.getElementById('pwab');if(b)b.remove();try{localStorage.setItem('pwa-x',Date.now())}catch(e){}};
 window.pwaInstall=async()=>{if(app)return alert('이미 앱으로 실행 중입니다.');if(inapp)return ext();
  if(window._dp){const d=window._dp;window._dp=null;d.prompt();await d.userChoice;window.pwaClose();return}alert(tip)};
 setTimeout(()=>{if(app||document.getElementById('pwab')||!matchMedia('(max-width:860px)').matches)return;
  try{if(Date.now()-localStorage.getItem('pwa-x')<3*864e5)return}catch(e){}
  const msg=inapp?'📲 앱처럼 쓰려면 Chrome·Safari 등 기본 브라우저에서 열어 주세요.':ios?'📲 '+tip:'📲 홈 화면에 추가하면 앱처럼 사용할 수 있어요.',btn=inapp?(kakao?'열기':''):ios?'':'추가';
  document.body.insertAdjacentHTML('beforeend',`<div id="pwab"><span>${msg}</span>${btn?`<button onclick="pwaInstall()">${btn}</button>`:''}<button class="x" onclick="pwaClose()" aria-label="닫기">✕</button></div>`)},1200);
})();

/* 방문 집계: 날짜별 숫자만 Supabase에 기록합니다(개인정보 없음). 관리자로 로그인한 브라우저는 제외됩니다. */
(function(){try{if(localStorage.getItem('no-count')||/bot|crawl|spider/i.test(navigator.userAgent))return;
 const go=()=>{if(!window.CFG||!CFG.url)return;const o=new URL(CFG.url.trim()).origin,k=CFG.key.trim(),d=new Date(Date.now()+9*36e5).toISOString().slice(0,10),n=localStorage.getItem('v-day')!==d,h={apikey:k,'Content-Type':'application/json'};
  if(k.startsWith('eyJ'))h.Authorization='Bearer '+k;localStorage.setItem('v-day',d);
  fetch(o+'/rest/v1/rpc/track_visit',{method:'POST',headers:h,body:JSON.stringify({is_new:n}),keepalive:true}).catch(()=>{})};
 if(window.CFG)go();else{const s=document.createElement('script');s.src='config.js';s.onload=go;document.head.appendChild(s)}}catch(e){}})();
