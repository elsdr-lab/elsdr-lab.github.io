/* ELSDR V2 People — distinct routes & records, 2026-10-28
   Data source: people-records.js (previous preview content; verification pending).
   Other site sections and V1 are intentionally untouched. */
(function(){
"use strict";
const page=document.querySelector('[data-page="people"]');
if(!page)return;
const data=window.ELSDR_PEOPLE_RECORDS||{};
const $=(s,r=page)=>r.querySelector(s);
const $$=(s,r=page)=>Array.from(r.querySelectorAll(s));
const E=v=>String(v??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const clean=v=>String(v||"").toLocaleLowerCase().trim();
const nav={
 professor:[["professor","Profile"],["professor/career","Career & Activities"],["professor/books","Books & Writings"]],
 researchers:[["researchers","Researchers"]],
 alumni:[["alumni","Alumni Directory"],["alumni/theses","Thesis Archive"]]
};
function empty(title,description="자료 확인 후 추가 예정"){
 return '<div class="pp-v2-empty"><strong>'+E(title)+'</strong><p>'+E(description)+'</p></div>';
}
function validUrl(href){
 if(!href)return "";
 try{const v=new URL(String(href),window.location.href);return ["https:","http:"].includes(v.protocol)?v.href:"";}catch{return "";}
}

/* The professor profile uses the same editable record as the admin page. */
function renderProfessor(){
 const profile=$("#people-professor"),record=data.professor;
 if(!profile||!record)return;
 const set=(selector,value)=>{const node=$(selector,profile);if(node&&value!==undefined)node.textContent=String(value??"");};
 set(".pp-prof-role.lang-ko",record.titleKo);
 set(".pp-prof-role.lang-en",record.title);
 set(".pp-prof-korean",record.nameKo?record.nameKo+" 교수":"");
 set(".pp-prof-position.lang-ko",record.affiliationKo);
 set(".pp-prof-position.lang-en",record.affiliation);
 set(".pp-prof-desc.lang-ko",record.descriptionKo);
 set(".pp-prof-desc.lang-en",record.descriptionEn);
 const heading=$(".pp-prof-content h3",profile);
 if(heading){
  heading.replaceChildren(document.createTextNode(record.nameEn||""));
  if(record.degree){const degree=document.createElement("span");degree.className="pp-prof-degree";degree.textContent=record.degree;heading.append(document.createTextNode(" "),degree);}
 }
 const photo=$(".pp-prof-photo img",profile);
 if(photo){
  const safe=validUrl(record.photo);
  if(safe){photo.src=safe;photo.alt=(record.nameEn||record.nameKo||"Professor")+" portrait";photo.hidden=false;}
  else{photo.removeAttribute("src");photo.hidden=true;}
 }
 const email=$(".pp-prof-contacts > a",profile);
 if(email){email.href="mailto:"+String(record.email||"").replace(/[\r\n]/g,"");const arrow=document.createElement("span");arrow.setAttribute("aria-hidden","true");arrow.textContent="↗";email.replaceChildren(document.createTextNode((record.email||"")+" "),arrow);}
 const phones=$(".pp-prof-contacts > span",profile);
 [record.officePhone,record.labPhone].forEach((value,i)=>{
  if(!phones[i])return;
  const textNode=Array.from(phones[i].childNodes).find(node=>node.nodeType===3);
  if(textNode)textNode.nodeValue=String(value||"");else phones[i].prepend(document.createTextNode(value||""));
 });
 ["ko","en"].forEach(lang=>{
  const body=$(".pp-prof-bio-body.lang-"+lang,profile);
  const value=record[lang==="ko"?"biographyKo":"biographyEn"];
  if(!body||value===undefined)return;
  const paragraphs=String(value||"").trim().split(/\n\s*\n/).filter(Boolean);
  body.replaceChildren(...paragraphs.map(value=>{const node=document.createElement("p");node.textContent=value;return node;}));
 });
}

function outerLink(url,label){
 const safe=validUrl(url);
 return safe?'<a class="pp-v2-link" href="'+E(safe)+'" target="_blank" rel="noopener noreferrer">'+E(label)+' <span aria-hidden="true">↗</span></a>':"";
}
const sources=(data.researchers||[]);
function renderResearchers(){
 const groups=[
  ["phd","Ph.D. Researchers","박사과정 연구원"],
  ["ms","M.S. Researchers","석사과정 연구원"],
  ["intern","Research Interns","연구인턴"],
  ["postdoc","Postdoctoral Researchers","박사후연구원"],
  ["researcher","Research Staff","연구원"],
  ["staff","Research Staff & Assistants","연구지원 인력"]
 ];
 const known=new Set(groups.map(group=>group[0]));
 const extras=[...new Set(sources.map(p=>p.group).filter(group=>group&&!known.has(group)))].map(group=>[group,group,"연구원"]);
 const cardsFor=people=>people.map(person=>{
   const en=person.nameEn||"",ko=person.nameKo||"";
   const name=ko||en||"이름 등록 예정";
   const initial=person.initials||name.slice(0,2);
   const email=person.email?'<a class="pp-person-email" href="mailto:'+E(person.email)+'">'+E(person.email)+' <span aria-hidden="true">↗</span></a>':"";
   const photo=person.photo?'<img alt="'+E(name)+' 프로필 사진" src="'+E(person.photo)+'" loading="lazy">':
     '<span class="pp-researcher-initials" aria-hidden="true">'+E(initial)+'</span>';
   return '<article class="pp-person-card pp-v2-researcher-card">'+
     '<div class="pp-person-photo">'+photo+'</div>'+
     '<div class="pp-person-info">'+
       '<span class="pp-researcher-status">'+E(person.academicStatus||"")+'</span>'+
       '<h4 class="pp-researcher-name">'+E(name)+'</h4>'+
       (ko&&en?'<p class="pp-researcher-name-en">'+E(en)+'</p>':"")+
       (person.interests?'<p class="pp-person-interests">'+E(person.interests)+'</p>':"")+
       (email?'<div class="pp-researcher-contact">'+email+'</div>':"")+
     '</div></article>';
 }).join("");
 let sectionIndex=0;
 const markup=[...groups,...extras].map(([key,title,description])=>{
  // Earlier admissions appear first. When dates are missing or identical,
  // retain the existing admin record order; dates never appear on cards.
  const people=sources.map((person,index)=>({person,index}))
   .filter(entry=>entry.person.group===key)
   .sort((a,b)=>{
    const manualA=Number(a.person.manualOrder),manualB=Number(b.person.manualOrder);
    if(manualA>0&&manualB>0&&manualA!==manualB)return manualA-manualB;
    if(manualA>0&&!(manualB>0))return -1;
    if(manualB>0&&!(manualA>0))return 1;
    const k=p=>{
     const year=Number(p.entryYear);
     const term=String(p.entrySemester||"").trim();
     if(!Number.isInteger(year)||year<1900||!["first","second"].includes(term))return Infinity;
     return year*2+(term==="second"?1:0);
    };
    const ka=k(a.person),kb=k(b.person);
    if(ka!==kb)return ka-kb;
    // Ties with a known admission term: Korean alphabetical order, then English.
    if(Number.isFinite(ka)){
     const name=p=>String(p.nameKo||p.nameEn||"").trim();
     const compare=name(a.person).localeCompare(name(b.person),"ko");
     if(compare)return compare;
    }
    // Unknown dates, or identical names: retain administrator record order.
    return a.index-b.index;
   }).map(entry=>entry.person);
  if(!people.length)return "";
  sectionIndex++;
  return '<section class="pp-v2-group pp-researcher-group">'+
   '<div class="pp-group-heading"><div><span>RESEARCH COMMUNITY / '+String(sectionIndex).padStart(2,"0")+'</span><h3>'+E(title)+'</h3></div>'+
   '<small>'+E(description)+'</small></div>'+
   '<div class="pp-people-grid">'+cardsFor(people)+'</div></section>';
 }).filter(Boolean).join("");
 $("#pp-v2-researcher-groups").innerHTML=markup||empty("연구원 프로필 등록 예정","등록 인원이 없는 분류는 표시하지 않습니다.");
}
function careerDateKey(item){
 const value=String(item.period||item.year||"").trim();
 const m=value.match(/(?:19|20)\d{2}(?:[.\/-](0?[1-9]|1[0-2])(?=$|[.\/\s–—-]))?/);
 return m?Number(m[0].slice(0,4))*100+Number(m[1]||0):-1;
}
function sortCareer(items){return items.sort((a,b)=>careerDateKey(b)-careerDateKey(a));}

const careerState={page:1,size:5};
const careerGroups=[
 ["education","Education","학력"],
 ["career","Major Career & Appointments","주요 경력 및 재직"],
 ["society","Academic Societies & Professional Associations","학회 및 전문단체 활동"],
 ["advisory","Public Committees & Policy Advisory","공공위원회 및 정책 자문"],
 ["professional","Professional Activities","전문 활동"],
 ["awards","Honors & Academic Achievements","수상 및 학술 성과"]
];
function careerCollection(category,label,labelKo,entries){
 if(!entries.length)return "";
 return '<section class="pp-v2-collection"><div class="pp-v2-category-head"><h3><span class="lang-en">'+E(label)+'</span><span class="lang-ko">'+E(labelKo||label)+'</span></h3></div>'+
  '<div class="pp-v2-timeline">'+entries.map(item=>
   '<div class="pp-v2-career-row"><time>'+E(item.period||item.year||"")+'</time><div>'+
   '<strong class="lang-en">'+E(item.title)+'</strong><strong class="lang-ko">'+E(item.titleKo||item.title)+'</strong>'+
   '<p class="lang-en">'+E(item.organization||"")+'</p><p class="lang-ko">'+E(item.organizationKo||item.organization||"")+'</p></div></div>').join("")+'</div></section>';
}
function renderCareer(){
 // Keep category order and newest-first order within each category, while limiting
 // the total number of entries on screen (not five per individual category).
 const ordered=careerGroups.flatMap(([category,label,labelKo])=>
  sortCareer((data.career||[]).filter(item=>item.category===category))
   .map(item=>({category,label,labelKo,item})));
 const total=ordered.length;
 const pages=Math.max(1,Math.ceil(total/careerState.size));
 careerState.page=Math.max(1,Math.min(careerState.page,pages));
 const start=(careerState.page-1)*careerState.size;
 const current=ordered.slice(start,start+careerState.size);
 const displayGroups=careerGroups.map(([category,label,labelKo])=>
  careerCollection(category,label,labelKo,current.filter(entry=>entry.category===category).map(entry=>entry.item))
 ).filter(Boolean);
 const collection=$("#pp-v2-career-collections");
 collection.innerHTML=displayGroups.join("")||empty("등록 자료 없음");
 const existing=$("#pp-v2-career-controls");
 if(existing)existing.remove();
 if(!total)return;
 const controls=document.createElement("div");
 controls.id="pp-v2-career-controls";
 controls.className="pp-v2-career-controls";
 controls.innerHTML='<div class="pp-v2-career-toolbar"><span class="pp-v2-career-total">총 '+total+'건 · '+(start+1)+'–'+(start+current.length)+'건 표시</span>'+
  '<label>페이지당 <select data-career-size aria-label="경력 페이지당 표시 건수">'+
  [5,10,15].map(n=>'<option value="'+n+'"'+(careerState.size===n?' selected':'')+'>'+n+'개</option>').join("")+
  '</select></label></div>';
 if(pages>1){
  const pageList=Array.from({length:pages},(_,i)=>i+1).filter(n=>n===1||n===pages||Math.abs(n-careerState.page)<=2);
  const buttons=[];
  buttons.push('<button type="button" data-career-page="'+(careerState.page-1)+'" '+(careerState.page===1?'disabled':'')+'>이전</button>');
  let previous=0;
  for(const n of pageList){
   if(previous&&n-previous>1)buttons.push('<span class="pp-v2-career-ellipsis" aria-hidden="true">…</span>');
   buttons.push('<button type="button" data-career-page="'+n+'"'+(n===careerState.page?' class="is-current" aria-current="page"':'')+' aria-label="'+n+'페이지">'+n+'</button>');
   previous=n;
  }
  buttons.push('<button type="button" data-career-page="'+(careerState.page+1)+'" '+(careerState.page===pages?'disabled':'')+'>다음</button>');
  controls.insertAdjacentHTML("beforeend",'<nav class="pp-v2-career-pagination" aria-label="경력 페이지 이동">'+buttons.join("")+'</nav>');
 }
 collection.after(controls);
}
$("#people-professor-career").addEventListener("change",event=>{
 if(!event.target.matches("[data-career-size]"))return;
 careerState.size=[5,10,15].includes(Number(event.target.value))?Number(event.target.value):5;
 careerState.page=1;renderCareer();
});
$("#people-professor-career").addEventListener("click",event=>{
 const button=event.target.closest("[data-career-page]");
 if(!button||button.disabled)return;
 careerState.page=Number(button.dataset.careerPage)||1;
 renderCareer();
 $("#people-professor-career .pp-section-heading")?.scrollIntoView({block:"start",behavior:"instant"});
});
const writingState={columns:{page:1,size:10},essays:{page:1,size:10}};
function writingList(records,title,key){
 if(!records?.length)return empty(title+" 등록 예정","제목 · 매체명 · 발행일 · 원문 링크를 입력할 수 있습니다.");
 const state=writingState[key],items=[...records].sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
 const totalPages=Math.max(1,Math.ceil(items.length/state.size));
 state.page=Math.min(state.page,totalPages);
 const start=(state.page-1)*state.size;
 const entries=items.slice(start,start+state.size);
 const rows=entries.map(item=>{
  const publication=item.publication||item.medium||"";
  const title=E(item.title||"제목 확인 중");
  const combined=title+(publication?' <span class="pp-v2-writing-publication">('+E(publication)+')</span>':"");
  const safe=validUrl(item.url);
  return '<article class="pp-v2-writing-row"><div class="pp-v2-writing-title"><h4>'+
   (safe?'<a href="'+E(safe)+'" target="_blank" rel="noopener noreferrer" aria-label="'+E((item.title||"제목 확인 중")+(publication?" ("+publication+")":"")+", 원문 보기")+'">'+combined+' <span class="pp-v2-writing-outbound" aria-hidden="true">↗</span></a>':combined)+
   '</h4><div class="pp-v2-writing-subline"><time>'+E(item.date||"발행일 미확인")+'</time>'+
   (!safe?'<span class="pp-v2-writing-source-pending">원문 링크 확인 중</span>':"")+
   '</div></div></article>';
 }).join("");
 const pageNumbers=Array.from({length:totalPages},(_,i)=>i+1).filter(n=>n===1||n===totalPages||Math.abs(n-state.page)<=2);
 const buttons=[];
 if(totalPages>1){
  buttons.push('<button type="button" data-writing-page="'+(state.page-1)+'" '+(state.page===1?'disabled':'')+' aria-label="이전 페이지">이전</button>');
  let last=0;
  for(const n of pageNumbers){
   if(last&&n-last>1)buttons.push('<span class="pp-v2-writing-ellipsis" aria-hidden="true">…</span>');
   buttons.push('<button type="button" data-writing-page="'+n+'"'+(n===state.page?' aria-current="page" class="is-current"':'')+' aria-label="'+n+'페이지">'+n+'</button>');
   last=n;
  }
  buttons.push('<button type="button" data-writing-page="'+(state.page+1)+'" '+(state.page===totalPages?'disabled':'')+' aria-label="다음 페이지">다음</button>');
 }
 return '<div class="pp-v2-writing-toolbar"><span>총 '+items.length+'건 · '+(start+1)+'–'+(start+entries.length)+'건 표시</span>'+
  '<label>페이지당 <select data-writing-size="'+E(key)+'" aria-label="'+E(title)+' 페이지당 표시 건수">'+
  '<option value="10"'+(state.size===10?' selected':'')+'>10건</option><option value="15"'+(state.size===15?' selected':'')+'>15건</option></select></label></div>'+
  '<div class="pp-v2-writings-list">'+rows+'</div>'+
  (buttons.length?'<nav class="pp-v2-writing-pagination" aria-label="'+E(title)+' 페이지 이동">'+buttons.join("")+'</nav>':"");
}
function handleWritingControls(event,key){
 const root=event.currentTarget;
 const size=event.target.closest("[data-writing-size]");
 if(size){writingState[key].size=Number(size.value)===15?15:10;writingState[key].page=1;renderWritings();return;}
 const button=event.target.closest("[data-writing-page]");
 if(!button||button.disabled)return;
 writingState[key].page=Number(button.dataset.writingPage)||1;
 renderWritings();
 root.querySelector(".pp-v2-writing-toolbar")?.scrollIntoView({block:"start",behavior:"instant"});
}
["columns","essays"].forEach(key=>{
 const root=$("#pp-v2-"+key);
 root.addEventListener("change",event=>handleWritingControls(event,key));
 root.addEventListener("click",event=>handleWritingControls(event,key));
});
function renderWritings(){
 const books=(data.books||[]).slice().sort((a,b)=>Number(b.year||0)-Number(a.year||0));
 $("#pp-v2-books").innerHTML=books.length?books.map(item=>
   '<article class="pp-v2-book"><div class="pp-v2-book-cover">'+
   (item.cover?'<img src="'+E(item.cover)+'" alt="'+E(item.title)+' 표지" loading="lazy">':'<span>BOOK COVER</span>')+
   '</div><div><h4>'+E(item.title)+'</h4><p>'+E(item.publisher)+' · '+E(item.year)+'</p>'+
   '<p>'+E(item.authors||"")+'</p>'+(item.role?'<p class="lang-ko">'+E(item.role)+'</p><p class="lang-en">'+E(item.roleEn||item.role)+'</p>':"")+
   '<p class="lang-ko">'+E(item.summary||"")+'</p><p class="lang-en">'+E(item.summaryEn||item.summary||"")+'</p>'+outerLink(item.url,"Book details")+'</div></article>').join("") :
   '<article class="pp-v2-book pp-v2-book-template"><div class="pp-v2-book-cover"><span>BOOK COVER</span></div>'+
   '<div><h4>Books 등록 예정</h4><p>도서 제목 · 출판사 · 발행연도</p><p>단독 저서, 공동 저서, 번역서를 등록할 수 있습니다.</p></div></article>';
 $("#pp-v2-columns").innerHTML=writingList(data.columns,"Newspaper Columns","columns");
 $("#pp-v2-essays").innerHTML=writingList(data.essays,"Essays & Other Writings","essays");
}
function normalizeName(name){
 const s=clean(name).replace(/[^a-z,\s]/g,"").trim();
 if(!s)return "";
 const reversed=s.includes(",")?s.split(",").map(x=>x.trim()).reverse().join(" "):s;
 return reversed.replace(/\s+/g,"");
}
function matchingThesis(person){
 const key=normalizeName(person.nameEn),all=data.theses||[];
 return all.filter(item=>(item.alumniId&&item.alumniId===person.id)||
   (key&&normalizeName(item.nameEn)===key));
}
function renderAlumni(){
 const q=clean($("#pp-v2-alumni-search").value);
 const entries=(data.alumni||[]).filter(person=>
  [person.nameEn,person.nameKo,person.degree,person.graduationYear,person.affiliation,person.field].some(value=>clean(value).includes(q))
 ).sort((a,b)=>{
  const manualA=Number(a.manualOrder),manualB=Number(b.manualOrder);
  if(manualA>0&&manualB>0&&manualA!==manualB)return manualA-manualB;
  if(manualA>0&&!(manualB>0))return -1;
  if(manualB>0&&!(manualA>0))return 1;
  return Number(b.graduationYear)-Number(a.graduationYear);
 });
 $("#pp-v2-alumni-count").textContent="표시 "+entries.length+"명";
 $("#pp-v2-alumni-list").innerHTML=entries.length?entries.map(person=>{
    const thesis=matchingThesis(person);
    return '<article class="pp-v2-alumni-row">'+
      '<span class="pp-v2-alumni-year">'+E(person.graduationYear||"–")+'</span>'+
      '<div class="pp-v2-alumni-primary"><h3>'+E(person.nameKo||person.nameEn)+'</h3>'+
       (person.nameKo&&person.nameEn?'<span>'+E(person.nameEn)+'</span>':"")+'</div>'+
      '<div class="pp-v2-alumni-meta"><strong>'+E(person.degree||"학위 확인 중")+'</strong>'+
       '<span>'+E(person.affiliation||"소속 입력 예정")+'</span>'+
       (person.field?'<small>'+E(person.field)+'</small>':"")+'</div>'+
      (thesis.length?'<a class="pp-v2-thesis-crosslink" href="#/people/alumni/theses?q='+encodeURIComponent(person.nameKo||thesis[0].author||person.nameEn)+'">학위논문 '+thesis.length+'편 보기 ↗</a>':'<span></span>')+
    '</article>';
 }).join(""):empty("일치하는 졸업생이 없습니다","검색어를 변경하거나 새 졸업생 정보를 등록해 주세요.");
}
const degreeLabel={master:"M.S. THESIS",doctor:"Ph.D. DISSERTATION"};
let selectedDegree="all";
function renderTheses(){
 const q=clean($("#pp-v2-thesis-search").value);
 const entries=(data.theses||[]).filter(item=>
  (selectedDegree==="all"||item.degree===selectedDegree)&&
  [item.title,item.author,item.nameEn].some(v=>clean(v).includes(q))
 ).sort((a,b)=>Number(b.graduationYear)-Number(a.graduationYear));
 $("#pp-v2-thesis-count").textContent="표시 "+entries.length+"건";
 $("#pp-v2-thesis-list").innerHTML=entries.length?entries.map(item=>
    '<article class="pp-v2-thesis-row"><span class="pp-v2-thesis-year">'+E(item.graduationYear)+'</span>'+
    '<div class="pp-v2-thesis-copy"><small>'+E(degreeLabel[item.degree]||"THESIS")+'</small>'+
    '<h3>'+E(item.title)+'</h3><p>'+E(item.author)+
    (item.nameEn?' <span>'+E(item.nameEn)+'</span>':'')+
    (item.affiliation?' · '+E(item.affiliation):'')+'</p></div>'+
    '<div class="pp-v2-thesis-outlink">'+
      outerLink(item.libraryUrl||item.fullTextUrl||"https://dcollection.korea.ac.kr/srch/srchSearch","학위논문 보기")+
      '</div></article>'
 ).join(""):empty("일치하는 학위논문이 없습니다","논문 제목 또는 저자를 다시 검색해 주세요.");
 $$("[data-pp-v2-degree]").forEach(button=>{
  const active=button.dataset.ppV2Degree===selectedDegree;
  button.classList.toggle("is-selected",active);
  button.setAttribute("aria-pressed",String(active));
 });
}
function renderRoute(){
 const fragment=window.location.hash.replace(/^#\/?/,"");
 const [path,query=""]=fragment.split("?");
 const segments=path.split("/");
 if(segments[0]!=="people")return;
 let primary=segments[1]||"professor";
 if(!nav[primary])primary="professor";
 let key=segments.slice(1).join("/")||"professor";
 const valid=nav[primary].some(([slug])=>slug===key);
 if(!valid)key=primary==="professor"?"professor":primary==="researchers"?"researchers":"alumni";
 $$("[data-people-panel]").forEach(section=>section.hidden=section.dataset.peoplePanel!==key);
 $$("[data-people-nav]").forEach(anchor=>{
   const active=anchor.dataset.peopleNav===primary;
   anchor.classList.toggle("is-selected",active);
   if(active)anchor.setAttribute("aria-current","page");else anchor.removeAttribute("aria-current");
 });
 const sub=$("#pp-v2-depth-nav");
 sub.innerHTML=nav[primary].map(([slug,label])=>
   '<a href="#/people/'+slug+'"'+(slug===key?' class="is-active" aria-current="page"':'')+'>'+E(label)+'</a>'
 ).join("");
 sub.hidden=primary==="researchers";
 if(key==="alumni/theses"){
  const params=new URLSearchParams(query);
  if(params.has("q")){
    selectedDegree="all";
    $("#pp-v2-thesis-search").value=params.get("q");
  }
  renderTheses();
 }
 const pageNames={
  "professor":"Professor / Profile","professor/career":"Professor / Career & Activities",
  "professor/books":"Professor / Books & Writings","researchers":"Researchers",
  "alumni":"Alumni Directory","alumni/theses":"Thesis Archive"
 };
 document.title=(pageNames[key]||"People")+" | ELSDR";
 window.scrollTo(0,0);
}
$("#pp-v2-alumni-search").addEventListener("input",renderAlumni);
$("#pp-v2-thesis-search").addEventListener("input",renderTheses);
$$("[data-pp-v2-degree]").forEach(button=>button.addEventListener("click",()=>{
 selectedDegree=button.dataset.ppV2Degree;renderTheses();
}));

/* Rotating book-box shelf: title/year on the flat spine, cover on the front.
   The ENTIRE rectangular prism turns 90 degrees; no opening cover or gradients. */
function enhanceBookshelf(){
 const host=$("#pp-v2-books");if(!host)return;
 const cards=Array.from(host.querySelectorAll(".pp-v2-book:not(.pp-v2-book-template)"));
 if(!cards.length)return;
 const details=cards.map(card=>card.querySelector(":scope > div:last-child")?.cloneNode(true));
 const track=document.createElement("div");track.className="pp-shelf-track";
 track.setAttribute("role","group");
 track.setAttribute("aria-label","Books — 책등을 선택하면 책 전체가 돌아가며 표지가 나타납니다");
 const scroller=document.createElement("div");scroller.className="pp-shelf-scroll";
 const colors=["#536D5E","#8CAAB1","#D9C7A7","#66786F","#A8B7A8","#B8A98F"];
 let current=0;
 cards.forEach((card,i)=>{
  const titleText=card.querySelector("h4")?.textContent||"Book";
  const metadata=card.querySelector("p")?.textContent||"";
  const year=metadata.split("·").pop().trim();
  const cover=card.querySelector(".pp-v2-book-cover img");
  const button=document.createElement("button");
  button.type="button";
  button.className="pp-shelf-volume"+(i===0?" is-open":"");
  button.setAttribute("aria-pressed",String(i===0));
  button.setAttribute("aria-label",titleText+" ("+year+")");
  button.style.setProperty("--shelf-tint",colors[i%colors.length]);
  const book=document.createElement("span");book.className="pp-shelf-object";
  const spine=document.createElement("span");spine.className="pp-shelf-spine";
  const spineTitle=document.createElement("span");spineTitle.className="pp-shelf-spine-title";
  // One preformatted text column: no span wrapping, inline glyph drift, or CSS writing-mode.
  spineTitle.textContent=Array.from(titleText.trim()).map(ch=>/\s/.test(ch)?"":ch).join("\n");
  const spineYear=document.createElement("small");spineYear.textContent=year;
  spine.append(spineTitle,spineYear);
  const front=document.createElement("span");front.className="pp-shelf-front";
  if(cover)front.append(cover.cloneNode(true));
  else front.textContent=titleText;
  // Close the rectangular prism: six faces must rotate as ONE object.
  const back=document.createElement("span");back.className="pp-shelf-back";
  const edge=document.createElement("span");edge.className="pp-shelf-fore-edge";
  const top=document.createElement("span");top.className="pp-shelf-top";
  const bottom=document.createElement("span");bottom.className="pp-shelf-bottom";
  book.append(front,back,spine,edge,top,bottom);
  button.append(book);track.append(button);
  button.addEventListener("click",()=>selectBook(i,true));
 });
 function selectBook(index,scroll){
  current=index;
  const books=Array.from(track.querySelectorAll(".pp-shelf-volume"));
  books.forEach((el,i)=>{
   const selected=i===index;
   el.classList.toggle("is-open",selected);
   el.setAttribute("aria-pressed",String(selected));
  });
  const counter=host.querySelector(".pp-shelf-current");
  if(counter)counter.textContent=String(index+1).padStart(2,"0");
  const detail=host.querySelector(".pp-shelf-detail");
  if(detail)detail.replaceChildren(details[index].cloneNode(true));
  if(scroll && window.matchMedia("(max-width:700px)").matches){
   books[index].scrollIntoView({
    behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",
    block:"nearest",inline:"center"
   });
  }
 }
 track.addEventListener("keydown",event=>{
  if(event.key!=="ArrowRight"&&event.key!=="ArrowLeft")return;
  event.preventDefault();
  const index=(current+(event.key==="ArrowRight"?1:-1)+cards.length)%cards.length;
  selectBook(index,true);
  track.querySelectorAll(".pp-shelf-volume")[index].focus();
 });
 scroller.append(track);
 const eyebrow=document.createElement("div");eyebrow.className="pp-shelf-label";
 eyebrow.textContent="THE BOOKSHELF  /  SELECT A BOOK";
 const counter=document.createElement("div");counter.className="pp-shelf-counter";
 counter.innerHTML='<span class="pp-shelf-current">01</span> / '+String(cards.length).padStart(2,"0");
 const detail=document.createElement("div");detail.className="pp-shelf-detail";
 detail.setAttribute("aria-live","polite");
 detail.append(details[0].cloneNode(true));
 const left=document.createElement("div");left.className="pp-shelf-left";
 left.append(eyebrow,scroller,counter);
 const right=document.createElement("div");right.className="pp-shelf-right";
 const heading=document.createElement("span");heading.className="pp-shelf-info-heading";
 heading.textContent="PUBLICATION DETAILS";
 right.append(heading,detail);
 host.replaceChildren(left,right);
}

renderProfessor();renderCareer();renderWritings();renderResearchers();renderAlumni();renderTheses();
enhanceBookshelf();
window.addEventListener("hashchange",renderRoute);
renderRoute();
})();