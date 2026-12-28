const CATS=['Faith & Spiritual Growth','Career & Leadership','Finance & Wealth','Health & Fitness','Learning & Intellectual Growth','Travel & Experiences','Family & Relationships','Personal Development'];
const CUR=['MYR','IDR','USD'],EXP=['Housing','Food','Transportation','Shopping','Travel','Healthcare','Education','Family','Entertainment','Others'];
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const F=(k,l,t,o)=>({k,l,t:t||'text',o});
const S={
goals:['Goal',[F('title','Title'),F('desc','Description','area'),F('cat','Category','select',CATS),F('why','Why it matters','area'),F('date','Target date','date'),F('priority','Priority','select',['High','Medium','Low']),F('status','Status','select',['Not started','In progress','Completed','Paused']),F('pct','Progress % (used when there are no milestones)','num'),F('ms','Milestones, one per line','ms'),F('notes','Notes','area')]],
habits:['Habit',[F('title','Habit'),F('cat','Category','select',CATS),F('freq','Frequency','select',['Daily','Weekly','Specific days','Monthly']),F('days','Days (for specific days)','days'),F('goal','Related goal','goal'),F('start','Start date','date')]],
tasks:['Task',[F('title','Task'),F('date','Date','date'),F('level','Plan level','select',['Day','Week','Month','Quarter','Year']),F('top','Priority?','select',['No','Yes']),F('cat','Category','select',CATS),F('goal','Related goal','goal'),F('done','Done?','select',['No','Yes']),F('notes','Notes','area')]],
quran:['Reading',[F('surah','Surah'),F('juz','Juz (1-30)','num'),F('verses','Verses read (e.g. 1-20)'),F('count','Number of verses','num'),F('date','Date','date'),F('notes','Reflections','area')]],
hifz:['Memorisation',[F('surah','Surah and verses'),F('date','Date started','date'),F('status','Status','select',['Learning','Memorised','Needs revision']),F('next','Next revision','date')]],
murajaah:['Revision',[F('surah','Verses revised'),F('date','Revision date','date'),F('status','Status','select',['Strong','Fair','Needs work']),F('next','Next revision','date')]],
tafsir:['Lesson',[F('title','Topic'),F('type','Type','select',['Tafsir','Fiqh','Course','Lecture']),F('date','Date','date'),F('notes','Notes','area')]],
sadaqah:['Sadaqah',[F('date','Date','date'),F('amount','Amount','num'),F('cur','Currency','select',CUR),F('title','Purpose')]],
income:['Income',[F('date','Date','date'),F('amount','Amount','num'),F('cur','Currency','select',CUR),F('title','Source')]],
expenses:['Expense',[F('date','Date','date'),F('amount','Amount','num'),F('cur','Currency','select',CUR),F('cat','Category','select',EXP),F('title','Description'),F('method','Payment method','select',['Card','Cash','Bank transfer','E-wallet'])]],
funds:['Savings goal',[F('title','Fund name'),F('target','Target amount','num'),F('current','Current savings','num'),F('cur','Currency','select',CUR)]],
invest:['Investment',[F('title','Asset name'),F('type','Type','select',['Malaysian stocks','Indonesian stocks','US stocks','ETFs','Bonds','Fixed deposits','Money market funds','Other']),F('date','Purchase date','date'),F('qty','Quantity','num'),F('price','Average purchase price','num'),F('value','Current total value (you enter it)','num'),F('div','Dividend income','num'),F('cur','Currency','select',CUR)]],
balance:['Asset or liability',[F('title','Name'),F('type','Type','select',['Asset','Liability']),F('amount','Amount (do not repeat funds or investments)','num'),F('cur','Currency','select',CUR)]],
finedu:['Money lesson',[F('title','Book, course or topic'),F('type','Type','select',['Book','Course','Lesson','Topic','Note']),F('status','Status','select',['To do','In progress','Completed']),F('notes','Notes','area')]],
career:['Roadmap item',[F('title','Milestone or action'),F('type','Type','select',['Current position','Target position','Skill gap','Milestone','Action','Achievement','Workshop','Networking event','Course','Book']),F('date','Target date','date'),F('status','Status','select',['Not started','In progress','Completed']),F('notes','Notes','area')]],
certs:['Certification',[F('title','Certification'),F('provider','Provider'),F('cost','Cost','num'),F('cur','Currency','select',CUR),F('start','Start','date'),F('date','Target completion','date'),F('pct','Progress %','num'),F('status','Certificate status','select',['Considering','Enrolled','In progress','Earned'])]],
skills:['Skill',[F('title','Skill'),F('pct','Level %','num'),F('notes','Evidence and next step','area')]],
books:['Book',[F('title','Title'),F('author','Author'),F('cat','Category','select',['History','Politics','International relations','Economics','Psychology','Business','Personal development','Faith','Other']),F('start','Started','date'),F('date','Completed','date'),F('pct','Progress %','num'),F('notes','Takeaways','area')]],
study:['Learning session',[F('title','What you studied'),F('type','Area','select',['Arabic','New language','History','Politics','International relations','Economics','Psychology','Business','Personal development','Course']),F('date','Date','date'),F('mins','Minutes','num'),F('vocab','New vocabulary','area'),F('done','Completed?','select',['Yes','No'])]],
workouts:['Workout',[F('date','Date','date'),F('title','Workout type','select',['Gym','Pilates','Other']),F('mins','Minutes','num'),F('ex','Exercises and weight or resistance','area'),F('notes','Progress notes','area')]],
care:['Self-care',[F('date','Date','date'),F('title','Routine','select',['Morning skincare','Evening skincare','Body care','Hair care','Makeup practice','Makeup course']),F('notes','Techniques and notes','area')]],
travel:['Destination',[F('title','Country or experience'),F('city','Cities'),F('type','Type','select',['Country','City','Skiing','Experience']),F('status','Status','select',['Wishlist','Planned','Booked','Visited']),F('date','Travel date','date'),F('budget','Estimated budget','num'),F('actual','Actual spend','num'),F('cur','Currency','select',CUR),F('notes','Notes','area')]],
people:['Moment',[F('title','Who or what'),F('type','Type','select',['Family time','Family call','Partner time','Friend meetup','Community','Networking','New person','Relationship milestone']),F('date','Date','date'),F('notes','How did it feel?','area')]],
journal:['Entry',[F('type','Type','select',['Daily','Gratitude','Weekly reflection','Monthly reflection','Quarterly review','End of year']),F('date','Date','date'),F('grateful','What am I grateful for?','area'),F('learned','What did I learn?','area'),F('proud','What made me proud?','area'),F('better','What could I have done better?','area'),F('progress','Did I move towards my goals?','area'),F('focus','What will I focus on next?','area')]]
};
const PAGES={home:'Home',goals:'My Goals',habits:'Habits',plan:'Planning',faith:'Faith',finance:'Finance',career:'Career & Learning',health:'Health & Wellness',travel:'Travel & Experiences',people:'Relationships',journal:'Journal',data:'Backup & settings'};
const TABS={faith:{Overview:0,Quran:'quran',Memorisation:'hifz',Murajaah:'murajaah','Tafsir & fiqh':'tafsir',Sadaqah:'sadaqah'},finance:{Overview:0,Income:'income',Expenses:'expenses',Savings:'funds',Investments:'invest','Assets & debts':'balance',Education:'finedu'},career:{Overview:0,Roadmap:'career',Certifications:'certs',Skills:'skills',Books:'books','Languages & learning':'study'},health:{Overview:0,Workouts:'workouts','Self-care & makeup':'care'}};
const D=Object.fromEntries([...Object.keys(S),'logs','settings','snaps'].map(k=>[k,{}]));
let page='home',tab={},flt={cat:'',priority:'',status:'',view:'All'},col=null,msg='',ready=false;
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),today=()=>iso(new Date());
const add=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)},dow=s=>(new Date(s+'T12:00').getDay()+6)%7,monday=s=>add(s,-dow(s));
const list=t=>Object.entries(D[t]).map(([id,v])=>({id,...v})).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||String(a.title||'').localeCompare(String(b.title||'')));
const n=v=>parseFloat(String(v??'').replace(/,/g,''))||0,clamp=v=>Math.max(0,Math.min(100,Math.round(v))),avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
/* storage: saved on the phone first, then synced */
let sb=null,user=null,queue={},busy=false;
const key_=k=>'yob:'+user.id+':'+k;
function persist(){try{localStorage.setItem(key_('data'),JSON.stringify(D));localStorage.setItem(key_('queue'),JSON.stringify(queue))}catch{msg='This phone could not save. Export a backup.'}}
function write(t,id,v){if(v===null)delete D[t][id];else D[t][id]=v;queue[t+'/'+id]={v,n:Date.now()+Math.random()};persist();flush()}
async function flush(){if(busy||!sb||!user||!navigator.onLine)return;busy=true;let ok=true;
 try{for(const[k,op]of Object.entries(queue)){const[type,id]=k.split('/');
  const r=op.v===null?await sb.from('records').delete().match({user_id:user.id,type,id}):await sb.from('records').upsert({user_id:user.id,type,id,data:op.v});
  if(r.error)throw r.error;if(queue[k]?.n===op.n)delete queue[k];persist()}}catch{ok=false}
 busy=false;if(ok&&Object.keys(queue).length)flush()}
