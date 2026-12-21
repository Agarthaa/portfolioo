// Replace the sample identity, résumé, projects and destination URLs here.
const email='karlalvir.cano@hcdc.edu.ph'
const projects=[
 ['☕','Daybreak','A neighborhood café ordering app. Pick a pickup time and follow the order from the counter to the cup.','Kotlin,Firebase,Android,Maps'],
 ['🎞️','Frame Club','A shared watchlist for film clubs with weekly polls and screening reminders.','React,TypeScript,API'],
 ['🌱','Sprout','A plant journal that tracks light, watering and new growth through photos.','Swift,Core Data,iOS'],
 ['📁','Archive','A searchable index of posters from local independent print studios.','Python,SQLite,Django'],
 ['🌐','Wayfinder','A walking map of accessible routes through the city center.','MapLibre,JavaScript,CSS']
]
const links={GitHub:'https://github.com/Agarthaa',LinkedIn:'https://www.linkedin.com/',YouTube:'https://www.youtube.com/',Spotify:'https://open.spotify.com/user/31rfuzhhu2odqi2azuninzrtrpta'}
// Brand SVGs from https://github.com/simple-icons/simple-icons/tree/14.15.0 (see icons/LICENSE.md).
const skills=[
 ['SQL','mysql'],['PHP','php'],['Next.js','nextdotjs'],
 ['React.js','react'],['CSS','css'],['Roblox Studio','robloxstudio']
]
const pages={
 'My CV':`<div class="profile"><img src="avatar.png" alt="Karl Ciruela Cano"><div><small>PROFILE</small><h1>Karl Ciruela Cano</h1><div class="profiles"><a href="${links.GitHub}" target="_blank" rel="noopener">GitHub ↗</a><a href="${links.Spotify}" target="_blank" rel="noopener">Spotify ↗</a></div></div></div>
 <h2>Education</h2><b>Bachelor of Science in Information Technology (BSIT)</b><br>Holy Cross of Davao College<br><br><b>Arts and Design Track</b><br>Carlos P Garcia Senior High School
 <h2>Skills</h2><ul class="skills">${skills.map(([name,slug])=>`<li><img src="icons/${slug}.svg" alt="${slug==='mysql'?'MySQL':''}">${name}</li>`).join('')}</ul>
 `,
 'Contact Me':`<a href="mailto:${email}">${email}</a>`,


 'About':'<h1>Karl Ciruela Cano</h1><p>Currently studying BS Information Technology at Holy Cross of Davao College</p><p>Carlos P Garcia Senior High School · Arts and Design Track</p><p>Choose a folder in the dock to explore. Drag a window by its title, double-click to enlarge it, or use the yellow button to minimize. Press Escape to dismiss a menu or close the front window.</p>'
}
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const names=['My Projects','My CV','Contact Me',...Object.keys(links),'Educational Tour','Trash']
const folder=mark=>`<path fill="#37a8e1" d="M2 46V11Q2 2 10 2H19L26 7H48Q54 7 54 13V46Z"/><rect x="1" y="11" width="54" height="42" rx="5" fill="url(#cyan)" stroke="#008aca"/><g fill="#127caf" opacity=".74">${mark}</g>`
const label=(s,size=14)=>`<text x="28" y="36" text-anchor="middle" font-size="${size}" font-weight="bold">${s}</text>`
const icons=[
 folder(label('project')),
 folder('<path d="M5 27L28 17 51 27 28 37ZM14 33L28 39 42 33V42Q28 50 14 42ZM48 29h2v12h-2z"/>'),
 '<rect x="1" y="1" width="53" height="53" rx="11" fill="#dfd8bf"/><path stroke="#ee943b" stroke-width="5" d="M52 14v12"/><path stroke="#5ece95" stroke-width="5" d="M52 27v12"/><circle cx="25" cy="28" r="17" fill="none" stroke="#978e82"/><path fill="#978e82" d="M13 39Q25 22 37 39Q25 51 13 39"/><circle fill="#978e82" cx="25" cy="24" r="6"/>',
 '<path fill="white" d="M18 51V45Q9 47 7 38Q9 36 12 40Q14 43 19 41L21 38Q5 36 10 19L11 12Q16 12 20 15Q28 12 36 15L45 12V20Q50 36 35 38L37 43V52H31V43H25V52Z"/>',
 label('in',40).replace('36','44'),
 '<rect x="8" y="15" width="40" height="27" rx="9" fill="#ff0036"/><path fill="white" d="M24 22L36 28 24 35Z"/>',
 '<circle cx="28" cy="28" r="24" fill="#1ed760"/><path d="M12 21Q28 15 44 23M15 28Q28 24 41 30M18 35Q29 32 38 37" fill="none" stroke="#151515" stroke-linecap="round" stroke-width="4"/>',
 folder(label('edu.')).replace('<path','<path').replace('M2 46','M2 46'),
 '<path d="M8 7L14 50Q28 56 42 50L48 7Z" fill="#ddedffab" stroke="white"/><ellipse cx="28" cy="7" rx="20" ry="4" fill="#60657d" stroke="white" stroke-width="2"/><text x="15" y="38" fill="#3560b8" font-size="23">♻</text>'
]
const colors=['','','','#b977ff','#589bea','#fff','#222','','']
$('#dock').innerHTML=names.map((n,i)=>`<button class="app" aria-label="${n}"><svg viewBox="0 0 56 56" aria-hidden="true" fill="white"><defs><linearGradient id="g${i}" x2="0" y2="1"><stop stop-color="${colors[i]||'white'}"/><stop offset="1" stop-color="${['','','','#481478','#0759aa','#eee','#070707'][i]||'white'}"/></linearGradient>${i?'':'<linearGradient id="cyan" x2="0" y2="1"><stop stop-color="#56caf9"/><stop offset=".85" stop-color="#83dcff"/><stop offset="1" stop-color="#4dbaee"/></linearGradient>'}</defs>${colors[i]?'<rect x="1" y="1" width="54" height="54" rx="12" fill="url(#g'+i+')"/>':''}${icons[i]}</svg><span>${n}</span></button>`).join('')
const apps=all('.app')
apps.forEach((a,i)=>a.onclick=()=>launch(names[i]))
$('#note').onclick=()=>launch('Contact Me')
function clock(){
 const d=new Date(),format=opts=>d.toLocaleDateString('en-US',opts)
 $('time').textContent=d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})
 const date=format({weekday:'short',month:'short',day:'numeric'})
 if($('#date').textContent===date)return
 $('#date').textContent=date
 const first=new Date(d.getFullYear(),d.getMonth(),1),count=new Date(d.getFullYear(),d.getMonth()+1,0).getDate()
 $('#calendar').innerHTML='<strong>'+format({month:'long'}).toUpperCase()+'</strong>'+[...'SMTWTFS'].map(x=>'<span class="day">'+x+'</span>').join('')+'<span></span>'.repeat(first.getDay())+Array.from({length:count},(_,i)=>`<span class="${i+1===d.getDate()?'today':''}">${i+1}</span>`).join('')
}
clock();setInterval(clock,1000)
let depth=1
const front=()=>all('.win:not([hidden])').sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]
function focusWin(w){
 if(w){w.hidden=false;if(front()!==w||!w.style.zIndex)w.style.zIndex=++depth}
 $('#active').textContent=front()?.dataset.name||'Desktop'
}
function dismiss(w,mini=false){
 if(!w)return
 if(mini)w.hidden=true
 else{apps[names.indexOf(w.dataset.name)]?.classList.remove('open');w.remove()}
 focusWin()
}
function finder(w){
 const tags=t=>t.map(x=>'<span class="tag">'+x+'</span>').join('')
 const q=s=>w.querySelector(s)
 w.insertAdjacentHTML('beforeend',`<div class="address">Address &nbsp;<span>My Computer &nbsp; › &nbsp; My Projects</span></div><div class="finder"><div class="side"><strong>Favorites</strong></div><div class="list"><div>NAME <span>TAGS</span></div></div><div class="detail" aria-live="polite"></div></div><footer>${projects.length} item(s)</footer>`)
 projects.forEach(([icon,name,desc,tech,url],i)=>{
 const t=tech.split(',')
 q('.side').insertAdjacentHTML('beforeend',`<button data-i="${i}">${icon} &nbsp;${name}</button>`)
 q('.list').insertAdjacentHTML('beforeend',`<button class="row" data-i="${i}"><i>${icon}</i><div>${name}<br>${tags([...t.slice(0,2),'+'+(t.length-2)])}</div></button>`)
 w.querySelectorAll('[data-i="'+i+'"]').forEach(btn=>btn.onclick=()=>{
 w.querySelectorAll('[data-i]').forEach(el=>el.classList.toggle('selected',+el.dataset.i===i))
 q('.detail').innerHTML=`<i>${icon}</i><h2>${name}</h2><p>${desc}</p>${tags(t)}<br>${url?'<a target="_blank" rel="noopener" href="'+url+'">View code ↗</a>':''}`
 })
 })
 q('.row').click()
}
function launch(n){
 if(links[n])return window.open(links[n],'_blank','noopener')
 let w=all('.win').find(el=>el.dataset.name===n)
 if(w){focusWin(w);w.focus({preventScroll:true});return}
 w=document.createElement('section');w.className='win';w.tabIndex=-1;w.dataset.name=n;w.setAttribute('aria-label',n)
 w.innerHTML=`<div class="bar"><div><button aria-label="Close">×</button><button aria-label="Minimize">−</button><button aria-label="Zoom">+</button></div>${n}</div>`
 $('#windows').append(w)
 if(n===names[0])finder(w)
 else if(n==='Educational Tour'||n==='Trash')filesWindow(w,n)
 else w.insertAdjacentHTML('beforeend','<article class="paper">'+pages[n]+'</article>')


 apps[names.indexOf(n)]?.classList.add('open')
 w.onpointerdown=w.onfocusin=()=>focusWin(w)
 const bar=w.firstChild,[close,min,max]=bar.querySelectorAll('button')
 close.onclick=()=>dismiss(w);min.onclick=()=>dismiss(w,true)
 max.onclick=()=>w.classList.toggle('big')
 bar.ondblclick=e=>{if(e.target===bar)max.click()}
 bar.onpointerdown=e=>{
 if(e.target!==bar||w.classList.contains('big')||innerWidth<=760)return
 const r=w.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top
 bar.setPointerCapture(e.pointerId)
 bar.onpointermove=p=>{
 w.style.transform='none'
 w.style.left=Math.max(0,Math.min(innerWidth-r.width,p.clientX-dx))+'px'
 w.style.top=Math.max(header.offsetHeight,Math.min(innerHeight-50,p.clientY-dy))+'px'
 }
 bar.onlostpointercapture=()=>bar.onpointermove=null
 }
 focusWin(w);w.focus()
}
const menus={
 KC:['About',...names],File:['My Projects','My CV','Contact Me','Close'],View:['Toggle widgets','Show desktop'],Window:['Minimize','Zoom','Show desktop','Restore windows'],Help:['About']
}
const actions={'Close':()=>dismiss(front()),Minimize:()=>dismiss(front(),true),Zoom:()=>front()?.classList.toggle('big'),'Toggle widgets':()=>$('#widgets').toggleAttribute('hidden'),'Show desktop':()=>all('.win').forEach(w=>dismiss(w,true)),'Restore windows':()=>all('.win').forEach(focusWin)}
const menu=$('#menu')
all('header button').forEach(btn=>btn.onclick=()=>{
 if(!menu.hidden&&menu.anchor===btn){menu.hidden=true;return}
 menu.anchor=btn;menu.hidden=false;menu.style.left=Math.min(btn.offsetLeft,innerWidth-180)+'px';menu.replaceChildren()
 for(const n of menus[btn.textContent]||menus.KC){
 const option=document.createElement('button');option.textContent=n
 option.onclick=()=>{menu.hidden=true;btn.focus();(actions[n]||(()=>launch(n)))()}
 menu.append(option)
 }
 menu.firstChild.focus()
})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('header,#menu'))menu.hidden=true})
document.onkeydown=e=>{if(e.key==='Escape'){if(menu.hidden)dismiss(front());else{menu.hidden=true;menu.anchor.focus()}}}


