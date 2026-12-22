{
const get=(k,q='allowance')=>trials[k].answers[q], pct=x=>(+(100*x).toFixed(2))+'%',labels={supported:'Yes',unresolved:'Unresolved',ruled_out:'No',lookup:'Check the rule',ask:'Ask the visitor',resolve:'Resolve the conflict',confirm:'Confirm eligibility',decline:'Decline for today'}
const html=(id,s)=>el(id).innerHTML=s, pick=(k,q)=>labels[get(k,q).choice], pretty=x=>JSON.stringify(x,null,2)
function table(id,cols,rows){
 const tr=(r,h)=>'<tr>'+r.map((v,i)=>h?'<th scope="col">'+v+'</th>':i?'<td>'+v+'</td>':'<th scope="row">'+v+'</th>').join('')+'</tr>'
 html(id,'<table><thead>'+tr(cols,true)+'</thead><tbody>'+rows.map(r=>tr(r,false)).join('')+'</tbody></table>')
}
function list(id,keys){
 const b=el(id);b.replaceChildren()
 keys.forEach(([label,key])=>{
 const title=document.createElement('small');title.textContent=label;b.append(title)
 const ol=document.createElement('ol');b.append(ol)
 for(const s of trials[key].sources){
 const li=document.createElement('li'),a=document.createElement('a');if(!s.url.startsWith('https://'))continue
 a.href=s.url;a.textContent=s.title;a.rel='noreferrer';a.target='_blank';li.append(a);ol.append(li)
 }
 })
}
const read=(k,q)=>{const a=get(k,q);return '<div class="readout"><strong>'+labels[a.choice]+'</strong>'+Object.entries(a.probabilities).map(([l,p])=>'<div class="row"><span>'+labels[l]+'</span><b>'+pct(p)+'</b></div><div class="track"><div style="width:'+p*100+'%;background:'+(a.choice===l?'#17614f':'#bf772e')+'"></div></div>').join('')+'</div>'}
const services={pplx:'Perplexity',parallel:'Parallel',exa:'Exa'}
function card(id,i){table(id,['Model service','Answer','Model’s % for yes'],Object.entries(services).map(([k,label])=>[label,pick(k+i),pct(get(k+i).probabilities.supported)]))}
card('firstAnswers',0)
function toggle(id,target,title,hide){
 const b=el(id);b.onclick=()=>{const t=el(target);t.hidden=!t.hidden;b.setAttribute('aria-expanded',String(!t.hidden));b.textContent=t.hidden?title:hide}
}
toggle('reveal','condition','See what I’d left out','Hide the card comparison')
const cardCalls=[
  {
    "model": "pplx-decider-v1.3",
    "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
    "questions": {
      "allowance": {
        "type": "choice",
        "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
        "criteria": {
          "supported": "Official evidence establishes yes for this case.",
          "ruled_out": "Official evidence explicitly rules it out for this case.",
          "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
        }
      },
      "cap": {
        "type": "choice",
        "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
        "criteria": {
          "supported": "Official evidence establishes yes for this case.",
          "ruled_out": "Official evidence explicitly rules it out for this case.",
          "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
        }
      }
    },
    "mode": "web_grounding"
  },
  {
    "model": "pplx-decider-v1.3",
    "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search. This account has a payment card on file throughout.",
    "questions": {
      "allowance": {
        "type": "choice",
        "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
        "criteria": {
          "supported": "Official evidence establishes yes for this case.",
          "ruled_out": "Official evidence explicitly rules it out for this case.",
          "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
        }
      },
      "cap": {
        "type": "choice",
        "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
        "criteria": {
          "supported": "Official evidence establishes yes for this case.",
          "ruled_out": "Official evidence explicitly rules it out for this case.",
          "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
        }
      }
    },
    "mode": "web_grounding"
  },
  {
    "model": "pplx-decider-v1.3",
    "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search. This account has no payment card on file throughout.",
    "questions": {
      "allowance": {
        "type": "choice",
        "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
        "criteria": {
          "supported": "Official evidence establishes yes for this case.",
          "ruled_out": "Official evidence explicitly rules it out for this case.",
          "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
        }
      },
      "cap": {
        "type": "choice",
        "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
        "criteria": {
          "supported": "Official evidence establishes yes for this case.",
          "ruled_out": "Official evidence explicitly rules it out for this case.",
          "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
        }
      }
    },
    "mode": "web_grounding"
  }
];
group('pay',0,i=>{write("payJSON",pretty(cardCalls[i])+"\n\n"+pretty(trials["pplx"+i].answers));card('paid',i);write('cardState',['I didn’t say whether I added a payment card.','I’ve had a card on file since I opened the account.','I haven’t put a card on file.'][i])})
let proof=0
function lib(){
 const n=2*el('rule').selectedIndex+proof,key='L'+n+'0',a=get(key,'action'),b=get('L'+n+'1','action')
 write('policyText',trials[key].request.state.split('Official document rules: ')[1])
 html('libResult','<div class="readout"><strong>'+labels[a.choice]+'</strong><p>'+trials[key].request.questions.action.criteria[a.choice]+'</p>First pass '+pct(a.probabilities[a.choice])+' · Reversed options '+pct(b.probabilities[b.choice])+'</div>')
 write('libJSON',pretty(trials[key].request)+'\n\n'+pretty(a))
}
el('rule').onchange=lib;group('proof',0,i=>{proof=i;lib()})
table('libAll',['Rule','Proof','Both passes'],Array.from({length:9},(_,i)=>[['Missing','Required','Optional','Conflict','Required'][Math.floor(i/2)],i===8?'Unavailable':i%2?'Shown':'Unknown',pick('L'+i+'0','action')]))
let more=0
function billing(){
 let s=el('service').value,keys=(more?[1,2]:[0,3]).map(i=>s+i)
 write('addedQ',more?'Also ask whether a monthly limit can stop further billable searches.':'Only the question about the allowance.')
 html('billResult','<small>Allowance · Two recorded attempts</small>'+keys.map(k=>'<div class="row"><b>'+pick(k)+'</b><span>Model’s % for yes '+pct(get(k).probabilities.supported)+'</span></div><div class="track"><div style="width:'+get(k).probabilities.supported*100+'%"></div></div>').join('')+(more?'<p>Can the limit stop requests? <b>'+pick(keys[0],'cap')+'</b> on both attempts.</p>':''))
 const judge=el('service').selectedOptions[0].textContent.split(' · ')[0]
 const a=pick(s+'0'), b=pick(s+'1')
 const comparison=a===b
  ? judge+' gave the same answer about the Parallel allowance whether we asked one question or two. It chose “'+a+'” all four times.'
  : judge+' chose “'+a+'” both times we asked about the Parallel allowance alone and “'+b+'” both times we also asked about the limit.'
 const note=document.createElement('p')
 note.textContent=comparison
 el('billResult').append(note)
 write('billRaw',pretty({request:trials[keys[0]].request,first:trials[keys[0]].answers,repeat:trials[keys[1]].answers}))
 list('billSources',[['Alone',s+'0'],['Together',s+'1']])
}
el('service').onchange=billing;group('moreQ',0,i=>{more=i;billing()})
function replay(){
 const i=el('packet').selectedIndex
 table('replays',['Recorded result','Alone','Together'],[['Answer',pick('R'+i+'A'),pick('R'+i+'B')],...['supported','unresolved','ruled_out'].map(k=>[labels[k],...['A','B'].map(l=>pct(get('R'+i+l).probabilities[k]))])])
 const first=pick('R'+i+'A'), second=pick('R'+i+'B')
 const note=document.createElement('p')
 note.textContent='Set '+(i+1)+' · '+(first===second
  ? 'Perplexity answered “'+first+'” both ways. The probability of “yes” changed.'
  : 'Perplexity went from “'+first+'” to “'+second+'” when we added the spending question. The passages stayed the same.')
 el('replays').append(note)
 list('packetSources',[['Set '+(i+1),'G'+i]])
}
el('packet').onchange=replay;replay()
toggle('again','nySecond','Reveal the repeat','Hide the repeat')
group('terms',1,i=>{
 const k='Nd'+i,b='Nd'+(3-i)
 el('visitorFAQ').hidden=!i
 el('verdict').open=false;write('queryText','“'+trials[k].request.query+'”')
 html('nyFirst','<small>First call · New loan abroad?</small>'+read(k,'ebook'))
 list('nyLinks',[['Returned in this order',k]])
 el('nySecond').hidden=true;el('again').setAttribute('aria-expanded','false');write('again','Reveal the repeat')
 html('nySecond','<small>Repeat · Same request</small>'+read(b,'ebook')+'<p>'+(i?'All five results and highlights matched exactly.':'The returned results differed. Both calls chose unresolved.')+'</p>')
 write('nyJSON',pretty(trials[k].request)+'\n\nFirst call\n'+pretty(get(k,'ebook'))+'\n\nRepeat\n'+pretty(get(b,'ebook')))
})
table('routeTable',['Search','MCP','Direct API'],[0,1,2,3].map(i=>[i===0||i===3?'Temporary':'Converted',pick('Nm'+i,'ebook'),pick('Nd'+i,'ebook')]))
table('pairTable',['Case','MCP','API'],['P','E','N'].flatMap(h=>[0,1,2,3].flatMap(i=>Object.keys(trials[h+'m'+i].answers).map(q=>[(h==='P'?'Parallel':'Exa')+' '+(i+1)+' · '+q,pick(h+'m'+i,q),pick(h+'d'+i,q)]))))
}