async function pull(){if(!navigator.onLine)return;await flush();const fresh=Object.fromEntries(Object.keys(D).map(t=>[t,{}]));
 for(let from=0;;from+=1000){const{data,error}=await sb.from('records').select('type,id,data').order('type').order('id').range(from,from+999);if(error)return;
  data.forEach(r=>{if(fresh[r.type])fresh[r.type][r.id]=r.data});if(data.length<1000)break}
 for(const[k,op]of Object.entries(queue)){const[t,id]=k.split('/');if(op.v===null)delete fresh[t][id];else fresh[t][id]=op.v}
 Object.assign(D,fresh);persist();if(!form)render()}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* habits */
const done=(h,s)=>!!D.logs[s.slice(0,7)]?.[h+'_'+s.slice(8)];
function toggle(h,s){const m=s.slice(0,7),v={...D.logs[m]},k=h+'_'+s.slice(8);v[k]?delete v[k]:v[k]=true;write('logs',m,v);render()}
const sched=(h,s)=>h.freq==='Specific days'?(h.days||[]).includes(dow(s)):true;
function periodDone(h,s){if(h.freq==='Weekly'){for(let i=0;i<7;i++)if(done(h.id,add(monday(s),i)))return true;return false}if(h.freq==='Monthly')return Object.keys(D.logs[s.slice(0,7)]||{}).some(k=>k.startsWith(h.id+'_'));return done(h.id,s)}
function periods(h,from,to){const out=[],seen=new Set();for(let s=from>(h.start||from)?from:h.start||from;s<=to;s=add(s,1)){const k=h.freq==='Weekly'?monday(s):h.freq==='Monthly'?s.slice(0,7):s;if(!seen.has(k)&&sched(h,s)){seen.add(k);out.push(s)}}return out}
function rate(from,to){let a=0,b=0;list('habits').forEach(h=>periods(h,from,to).forEach(s=>{b++;if(periodDone(h,s))a++}));return{a,b,p:b?a/b*100:0}}
function streak(h){const p=periods(h,h.start||add(today(),-365),today()).reverse();let c=0;for(let i=0;i<p.length;i++){if(periodDone(h,p[i]))c++;else if(i>0)break}return c}
/* goals */
const gp=g=>g.status==='Completed'?100:g.ms?.length?g.ms.filter(m=>m.d).length/g.ms.length*100:clamp(n(g.pct));
const bar=p=>`<div class="bar"><i style="width:${clamp(p)}%"></i></div>`;
const stat=(l,v,p,s)=>`<div class="card"><small>${l}</small><div class="num">${v}</div>${p===undefined?'':bar(p)}${s?`<small>${s}</small>`:''}</div>`;
const empty=t=>`<div class="card mute">${t}</div>`;
/* money */
function myr(a,c){if(!c||c==='MYR')return n(a);const r=n(D.settings.rates?.[c]);return r?n(a)*r:null}
let missing=false;const sum=(a,f,c)=>a.reduce((t,x)=>{const v=myr(f(x),c?c(x):x.cur);if(v===null){if(n(f(x)))missing=true;return t}return t+v},0);
const rm=v=>'RM '+Math.round(v).toLocaleString('en-MY');
function money(){missing=false;const m=today().slice(0,7),inM=t=>list(t).filter(x=>x.date?.startsWith(m));
 const inc=sum(inM('income'),x=>x.amount),exp=sum(inM('expenses'),x=>x.amount),funds=sum(list('funds'),x=>x.current),inv=sum(list('invest'),x=>x.value),other=sum(list('balance').filter(x=>x.type!=='Liability'),x=>x.amount),debt=sum(list('balance').filter(x=>x.type==='Liability'),x=>x.amount);
 return{inc,exp,funds,inv,debt,assets:funds+inv+other,net:funds+inv+other-debt,ef:sum(list('funds').filter(x=>/emergency/i.test(x.title)),x=>x.current),sr:inc?(inc-exp)/inc*100:null}}