// Add local tour files as {name:'Title', path:'tour/filename.pdf'}.
const tour={Photos:[
 {name:'Public Safety & Security Office',path:'tour-psso.jpg',
  description:'Coordinates public safety, security, traffic and emergency response across Davao City agencies.',
  sources:[['City office','https://davaocity.gov.ph/public-safety-and-security-office/']]},
 {name:'Jairosoft / Jairo Institute of Technology',path:'tour-jairosoft.jpg',
  description:'Jairosoft provides software engineering services. The institute offers training in web development and digital skills.',
  sources:[['Jairosoft','https://jairosoft.com/'],['TESDA','https://tesda.gov.ph/Tvi/Result?SearchCourse=&SearchIns=Jairo+Institute+of+Technology%2C+Inc.&SearchLoc=']]},
 {name:'ActiveSystems Software Inc.',path:'tour-activesystems.jpg',
  description:'Develops ActiveOne business management software and other technology solutions for businesses.',
  sources:[['ActiveSystems','https://activesystems.ph/']]}
],Journals:[],Certificates:[]}

function photoEntry(item){
 const row=document.createElement('article')
 row.className='tour-photo'
 row.innerHTML=`<button disabled><img src="./${item.path}" alt="Educational tour at ${item.name}, Davao City"></button><div><h3>${item.name}</h3><p>${item.description}</p><small>Davao City</small></div>`
 const thumb=row.querySelector('button')
 for(const [label,url] of item.sources){
  const source=document.createElement('a')
  source.href=url;source.target='_blank';source.rel='noopener';source.textContent=label+' ↗'
  row.lastChild.append(source)
 }
 const img=thumb.querySelector('img')
 const ready=()=>{
  thumb.disabled=false
  thumb.setAttribute('aria-label','Enlarge photo of '+item.name)
 }
 const failed=()=>{
  thumb.disabled=true
  thumb.textContent='Unable to load '+item.path
 }
 img.addEventListener('load',ready)
 img.addEventListener('error',failed)
 if(img.complete) img.naturalWidth ? ready() : failed()
 thumb.onclick=()=>{
  const viewer=document.createElement('dialog')
  viewer.className='photo-viewer';viewer.setAttribute('aria-label',item.name)
  viewer.innerHTML='<button aria-label="Close photo">×</button>'
  viewer.append(img.cloneNode(),item.name)
  viewer.onclick=e=>{if(e.target.tagName!=='IMG')viewer.close()}
  viewer.onkeydown=e=>e.stopPropagation()
  viewer.onclose=()=>viewer.remove()
  document.body.append(viewer);viewer.showModal()
 }
 return row
}
const trashFiles=[
 ['paper-plane.svg','Cleared for takeoff.','2025-03-14'],
 ['tiny-cloud.png','Outgrew the forecast.','2025-02-09'],
 ['final-final.txt','One draft too many.','2025-01-12']
]
function filesWindow(w,name){
 const trash=name==='Trash'
 w.insertAdjacentHTML('beforeend',`<div class="address">Address <span>My Computer › ${name}</span></div>
 <div class="files">${trash?'':'<nav aria-label="Tour folders"><strong>Favorites</strong></nav>'}<section aria-live="polite"></section></div><footer></footer>`)
 const panel=w.querySelector('section'),foot=w.querySelector('footer')
 if(trash){
  const columns=['File name','Comments','Date']
  let sort=2,dir=-1
  panel.innerHTML='<table><thead><tr>'+columns.map(s=>'<th><button>'+s+'</button></th>').join('')+'</tr></thead><tbody></tbody></table>'
  const heads=panel.querySelectorAll('th')
  function draw(){
   heads.forEach((h,i)=>h.setAttribute('aria-sort',i!==sort?'none':dir===1?'ascending':'descending'))
   panel.querySelector('tbody').innerHTML=[...trashFiles].sort((a,b)=>dir*a[sort].localeCompare(b[sort])).map(([file,msg,date])=>`<tr><td>📄 ${file}</td><td>${msg}</td><td>${date}</td></tr>`).join('')
  }
  heads.forEach((h,i)=>h.firstChild.onclick=()=>{dir=i===sort?-dir:1;sort=i;draw()})
  draw()
  foot.textContent=trashFiles.length+' sample files · Fictional dates'
  return
 }
 const nav=w.querySelector('nav')
 Object.entries(tour).forEach(([folder,items],i)=>{
  const btn=document.createElement('button')
  const icon=['📷','📓','📜'][i]
  btn.innerHTML=`<span aria-hidden="true">${icon}</span> ${folder}`
  nav.append(btn)
  btn.onclick=()=>{
   nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
   w.querySelector('.address span').textContent='Educational Tour › '+folder
   panel.innerHTML=items.length?'':`<div class="empty"><span aria-hidden="true">${icon}</span><h2>${folder}</h2>No ${folder.toLowerCase()} added yet.</div>`
   for(const item of items){
    if(folder==='Photos'){panel.append(photoEntry(item));continue}
    const a=document.createElement('a')
    a.href=item.path;a.textContent=item.name;a.target='_blank';a.rel='noopener';panel.append(a)
   }
   foot.textContent=items.length+' item(s)'
  }
 })
 nav.querySelector('button').click()
}


// Open the three reference windows back to front on roomy desktops.
const desktopView=matchMedia('(min-width: 1080px) and (min-height: 680px)')
if(desktopView.matches){
 for(const name of ['Educational Tour','Trash','My CV'])launch(name)
}
// Keep manually moved windows reachable when the viewport contracts.
window.addEventListener('resize',()=>{
 if(innerWidth<=760)return
 for(const w of all('.win:not(.big):not([hidden])')){
  if(!w.style.left)continue
  w.style.left=Math.min(w.offsetLeft,Math.max(0,innerWidth-w.offsetWidth))+'px'
  w.style.top=Math.max($('header').offsetHeight,Math.min(w.offsetTop,innerHeight-65))+'px'
 }
})


