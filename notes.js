// Turns the plain-text notes in topics/ into pages. "## id | menu name" starts a section, "# Title", "### Subheading", "- bullet", "1. step",
// "| table | row |", "!!! Title" ... "!!!" is an exam box, "M. " a marking point, "@name args" draws something. Greek is found and styled by itself.
// Multiple choice, one a line: question | right answer | wrong | wrong | why
const PICK=s=>s.trim().split('\n').map(l=>{const p=l.split('|').map(x=>x.trim());return {q:p[0],a:p.slice(1,-1),why:p.at(-1)};});
const TOPICS={}, SOURCES={r25:['753239-examiners-report-language','examiners’ report, June 2025'],r24:['727497-examiners-report-language','examiners’ report, June 2024'],r23:['704722-examiners-report-language','examiners’ report, June 2023'],m25:['753388-mark-scheme-language','mark scheme, June 2025']};
const GK=/[\u0370-\u03ff\u1f00-\u1fff][\u0300-\u036f\u0370-\u03ff\u1f00-\u1fff()’;·.,]*(?:[ …]+[\u0370-\u03ff\u1f00-\u1fff(][\u0300-\u036f\u0370-\u03ff\u1f00-\u1fff()’;·]*)*/g;
const gk=s=>`<span class="gk" lang="grc">${s}</span>`;
const greek=s=>s.split(/(<[^>]*>)/).map(x=>x[0]==='<'?x:x.replace(GK,m=>{const t=m.match(/[.,(]*$/)[0];return gk(m.slice(0,m.length-t.length))+t;})).join('');
const inline=s=>greek(s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\[\]]+)\]\((.+?)\)/g,'<a href="$2">$1</a>'));
const parts=c=>{const [a,s,e]=c.split('|');return `${a?`<i class="au">${a}</i>`:''}${s?`<i class="ste">${s}</i>`:''}<i class="en">${e}</i>`;};
const plain=c=>c.replaceAll('|','');
const byId=id=>TABLES.find(t=>t.id===id);
// One table of endings. hit: rows to highlight. short: brief row names.
function endings(t,hit=[],short=false){
 const cols=t.cols, head=(h,w='')=>`<table class="et${cols.length>2?' c3':''}"><thead><tr><th>${h}</th>${cols.map(c=>`<th>${greek(c[0]||'Form')}</th>`).join('')}</tr></thead><tbody>`, end='</tbody></table>', wrap=x=>cols.length>1?`<div class="scroll">${x}</div>`:x;
 const cell=(c,j,k)=>`<td class="gk${hit.includes(j+k)?' hit':''}" lang="grc">${parts(c)}</td>`;
 if(t.kind==='x') return wrap(head('')+t.rows.map((r,i)=>`<tr><th scope="row">${r}</th>${cols.map((c,j)=>cell(c[1][i],j,'x'+i)).join('')}</tr>`).join('')+end);
 if(t.kind==='v') return wrap(head('Person')+PERSONS.map(([k,n],i)=>`<tr${i===3?' class="pl1"':''}><th scope="row">${short?['I','you','he, she','we','you (pl.)','they'][i]:n}</th>${cols.map((c,j)=>cell(c[1][i],j,k)).join('')}</tr>`).join('')+end);
 const has=[0,NC].filter(o=>cols.some(c=>c[1].slice(o,o+NC).some(x=>x!=='||–')));
 return wrap(head('Case')+has.map(o=>`<tr class="num"><th colspan="${cols.length+1}">${o?'Plural':'Singular'}</th></tr>`+NCASES.map((n,i)=>`<tr><th scope="row">${short?n[0]+'.':n[1]}</th>${cols.map((c,j)=>cell(c[1][o+i],j,'n'+(o+i))).join('')}</tr>`).join('')).join('')+end);
}
const NCASES=[['nom','nominative'],['acc','accusative'],['gen','genitive'],['dat','dative']], NC=NCASES.length; // singular cases, then the same in the plural
const WHO=['I','you','he or she','we','you (plural)','they'];
const english=(v,t,i)=>{const w=WHO[i],be=i===0||i===2?'was':'were';return t==='present'?`${w} ${i===2?v.s:v.base}, ${w==='I'?'am':i===2?'is':'are'} ${v.ing}`:t==='imperfect'?`${w} ${be} ${v.ing}`:`${w} ${v.past}`;};
const KEY='<p class="ekey"><span class="au">augment</span><span class="ste">stem</span><span class="en">ending</span></p>';
const LEARN=a=>a.split(';').map(x=>{const [s,h='']=x.split('|'),[id,c=0]=s.trim().split(' ');return {spec:s.trim(),h:h.trim(),t:byId(id),c:+c};});
const DIAGRAM={
 table:a=>{const L=[].concat(a);if(L.length>1){const I=L.map(byId);return `<figure class="etf">${endings({kind:I[0].kind,rows:I[0].rows,cols:I.map(t=>[t.name,t.cols[0][1]])},[],true)}${KEY}</figure>`;}const t=byId(L[0]);return `<figure class="etf"><figcaption><b>${greek(t.name)}</b> ${t.name.includes(t.of)?'':gk(t.of)}${t.say&&!t.name.includes(t.say)?`${t.name.includes(t.of)?':':','} ${t.say}`:''}</figcaption>${endings(t)}${KEY}</figure>`;},
 build:a=>{const p=a.split('|'),en=p.pop(),k=p.length===4?['front','stem','sign','ending']:['front','stem','ending'];return `<div class="bld" role="img" aria-label="${p.join('')}, ${en}">${p.map((x,i)=>`<span class="${{front:'au',stem:'ste',sign:'sg',ending:'en'}[k[i]]}"><b class="gk" lang="grc">${x}</b><small>${k[i]}</small></span>`).join('')}<em>${gk(p.join(''))} ${en}</em></div>`;},
 // The whole of something in one table ("id column|heading; …"), then cover any column and write it from memory.
 learn:a=>{const I=LEARN(a),t=I[0].t,one=I.length===1; return `<div class="lw" data-learn="${a}"><figure class="etf${I.length>1?' wide':''}">${one?`<figcaption><b>${greek(t.name)}</b> ${t.name.includes(t.of)?'':gk(t.of)}${t.say&&!t.name.includes(t.say)?`${t.name.includes(t.of)?':':','} ${t.say}`:''}</figcaption>`:''}${endings({...t,cols:I.map(i=>[i.h,i.t.cols[i.c][1]])})}${KEY}<div class="cov"><span>${one?'':'Cover one and write it:'}</span>${I.map((i,k)=>`<button data-c="${k}">${one?'Cover it and write it':greek(i.h)}</button>`).join('')}</div></figure></div>`;},
 parts:a=>`<div class="dr lc" data-parts="${a}"></div>`,
 compare:a=>`<figure class="etf"><div class="scroll"><table class="et cmp4"><thead><tr><th rowspan="2">Person</th>${a.split(' ').map(g=>`<th colspan="2">${gk(g)}, ${verb(g).base}</th>`).join('')}</tr><tr>${a.split(' ').map(g=>`<th>Imperfect</th><th>${verb(g).type==='weak'?'Weak':'Strong'} aorist</th>`).join('')}</tr></thead><tbody>${PERSONS.map(([k,n],i)=>`<tr${i===3?' class="pl1"':''}><th scope="row">${['I','you (one)','he, she, it','we','you (plural)','they'][i]}</th>${a.split(' ').map(g=>['imperfect','aorist'].map(t=>`<td class="gk" lang="grc">${parts(verb(g)[t][i])}</td>`).join('')).join('')}</tr>`).join('')}</tbody></table></div>${KEY}</figure>`
};
function blocks(src){
 const L=src.split('\n'); let out='', i=0, list=null;
 const close=()=>{ if(list){ out+=`</${list==='ms'?'ol':list}>`; list=null; } };
 const item=(k,t)=>{ if(list!==k){ close(); out+=k==='ms'?'<ol class="ms">':`<${k}>`; list=k; } out+=`<li>${inline(t)}</li>`; };
 for(;i<L.length;i++){ const s=L[i].trim(); let m; if(!s){ close(); continue; }
  if(m=s.match(/^- (.*)/)){ item('ul',m[1]); continue; } if(m=s.match(/^\d+\. (.*)/)){ item('ol',m[1]); continue; } if(m=s.match(/^M\. (.*)/)){ item('ms',m[1]); continue; }
  close();
  if(m=s.match(/^!!! (.*)/)){ const b=[]; for(i++;L[i].trim()!=='!!!';i++) b.push(L[i]); out+=`<aside class="exam"><h4>${inline(m[1])}</h4>${blocks(b.join('\n'))}</aside>`; continue; }
  if(m=s.match(/^(#{1,3}) (.*)/)){ const n=[0,2,2,3][m[1].length]; out+=`<h${n}>${inline(m[2])}</h${n}>`; continue; }
  if(m=s.match(/^@src (.*)/)){ out+=`<p class="src">Based on: ${m[1].split(' ').map(k=>`<a href="https://www.ocr.org.uk/Images/${SOURCES[k][0]}.pdf">${SOURCES[k][1]}</a>`).join(', ')}</p>`; continue; }
  if(m=s.match(/^@(\w+) ?(.*)/)){ out+=DIAGRAM[m[1]](m[2]); continue; }
  if(s.startsWith('|')){ const R=[]; for(;i<L.length&&L[i].trim().startsWith('|');i++) R.push(L[i].trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim())); i--;
   out+=`<div class="scroll"><table><thead><tr>${R[0].map(c=>`<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map(r=>`<tr>${r.map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; continue; }
  out+=`<p>${inline(s)}</p>`;
 }
 close(); return out;
}
function TOPIC(t){
 const cut=(s,re)=>s.trim().split(re).filter(x=>x.trim());
 t.sections=cut(t.learn,/^## /m).map(s=>{const n=s.indexOf('\n'),[id,nav]=s.slice(0,n).split('|').map(x=>x.trim());const h=blocks(s.slice(n+1));return {id,nav,html:/^<(h2|aside)/.test(h)?h:`<h2>${inline(nav)}</h2>${h}`};});
 t.rec=cut(t.recap,/^# /m).map(s=>{const [h,...r]=s.trim().split('\n');return [h,r.map(x=>inline(x.replace(/^- /,'')).replace(/\[\[(.+?)\]\]/g,'<button class="k" tabindex="-1">$1</button>'))];});
 t.qs=cut(t.exam||'',/^# /m).map(s=>{const [title,...L]=s.trim().split('\n'),e={title,intro:'',parts:[]};let p;for(const x of L){if(x.startsWith('(q) '))e.parts.push(p={q:x.slice(4),a:'',m:[],w:''});else if(!p)e.intro+=x;else if(x.startsWith('(a) '))p.a=x.slice(4);else if(x.startsWith('- '))p.m.push(x.slice(2));else if(x.startsWith('> '))p.w=x.slice(2);}return e;});
 TOPICS[t.id]=t;
}