function chart(pairs){if(!pairs.length)return empty('No history yet.');const max=Math.max(...pairs.map(p=>Math.abs(p[1])),1),w=320/pairs.length;return`<div class="card"><svg viewBox="0 0 320 140">${pairs.map(([l,v],i)=>{const h=Math.abs(v)/max*100;return`<rect x="${i*w+w*.2}" y="${120-h}" width="${w*.6}" height="${h}" rx="3" fill="${v<0?'#8C3B2E':TONES[i%7]}"><title>${esc(l)}: ${Math.round(v)}</title></rect><text x="${i*w+w/2}" y="134" text-anchor="middle">${esc(String(l).slice(0,9))}</text>`}).join('')}</svg></div>`}
/* records */
const GOALNAME=id=>D.goals[id]?.title||'';
function card(t,r){let extra='',title=r.title||r.surah||`${r.type||S[t][0]}`;
 const meta=[r.type&&r.title?r.type:'',r.cat,r.status,r.date,r.freq,r.amount!==undefined&&r.amount!==''?(r.cur||'MYR')+' '+n(r.amount).toLocaleString():'',r.provider,r.author,r.city,r.mins?r.mins+' min':'',r.goal?'Goal: '+GOALNAME(r.goal):''].filter(Boolean).map(esc).join(' · ');
 if(t==='goals'){extra=bar(gp(r))+`<small>${clamp(gp(r))}% · ${esc(r.priority||'')} priority</small>`+(r.ms||[]).map((m,i)=>`<label class="ck"><input type="checkbox" data-ms="${r.id}:${i}" ${m.d?'checked':''}>${esc(m.t)}</label>`).join('')+[...list('habits').filter(h=>h.goal===r.id),...list('tasks').filter(h=>h.goal===r.id)].map(x=>`<small style="display:block">↳ ${esc(x.title)}</small>`).join('')+(r.status!=='Completed'?`<button data-complete="${r.id}">Mark complete</button> `:'')}
 if(t==='funds'){const p=n(r.target)?n(r.current)/n(r.target)*100:0;extra=bar(p)+`<small>${esc(r.cur||'MYR')} ${n(r.current).toLocaleString()} of ${n(r.target).toLocaleString()} (${clamp(p)}%)</small>`}
 if(t==='invest'){const c=n(r.qty)*n(r.price),g=n(r.value)-c;extra=`<small style="display:block">Invested ${esc(r.cur||'MYR')} ${c.toLocaleString()} · Value ${n(r.value).toLocaleString()} (manual) · ${g>=0?'Gain':'Loss'} ${Math.abs(g).toLocaleString()} · Dividends ${n(r.div).toLocaleString()}</small>`}
 if(['certs','skills','books'].includes(t))extra=bar(n(r.pct))+`<small>${clamp(n(r.pct))}%</small>`;
 if(t==='travel')extra=`<small style="display:block">Budget ${n(r.budget).toLocaleString()} · Spent ${n(r.actual).toLocaleString()} ${esc(r.cur||'MYR')}</small>`;
 const notes=['desc','why','notes','ex','vocab','grateful','learned','proud','better','progress','focus'].filter(k=>r[k]).map(k=>`<p class="mute">${esc(r[k])}</p>`).join('');
 return`<div class="card"><h3>${esc(title)}</h3><small>${meta}</small>${extra}${notes}${r.next?`<small style="display:block">Next revision ${esc(r.next)}</small>`:''}<div style="margin-top:8px">${t==='tasks'?`<button data-done="${r.id}">${r.done==='Yes'?'✓ Done':'Mark done'}</button> `:''}<button data-edit="${t}:${r.id}">Edit</button></div></div>`}
