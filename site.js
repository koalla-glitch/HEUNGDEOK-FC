/* 메뉴는 이 파일 한 곳에서만 수정합니다. 모든 페이지의 상단 메뉴·소제목·푸터가 함께 바뀝니다. */
const SITE={name:'청주흥덕FC 꿈나무 장학회',
 addr:'충청북도 청주시 흥덕구 (상세 주소 입력)',tel:'000-0000-0000',mail:'example@email.com'};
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
  <nav id="nav">${nav}</nav><a class="cta" href="index.html#join">후원하기</a><a class="adm" href="admin.html">관리자</a>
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
