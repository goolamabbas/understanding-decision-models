const el=id=>document.getElementById(id),write=(id,s)=>el(id).textContent=s;
function group(id,k,fn){let b=[...el(id).children];function select(i){b.forEach((v,j)=>v.setAttribute('aria-pressed',i===j));fn(i)}b.forEach((v,i)=>v.onclick=()=>select(i));select(k);return select}
const days=['Wednesday','Friday'], models=['Jev 1.16','Jev 1.14','Perplexity Standard 1.3','Perplexity Flash 1.3','Gemini Decision 2'],scores=[[[83,98],[77,98],[74.9,99.9],[82,99.5],[20.9,99.6]],[[75,4],[77,8],[66.7,0.4],[79.8,40],[15.5,0.6]]];
function bar(label,v){return '<div class="row"><span>'+label+'</span><b>'+v+'%</b></div><div class="track"><div style="width:'+v+'%"></div></div>'}
const dayCalls=[[{"state": "Agent, Monday: Your replacement card should arrive by Wednesday.\nCustomer, Thursday: It still hasn’t arrived.", "questions": {"concern": {"type": "noul", "instructions": "Does the customer appear concerned about the wait?", "criteria": {"true": "The customer expresses worry, impatience or disappointment about waiting, even indirectly.", "false": "A neutral update or a routine question without signs of concern."}}, "deadline": {"type": "noul", "instructions": "Had the promised delivery date already passed when the customer wrote?", "criteria": {"true": "The customer wrote after the delivery day given by the agent.", "false": "The customer wrote on or before that day, or the dates are missing. All days are in the same week."}}}, "model": "jev-1.16.0"}, {"model": "jev-1.16.0", "answers": {"concern": {"type": "noul", "noul": 0.83}, "deadline": {"type": "noul", "noul": 0.98}}, "usage": {"input_tokens": 412, "output_tokens": 37}}],records.pairs.slice(0,2)]
const selectDay=group('days',1,i=>{
 document.querySelectorAll('#chartDays button,#jsonDays button').forEach((btn,j)=>btn.setAttribute('aria-pressed',j%2===i))
 write('jsonDay',days[i])
 write('jevRead','Delivery by '+days[i]+' · Concern '+scores[i][0][0]+'% · Deadline passed '+scores[i][0][1]+'%')
 exchange('jev',...dayCalls[i])
 write('due',days[i]);write('calendar',i?'We know Thursday comes before Friday. The 4% is Jev’s estimate for “yes, the deadline has passed”. We can check that answer against the calendar.':'The deadline passed yesterday. Jev gave “yes” a 98% probability. The calendar lets us check the answer.');write('outcome',i?'Friday is tomorrow. The bank still has time.':'Wednesday was yesterday. The bank missed its deadline.');write('which','Jev 1.16 · Delivery by '+days[i]);el('meters').innerHTML=bar('Does the customer sound concerned?',scores[i][0][0])+bar('Has the promised day passed?',scores[i][0][1])})