const section=(t,rows=list(t),head=S[t][0])=>`<div class="row"><h2>${head}</h2><button class="pri" data-new="${t}">+ Add</button></div><div class="grid">${rows.map(r=>card(t,r)).join('')||empty('Nothing here yet. Tap Add to begin.')}</div>`;
function todayList(){const t=today(),hs=list('habits').filter(h=>sched(h,t)&&(h.start||t)<=t);return hs.map(h=>{const on=periodDone(h,t);return`<label class="ck card" style="margin:6px 0"><input type="checkbox" data-h="${h.id}" ${on?'checked':''} ${on&&!done(h.id,t)?'disabled':''}>${esc(h.title)} <small>${esc(h.freq)}</small></label>`}).join('')||empty('No habits yet. Add one in Habits.')}
const V={};
V.home=()=>{const h=new Date().getHours(),t=today(),g=list('goals'),w=rate(monday(t),t),tasks=list('tasks').filter(x=>x.done!=='Yes');
 const up=[...g.filter(x=>x.date&&x.status!=='Completed').map(x=>[x.date,x.title]),...list('certs').filter(x=>x.date&&x.status!=='Earned').map(x=>[x.date,x.title]),...list('travel').filter(x=>x.date&&x.status!=='Visited').map(x=>[x.date,x.title])].filter(x=>x[0]>=t).sort().slice(0,5);
 return`<small>${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</small><h1>Good ${h<12?'morning':h<18?'afternoon':'evening'}</h1><p class="mute">2027 · A Year of Becoming. Small consistent actions create a meaningful life.</p>
 ${!g.length&&!list('habits').length?'<div class="card"><h3>Bring in your plan</h3><p>Open More, then Backup & settings, and restore your backup file.</p></div>':''}
 <div class="grid tiles">${stat('Overall 2027 progress',clamp(avg(g.map(gp)))+'%',avg(g.map(gp)))}${stat('Habits this week',clamp(w.p)+'%',w.p,`${w.a} of ${w.b}`)}</div>
 <h2>Today’s priorities</h2>${tasks.filter(x=>x.top==='Yes'&&(!x.date||x.date<=t)).map(x=>card('tasks',x)).join('')||empty('Choose one to three priorities.')}<p><button data-new="tasks">+ Add task</button></p>
 <h2>Today’s habits</h2>${todayList()}
 <h2>Upcoming milestones</h2><div class="card">${up.map(u=>`<div class="row"><span>${esc(u[1])}</span><small>${u[0]}</small></div>`).join('')||'<span class="mute">Add target dates to see them here.</span>'}</div>
 <h2>This month</h2><div class="card">${list('tasks').filter(x=>x.level==='Month'&&x.date?.startsWith(t.slice(0,7))).map(x=>`<div>${x.done==='Yes'?'✓':'○'} ${esc(x.title)}</div>`).join('')||'<span class="mute">Add month-level tasks in Planning.</span>'}</div>
 <h2>Life areas</h2><div class="grid tiles">${CATS.map((c,i)=>{const a=g.filter(x=>x.cat===c);const k=['faith','career','finance','health','learn','travel','people','journal'][i],ic=['faith','career','finance','health','journal','travel','people','goals'][i];return`<button class="card area" style="--acc:var(--c-${k});--soft:#E9DFCF" data-go="${['faith','career','finance','health','career','travel','people','journal'][i]}">${icon(ic)}<b>${c}</b>${bar(avg(a.map(gp)))}<small>${a.length?clamp(avg(a.map(gp)))+'%':'no goals yet'}</small></button>`}).join('')}</div>`};
