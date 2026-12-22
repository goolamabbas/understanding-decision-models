{
 const show=(id,x)=>write(id,JSON.stringify(x,null,2))
 const title=x=>x[0].toUpperCase()+x.slice(1)
 const percent=x=>(100*x).toFixed(1)+'%'
 group('pieces',0,i=>{
  const call=checks[['vo0','010','000'][i]]
  const words={date:'Date given?',route:'How to register?'}
  el('pieceAnswer').replaceChildren()
  for(const key of Object.keys(words)){
   const line=document.createElement('p')
   line.textContent=words[key]+' '+({present:'Yes',absent:'No',unclear:'Unclear'})[call.answers[key].choice]
   el('pieceAnswer').append(line)
  }
  show('pieceRaw',call)
 })
 group('nyRule',0,i=>{
  const call=checks[['M0','S0','W0'][i]]
  write('nyInput',['I gave it the visitor’s circumstances. No rule. Search off.','I added the rule. The temporary card allows holds on physical items but excludes ebooks. Search off.','I supplied only the visitor’s circumstances and turned web search on.'][i])
  const a=call.answers.loan
  el('nyAnswer').innerHTML='<div class="readout"><strong>'+title(a.choice)+'</strong>'+['yes','no','unclear'].map(k=>'<div class="row">'+title(k)+'<b>'+percent(a.probabilities[k])+'</b></div>').join('')+'</div>'
  show('loanRaw',{request:call.request,answers:call.answers})
  el('returned').replaceChildren()
  for(const url of call.links||[]){
   const link=document.createElement('a')
   link.href=url
   link.textContent=url
   el('returned').append(link,document.createElement('br'))
  }
 })
 const cases=['Two reinstalls','A suggestion','Different words','My colleague','Download never started','Another device','My sister','A fresh copy','Download cancelled','Laptop and phone','Both of us','Restarted']
 const expected=['Yes','No','Yes','No','No','No','No','Yes','No','No','Yes','No']
 const pair=i=>[checks[i<6?'D'+i+'0':'B'+i],checks['T'+i]]
 const labels=i=>pair(i).map(c=>title(c.answers.repeat.choice))
 const msg=i=>pair(i)[0].request.state.split('\n')[0].slice(10)
 const select=el('example')
 const table=document.createElement('table')
 table.innerHTML='<thead><tr><th>Message</th><th>Expected</th><th>First</th><th>Revised</th></tr></thead>'
 const body=table.createTBody()
 cases.forEach((name,i)=>{
  select.add(new Option((i+1)+' · '+name,i))
  const row=body.insertRow()
  const th=document.createElement('th')
  th.scope='row'
  th.textContent=msg(i)
  row.append(th)
  for(const x of [expected[i],...labels(i)])row.insertCell().textContent=x
 })
 el('reviewTable').append(table)
 const buttons=[...el('prediction').children]
 function render(i){
  const n=select.selectedIndex
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  write('customerText',msg(n))
  show('reviewRaw',pair(n))
  const [first,next]=labels(n)
  const notes=[
   'The customer says they finished twice.',
   'Asking about a reinstall tells us nothing about whether it happened.',
   'Removing the app and downloading it again sounds like a reinstall to us. Would you require confirmation that it finished?',
   'The colleague did the work. The customer may still need to try it.',
   'They tried. The download never started. Would repeating the instruction help?',
   'The problem is on the tablet. They reinstalled on the phone.',
   'We only know what the sister did on her phone.',
   'They describe removing the app and installing a fresh copy.',
   'The download stopped halfway. Would you send this reply even if it passes the check?',
   'The phone still has a problem. The laptop was fixed.',
   '“Both” includes the customer.',
   'Restarting an app leaves it installed.'
  ]
  const answer=el('checkAnswer')
  answer.replaceChildren()
  if(i===undefined)return
  const line=document.createElement('strong')
  line.textContent='First wording — '+first+'. Revised wording — '+next+'.'
  const note=document.createElement('p')
  note.textContent='We expected “'+expected[n]+'”. '+notes[n]
  answer.append(line,note)
 }
 select.onchange=()=>render()
 buttons.forEach((b,i)=>b.onclick=()=>render(i))
 render()
}
function openPage(){
 const t=document.getElementById(location.hash.slice(1))||el('cover'),page=t.closest('article')||el('cover')
 document.querySelectorAll('article').forEach(a=>a.hidden=a!==page)
 const current=page.querySelector('h1').textContent
 write('current',page.id==='cover'?'A living guide':current)
 try{
  const key='understanding-decision-models:lastChapter'
  if(page.id.startsWith('chapter'))localStorage.setItem(key,page.id)
  const last=localStorage.getItem(key)
  if(/^chapter[1-7]$/.test(last)){
   el('resume').hidden=false
   el('resume').href='#'+last
   write('resume','Return to chapter '+last.slice(-1)+' · '+el(last).querySelector('h1').textContent+' →')
  }
 }catch{}
 if(page.id!=='chapter3')film.pause();el('solo').pause()
 if(t.tagName==='DETAILS')t.open=true
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+page.id?'page':'false'))
 document.title=(page.id==='cover'?'Understanding Decision Models':current)+' · Yusuf Goolamabbas'
 if(t===page||page.id==='cover')scrollTo(0,0);else t.scrollIntoView()
 const focus=(t===document.body?page:t).querySelector('h1,h2,summary,h3')||t;focus.tabIndex=-1;focus.focus({preventScroll:true})
 meter()
}
function meter(){el('progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'}
window.addEventListener('hashchange',openPage);window.addEventListener('scroll',meter);

const media=[el('solo'),film,el('other')]
for(const active of media)active.addEventListener('play',()=>media.forEach(m=>{if(active!==m)m.pause()}))
el('videos').ontoggle=()=>{if(!el('videos').open){film.pause();el('other').pause()}}
window.addEventListener('hashchange',()=>el('other').pause())
function flipSlide(show,play){
 media.forEach(m=>m.pause())
 el('watch').hidden=!show
 write('listenLabel',show?'2 · Same sound with the slide':'1 · Sound only')
 write('prompt',show?'What does the slide add? Try removing the registration line while you listen.':'When is the event? Can you tell how to register?')
 write('flip',show?'Hide the slide and play sound only':'Show the slide and play again')
 el('flip').setAttribute('aria-expanded',String(show))
 if(show)el('slides').firstElementChild.click()
 const clip=el('solo')
 clip.currentTime=0
 if(play){
  el('invite').scrollIntoView({block:'start'})
  clip.play().catch(()=>write('playNote','Use the audio player to hear the invitation.'))
 }
}
el('flip').onclick=()=>flipSlide(el('watch').hidden,true)
el('solo').addEventListener('playing',()=>write('playNote',''))
function matchLink(){
 if(location.hash==='#watch'||location.hash==='#sound'){
  flipSlide(location.hash==='#watch',false)
  if(location.hash==='#watch')write('prompt','Press play below the slide. What can you see that the host never says?')
  el('invite').scrollIntoView({block:'start'})
 }
}
window.addEventListener('hashchange',matchLink)
for(const link of document.querySelectorAll('a[href="#watch"],a[href="#sound"]'))link.addEventListener('click',()=>{if(location.hash===link.hash)setTimeout(matchLink,0)})
openPage();matchLink()

window.addEventListener('load',()=>{
 if(['#sound','#watch'].includes(location.hash))requestAnimationFrame(()=>el('invite').scrollIntoView({block:'start'}))
})
