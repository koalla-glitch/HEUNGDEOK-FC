/* story.html, archive.html 에서 관리자가 올린 내용을 불러와 보여줍니다. 불러오는 동안에는 회색 자리표시가 보입니다. */
(async()=>{const el=document.getElementById('dyn');if(!el)return;const MSG=t=>{el.innerHTML='<p style="color:var(--mute);padding:8px 4px">'+t+'</p>'};if(!window.CFG||!CFG.url||typeof supabase==='undefined')return MSG('등록된 게시물이 없습니다.');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sb=supabase.createClient(new URL(CFG.url.trim()).origin,CFG.key.trim()),k=el.dataset.kind,{data,error}=await sb.from(k).select('*').order('id',{ascending:false});
if(error)return MSG('목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');const d=r=>r.created_at.slice(0,10).replace(/-/g,'.');
if(!data.length){el.innerHTML='<p style="color:var(--mute)">등록된 게시물이 없습니다.</p>';return}
if(k==='notices'){data.sort((a,b)=>(b.pinned-a.pinned)||(b.id-a.id));el.innerHTML=data.map(r=>`<details><summary><span>${r.pinned?'📌 ':''}${esc(r.title)}</span><time>${d(r)}</time></summary><div class="nb">${esc(r.body)}</div></details>`).join('');return}
if(k==='files'){el.innerHTML=`<table><thead><tr><th>번호</th><th>제목</th><th>등록일</th><th>파일</th></tr></thead><tbody>${data.map((r,i)=>`<tr><td>${data.length-i}</td><td>${esc(r.title)}</td><td>${d(r)}</td><td><a class="dl" href="${esc(r.file_url)}" download="${esc(r.file_name)}" target="_blank">다운로드</a></td></tr>`).join('')}</tbody></table>`;return}
const st=document.createElement('style');st.textContent=`
.story .thumb{height:auto!important;aspect-ratio:4/3;position:relative;overflow:hidden;background:var(--bg2)!important;display:block!important}
.story .thumb:before{content:"";position:absolute;inset:-20px;background:var(--ph) center/cover;filter:blur(18px) brightness(.92)}
.story .thumb img{position:relative;width:100%!important;height:100%!important;object-fit:contain!important;display:block}
#dlg{margin:auto;padding:0;border:0;border-radius:22px;width:min(94vw,860px);max-height:92vh;overflow:auto;background:var(--card);color:var(--ink);box-shadow:0 30px 80px rgba(0,0,0,.45)}
#dlg::backdrop{background:rgba(4,23,13,.62);backdrop-filter:blur(3px)}
#dlg .ph{background:#0b1510;display:flex;justify-content:center}
#dlg .ph img{display:block;max-width:100%;max-height:68vh;width:auto;height:auto;object-fit:contain}
#dlg .tx{padding:22px 26px 24px}#dlg h3{margin:0 0 4px;font-size:22px}#dlg time{color:var(--mute);font-size:13px}
#dlg p{white-space:pre-line;margin:12px 0 18px;line-height:1.8;padding:0}
#dlg .cl{padding:9px 22px;border-radius:99px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);cursor:pointer;font:inherit}
#dlg .ph{position:relative}#dlg .nv{position:absolute;top:50%;transform:translateY(-50%);width:42px;height:42px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:0}#dlg .gp{left:10px}#dlg .gn{right:10px}
#dlg .ct{position:absolute;right:12px;bottom:10px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:3px 10px;border-radius:99px}
#dlg .xx{position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(0,0,0,.5);color:#fff;font-size:16px;cursor:pointer;z-index:2;padding:0}@media(max-width:600px){#dlg .ph img{max-height:48vh!important}}
#dlg .th{display:flex;gap:8px;padding:10px 14px;background:#0b1510;overflow-x:auto}#dlg .th img{width:64px;height:48px;object-fit:cover;border-radius:8px;opacity:.55;cursor:pointer;flex:none}#dlg .th img.on{opacity:1;outline:2px solid var(--lime)}`;document.head.appendChild(st);
el.innerHTML=data.map((r,i)=>`<a class="card story" href="#" data-i="${i}"><div class="thumb" style="--ph:url(&quot;${esc(r.file_url)}&quot;)"><img src="${esc(r.file_url)}" alt=""></div><time>${d(r)}</time><h3>${esc(r.title)}</h3><p style="white-space:pre-line;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(r.body)}</p></a>`).join('');
const g=document.createElement('dialog');g.id='dlg';document.body.appendChild(g);g.addEventListener('click',e=>{if(e.target===g)g.close()});
el.querySelectorAll('.story').forEach(a=>a.onclick=e=>{e.preventDefault();const r=data[a.dataset.i],U=(r.photos&&r.photos.length)?r.photos.map(x=>x.url):[r.file_url],m=U.length>1;let idx=0;
 g.innerHTML=`<div class="ph"><img id="gi" src="${esc(U[0])}" alt=""><button class="xx" aria-label="닫기" onclick="this.closest('dialog').close()">✕</button>${m?'<button class="nv gp" aria-label="이전">‹</button><button class="nv gn" aria-label="다음">›</button><span class="ct"></span>':''}</div>${m?'<div class="th">'+U.map((u,i)=>`<img src="${esc(u)}" data-i="${i}" alt="">`).join('')+'</div>':''}<div class="tx"><h3>${esc(r.title)}</h3><time>${d(r)}</time>${r.body?`<p>${esc(r.body)}</p>`:''}<button class="cl" onclick="this.closest('dialog').close()">닫기</button></div>`;
 const show=i=>{idx=(i+U.length)%U.length;g.querySelector('#gi').src=U[idx];const c=g.querySelector('.ct');if(c)c.textContent=(idx+1)+' / '+U.length;g.querySelectorAll('.th img').forEach((t,n)=>t.classList.toggle('on',n===idx))};
 if(m){g.querySelector('.gp').onclick=()=>show(idx-1);g.querySelector('.gn').onclick=()=>show(idx+1);g.querySelectorAll('.th img').forEach(t=>t.onclick=()=>show(+t.dataset.i));
  let x0=null;const ph=g.querySelector('.ph');ph.ontouchstart=e=>x0=e.touches[0].clientX;ph.ontouchend=e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(idx+(dx<0?1:-1));x0=null};
  g.onkeydown=e=>{if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)};show(0)}
 g.showModal()});
})();