document.querySelectorAll('#chartDays button,#jsonDays button').forEach((btn,j)=>btn.onclick=()=>selectDay(j%2))
group('compare',1,i=>{el('bank').innerHTML=models.map((m,j)=>'<tr><th>'+m+'</th><td>'+scores[i][j][0]+'%</td><td>'+scores[i][j][1]+'%</td></tr>').join('');write('bankNote','Customer wrote on Thursday. At a 50% cutoff, all five say the deadline '+(i?'is still ahead.':'has passed.')+' Four flag concern. Gemini doesn’t.')})
let mode;
function inbox(){let c=Number(el('cut').value);write('pct',c+'%');el('cut').setAttribute('aria-valuetext',c+'%');el('queue').innerHTML='<strong>'+records.totals[mode][c].toLocaleString('en-US')+' of 3,080</strong> for review'+["Why isn't a recent refund on my statement?","My ATM got stuck and I'm not sure what to do.","I ordered a card and I still haven't received it. It's been two weeks. What can I do?"].map((s,i)=>{let v=records.samples[mode][i]*100;return '<div class="ticket"><span>“'+s+'”</span><b>'+v.toFixed(2)+'% · '+(v>=c?'Review':'Off list')+'</b></div>'}).join('')}
let selectCriteria=group('criteria',1,i=>{mode=[1,0,2][i];write('criteriaText',['The question is all the guidance the model gets.','Include waits described as late, stuck or taking too long. Exclude routine timing questions, future expectations and problems with no evidence of delay.','Look for evidence the wait exceeded expectations. A card physically stuck in a machine alone doesn’t count.'][i]);inbox()})
el('cut').oninput=inbox;el('restore').onclick=()=>{el('cut').value=50;selectCriteria(1)}
let film=el('film'),names=['Gemini Decision 2','HeyGen Decision 1 Turbo'];
group('slides',0,i=>{let n=i?'00':'01';if(film.getAttribute('src')!==n+'.mp4'){film.pause();film.poster=n+'.png';film.src=n+'.mp4'}write('noteTitle',i?'What I’d ask the host':'What I’d add for listeners');write('note',i?'How should people register? Neither version of the invitation gives that information in the audio, and this slide leaves it out too.':'Register on our website under Events.');write('card','Slide · '+records.words.slice(0,3-i).join(' · '));write('line',i?'The slide gives only the title and date. The host still says nothing about registration.':'The slide tells viewers how to register. The host never says it aloud.');el('speech').innerHTML=['G','H'].map((m,k)=>'<div class="row">'+names[k]+'<b>'+(records.replies[m+'V'+n].spoken_route==='present'?'Yes':'No')+'</b></div>').join('')})
el('replay').onclick=()=>{film.currentTime=0;film.play()}
group('formats',2,i=>{el('review').innerHTML=['G','H'].map((m,k)=>{let {found,extra,queue}=records.summary[m+'TIV'[i]];return '<b>'+names[k]+'</b><div class="dots">'+['#217358','#b04231','#d49227','#dadcd6'].map((c,j)=>('<i style="background:'+c+'"></i>').repeat([found,6-found,extra,10-extra][j])).join('')+'</div>'+found+' of 6 gaps found · '+extra+' extra reviews · '+queue+' clips to check'}).join('')})
group('size',0,i=>{el('saving').innerHTML=(i?[[111096,47112],[62208,28320],[65322,33534]]:[[75024,35088],[24840,15864],[27522,20934]]).map(([a,b],k)=>bar(['Jev 1.14 and 1.16','Perplexity Standard and Flash 1.3','Gemini Decision 2'][k],Math.round(100*(1-b/a)))).join('')})
function bill(){let n=+el('how').value;write('bill',n+' × $0.10 = $'+(n/10).toFixed(2)+' · '+(n===10?'Same as before':n>10?'More than $1':'Less than $1'))}el('how').oninput=bill;bill()
el('copy').onclick=async()=>{try{await navigator.clipboard.writeText(el('try').innerText);write('copy','Copied')}catch{window.getSelection().selectAllChildren(el('try'));write('copy','Selected for copying')}}
let links=[...document.querySelectorAll('nav a')];function active(){let current=links.filter(a=>el(a.hash.slice(1)).getBoundingClientRect().top<150).pop();links.forEach(a=>a.classList.toggle('on',a===current));if(current){let p=current.parentNode;p.scrollLeft=current.offsetLeft-p.offsetLeft-15}}addEventListener('scroll',active);active()