V.goals=()=>{const t=today(),q=s=>s.slice(0,4)+'Q'+Math.ceil(+s.slice(5,7)/3);const rows=list('goals').filter(g=>(!flt.cat||g.cat===flt.cat)&&(!flt.priority||g.priority===flt.priority)&&(!flt.status||g.status===flt.status)&&(flt.view==='All'||g.date&&(flt.view==='Annual'?g.date.slice(0,4)===flt.year:flt.view==='Quarterly'?q(g.date)===flt.year+'Q'+flt.q:g.date.slice(0,7)===flt.year+'-'+flt.m)));
 const sel=(k,o,l)=>`<label>${l}<select data-f="${k}">${o.map(x=>`<option value="${x}" ${flt[k]===x?'selected':''}>${x||'All'}</option>`).join('')}</select></label>`;
 return`<h1>My Goals</h1><div class="grid tiles">${sel('cat',['',...CATS],'Category')}${sel('priority',['','High','Medium','Low'],'Priority')}${sel('status',['','Not started','In progress','Completed','Paused'],'Status')}${sel('view',['All','Annual','Quarterly','Monthly'],'View')}${flt.view!=='All'?sel('year',['2026','2027','2028'],'Year'):''}${flt.view==='Quarterly'?sel('q',['1','2','3','4'],'Quarter'):''}${flt.view==='Monthly'?sel('m',[...Array(12)].map((_,i)=>pad(i+1)),'Month'):''}</div>${section('goals',rows,'Goals')}`};
function heat(){const t=today(),m=t.slice(0,7),last=new Date(+m.slice(0,4),+m.slice(5),0).getDate();return`<div class="card"><div class="heat">${'<span style="background:none"></span>'.repeat(dow(m+'-01'))}${[...Array(last)].map((_,i)=>{const s=m+'-'+pad(i+1),hs=list('habits').filter(h=>['Daily','Specific days'].includes(h.freq)&&sched(h,s)&&(h.start||s)<=s),p=hs.length?hs.filter(h=>done(h.id,s)).length/hs.length:0;return`<span title="${s}: ${Math.round(p*100)}%" style="background:color-mix(in srgb,var(--acc) ${p*100}%,var(--soft))${p>.5?';color:#fff':''}">${i+1}</span>`}).join('')}</div></div>`}
V.habits=()=>{const t=today(),mon=monday(t),w=rate(mon,t),mo=rate(t.slice(0,8)+'01',t);const hs=list('habits');
 return`<h1>Habits</h1><p class="mute">Consistency, not perfection. A missed day is just a day; begin again.</p><div class="grid tiles">${stat('This week',clamp(w.p)+'%',w.p,`${w.b-w.a} still open or missed`)}${stat('This month',clamp(mo.p)+'%',mo.p,`${mo.b-mo.a} still open or missed`)}</div><h2>Today</h2>${todayList()}
 <h2>This week</h2><div class="card scroll"><table><tr><th></th>${DAYS.map((d,i)=>`<th>${d}<br><small>${add(mon,i).slice(8)}</small></th>`).join('')}</tr>${hs.map(h=>`<tr><td>${esc(h.title)}</td>${DAYS.map((d,i)=>{const s=add(mon,i);return`<td>${sched(h,s)?`<input type="checkbox" data-h="${h.id}" data-d="${s}" ${done(h.id,s)?'checked':''} ${s>t?'disabled':''} aria-label="${esc(h.title)} ${d}">`:'·'}</td>`}).join('')}</tr>`).join('')}</table></div>
 <h2>Month heatmap</h2>${heat()}${section('habits',hs,'Your habits')}<div class="card">${hs.map(h=>`<div class="row"><span>${esc(h.title)}</span><small>streak ${streak(h)}</small></div>`).join('')}</div>`};
V.plan=()=>{const tabs=['Day','Week','Month','Quarter','Year'],c=tab.plan||'Day',t=today();const same=d=>!d||(c==='Day'?d===t:c==='Week'?monday(d)===monday(t):c==='Month'?d.slice(0,7)===t.slice(0,7):c==='Quarter'?d.slice(0,4)===t.slice(0,4)&&Math.ceil(d.slice(5,7)/3)===Math.ceil(t.slice(5,7)/3):d.slice(0,4)===t.slice(0,4));
 const all=list('tasks').filter(x=>(x.level||'Day')===c),now=all.filter(x=>same(x.date)),other=all.filter(x=>!same(x.date));
 return`<h1>Planning</h1>${tabbar(tabs,c)}${section('tasks',now,c+' priorities and tasks')}${other.length?`<h2>Other dates</h2><div class="grid">${other.map(x=>card('tasks',x)).join('')}</div>`:''}${c==='Day'||c==='Week'?`<h2>Habits</h2>${todayList()}`:''}`};
const tabbar=(a,c)=>`<div class="tabs">${a.map(x=>`<button class="${x===c?'on':''}" data-tab="${x}">${x}</button>`).join('')}</div>`;
function module(p,title,over){const c=tab[p]||'Overview',t=TABS[p][c];return`<h1>${title}</h1>${tabbar(Object.keys(TABS[p]),c)}${t?section(t,list(t),c):over()}`}
const since=(t,from)=>list(t).filter(x=>x.date>=from&&x.date<=today());
V.faith=()=>module('faith','Faith',()=>{const w=monday(today()),m=today().slice(0,8)+'01',v=a=>a.reduce((s,x)=>s+n(x.count),0);missing=false;const s=list('sadaqah'),mt=sum(s.filter(x=>x.date?.startsWith(m.slice(0,7))),x=>x.amount),yt=sum(s.filter(x=>x.date?.startsWith(m.slice(0,4))),x=>x.amount),due=[...list('hifz'),...list('murajaah')].filter(x=>x.next&&x.next<=today());
 return`<div class="grid tiles">${stat('Verses this week',v(since('quran',w)),undefined,since('quran',w).length+' readings')}${stat('Verses this month',v(since('quran',m)))}${stat('Juz reached',Math.max(0,...list('quran').map(x=>n(x.juz)))+' / 30',Math.max(0,...list('quran').map(x=>n(x.juz)))/30*100)}${stat('Lessons this month',since('tafsir',m).length)}${stat('Revisions this month',since('murajaah',m).length)}${stat('Sadaqah this month',rm(mt),undefined,'Year: '+rm(yt))}</div>${warn()}<h2>Revision due</h2><div class="card">${due.map(x=>`<div>${esc(x.surah)} <small>${x.next}</small></div>`).join('')||'<span class="mute">Nothing due.</span>'}</div>`});
