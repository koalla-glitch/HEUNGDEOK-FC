/* story.html, archive.html 에서 관리자가 올린 내용을 불러와 보여줍니다. config.js가 비어 있으면 예시 내용이 그대로 보입니다. */
(async()=>{const el=document.getElementById('dyn');if(!el||!window.CFG||!CFG.url)return;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sb=supabase.createClient(new URL(CFG.url.trim()).origin,CFG.key.trim()),k=el.dataset.kind,{data,error}=await sb.from(k).select('*').order('id',{ascending:false});
if(error)return;const d=r=>r.created_at.slice(0,10).replace(/-/g,'.');
if(!data.length){el.innerHTML='<p style="color:var(--mute)">등록된 게시물이 없습니다.</p>';return}
if(k==='files'){el.innerHTML=`<table><thead><tr><th>번호</th><th>제목</th><th>등록일</th><th>파일</th></tr></thead><tbody>${data.map((r,i)=>`<tr><td>${data.length-i}</td><td>${esc(r.title)}</td><td>${d(r)}</td><td><a class="dl" href="${esc(r.file_url)}" download="${esc(r.file_name)}" target="_blank">다운로드</a></td></tr>`).join('')}</tbody></table>`;return}
el.innerHTML=data.map((r,i)=>`<a class="card story" href="#" data-i="${i}"><div class="thumb"><img src="${esc(r.file_url)}" alt=""></div><time>${d(r)}</time><h3>${esc(r.title)}</h3><p style="white-space:pre-line;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(r.body)}</p></a>`).join('')+'<dialog id="dlg" style="max-width:720px;width:92%;border:0;border-radius:20px;padding:0;background:var(--card);color:var(--ink)"></dialog>';
el.querySelectorAll('.story').forEach(a=>a.onclick=e=>{e.preventDefault();const r=data[a.dataset.i],g=el.querySelector('#dlg');g.innerHTML=`<img src="${esc(r.file_url)}" style="width:100%;display:block"><div style="padding:22px"><h3>${esc(r.title)}</h3><p style="white-space:pre-line;margin:10px 0 18px">${esc(r.body)}</p><button onclick="this.closest('dialog').close()" style="padding:8px 18px;border-radius:99px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);cursor:pointer">닫기</button></div>`;g.showModal()});
})();