const policyTitles=['Original criteria','Use the bank’s promise','Require the customer’s own words']
const policyNotes=['Jev treats the wait as within expectations. Gemini says there isn’t enough information.','Jev and Gemini choose “within expectations”. It’s Thursday and the bank promised Friday.','Jev and Gemini choose “insufficient information”. Asking about tracking tells us nothing about when the customer expected the money.']
function policyRows(i,n){
 return policyData.results[i].slice(0,n).map(([model,answer,p])=>'<div class="policyRow"><b>'+model+'</b><span>'+answer+'</span><strong>'+p+'</strong></div>').join('')
}
function showPolicy(i){
 policyIndex=i; refreshPolicy()
 Array.from(el('policies').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j+1))
 write('policyRule',i?policyData.policies[i-1]:'Original criteria · We didn’t specify whether the bank’s promise counted.')
 el('policyResults').innerHTML=policyRows(i,2)
 write('policyRead',policyNotes[i])
 el('noRule').disabled=i===0
}
Array.from(el('policies').children).forEach((b,j)=>b.onclick=()=>showPolicy(j+1))
el('noRule').onclick=()=>showPolicy(0)
let policyIndex=0
Array.from(el('jsonPolicies').children).forEach((b,i)=>b.onclick=()=>showPolicy(i))
el('policyModel').onchange=el('policyRun').onchange=refreshPolicy
showPolicy(0)
el('definitions').innerHTML='<p><b>Instructions</b> · '+policyData.q.instructions+'</p>'+Object.entries(policyData.q.criteria).map(([k,v])=>'<p><code>'+k+'</code> '+v+'</p>').join('')
el('allPolicies').innerHTML=policyTitles.map((title,i)=>'<div><small>'+title+'</small>'+(i?'<p>'+policyData.policies[i-1]+'</p>':'')+policyRows(i,4)+'</div>').join('')
document.querySelector('a[href="#inboxTest"]').addEventListener('click',()=>{el('inboxTest').open=true})
function refreshPolicy(){
 const m=el('policyModel').selectedIndex,r=el('policyRun').selectedIndex
 const [req,replies]=recordings.pol[policyIndex][m],res=replies[r],ans=res.answers.q
 Array.from(el('jsonPolicies').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===policyIndex))
 write('policyTag',policyTitles[policyIndex]+' · '+el('policyModel').value+' selected “'+ans.choice+'” ('+(100*ans.probabilities[ans.choice]).toFixed(1)+'%).')
 exchange('policyPair',req,res,policyIndex?policyData.policies[policyIndex-1]:'')
}
function exchange(id,req,res,policy=''){
 const box=el(id)
 if(!box.children.length){
  box.innerHTML='<div class="switch narrowTabs" role="group" aria-label="JSON view"><button>Request</button><button>Response</button></div><div class="json"><div><b>Request · What we sent</b><pre></pre></div><div><b>Response · What came back</b><pre></pre></div></div>'
  const tabs=box.querySelectorAll('button')
  tabs.forEach((b,i)=>b.onclick=()=>{box.classList.toggle('responseMode',i===1);tabs.forEach((t,k)=>t.setAttribute('aria-pressed',k===i))})
  tabs[0].click()
 }
 const choice=(res.answers.team||res.answers.q||res.answers.status)?.choice
 box.querySelectorAll('pre').forEach((pre,k)=>{
  const s=JSON.stringify(k?res:req,null,2)
  pre.replaceChildren()
  if(id==='slidePair'){
   const pattern=/"(?:status|words|locate)"|"(?:start|end)": [0-9]+|I'll send the slides\.|Sent them just now\.|"(?:open|closed|none)"/g
   let end=0
   for(const match of s.matchAll(pattern)){
    const token=match[0],h=document.createElement('mark')
    pre.append(s.slice(end,match.index))
    h.textContent=token
    if(token==='"'+choice+'"'||token==='Sent them just now.'||token==='"status"')h.className='mint'
    else if(['"open"','"closed"','"none"'].includes(token))h.className='field'
    pre.append(h);end=match.index+token.length
   }
   pre.append(s.slice(end));return
  }
  const options=choice?Object.keys((res.answers.team||res.answers.q).probabilities):[]
  let last=0
  for(const match of s.matchAll(/"[^"\\]*(?:\\.[^"\\]*)*"|[0-9]+(?:\.[0-9]+)?/g)){
   const v=match[0],word=v.slice(1,-1)
   const emph=word==='team'||options.includes(word)||(!choice&&word==='noul')
   const added=!k&&policy&&v.includes(policy)
   const result=k&&!choice&&s.slice(0,match.index).endsWith('"noul": ')
   if(!emph&&!added&&!result)continue
   pre.append(s.slice(last,match.index))
   const h=document.createElement('mark')
   if(added){
    const at=v.indexOf(policy);pre.append(v.slice(0,at));h.textContent=policy;pre.append(h,v.slice(at+policy.length))
   }else{
    h.textContent=v
    if(!result&&word!==choice)h.className='field'
    pre.append(h)
   }
   last=match.index+v.length
  }
  pre.append(s.slice(last))
 })
}
exchange('flash',records.pairs[2],records.pairs[3])
group('atmModes',2,i=>{
 const [req,res]=recordings.atm[i]
 write('atmTag',['Question alone · 8.02% for “yes”.','The criteria include “stuck” · 62.77% for “yes”.','The model selected “insufficient” · 95.81% for that option.'][i])
 exchange('atmPair',req,res)
})

function showSlides(i){
 const [request,response]=slideRecords[i]
 const {status,words}=response.answers
 const {start,end,text}=words.spans[0]
 const chars=Array.from(request.state)
 const quote=chars.slice(start,end).join('')
 if(quote!==text)throw Error('Recorded span does not match the chat')
 const chat=el('slideChat'),source=el('spanSource')
 chat.replaceChildren()
 request.state.split('\n').forEach((line,j)=>{
  const split=line.indexOf(': '),bubble=document.createElement('div'),author=document.createElement('small')
  bubble.className='chat'+(j?' customer':'')
  author.textContent=line.slice(0,split)
  bubble.append(author)
  if(j===1){let marked=document.createElement('mark');marked.textContent=quote;bubble.append(marked)}
  else bubble.append(line.slice(split+2))
  chat.append(bubble)
 })
 const range=document.createElement('mark')
 range.dataset.start='start '+start;range.dataset.end='end '+end
 range.textContent=quote
 source.replaceChildren(chars.slice(0,start).join(''),range,chars.slice(end).join(''))
 write('slideBadge',status.choice==='open'?'Reminder open':'Reminder closed')
 write('slideStatus',status.choice)
 write('slideRange','start '+start+' · end '+end)
 write('reminder',status.choice==='open'?'Keep the reminder. Mina promised to send the slides.':'Close the reminder. The promise is still highlighted.')
 write('add',i?'Remove Mina’s next message':'Add Mina’s next message')
 el('add').setAttribute('aria-pressed',String(!!i))
 exchange('slidePair',request,response)
}
const selectSlides=group('slideModes',0,showSlides)
el('add').onclick=()=>selectSlides(el('add').getAttribute('aria-pressed')==='true'?0:1)
