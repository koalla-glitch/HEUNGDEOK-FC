/* story.html, archive.html 에서 관리자가 올린 내용을 불러와 보여줍니다. config.js가 비어 있으면 예시 내용이 그대로 보입니다. */
(async()=>{const el=document.getElementById('dyn');if(!el||!window.CFG||!CFG.url)return;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sb=supabase.createClient(new URL(CFG.url.trim()).origin,CFG.key.trim()),k=el.dataset.kind,{data,error}=await sb.from(k).select('*').order('id',{ascending:false});
if(error)return;const d=r=>r.created_at.slice(0,10).replace(/-/g,'.');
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
#dlg .cl{padding:9px 22px;border-radius:99px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);cursor:pointer;font:inherit}`;document.head.appendChild(st);
el.innerHTML=data.map((r,i)=>`<a class="card story" href="#" data-i="${i}"><div class="thumb" style="--ph:url(&quot;${esc(r.file_url)}&quot;)"><img src="${esc(r.file_url)}" alt=""></div><time>${d(r)}</time><h3>${esc(r.title)}</h3><p style="white-space:pre-line;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(r.body)}</p></a>`).join('');
const g=document.createElement('dialog');g.id='dlg';document.body.appendChild(g);g.addEventListener('click',e=>{if(e.target===g)g.close()});
el.querySelectorAll('.story').forEach(a=>a.onclick=e=>{e.preventDefault();const r=data[a.dataset.i];
 g.innerHTML=`<div class="ph"><img src="${esc(r.file_url)}" alt=""></div><div class="tx"><h3>${esc(r.title)}</h3><time>${d(r)}</time>${r.body?`<p>${esc(r.body)}</p>`:''}<button class="cl" onclick="this.closest('dialog').close()">닫기</button></div>`;g.showModal()});
})();
