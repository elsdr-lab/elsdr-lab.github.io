/* ELSDR site-wide search — indexes public site sections and registered records. */
(function(){
"use strict";
const openButton=document.getElementById("site-search-open");
const dialog=document.getElementById("site-search-dialog");
if(!openButton||!dialog)return;
const input=dialog.querySelector("#site-search-input");
const list=dialog.querySelector("#site-search-results");
const count=dialog.querySelector("#site-search-count");
const tabs=dialog.querySelector("#site-search-filters");
const closeButton=dialog.querySelector("#site-search-close");
const state={query:"",category:"all",limit:80};
const sections=[
 ["About","Vision","#/about/vision","연구실의 비전과 연구 방향"],
 ["About","Identity","#/about/identity","Landscape Architecture · Resilience Thinking · Evidence-based Design · Social–Ecological Systems · Across Landscapes"],
 ["About","Research Themes","#/about/themes","Climate Adaptation · Ecosystem Services · Coastal Landscape · Regional Landscape"],
 ["About","Research Approach","#/about/approach","Research Process · Systems Thinking · GIS · Environmental Assessment"],
 ["Research","Research Archive","#/research","연구과제 및 학술 논문"],
 ["People","Professor","#/people/professor","전진형 교수 소개"],
 ["People","Career & Activities","#/people/professor/career","교수 경력 및 주요 활동"],
 ["People","Books & Writings","#/people/professor/books","교수 저서, 신문 칼럼 및 기고문"],
 ["People","Researchers","#/people/researchers","연구원"],
 ["People","Alumni","#/people/alumni","졸업생"],
 ["People","Thesis Archive","#/people/alumni/theses","졸업생 학위논문"],
 ["Study","Learning & Training","#/study/learning","시스템 사고 · 공간분석 · 생태환경평가 · 연구 방법"],
 ["Study","Research Resources","#/study/resources","Research Notes · Learning Materials · Seminar Materials"],
 ["Life","News","#/life/news","연구실 뉴스와 소식"],
 ["Life","Events","#/life/events","세미나와 학술행사"],
 ["Life","Activities","#/life/activities","연구실 활동 및 현장조사"],
 ["Contact","Location","#/contact/location","고려대학교 생명과학관 서관 501A호"],
 ["Contact","Join Us","#/contact/join","대학원 연구 · 연구 인턴 · 모집 안내"]
];
const items=[];
function add(category,title,description,href,keywords,meta){
 if(!title||!href)return;
 items.push({category,title:String(title),description:String(description||""),href,keywords:String(keywords||""),meta:String(meta||"")});
}
sections.forEach(([c,t,h,d])=>add(c,t,d,h));
const research=Array.isArray(window.ELSDR_RESEARCH_RECORDS)?window.ELSDR_RESEARCH_RECORDS:[];
research.filter(x=>x.status!=="draft"&&x.status!=="archived").forEach(x=>{
 const category="Research",kind=x.type==="publication"?"publications":"projects";
 add(category,x.title,x.summary,"#/research/"+kind,[x.theme,x.keywords,x.authors,x.journal,x.funder,x.year].flat().filter(Boolean).join(" "),x.type==="publication"?"Publication":"Project");
});
const life=window.ELSDR_LIFE_RECORDS||{};
for(const [kind,category,route] of [["news","News","news"],["events","Events","events"],["activities","Activities","activities"]]){
 (Array.isArray(life[kind])?life[kind]:[]).forEach(x=>{
  const href=kind==="news"?"#/life/news":"#/life/"+route+"/"+encodeURIComponent(x.id||"");
  add("Life",x.title,x.summary,href,[x.category,x.date,x.location,x.speaker,x.organizer,x.publication,x.places?.map(p=>p.name)].flat().filter(Boolean).join(" "),category);
 });
}
const study=Array.isArray(window.ELSDR_STUDY_RESOURCES)?window.ELSDR_STUDY_RESOURCES:[];
study.forEach(x=>add("Study",x.title,x.summary,"#/study/resources",[x.topic,x.type,x.year].join(" "),"Research Resource"));
const people=window.ELSDR_PEOPLE_RECORDS||{};
(people.books||[]).forEach(x=>add("People",x.title,x.summary,"#/people/professor/books",[x.publisher,x.authors,x.year].join(" "),"Book"));
for(const [key,label] of [["columns","Newspaper Column"],["essays","Essay"]]){
 (people[key]||[]).forEach(x=>add("People",x.title,x.summary||x.publication,"#/people/professor/books",[x.publication,x.author,x.date].join(" "),label));
}
(people.researchers||[]).forEach(x=>add("People",x.nameKo||x.nameEn,x.interests,"#/people/researchers",[x.nameEn,x.academicStatus,x.group].join(" "),"Researcher"));
(people.alumni||[]).forEach(x=>add("People",x.nameKo||x.nameEn,x.affiliation,"#/people/alumni",[x.nameEn,x.degree,x.graduationYear].join(" "),"Alumni"));
(people.theses||[]).forEach(x=>add("People",x.title,x.author,"#/people/alumni/theses",[x.degree,x.graduationYear,x.nameEn].join(" "),"Thesis"));
const contact=window.ELSDR_CONTACT_DATA||{};
(contact.positions||[]).filter(x=>x.verified===true).forEach(x=>add("Contact",x.title,x.type||"모집 공고","#/contact/join",x.deadline||"","Recruitment"));
function normalized(text){return String(text||"").normalize("NFKC").toLocaleLowerCase().replace(/\s+/g," ").trim();}
function score(item,tokens){
 const title=normalized(item.title),body=normalized(item.description+" "+item.keywords+" "+item.meta);
 let score=0;
 for(const token of tokens){
  if(title===token)score+=20;
  else if(title.startsWith(token))score+=12;
  else if(title.includes(token))score+=8;
  else if(body.includes(token))score+=3;
  else return -1;
 }
 return score;
}
function el(tag,className,content){const n=document.createElement(tag);if(className)n.className=className;if(content!==undefined)n.textContent=content;return n;}
const categories=["all","About","Research","People","Study","Life","Contact"];
tabs.replaceChildren(...categories.map(category=>{
 const button=el("button","site-search-filter",category==="all"?"전체":category);
 button.type="button";button.dataset.category=category;button.setAttribute("aria-pressed",String(category==="all"));
 button.addEventListener("click",()=>{state.category=category;render();});
 return button;
}));
function render(){
 const tokens=normalized(state.query).split(" ").filter(Boolean);
 const matches=tokens.length?items.map(x=>({item:x,rank:score(x,tokens)})).filter(x=>x.rank>=0)
   .filter(x=>state.category==="all"||x.item.category===state.category)
   .sort((a,b)=>b.rank-a.rank||a.item.title.localeCompare(b.item.title,"ko")):[];
 count.textContent=tokens.length?matches.length+"건의 검색 결과":"검색어를 입력해 주세요";
 [...tabs.querySelectorAll("button")].forEach(x=>{const selected=x.dataset.category===state.category;x.classList.toggle("is-selected",selected);x.setAttribute("aria-pressed",String(selected));});
 list.replaceChildren();
 if(!tokens.length){list.append(el("p","site-search-empty","연구과제, 논문, 연구원, 행사 또는 키워드를 검색해 보세요."));return;}
 if(!matches.length){list.append(el("p","site-search-empty","일치하는 결과가 없습니다. 다른 검색어를 입력해 주세요."));return;}
 matches.slice(0,state.limit).forEach(({item})=>{
  const a=el("a","site-search-result");a.href=item.href;
  const head=el("span","site-search-result-head");
  head.append(el("strong","",item.title));
  const badge=el("span","site-search-result-category",item.category+(item.meta?" / "+item.meta:""));head.append(badge);
  a.append(head);
  if(item.description)a.append(el("span","site-search-result-description",item.description));
  a.dataset.searchTitle=item.title;
  a.dataset.searchCategory=item.category;
  a.dataset.searchMeta=item.meta;
  a.addEventListener("click",()=>{close();goToRecord(item);});
  list.append(a);
 });
 if(matches.length>state.limit)list.append(el("p","site-search-empty","검색 결과 "+state.limit+"건까지 표시됩니다. 검색어를 더 구체적으로 입력해 주세요."));
}
function goToRecord(item){
 // For record-based archive sections, apply the exact record title to the native search after navigation.
 if(item.category==="Research"&&item.meta&&["Project","Publication"].includes(item.meta)){
  setTimeout(()=>{const n=document.getElementById("research-search");if(!n)return;n.value=item.title;n.dispatchEvent(new Event("input",{bubbles:true}));},80);
 }
 if(item.category==="Study"&&item.meta==="Research Resource"){
  setTimeout(()=>{const n=document.getElementById("v2-study-search");if(!n)return;n.value=item.title;n.dispatchEvent(new Event("input",{bubbles:true}));},80);
 }
}
let previousFocus=null;
function open(){
 previousFocus=document.activeElement;
 dialog.hidden=false;document.body.classList.add("site-search-active");
 state.query="";state.category="all";input.value="";render();
 requestAnimationFrame(()=>input.focus());
}
function close(){
 dialog.hidden=true;document.body.classList.remove("site-search-active");
 previousFocus?.focus?.();
}
openButton.addEventListener("click",open);
closeButton.addEventListener("click",close);
dialog.addEventListener("click",e=>{if(e.target===dialog)close();});
input.addEventListener("input",()=>{state.query=input.value;render();});
document.addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();dialog.hidden?open():close();return;}
 if(dialog.hidden)return;
 if(e.key==="Escape"){e.preventDefault();close();}
 if(e.key==="Tab"){
  const focusable=[...dialog.querySelectorAll('button:not([disabled]),input,a[href]')].filter(x=>x.offsetParent!==null);
  if(!focusable.length)return;
  const first=focusable[0],last=focusable[focusable.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 }
});
render();
})();