const warn=()=>missing?'<p class="mute">Some IDR or USD amounts are left out. Add your exchange rates in Backup & settings.</p>':'';
V.finance=()=>module('finance','Finance',()=>{const m=money(),al={};list('invest').forEach(x=>{const v=myr(x.value,x.cur);if(v!==null)al[x.type||'Other']=(al[x.type||'Other']||0)+v});const hist=list('snaps').sort((a,b)=>a.id.localeCompare(b.id)).slice(-12);const perf=list('invest').map(x=>[x.title||'',myr(n(x.value)-n(x.qty)*n(x.price),x.cur)||0]);
 return`<p class="mute">This month, in MYR. Values are entered by you, not live market data. A tracking tool, not financial advice.</p><div class="grid tiles">${stat('Income',rm(m.inc))}${stat('Expenses',rm(m.exp))}${stat('Saved (income − expenses)',rm(m.inc-m.exp))}${stat('Savings rate',m.sr===null?'–':Math.round(m.sr)+'%')}${stat('Emergency fund',rm(m.ef),undefined,'fund named “Emergency”')}${stat('Total assets',rm(m.assets))}${stat('Liabilities',rm(m.debt))}${stat('Net worth',rm(m.net))}</div>${warn()}
 <h2>Net worth history</h2>${chart(hist.map(s=>[s.id.slice(2),s.net]))}<p><button data-snap>Save this month’s net worth</button></p>
 <h2>Portfolio allocation</h2><div class="card">${m.inv>0?`<div class="donut" role="img" aria-label="Allocation by type" style="background:conic-gradient(${(()=>{let a=0;return Object.values(al).map((v,i)=>{const s=a;a+=v/m.inv*100;return`${TONES[i%8]} ${s}% ${a}%`}).join(',')})()})"></div>`:''}${Object.entries(al).map(([k,v],i)=>`<div class="row"><span><i class="dot" style="background:${TONES[i%8]}"></i>${esc(k)}</span><small>${rm(v)} · ${m.inv?Math.round(v/m.inv*100):0}%</small></div>${bar(m.inv?v/m.inv*100:0)}`).join('')||'<span class="mute">No investments recorded.</span>'}</div>
 <h2>Gain or loss by asset</h2>${chart(perf)}<h2>Savings goals</h2><div class="grid">${list('funds').map(x=>card('funds',x)).join('')||empty('Add your home and emergency funds under Savings.')}</div>`});
V.career=()=>module('career','Career & Learning',()=>{const sk=list('skills'),c=list('certs'),b=list('books'),m=today().slice(0,8)+'01';const tl=list('career').filter(x=>x.date).reverse();
 return`<div class="grid tiles">${stat('Average skill level',clamp(avg(sk.map(x=>n(x.pct))))+'%',avg(sk.map(x=>n(x.pct))))}${stat('Certifications earned',c.filter(x=>x.status==='Earned').length+' / '+c.length)}${stat('Books finished',b.filter(x=>x.date||n(x.pct)>=100).length)}${stat('Study minutes this month',since('study',m).reduce((s,x)=>s+n(x.mins),0))}</div><h2>Career timeline</h2><div class="card" style="border-left:3px solid var(--acc)">${tl.map(x=>`<p><small>${x.date} · ${esc(x.status||'')}</small><br>${esc(x.title)}</p>`).join('')||'<span class="mute">Add dated items under Roadmap.</span>'}</div>`});
V.health=()=>module('health','Health & Wellness',()=>{const w=monday(today()),m=today().slice(0,8)+'01',s=f=>{const a=since('workouts',f);return[a.filter(x=>x.title==='Gym').length,a.filter(x=>x.title==='Pilates').length,a.reduce((t,x)=>t+n(x.mins),0),since('care',f).length]},a=s(w),b=s(m);
 const weeks=[...Array(8)].map((_,i)=>{const f=add(w,-7*(7-i));return[f.slice(5),list('workouts').filter(x=>monday(x.date||'2000-01-01')===f).length]});
 return`<div class="grid tiles">${stat('Workouts this week',a[0]+a[1],(a[0]+a[1])/3*100,`${a[0]} gym · ${a[1]} Pilates · goal 3`)}${stat('Minutes this week',a[2])}${stat('This month',b[0]+b[1],undefined,b[2]+' minutes')}${stat('Self-care this month',b[3],undefined,a[3]+' this week')}</div><h2>Workouts per week</h2>${chart(weeks)}<p class="mute">Set muscle and strength goals in My Goals, under Health & Fitness.</p>`});
V.travel=()=>{const a=list('travel');return`<h1>Travel & Experiences</h1><div class="grid tiles">${['Wishlist','Planned','Booked','Visited'].map(s=>stat(s,a.filter(x=>x.status===s).length)).join('')}</div>${section('travel',a,'Bucket list')}`};
V.people=()=>{const m=today().slice(0,8)+'01',a=since('people',m);return`<h1>Relationships</h1><p class="mute">Who would you like to be more present with this week?</p><div class="grid tiles">${stat('Family moments',a.filter(x=>x.type?.startsWith('Family')).length,undefined,'this month')}${stat('Partner time',a.filter(x=>x.type==='Partner time').length)}${stat('Friends & community',a.filter(x=>['Friend meetup','Community','Networking'].includes(x.type)).length)}${stat('New people',a.filter(x=>x.type==='New person').length)}</div>${section('people',list('people'),'Moments')}`};
V.journal=()=>`<h1>Journal</h1><p class="mute">A quiet page. Answer only what you want to.</p>${section('journal',list('journal'),'Entries')}`;
V.data=()=>`<h1>Backup & settings</h1><div class="card"><h3>Exchange rates</h3><small>Enter your own. 1 unit equals how many MYR?</small>${['USD','IDR'].map(c=>`<label>1 ${c} in MYR<input data-rate="${c}" inputmode="decimal" value="${esc(D.settings.rates?.[c]||'')}"></label>`).join('')}</div><div class="card" style="margin-top:12px"><h3>Backup</h3><p><button class="pri" data-export>Export backup</button></p><label>Restore from a backup file (adds to and overwrites matching entries)<input type="file" id="imp" accept=".json"></label></div><div class="card" style="margin-top:12px"><h3>Account</h3><p class="mute">${esc(user?.email||'')}<br>${Object.keys(queue).length} change(s) waiting to sync</p><button data-out>Sign out</button></div>`;
const P={home:'M3 11l9-7 9 7M5 10v10h14V10',goals:'M12 3a9 9 0 100 18 9 9 0 000-18zm0 5a4 4 0 100 8 4 4 0 000-8z',habits:'M20 6L9 17l-5-5',finance:'M4 20V10m5 10V4m6 16v-7m5 7V8',more:'M5 12h.01M12 12h.01M19 12h.01',plan:'M5 5h14v15H5zM5 10h14M9 3v4m6-4v4',faith:'M19 15A8 8 0 019 5a8 8 0 1010 10z',career:'M4 8h16v11H4zM9 8V5h6v3',health:'M12 20s-8-5-8-11a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z',travel:'M3 11l18-7-7 17-3-7z',people:'M9 11a3 3 0 100-6 3 3 0 000 6zm-6 9c0-4 3-6 6-6s6 2 6 6m1-15a3 3 0 010 6m2 3c2 1 3 3 3 6',journal:'M6 3h13v18H6zM10 3v18',data:'M12 3v12m-5-5l5 5 5-5M5 20h14'};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[k]}"/></svg>`;
const TONES=['#354638','#A66B54','#B08D3E','#7C8061','#4A677C','#8A505A','#704B42','#D8C8AE'];
const MAIN=['home','goals','habits','finance'];
function banner(){const h=$('#app h1');if(!h)return;const d=document.createElement('div');d.className='banner';d.innerHTML=icon(page)+'<div></div>';if(page==='home'){const date=h.previousElementSibling;h.before(d);if(date)d.lastChild.append(date)}else h.before(d);d.lastChild.append(h)}
function render(){if(!ready)return;document.body.dataset.p=page;$('#app').innerHTML=(msg?`<div class="card">${esc(msg)}</div>`:'')+V[page]();banner();
 $('#nav').innerHTML=[...MAIN,'more'].map(p=>`<button class="${p===page||p==='more'&&!MAIN.includes(page)?'on':''}" data-go="${p}">${icon(p)}${p==='more'?'More':p==='goals'?'Goals':PAGES[p]}</button>`).join('')}
/* forms */
let form=null;
function open_(t,id){const r=id?D[t][id]:{};form={t,id,armed:false};
 const field=f=>{let v=r[f.k]??(f.t==='date'&&!id&&['date','start'].includes(f.k)&&!['goals','certs','travel','career','books'].includes(t)?today():'');
  if(f.t==='area')return`<label>${f.l}<textarea name="${f.k}" rows="3">${esc(v)}</textarea></label>`;
  if(f.t==='ms')return`<label>${f.l}<textarea name="ms" rows="4">${esc((r.ms||[]).map(m=>m.t).join('\n'))}</textarea></label>`;
  if(f.t==='days')return`<label>${f.l}</label><div class="row">${DAYS.map((d,i)=>`<label class="ck"><input type="checkbox" name="days" value="${i}" ${(r.days||[]).includes(i)?'checked':''}>${d}</label>`).join('')}</div>`;
  if(f.t==='select'||f.t==='goal'){const o=f.t==='goal'?[['','None'],...list('goals').map(g=>[g.id,g.title])]:f.o.map(x=>[x,x]);return`<label>${f.l}<select name="${f.k}">${o.map(([a,b])=>`<option value="${esc(a)}" ${a===v?'selected':''}>${esc(b)}</option>`).join('')}</select></label>`}
  return`<label>${f.l}<input name="${f.k}" type="${f.t==='date'?'date':'text'}" ${f.t==='num'?'inputmode="decimal"':''} value="${esc(v)}" ${f.k==='title'?'required':''}></label>`};
 $('#sheet').innerHTML=`<div class="sheet"><div><form><h2 style="margin-top:0">${id?'Edit':'New'} ${S[t][0].toLowerCase()}</h2>${S[t][1].map(field).join('')}<div class="row"><button class="pri">Save</button><button type="button" data-close>Cancel</button>${id?'<button type="button" data-del>Delete</button>':''}</div></form></div></div>`}
const close_=()=>{form=null;$('#sheet').innerHTML='';render()};
document.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.target),{t,id}=form,old=id?D[t][id]:{},v={...old};
 S[t][1].forEach(f=>{if(f.t==='days')v.days=fd.getAll('days').map(Number);else if(f.t==='ms')v.ms=String(fd.get('ms')).split('\n').map(x=>x.trim()).filter(Boolean).map(x=>({t:x,d:!!old.ms?.find(m=>m.t===x)?.d}));else v[f.k]=String(fd.get(f.k)??'').trim()});
 write(t,id||uid(),v);close_()});
async function exportData(){const name='year-of-becoming-'+today()+'.json',file=new File([JSON.stringify(D,null,1)],name,{type:'application/json'});
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]})}catch{}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click()}
async function signOut(){await flush();if(Object.keys(queue).length){msg='Some changes have not synced yet. Connect to the internet first.';return render()}
 localStorage.removeItem(key_('data'));localStorage.removeItem(key_('queue'));await sb.auth.signOut();location.reload()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go){if(d.go==='more'){$('#sheet').innerHTML=`<div class="sheet"><div>${Object.keys(PAGES).filter(p=>!MAIN.includes(p)).map(p=>`<p><button style="width:100%" data-go="${p}">${PAGES[p]}</button></p>`).join('')}<button data-close>Close</button></div></div>`}else{page=d.go;$('#sheet').innerHTML='';scrollTo(0,0);render()}}
 else if(d.tab){tab[page]=d.tab;render()}else if(d.new)open_(d.new);else if(d.edit)open_(...d.edit.split(':'));else if('close'in d)close_();
 else if('del'in d){if(form.armed){write(form.t,form.id,null);close_()}else{form.armed=true;b.textContent='Tap again to delete'}}
 else if(d.done){const v=D.tasks[d.done];write('tasks',d.done,{...v,done:v.done==='Yes'?'No':'Yes'});render()}
 else if(d.complete){write('goals',d.complete,{...D.goals[d.complete],status:'Completed'});render()}
 else if('export'in d)exportData();else if('out'in d)signOut();
 else if('snap'in d){const m=money();if(missing)msg='Add your exchange rates before saving a snapshot.';else{write('snaps',today().slice(0,7),{net:m.net});msg=''}render()}});
document.addEventListener('change',async e=>{const x=e.target,d=x.dataset;
 if(d.h)toggle(d.h,d.d||today());
 else if(d.ms){const[id,i]=d.ms.split(':'),g=D.goals[id],ms=g.ms.map((m,j)=>j==i?{...m,d:x.checked}:m);write('goals',id,{...g,ms,status:ms.every(m=>m.d)?'Completed':'In progress'});render()}
 else if(d.f){flt[d.f]=x.value;flt.year??='2027';flt.q??='1';flt.m??='01';render()}
 else if(d.rate){write('settings','rates',{...D.settings.rates,[d.rate]:x.value});render()}
 else if(x.id==='imp'&&x.files[0]){try{const j=JSON.parse(await x.files[0].text());for(const t in D)for(const[id,v]of Object.entries(j[t]||{}))if(/^[\w.-]+$/.test(id)&&v&&typeof v==='object')write(t,id,v);msg='Backup restored.'}catch{msg='That file could not be read.'}render()}});
flt.year='2027';flt.q='1';flt.m='01';
function screen(body){ready=false;$('#nav').innerHTML='';$('#app').innerHTML='<h1>A Year of Becoming</h1>'+body}
function start(u){user=u;try{Object.assign(D,JSON.parse(localStorage.getItem(key_('data'))||'{}'));queue=JSON.parse(localStorage.getItem(key_('queue'))||'{}')}catch{}ready=true;render();pull()}
function login(){screen('<form id="login"><label>Email<input id="em" type="email" autocomplete="username" required></label><label>Password<input id="pw" type="password" autocomplete="current-password" required></label><button class="pri">Sign in</button><p id="err"></p></form>');
 $('#login').addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();const{data,error}=await sb.auth.signInWithPassword({email:$('#em').value,password:$('#pw').value});if(error)$('#err').textContent=error.message;else start(data.user)})}
addEventListener('online',()=>user&&pull());document.addEventListener('visibilitychange',()=>!document.hidden&&user&&pull());
(async()=>{if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 const c=window.CONFIG||{};if(!c.url||!c.key||c.url.includes('YOUR'))return screen('<p>Almost there. Add your Supabase details to config.js, then upload again.</p>');
 sb=supabase.createClient(c.url,c.key);const{data}=await sb.auth.getSession();data.session?start(data.session.user):login()})();
