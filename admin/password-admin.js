(()=>{'use strict';
const REPO='elsdr-lab/elsdr-lab.github.io',API='https://api.github.com/repos/'+REPO;
const configs=[
 {id:'home',label:'첫 화면',file:'home-records.js',variable:'ELSDR_HOME_DATA',description:'메인 문구, 연구실 소개, 사이트 팝업을 수정합니다.'},
 {id:'professor',label:'교수님 프로필',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'교수님 프로필 카드, 사진, 한·영 소개글을 수정합니다.'},
 {id:'career',label:'교수님 경력·활동',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'학력, 주요 경력, 대외활동 및 수상 이력을 관리합니다.'},
 {id:'books',label:'교수님 도서',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'Books & Writings의 도서를 추가·수정·삭제하고 표지 이미지를 업로드합니다.'},
 {id:'columns',label:'교수님 신문 칼럼',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'신문 칼럼의 제목·언론사·원문 발행일·원문 링크를 관리합니다.'},
 {id:'essays',label:'교수님 에세이·기타 글',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'에세이와 잡지 연재·기타 기고문을 추가·수정·삭제합니다.'},
 {id:'researchers',label:'연구원 프로필',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'박사과정·석사과정·연구인턴 프로필을 추가·수정·삭제하고 사진과 학적을 관리합니다.'},
 {id:'alumni',label:'졸업생 명부',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'Alumni Directory의 졸업생 이름, 학위, 졸업연도, 현재 소속을 관리합니다.'},
 {id:'theses',label:'학위논문 아카이브',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'논문 42건의 제목·저자·학위·연도 및 고려대 dCollection/DOI 링크를 관리합니다.'},
 {id:'people',label:'구성원',file:'people-records.js',variable:'ELSDR_PEOPLE_RECORDS',description:'저술·연구원·졸업생 기록을 관리합니다.'},
 {id:'research',label:'연구성과',file:'research-records.js',variable:'ELSDR_RESEARCH_RECORDS',description:'프로젝트와 논문의 내용·연도·연구영역을 관리합니다.'},
 {id:'news',label:'Life · News',file:'life-records.js',variable:'ELSDR_LIFE_RECORDS',description:'연구실 공식 소식·성과·언론 보도를 추가·수정·삭제합니다. 발행일과 원문 링크를 관리합니다.'},
 {id:'activities',label:'Life · Activities',file:'life-records.js',variable:'ELSDR_LIFE_RECORDS',description:'답사·연구실 활동·사진 아카이브를 추가·수정하고 사진을 관리합니다.'},
 {id:'events',label:'Life · Events',file:'life-records.js',variable:'ELSDR_LIFE_RECORDS',description:'학술대회·세미나·특강·워크숍의 날짜, 발표자, 장소와 원문 링크를 관리합니다.'},
 {id:'life',label:'소식·활동',file:'life-records.js',variable:'ELSDR_LIFE_RECORDS',description:'행사와 현장활동 기록을 관리합니다. 교수 칼럼은 구성원 메뉴에서 수정합니다.'},
 {id:'study',label:'연구자료',file:'study-resources.js',variable:'ELSDR_STUDY_RESOURCES',description:'공개 연구노트와 교육·세미나 자료를 관리합니다.'},
 {id:'contact',label:'연락처·모집',file:'contact-records.js',variable:'ELSDR_CONTACT_DATA',description:'주소와 연락처, 모집 공고를 관리합니다. 확인된 공개 정보만 입력하세요.'}
];
const labels={professor:'교수 정보',career:'경력',books:'도서',columns:'신문 칼럼',essays:'에세이·기타 글',researchers:'연구원',alumni:'졸업생',theses:'학위논문',events:'행사',activities:'현장활동',location:'위치',contacts:'연락처',opportunities:'참여 분야',positions:'현재 모집',pastNotices:'이전 모집 공고',nameEn:'영문 이름',nameKo:'국문 이름',title:'제목 / 직함',affiliation:'소속',email:'이메일',officePhone:'교수 연구실 전화',labPhone:'연구실 전화',labEmail:'연구실 이메일',professorEmail:'교수 이메일',professorPhone:'교수 전화',professorName:'교수 이름',id:'고유 ID',period:'기간',organization:'기관',category:'분류',year:'연도',type:'자료 유형',theme:'연구영역',summary:'요약',keywords:'키워드',url:'원문 링크',publication:'매체명',genre:'글 유형',sourceUrl:'출처 링크',downloadUrl:'다운로드 링크',fullTextUrl:'원문 링크',photo:'사진 주소',initials:'영문 이니셜',interests:'연구 관심사',entryYear:'입학 연도 (관리자 전용)',entrySemester:'입학 학기 (관리자 전용)',graduationYear:'졸업연도',libraryUrl:'고려대 dCollection 상세 주소',alumniId:'연결할 졸업생',externalUrl:'관련 기사·원문 링크',publication:'매체명',sourceNote:'자료 확인 메모',field:'활동 분야',verification:'확인 메모',academicStatus:'학적 / 직위',group:'그룹',authors:'저자',author:'작성자',journal:'학술지',publicationType:'논문 종류',abstract:'초록',doi:'DOI',funder:'지원기관',role:'참여 역할',detailNote:'상세 메모',date:'원문 발행일 (YYYY-MM-DD 또는 YYYY-MM)',speaker:'발표자',organizer:'주최',eventId:'관련 행사 ID',places:'지도 위치',name:'이름',region:'지역',lat:'위도',lon:'경도',approximate:'대략적인 위치',topic:'주제',status:'상태',published:'게시일',description:'설명',institution:'기관',campus:'캠퍼스',buildingKo:'건물명 (국문)',buildingEn:'건물명 (영문)',roomKo:'호실 (국문)',roomEn:'호실 (영문)',addressKo:'주소 (국문)',addressEn:'주소 (영문)',mapSearch:'지도 검색어',kicker:'상단 영문 소개',titleLead:'타이틀 첫 문구',titleAccent:'타이틀 강조 단어',titleMiddle:'타이틀 둘째 줄',titleEnd:'타이틀 마지막 줄',leadKo:'소개 문구 (국문)',leadEn:'소개 문구 (영문)',descriptionKo:'상세 소개 (국문)',descriptionEn:'상세 소개 (영문)'};
Object.assign(labels,{degree:'학위',titleKo:'직함 (국문)',title:'제목 / 직함',affiliation:'소속',affiliationKo:'소속 (국문)',biographyKo:'전체 소개글 (국문)',biographyEn:'전체 소개글 (영문)',descriptionKo:'짧은 소개 (국문)',descriptionEn:'짧은 소개 (영문)'});
Object.assign(labels,{titleKo:'직함 / 제목 (국문)',periodKo:'기간 (국문)',organizationKo:'기관 (국문)'});
const careerCategories={education:'Education / 학력',career:'Career & Appointments / 경력·보직',society:'Societies / 학회',advisory:'Advisory & Policy / 자문·정책',professional:'Professional Activities / 전문 활동',awards:'Honors & Awards / 수상'};
const choices={type:['project','publication','research-note','learning-material','seminar-material'],theme:['climate','ecosystem','coastal','regional'],group:['phd','ms','researcher','staff','domestic','overseas'],status:['status-unverified','open','closed']};
const $=id=>document.getElementById(id);let token='',selected=configs[0],current=null,dirty=false,busy=false,loadId=0;
/* Retain only the temporary server-issued session within the current browser tab.
   Never retain the administrator password; server expiry remains authoritative. */
const adminSessionKey='elsdr.admin.session.v1';
const sessionMaxAge=8*60*60*1000;
function forgetSession(){try{sessionStorage.removeItem(adminSessionKey)}catch{}}
function keepSession(value){
 try{sessionStorage.setItem(adminSessionKey,JSON.stringify({token:value,created:Date.now()}))}catch{}
}
function restoreSession(){
 try{
  const stored=JSON.parse(sessionStorage.getItem(adminSessionKey)||'null');
  if(!stored||typeof stored.token!=='string'||!stored.token.startsWith('session:')||
     !Number.isFinite(stored.created)||Date.now()-stored.created<0||
     Date.now()-stored.created>sessionMaxAge){forgetSession();return false}
  token=stored.token;
  return true;
 }catch{forgetSession();return false}
}
function connectedUI(){ $('connection').textContent='관리자 연결됨';$('disconnect').hidden=false;$('connect-panel').open=false }


/* GitHub App OAuth: authorization code + PKCE. Only random state/verifier
   persist across the redirect; the access token stays in memory. */
const auth=window.ELSDR_GITHUB_LOGIN||{};
const callback='https://elsdr-lab.github.io/admin/';
const oauthReady=!!(auth.clientId&&auth.exchangeUrl);
const oauthStorage='elsdr.github.oauth';
const randomString=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
const base64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function loginGitHub(){
 if(!oauthReady)return;
 try{
  const state=randomString(),verifier=randomString();
  const challenge=base64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
  sessionStorage.setItem(oauthStorage,JSON.stringify({state,verifier,created:Date.now()}));
  const params=new URLSearchParams({client_id:auth.clientId,redirect_uri:callback,state,code_challenge:challenge,code_challenge_method:'S256',allow_signup:'false'});
  location.assign('https://github.com/login/oauth/authorize?'+params);
 }catch(e){message('GitHub 로그인을 시작하지 못했습니다. '+e.message,true)}
}
async function finishGitHubLogin(){
 const q=new URLSearchParams(location.search);
 if(!q.has('code')&&!q.has('error'))return;
 history.replaceState(null,'',location.pathname);
 let saved;
 try{saved=JSON.parse(sessionStorage.getItem(oauthStorage)||'null')}catch{}
 sessionStorage.removeItem(oauthStorage);
 if(!oauthReady||q.has('error')||!saved||q.get('state')!==saved.state||Date.now()-saved.created>10*60*1000){message('로그인 확인이 만료되었거나 취소되었습니다. 다시 로그인하세요.',true);return}
 busy=true;controls();
 try{
  const response=await fetch(auth.exchangeUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:q.get('code'),verifier:saved.verifier})});
  const result=await response.json();
  if(!response.ok||!result.access_token)throw Error(result.error||'GitHub 인증을 완료하지 못했습니다.');
  token=result.access_token;
  const repository=await request('');
  if(!repository.permissions?.push)throw Error('연구실 저장소 수정 권한이 없습니다.');
  $('connection').textContent='GitHub 로그인됨'+(result.login?' · '+result.login:'');
  $('disconnect').hidden=false;$('connect-panel').open=false;
  if(current)render();
  message('GitHub 계정으로 로그인했습니다. 내용을 수정하고 저장할 수 있습니다.');
 }catch(e){token='';message(e.message,true)}
 finally{busy=false;controls()}
}

const cache=new Map();
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function message(text,error=false){$('status').textContent=text;$('status').classList.toggle('error',error)}
function controls(){ $('save').disabled=!token||!dirty||busy||!current;$('reload').disabled=busy;$('dirty').textContent=dirty?'저장하지 않은 변경':'저장된 내용';$('editor').inert=busy;document.querySelectorAll('nav button').forEach(button=>button.disabled=busy);}
function changed(){dirty=true;controls()}
async function request(path,options={}){const response=token.startsWith('session:')?await fetch('https://elsdr-auth.elsdr501a.workers.dev/repo',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token.slice(8)},body:JSON.stringify({path,method:options.method||'GET',body:options.body})}):await fetch(API+path,{...options,cache:'no-store',headers:{Accept:'application/vnd.github+json',...(token?{Authorization:'Bearer '+token}:{}),...(options.body?{'Content-Type':'application/json'}:{}),...options.headers}});if(!response.ok){const status=response.status;if(status===401&&token.startsWith('session:')){forgetSession();token='';$('connection').textContent='읽기 모드';$('disconnect').hidden=true;$('connect-panel').open=true;}throw new Error(status===401?'연결 정보가 만료되었거나 올바르지 않습니다. 다시 연결하세요.':status===403?'저장 권한이 없거나 요청 한도에 도달했습니다. Contents 쓰기 권한과 조직 승인을 확인하세요.':status===409||status===422?'다른 변경과 충돌했거나 입력값이 올바르지 않습니다. 변경 내용을 복사해 보관한 뒤 다시 불러오세요.':'GitHub 요청에 실패했습니다 ('+status+'). 잠시 후 다시 시도하세요.')}return response.json()}
function decode(content){const bytes=Uint8Array.from(atob(content.replace(/\s/g,'')),c=>c.charCodeAt(0));return new TextDecoder().decode(bytes)}
function encode(text){const bytes=new TextEncoder().encode(text);let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(raw)}
function parse(source,config){const match=new RegExp('window\\.'+config.variable+'\\s*=\\s*').exec(source);if(!match)throw Error('자료 형식이 변경되어 불러올 수 없습니다.');const start=match.index+match[0].length;const json=source.slice(start).trim().replace(/;\s*$/,'');return {data:JSON.parse(json),prefix:source.slice(0,start)}}
function serialize(){return current.prefix+JSON.stringify(current.data,null,2).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')+';\n'}
async function load(config,force=false){if(busy)return;if(dirty&&!confirm('저장하지 않은 변경이 있습니다. 변경을 버리고 이동할까요?'))return;
 if(current)rememberEditorView();
 const serial=++loadId;selected=config;
 adminView.menu=config.id;persistAdminView();dirty=false;current=null;controls();$('editor').replaceChildren();$('editor').setAttribute('aria-busy','true');$('page-title').textContent=config.label;$('page-description').textContent=config.description;
 const target=sitemapTarget[config.id];
 const crumb=$('page-breadcrumb');
 if(crumb)crumb.textContent=target?target.group+' / '+target.name:'ELSDR / CONTENT MANAGEMENT';
 const direct=$('page-source-link');
 if(direct)direct.href=target?'../#/'+target.path:'../';
 document.querySelectorAll('#navigation button[data-id]').forEach(b=>b.setAttribute('aria-current',b.dataset.id===config.id?'page':'false'));
 if(target){const parent=document.querySelector('#navigation details[data-section="'+target.group+'"]');if(parent)parent.open=true;}message('자료를 불러오는 중입니다.');try{let entry=!force&&cache.get(config.file);if(!entry){const file=await request('/contents/'+config.file+'?ref=main');entry={...parse(decode(file.content),config),sha:file.sha};cache.set(config.file,structuredClone(entry))}if(serial!==loadId)return;current=structuredClone(entry);if(config.id==='research'&&window.ELSDRResearchEditor)window.ELSDRResearchEditor.reset();renderContent();restoreEditorView(config.id);message(token?'수정 후 변경 내용 저장을 누르세요. 저장하면 공개 홈페이지에 반영됩니다.':'읽기 모드입니다. 자료를 확인할 수 있으며, 수정·저장은 GitHub 연결 후 가능합니다.')}catch(e){if(serial===loadId)message(e.message,true)}finally{if(serial===loadId){$('editor').setAttribute('aria-busy','false');controls()}}}
/* Preserve the selected admin menu, expanded records, and scroll position within this tab.
   Never store unsaved content or login passwords as part of the UI state. */
const adminViewStorage='elsdr.admin.view.v1';
let adminView={menu:'home',sections:{}};
try{
 const stored=JSON.parse(sessionStorage.getItem(adminViewStorage)||'null');
 if(stored&&typeof stored.menu==='string'&&stored.sections&&typeof stored.sections==='object')adminView=stored;
}catch{}
function persistAdminView(){
 try{sessionStorage.setItem(adminViewStorage,JSON.stringify(adminView))}catch{}
}
function recordViewKey(node){return node.dataset.viewKey||''}
function rememberEditorView(){
 if(!selected||!current)return;
 const root=$('editor');
 const expanded=[...root.querySelectorAll('details.record[open]')].map(recordViewKey).filter(Boolean);
 const state={expanded,scrollY:window.scrollY,scrollX:window.scrollX};
 adminView.menu=selected.id;
 adminView.sections[selected.id]=state;
 persistAdminView();
}
function restoreEditorView(menu,{scroll=true}={}){
 const state=adminView.sections[menu]||{};
 const expanded=new Set(state.expanded||[]);
 $('editor').querySelectorAll('details.record').forEach(card=>{
  if(card.dataset.viewKey)card.open=expanded.has(card.dataset.viewKey);
 });
 if(scroll&&Number.isFinite(state.scrollY)){
  const y=state.scrollY,x=state.scrollX||0;
  requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo(x,y)));
 }
}
let editorViewScrollTimer;
window.addEventListener('scroll',()=>{
 if(!current||!selected)return;
 clearTimeout(editorViewScrollTimer);
 editorViewScrollTimer=setTimeout(rememberEditorView,140);
},{passive:true});
$('editor').addEventListener('toggle',event=>{
 if(event.target.matches?.('details.record'))requestAnimationFrame(rememberEditorView);
},true);
window.addEventListener('pagehide',()=>{if(current)rememberEditorView()});

function blank(value,key=''){if(Array.isArray(value))return [];if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,blank(v,k)]));if(key==='id')return 'record-'+crypto.randomUUID().slice(0,8);if(key==='year')return new Date().getFullYear();if(typeof value==='number')return 0;if(typeof value==='boolean')return false;if(['type','theme','group','category','status'].includes(key))return value;return ''}
function careerDateKey(item){
 const value=String(item.period||item.year||"").trim();
 const m=value.match(/(?:19|20)\d{2}(?:[.\/-](0?[1-9]|1[0-2])(?=$|[.\/\s–—-]))?/);
 return m?Number(m[0].slice(0,4))*100+Number(m[1]||0):-1;
}
function sortCareer(items){return items.sort((a,b)=>careerDateKey(b)-careerDateKey(a));}

function template(key){if(key==='career')return {id:'career-'+crypto.randomUUID().slice(0,8),category:'career',period:'',title:'',titleKo:'',organization:'',organizationKo:'',sourceUrl:''};const base={id:'record-'+crypto.randomUUID().slice(0,8),title:'',url:''};if(key==='places')return {id:base.id,name:'',address:'',region:'',lat:null,lon:null,group:'domestic',approximate:false};if(key==='keywords')return '';if(key==='positions')return {...base,description:'',status:'open',published:''};return {...base,year:new Date().getFullYear(),authors:'',publisher:'',description:''}}
function newItem(array,key){if(key==='activities')return {id:'activity-'+crypto.randomUUID().slice(0,8),year:new Date().getFullYear(),date:'',category:'fieldwork',title:'',summary:'',photo:'',photos:[],sourceUrl:'',eventId:'',places:[]};if(key==='events')return {id:'event-'+crypto.randomUUID().slice(0,8),year:new Date().getFullYear(),category:'seminar',title:'',date:'',speaker:'',organizer:'',location:'',summary:'',photo:'',sourceUrl:'',sourceKind:''};if(key==='news')return {id:'news-'+crypto.randomUUID().slice(0,8),date:'',category:'update',title:'',summary:'',publication:'ELSDR',photo:'',sourceUrl:'',externalUrl:''};
 if(key==='alumni')return {id:'alumni-'+crypto.randomUUID().slice(0,8),nameKo:'',nameEn:'',degree:'',graduationYear:'',affiliation:'',field:'',sourceUrl:'',sourceNote:''};
 if(key==='theses')return {id:'thesis-'+crypto.randomUUID().slice(0,8),alumniId:'',title:'',author:'',nameEn:'',degree:'master',graduationYear:'',affiliation:'',doi:'',libraryUrl:'',fullTextUrl:'',sourceUrl:''};
 if(key==='researchers')return {id:'researcher-'+crypto.randomUUID().slice(0,8),nameKo:'',nameEn:'',academicStatus:'',group:'ms',interests:'',email:'',initials:'',photo:'',entryYear:'',entrySemester:'',verification:''};if(key==='career')return template(key);if(key==='books')return {id:'book-'+crypto.randomUUID().slice(0,8),title:'',year:new Date().getFullYear(),publisher:'',authors:'',role:'',roleEn:'',summary:'',summaryEn:'',cover:'',url:''};if(key==='columns'||key==='essays')return template(key);if(key==='columns'||key==='essays')return {id:(key==='columns'?'column-':'essay-')+crypto.randomUUID().slice(0,8),title:'',publication:'',date:'',author:'전진형',summary:'',url:'',...(key==='essays'?{genre:'기고'}:{})};if(!array.length)return template(key);if(array[0]&&typeof array[0]==='object'&&!Array.isArray(array[0])){const union={};for(const item of array)for(const [k,v] of Object.entries(item))if(!(k in union))union[k]=v;return blank(union)}return blank(array[0])}
function recordTitle(item,index){if(typeof item!=='object'||item===null)return String(item)||'새 항목';return item.title||item.nameKo||item.nameEn||item.name||'항목 '+(index+1)}
/* Drag reordering updates the same record array used by GitHub saving. */
function enablePersonOrdering(section,array,key){
 if(!['researchers','alumni'].includes(key)||!token)return;
 const cards=()=>Array.from(section.querySelectorAll(':scope > details.record'));
 let dragged=-1;
 cards().forEach((card,index)=>{
  const summary=card.querySelector(':scope > summary');
  if(!summary)return;
  const handle=el('span','⠿','person-drag-handle');
  handle.title='마우스로 드래그해 순서 변경';
  handle.setAttribute('aria-label','순서 변경 핸들');
  handle.setAttribute('role','img');
  handle.draggable=true;
  summary.prepend(handle);
  handle.addEventListener('click',event=>event.preventDefault());
  handle.addEventListener('dragstart',event=>{
   dragged=index;
   event.dataTransfer.effectAllowed='move';
   event.dataTransfer.setData('text/plain',String(index));
   card.classList.add('is-dragging');
  });
  handle.addEventListener('dragend',()=>{
   section.querySelectorAll('.record').forEach(x=>x.classList.remove('is-dragging','is-drop-target'));
   dragged=-1;
  });
  card.addEventListener('dragover',event=>{
   if(dragged<0||dragged===index)return;
   event.preventDefault();
   event.dataTransfer.dropEffect='move';
   cards().forEach(x=>x.classList.remove('is-drop-target'));
   card.classList.add('is-drop-target');
  });
  card.addEventListener('dragleave',event=>{
   if(!card.contains(event.relatedTarget))card.classList.remove('is-drop-target');
  });
  card.addEventListener('drop',event=>{
   if(dragged<0)return;
   event.preventDefault();
   if(dragged!==index){
    const [person]=array.splice(dragged,1);
    array.splice(index,0,person);
    array.forEach((item,position)=>{item.manualOrder=position+1;});
    changed();render();
    message('순서를 변경했습니다. 상단의 ‘변경 내용 저장’을 눌러 홈페이지에 반영하세요.');
   }
   dragged=-1;
  });
 });
}
function collection(array,key,parent){if(key==='career')sortCareer(array);const section=el('section',undefined,'group'),head=el('div',undefined,'group-head');head.append(el('h2',labels[key]||'등록 자료'));const add=el('button','+ 새 항목','secondary');add.disabled=!token;add.onclick=()=>{array.push(newItem(array,key));changed();render()};head.append(add);section.append(head);if(!array.length)section.append(el('p','등록된 항목이 없습니다.','empty'));array.forEach((item,index)=>{const card=el('details',undefined,'record');card.dataset.viewKey=key+':'+String(item&&typeof item==='object'?(item.id||index):index);const summary=el('summary',recordTitle(item,index));card.append(summary);const area=el('div',undefined,'record-fields');if(item!==null&&typeof item==='object')fields(item,area);else field(array,index,area);const actions=el('div',undefined,'record-actions');for(const [title,delta] of (key==='career'?[]:[['위로',-1],['아래로',1]])){const button=el('button',title,'secondary');button.disabled=!token||index+delta<0||index+delta>=array.length;button.onclick=()=>{[array[index],array[index+delta]]=[array[index+delta],array[index]];if(key==='researchers'||key==='alumni')array.forEach((item,position)=>{item.manualOrder=position+1});changed();render()};actions.append(button)}if(key==='researchers'){
  const transfer=el('button','졸업생으로 이동','secondary');
  transfer.disabled=!token;
  transfer.onclick=()=>{
   const display=item.nameKo||item.nameEn||'해당 연구원';
   if(!confirm(display+' 연구원을 졸업생 명부로 이동할까요?\n연구원 목록에서는 제외되고, 졸업연도·학위·현재 소속은 직접 입력해야 합니다.\n변경 내용 저장 전까지 공개 홈페이지에는 반영되지 않습니다.'))return;
   if(!Array.isArray(current.data.alumni))current.data.alumni=[];
   const target=current.data.alumni;
   if(target.some(a=>(a.nameKo&&item.nameKo&&a.nameKo===item.nameKo)||(a.nameEn&&item.nameEn&&a.nameEn===item.nameEn))){
    message('같은 이름의 졸업생이 이미 있어 이동을 중단했습니다. 기존 기록을 확인하세요.',true);return;
   }
   target.push({id:'alumni-'+crypto.randomUUID().slice(0,8),
    nameKo:item.nameKo||'',nameEn:item.nameEn||'',
    degree:'',graduationYear:'',affiliation:'',field:'',
    sourceUrl:'',sourceNote:'연구원 프로필에서 이전 · 졸업정보 확인 필요',
    email:item.email||'',photo:item.photo||''});
   array.splice(index,1);changed();render();
   message('졸업생 명부로 이동했습니다. 졸업생 명부 메뉴에서 학위·연도·소속을 입력한 후 변경 내용 저장을 눌러주세요.');
  };
  actions.append(transfer);
 }
 const remove=el('button','항목 삭제','danger');remove.disabled=!token;remove.onclick=()=>{if(confirm('이 항목을 삭제할까요? 저장 전까지 홈페이지에는 반영되지 않습니다.')){array.splice(index,1);changed();render()}};actions.append(remove);area.append(actions);card.append(area);section.append(card)});enablePersonOrdering(section,array,key);parent.append(section)}
function field(object,key,parent){if(selected.id==='news'&&key==='sourceUrl')return;if(key==='id'||key==='manualOrder'||(selected.id==='career'&&key==='periodKo'))return;if(key==='photo'||key==='cover'){photoField(object,key,parent);return}const value=object[key],name=selected.id==='news'&&key==='externalUrl'?'Read story · 원문 출처 주소 (공개용)':selected.id==='professor'&&key==='title'?'직함 (영문)':selected.id==='professor'&&key==='affiliation'?'소속 (영문)':labels[key]||String(key),wrapper=el('label',undefined,'field');wrapper.append(el('span',name));let input;if(typeof value==='boolean'){input=el('input');input.type='checkbox';input.checked=value;input.onchange=()=>{object[key]=input.checked;changed()}}else if(selected.id==='career'&&key==='category'){input=el('select');for(const [v,label] of Object.entries(careerCategories)){const option=el('option',label);option.value=v;input.append(option)}input.value=value;input.onchange=()=>{object[key]=input.value;changed()} }else if(selected.id==='activities'&&key==='category'){
 input=el('select');
 for(const [v,label] of [['fieldwork','Fieldwork / 답사'],['workshop','Workshop / 워크숍'],['exchange','Academic Exchange / 학술·문화 교류'],['lab','Lab Life / 연구실 활동']]){
  const opt=el('option',label);opt.value=v;input.append(opt);
 }
 input.value=value||'fieldwork';input.onchange=()=>{object[key]=input.value;changed()};
 }else if(selected.id==='events'&&key==='category'){
 input=el('select');
 for(const [v,label] of [['seminar','Seminar / 세미나'],['lecture','Guest Lecture / 특강'],['conference','Conference / 학술대회'],['workshop','Workshop / 워크숍'],['forum','Forum / 포럼']]){const option=el('option',label);option.value=v;input.append(option)}
 input.value=value||'seminar';input.onchange=()=>{object[key]=input.value;changed()};
 }else if(selected.id==='news'&&key==='category'){
 input=el('select');for(const [v,label] of [['award','Research & Awards'],['research','Research News'],['publication','Books & Publications'],['media','Media Coverage'],['update','Lab Updates']]){const option=el('option',label);option.value=v;input.append(option)}
 input.value=value||'update';input.onchange=()=>{object[key]=input.value;changed()};
 }else if(selected.id==='alumni'&&key==='degree'){
 input=el('select');
 const variants=[['','확인 후 선택'],['M.S. Graduate','M.S. Graduate / 석사'],['Ph.D. Graduate','Ph.D. Graduate / 박사'],['M.S. & Ph.D. Graduate','M.S. & Ph.D. Graduate / 석·박사'],['Research Professor','Research Professor / 연구교수']];
 for(const [v,label] of variants){const option=el('option',label);option.value=v;input.append(option)}
 input.value=value||'';input.onchange=()=>{object[key]=input.value;changed()};
 }else if(selected.id==='theses'&&key==='degree'){
 input=el('select');for(const [v,label] of [['master','석사'],['doctor','박사']]){const o=el('option',label);o.value=v;input.append(o)}
 input.value=value||'master';input.onchange=()=>{object[key]=input.value;changed()};
 }else if(selected.id==='theses'&&key==='alumniId'){
 input=el('select');
 const candidates=[['','졸업생 연결 안 함'],...(current.data.alumni||[]).map(p=>[p.id,(p.nameKo||p.nameEn)+' / '+(p.graduationYear||'연도 미확인')])];
 if(value&&!candidates.some(([v])=>v===value))candidates.push([value,value]);
 for(const [v,label] of candidates){const o=el('option',label);o.value=v;input.append(o)}
 input.value=value||'';input.onchange=()=>{object[key]=input.value;changed()};
 }else if(selected.id==='researchers'&&(key==='entryYear'||key==='entrySemester')){
  input=el('select');
  const options=key==='entryYear'?[['','선택 안 함'],...Array.from({length:43},(_,i)=>{const year=2030-i;return [String(year),String(year)+'년']})]:
   [['','선택 안 함'],['first','전기 (1학기)'],['second','후기 (2학기)']];
  if(value&&!options.some(([v])=>v===String(value)))options.push([String(value),String(value)]);
  for(const [v,label] of options){const option=el('option',label);option.value=v;input.append(option)}
  input.value=String(value||'');
  input.onchange=()=>{object[key]=input.value;changed()};
  wrapper.append(el('small','정렬용 내부 입력값으로, 공개 프로필에는 표시되지 않습니다.'));
 }else if(selected.id==='researchers'&&key==='group'){
 input=el('select');
 const groupOptions=[['phd','Ph.D. Researchers / 박사과정'],['ms','M.S. Researchers / 석사과정'],['intern','Research Interns / 인턴'],['postdoc','Postdoctoral Researchers / 박사후연구원'],['researcher','Research Staff / 연구원'],['staff','Research Staff & Assistants / 연구지원']];
 if(value&&!groupOptions.some(([v])=>v===value))groupOptions.push([value,value]);
 for(const [v,label] of groupOptions){const option=el('option',label);option.value=v;input.append(option)}
 input.value=value;input.onchange=()=>{object[key]=input.value;changed()};
 }else if(choices[key]){input=el('select');const opts=[...new Set([value,...choices[key]])];opts.forEach(v=>{const option=el('option',v||'미지정');option.value=v;input.append(option)});input.value=value;input.onchange=()=>{object[key]=input.value;changed()}}else{const long=/summary|abstract|description|biography|affiliation|interests|verification|detailNote|lead/i.test(String(key));input=el(long?'textarea':'input');if(long)wrapper.classList.add('wide');if(/^biography/.test(key)){input.rows=14;wrapper.append(el('small','문단 사이에는 빈 줄을 넣어 주세요.'))}if(!long)input.type=typeof value==='number'?'number':'text';if(typeof value==='number'){input.step='any';input.required=true}input.value=value??'';input.oninput=()=>{object[key]=typeof value==='number'?Number(input.value):input.value;changed()};if(key==='id'){input.required=true;wrapper.append(el('small','항목마다 서로 다른 ID를 사용하세요.'))}}
input.disabled=!token;wrapper.append(input);parent.append(wrapper)}

const photoPreviews=new Map();
function photoField(object,key,parent){
 const wrapper=el('div',undefined,'field photo-file-field');
 wrapper.append(el('span',key==='cover'?'도서 표지 이미지':selected.id==='activities'?'대표사진':'사진'));
 const layout=el('div',undefined,'photo-file-layout'),picture=el('div',undefined,'photo-file-preview');
 const img=el('img');img.alt='등록된 사진 미리보기';
 const empty=el('span','등록된 사진 없음','photo-file-empty');
 function show(){const path=object[key];let url='';try{if(path){const u=new URL(path,location.origin+'/');if(['http:','https:'].includes(u.protocol))url=photoPreviews.get(path)||u.href}}catch{}img.hidden=!url;empty.hidden=!!url;if(url)img.src=url;else img.removeAttribute('src');}
 picture.append(img,empty);show();
 const controlsBox=el('div',undefined,'photo-file-controls');
 const upload=el('input',undefined,'upload');upload.type='file';upload.accept='image/png,image/jpeg,image/webp';upload.disabled=!token;upload.setAttribute('aria-label','사진 파일 첨부');
 upload.onchange=()=>uploadImage(upload.files[0],object,key,upload,show);
 controlsBox.append(upload,el('small',key==='cover'?'표지 파일 JPG, PNG, WebP · 최대 4MB. 첨부 후 상단의 변경 내용 저장을 눌러주세요.':'JPG, PNG, WebP · 최대 4MB. 첨부한 파일은 GitHub에 저장됩니다.'));
 if(!token)controlsBox.append(el('small','사진 교체는 GitHub 연결 후 가능합니다.'));
 layout.append(picture,controlsBox);wrapper.append(layout);parent.append(wrapper);
}

function activityPhotosField(photos,parent){
 const section=el('section',undefined,'nested activity-photo-gallery');
 section.append(el('h3','추가 활동 사진'));
 const strip=el('div',undefined,'activity-photo-strip');
 strip.setAttribute('aria-label','등록된 활동 사진');
 photos.forEach((url,index)=>{
  // Older empty placeholders are omitted from the gallery; only real images get thumbnails.
  if(!url)return;
  const tile=el('div',undefined,'activity-photo-tile');
  const preview=el('img');
  preview.alt='등록된 활동 사진 '+(index+1);
  preview.loading='lazy';
  try{
   const address=new URL(url,location.origin+'/');
   if(['http:','https:'].includes(address.protocol))preview.src=photoPreviews.get(url)||address.href;
  }catch{}
  tile.append(preview);
  const remove=el('button','×','activity-photo-remove');
  remove.type='button';remove.title='이 사진 삭제';
  remove.setAttribute('aria-label','활동 사진 '+(index+1)+' 삭제');
  remove.disabled=!token;
  remove.onclick=()=>{
   photos.splice(index,1);
   changed();render();
  };
  frame.append(remove);strip.append(tile);
 });
 section.append(strip);
 const footer=el('div',undefined,'activity-photo-add');
 const label=el('label',undefined,'activity-photo-add-label');
 const upload=el('input');upload.type='file';upload.accept='image/png,image/jpeg,image/webp';
 upload.disabled=!token;
 const buttonText=el('span','+ 사진 추가');
 label.append(buttonText,upload);footer.append(label);
 upload.onchange=async()=>{
  const file=upload.files?.[0];if(!file)return;
  const record={photo:''};
  await uploadImage(file,record,'photo',upload,()=>{
   photos.push(record.photo);
   changed();render();
  });
 };
 section.append(footer);
 parent.append(section);
}
/* One unified media editor for each Activity: featured photo and extra photos together.
   Uploads are saved to the same GitHub assets directory as existing photo uploads. */
/* Activity photo library: upload once, select one thumbnail as the cover photo. */
function activityImageLibrary(activity){
 return [...new Set([activity.photo,...(Array.isArray(activity.photos)?activity.photos:[])].filter(Boolean))];
}
function setActivityImageLibrary(activity,images,featured){
 activity.photos=[...new Set(images.filter(Boolean))];
 activity.photo=activity.photos.includes(featured)?featured:(activity.photos[0]||'');
}
function activityMediaEditor(activity,parent){
 const section=el('section',undefined,'activity-media-editor activity-media-unified');
 const heading=el('div',undefined,'activity-media-header');
 heading.append(el('h3','활동 사진 관리'));
 heading.append(el('p','① 아래에서 사진을 등록하세요. ② 대표로 보여줄 사진 아래의 ‘대표사진으로 지정’ 버튼을 누르세요. ③ 마지막으로 상단의 ‘변경 내용 저장’을 눌러주세요.','notice'));
 section.append(heading);
 const images=activityImageLibrary(activity);
 const gallery=el('div',undefined,'activity-media-gallery');
 const strip=el('div',undefined,'activity-photo-strip');
 strip.setAttribute('aria-label','활동 사진 목록과 대표사진 선택');
 images.forEach((url,index)=>{
  const tile=el('div',undefined,'activity-photo-tile activity-photo-selectable');
  const cover=activity.photo===url;
  tile.classList.toggle('is-featured',cover);
  const frame=el('div',undefined,'activity-photo-frame');
  const img=el('img');img.alt='등록된 활동 사진 '+(index+1);img.loading='lazy';
  try{
   const u=new URL(url,location.origin+'/');
   if(['http:','https:'].includes(u.protocol))img.src=photoPreviews.get(url)||u.href;
  }catch{}
  frame.append(img);tile.append(frame);
  const choose=el('button',cover?'✓ 현재 대표사진':'대표사진으로 지정','activity-photo-choose');
  choose.type='button';choose.disabled=!token||cover;
  choose.setAttribute('aria-label',cover?'현재 대표사진으로 지정된 사진':'사진 '+(index+1)+'을 대표사진으로 지정');
  choose.setAttribute('aria-pressed',String(cover));
  choose.title=cover?'현재 홈페이지 목록의 대표사진':'이 사진을 대표사진으로 지정';
  choose.onclick=()=>{
   if(activity.photo===url)return;
   setActivityImageLibrary(activity,images,url);
   changed();rerenderActivityOpen(activity);
   message('대표사진을 변경했어요. 상단의 ‘변경 내용 저장’을 눌러 홈페이지에 반영하세요.');
  };
  tile.append(choose);
  const remove=el('button','×','activity-photo-remove');
  remove.type='button';remove.title='사진 삭제';
  remove.setAttribute('aria-label','사진 '+(index+1)+' 삭제');
  remove.disabled=!token;
  remove.onclick=()=>{
   const remaining=images.filter((_,i)=>i!==index);
   setActivityImageLibrary(activity,remaining,activity.photo===url?'':activity.photo);
   changed();rerenderActivityOpen(activity);
  };
  tile.append(remove);strip.append(tile);
 });
 gallery.append(strip);
 if(images.length)gallery.append(el('p','초록색 ‘✓ 현재 대표사진’이 표시된 사진이 홈페이지의 목록 대표 이미지로 사용됩니다.','activity-photo-featured-help'));
 if(!images.length)gallery.append(el('p','등록된 사진이 없습니다. 아래에 사진을 추가하면 첫 번째 사진이 자동으로 대표사진이 됩니다.','activity-media-empty'));
 const zone=el('label',undefined,'activity-media-dropzone activity-media-single-upload');
 zone.append(el('strong','+ 사진 추가'));
 zone.append(el('small','여러 장 선택 또는 파일을 여기로 드래그 · JPG, PNG, WebP · 장당 4MB 이하'));
 const input=el('input');input.type='file';input.accept='image/png,image/jpeg,image/webp';
 input.multiple=true;input.disabled=!token;input.setAttribute('aria-label','활동 사진 추가');
 input.onchange=()=>{const files=Array.from(input.files||[]);input.value='';uploadActivityMedia(files,activity)};
 zone.append(input);
 let entered=0;
 zone.addEventListener('dragenter',event=>{
  if(!token||busy||!event.dataTransfer?.types?.includes('Files'))return;
  event.preventDefault();entered++;zone.classList.add('is-drag-over');
 });
 zone.addEventListener('dragover',event=>{
  if(!token||busy||!event.dataTransfer?.types?.includes('Files'))return;
  event.preventDefault();event.dataTransfer.dropEffect='copy';
 });
 zone.addEventListener('dragleave',()=>{entered=Math.max(0,entered-1);if(!entered)zone.classList.remove('is-drag-over')});
 zone.addEventListener('drop',event=>{
  if(!token||busy)return;
  event.preventDefault();entered=0;zone.classList.remove('is-drag-over');
  uploadActivityMedia(Array.from(event.dataTransfer?.files||[]),activity);
 });
 gallery.append(zone);section.append(gallery);parent.append(section);
}
function rerenderActivityOpen(activity){render();}
async function uploadActivityMedia(files,activity){
 if(!token||busy||!files.length)return;
 const accepted=['image/png','image/jpeg','image/webp'];
 if(files.some(file=>!accepted.includes(file.type)||!file.size||file.size>4*1024*1024)){
  message('각 파일은 4MB 이하의 JPG, PNG, WebP 이미지여야 합니다.',true);return;
 }
 if(!confirm(files.length+'장 사진을 추가할까요? 업로드 후 상단의 변경 내용 저장을 눌러야 게시됩니다.'))return;
 busy=true;controls();
 const initialToken=token,failures=[];
 let uploaded=0;
 try{
  for(const file of files){
   if(token!==initialToken)break;
   try{
    const bytes=new Uint8Array(await file.arrayBuffer());let raw='';
    for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
    const extension={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[file.type];
    const path='assets/uploads/'+crypto.randomUUID()+'.'+extension;
    await request('/contents/'+path,{method:'PUT',body:JSON.stringify({message:'Upload Activity photo',content:btoa(raw),branch:'main'})});
    photoPreviews.set(path,'data:'+file.type+';base64,'+btoa(raw));
    const all=activityImageLibrary(activity);
    all.push(path);
    setActivityImageLibrary(activity,all,activity.photo||path);
    uploaded++;
    message(uploaded+' / '+files.length+'장 업로드 중…');
   }catch(error){failures.push(file.name+': '+error.message)}
  }
 }finally{
  busy=false;
  if(uploaded){changed();rerenderActivityOpen(activity)}
  else controls();
  message(uploaded+'장 업로드 완료. '+(failures.length?failures.length+'장 실패: '+failures.join('; '):'상단의 ‘변경 내용 저장’을 눌러 적용하세요.'),!!failures.length);
 }
}
/* Address-first location lookup. Photon demo endpoint is used only on explicit admin search.
   Cache per session and throttle requests; never silently publish an ambiguous match. */
const locationSearchCache=new Map();
let lastLocationSearch=0;
let locationSearchBusy=false;
function placeDisplayName(properties){
 return [properties.name,properties.street,properties.housenumber].filter(Boolean).join(' ')||properties.city||properties.county||'검색된 위치';
}
function placeDisplayAddress(properties){
 return [properties.name,properties.street,properties.housenumber,properties.city||properties.county,properties.state,properties.country].filter(Boolean).filter((x,i,arr)=>arr.indexOf(x)===i).join(', ');
}
function activityPlacesField(places,parent){
 const section=el('section',undefined,'activity-places-editor');
 const header=el('div',undefined,'group-head');
 const heading=el('div');
 heading.append(el('h3','지도에 표시할 장소'));
 heading.append(el('p','주소나 장소명을 입력하고 위치 찾기를 누르세요. 숫자 좌표는 자동으로 저장됩니다.','notice'));
 header.append(heading);
 const add=el('button','+ 장소 추가','secondary');
 add.type='button';add.disabled=!token;
 add.onclick=()=>{places.push(template('places'));changed();render();};
 header.append(add);section.append(header);
 places.forEach((place,index)=>{
  const card=el('div',undefined,'activity-place-card');
  const top=el('div',undefined,'activity-place-top');
  top.append(el('strong',String(index+1).padStart(2,'0')+' / '+(place.name||'새 장소')));
  const remove=el('button','삭제','danger');
  remove.type='button';remove.disabled=!token;
  remove.onclick=()=>{if(confirm('이 지도 위치를 삭제할까요?')){places.splice(index,1);changed();render()}};
  top.append(remove);card.append(top);
  const inputs=el('div',undefined,'activity-place-inputs');
  const nameWrap=el('label',undefined,'field');
  nameWrap.append(el('span','장소 이름 / 표시할 이름'));
  const nameInput=el('input');nameInput.type='text';nameInput.placeholder='예: 고려대학교 생명과학관 서관';
  nameInput.value=place.name||'';nameInput.disabled=!token;
  nameInput.oninput=()=>{place.name=nameInput.value;changed()};
  nameWrap.append(nameInput);inputs.append(nameWrap);
  const addressWrap=el('label',undefined,'field');
  addressWrap.append(el('span','주소 또는 장소명으로 위치 검색'));
  const addressInput=el('input');addressInput.type='search';
  addressInput.placeholder='예: 서울 성북구 안암로 145, 제주 한라산';
  addressInput.value=place.address||'';
  addressInput.disabled=!token;
  addressInput.oninput=()=>{
   const next=addressInput.value;
   if(next!==String(place.address||'')){
    place.address=next;
    place.lat=null;place.lon=null;
    place.approximate=false;
    status.textContent='주소가 변경되었습니다. 위치 찾기 버튼으로 핀을 다시 설정해 주세요.';
    results.replaceChildren();
    changed();
   }
  };
  addressWrap.append(addressInput);inputs.append(addressWrap);card.append(inputs);
  const actions=el('div',undefined,'activity-place-actions');
  const search=el('button','주소로 위치 찾기','secondary');search.type='button';search.disabled=!token;
  const status=el('span',Number.isFinite(place.lat)&&Number.isFinite(place.lon)?'지도 위치가 설정되어 있습니다.':'위치를 아직 설정하지 않았습니다.','activity-place-status');
  const results=el('div',undefined,'activity-place-results');
  actions.append(search,status);card.append(actions,results);
  const credit=el('a','Search data © OpenStreetMap contributors · Photon','activity-place-credit');
  credit.href='https://photon.komoot.io/';credit.target='_blank';credit.rel='noopener noreferrer';
  card.append(credit);
  const choose=(feature)=>{
   const [lon,lat]=feature.geometry?.coordinates||[];
   if(!Number.isFinite(lat)||!Number.isFinite(lon))return;
   const p=feature.properties||{};
   place.lat=lat;place.lon=lon;
   place.approximate=['city','state','country','county','district','locality','suburb'].includes(String(p.type||'').toLowerCase());
   place.region=[p.city||p.county||p.state,p.country].filter(Boolean).join(' · ');
   if(!place.name)place.name=placeDisplayName(p);
   // Keep the exact original search text for future editing.
   place.address=addressInput.value.trim();
   nameInput.value=place.name;
   status.textContent='위치 설정 완료 · '+placeDisplayAddress(p)+' (저장 시 지도에 반영)';
   results.replaceChildren();
   changed();
  };
  async function findPlace(){
   const query=addressInput.value.trim()||nameInput.value.trim();
   if(query.length<2){status.textContent='주소나 장소명을 두 글자 이상 입력해 주세요.';return;}
   if(locationSearchBusy){status.textContent='다른 위치를 검색 중입니다. 완료 후 다시 시도해 주세요.';return;}
   locationSearchBusy=true;search.disabled=true;status.textContent='위치를 검색하고 있습니다…';results.replaceChildren();
   try{
    let features=locationSearchCache.get(query);
    if(!features){
     const wait=Math.max(0,1100-(Date.now()-lastLocationSearch));
     if(wait)await new Promise(resolve=>setTimeout(resolve,wait));
     lastLocationSearch=Date.now();
     const url='https://photon.komoot.io/api/?q='+encodeURIComponent(query)+'&limit=5&lang=ko';
     const response=await fetch(url,{headers:{Accept:'application/json'},referrerPolicy:'origin'});
     if(!response.ok)throw Error('주소 검색 서비스에 연결하지 못했습니다.');
     const data=await response.json();
     features=Array.isArray(data.features)?data.features.filter(f=>Array.isArray(f.geometry?.coordinates)&&f.geometry.coordinates.length>=2):[];
     locationSearchCache.set(query,features);
    }
    if(!features.length){status.textContent='검색 결과가 없습니다. 시·군·구 또는 정확한 도로명주소를 포함해 다시 검색해 주세요.';return;}
    status.textContent='아래에서 실제 방문한 장소를 선택해 주세요.';
    features.forEach((feature,i)=>{
     const entry=el('button',String(i+1)+'. '+placeDisplayAddress(feature.properties||{}),'activity-place-result');
     entry.type='button';
     entry.addEventListener('click',()=>choose(feature));
     results.append(entry);
    });
   }catch(error){
    status.textContent='위치를 불러오지 못했습니다. 잠시 후 재검색하거나 다른 주소로 시도해 주세요.';
   }finally{locationSearchBusy=false;search.disabled=!token;}
  }
  search.onclick=findPlace;
  addressInput.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();findPlace();}});
  section.append(card);
 });
 if(!places.length)section.append(el('p','표시할 장소가 없습니다. 필요할 때 장소를 추가해 주세요.','empty'));
 parent.append(section);
}
function fields(object,parent){const grid=el('div',undefined,'fields');const isActivity=selected.id==='activities'&&Object.prototype.hasOwnProperty.call(object,'photo')&&Array.isArray(object.photos);if(isActivity)activityMediaEditor(object,grid);for(const key of Object.keys(object)){if(isActivity&&['photo','photos','sourceUrl','eventId','photoSourceUrl'].includes(key))continue;const value=object[key];if(Array.isArray(value)){if(selected.id==='activities'&&key==='photos'){activityPhotosField(value,grid);continue;}if(selected.id==='activities'&&key==='places'){activityPlacesField(value,grid);continue;}const nested=el('div',undefined,'nested');collection(value,key,nested);grid.append(nested)}else if(value&&typeof value==='object'){const nested=el('section',undefined,'nested');nested.append(el('h3',labels[key]||key));fields(value,nested);grid.append(nested)}else field(object,key,grid)}parent.append(grid)}


function renderHomeEditor(editor){
 const home=current.data;
 const copy=el('section',undefined,'group home-admin-copy');
 const copyTitle=el('div',undefined,'group-head');copyTitle.append(el('h2','메인 문구 및 소개'));copy.append(copyTitle);
 const copyFields=el('div',undefined,'fields');
 for(const key of Object.keys(home))if(key!=='popup')field(home,key,copyFields);
 copy.append(copyFields);editor.append(copy);
 if(!home.popup||typeof home.popup!=='object'){
  home.popup={enabled:false,titleKo:'',titleEn:'',bodyKo:'',bodyEn:'',photo:'',buttonKo:'자세히 보기',buttonEn:'Learn more',buttonUrl:''};
 }
 const popup=home.popup;
 const section=el('section',undefined,'group home-admin-popup');
 const head=el('div',undefined,'group-head');head.append(el('h2','사이트 팝업 관리'));
 section.append(head);
 section.append(el('p','사이트 방문 시 표시할 안내 팝업입니다. 팝업 노출을 켜고 내용을 입력한 뒤 상단의 변경 내용 저장을 눌러주세요.','notice'));
 const enableLabel=el('label',undefined,'admin-popup-toggle');
 const enabled=el('input');enabled.type='checkbox';enabled.checked=!!popup.enabled;enabled.disabled=!token;
 enabled.onchange=()=>{popup.enabled=enabled.checked;changed()};
 enableLabel.append(enabled,el('span','팝업 노출하기'));
 section.append(enableLabel);
 const grid=el('div',undefined,'fields');
 function addInput(key,title,multiline=false){
  const wrapper=el('label',undefined,'field'+(multiline?' wide':''));
  wrapper.append(el('span',title));
  const input=el(multiline?'textarea':'input');
  if(multiline)input.rows=5;
  else input.type='text';
  input.value=popup[key]||'';
  input.disabled=!token;
  input.oninput=()=>{popup[key]=input.value;changed()};
  wrapper.append(input);grid.append(wrapper);
 }
 addInput('titleKo','팝업 제목 · 한국어');
 addInput('titleEn','팝업 제목 · English');
 addInput('bodyKo','팝업 내용 · 한국어',true);
 addInput('bodyEn','팝업 내용 · English',true);
 const imageArea=el('div',undefined,'admin-popup-image');
 photoField(popup,'photo',imageArea);
 const clear=el('button','이미지 제거','secondary');clear.type='button';clear.disabled=!token;
 clear.onclick=()=>{popup.photo='';changed();render()};
 imageArea.append(clear);
 grid.append(imageArea);
 addInput('buttonUrl','버튼 연결 주소 (선택)');
 addInput('buttonKo','버튼 글자 · 한국어');
 addInput('buttonEn','버튼 글자 · English');
 section.append(grid);
 section.append(el('p','연결 주소를 입력하지 않으면 버튼은 표시되지 않습니다. 팝업을 닫거나 ‘오늘 하루 보지 않기’를 선택할 수 있습니다.','notice'));
 editor.append(section);
 $('count').textContent='';controls();
}

function renderProfessorEditor(editor){
 const p=current.data.professor;
 if(!p){editor.append(el('p','교수 정보가 없습니다.','empty'));return}
 const photoSection=el('section',undefined,'group professor-admin-group');
 const head=el('div',undefined,'group-head');head.append(el('h2','프로필 사진'));photoSection.append(head);
 const photoFields=el('div',undefined,'fields');field(p,'photo',photoFields);
 photoFields.append(el('p','사진 파일 첨부 후 상단의 변경 내용 저장을 눌러야 공개 프로필에 적용됩니다.','notice'));
 photoSection.append(photoFields);editor.append(photoSection);
 const groups=[
  ['기본 정보',['nameEn','nameKo','degree','title','titleKo','affiliationKo','affiliation']],
  ['연락처',['email','officePhone','labPhone']],
  ['프로필 카드 소개',['descriptionKo','descriptionEn']],
  ['전체 소개글',['biographyKo','biographyEn']]
 ];
 for(const [title,keys] of groups){const section=el('section',undefined,'group professor-admin-group');const head=el('div',undefined,'group-head');head.append(el('h2',title));section.append(head);const grid=el('div',undefined,'fields');for(const key of keys)field(p,key,grid);section.append(grid);editor.append(section);}
 const link=el('a','공개 Professor 페이지 보기 ↗','text-link');link.href='../#/people/professor';link.target='_blank';link.rel='noopener';editor.append(link);
}

function renderContent(){const editor=$('editor');editor.replaceChildren();editor.classList.toggle('research-cms',selected.id==='research');if(selected.id==='home'){renderHomeEditor(editor);return}if(selected.id==='professor'){renderProfessorEditor(editor);$('count').textContent='';controls();return}if(selected.id==='career'){collection(current.data.career,'career',editor);$('count').textContent=current.data.career.length+'개 항목';controls();return}if(selected.id==='books'){if(!Array.isArray(current.data.books))current.data.books=[];collection(current.data.books,'books',editor);const link=el('a','공개 Books 페이지 보기 ↗','text-link');link.href='../#/people/professor/books';link.target='_blank';link.rel='noopener';editor.append(link);$('count').textContent=current.data.books.length+'권';controls();return}if(selected.id==='activities'){
 if(!Array.isArray(current.data.activities))current.data.activities=[];
 editor.append(el('p','원본 Field trip / Gallery에서 확인된 활동을 관리합니다. 요약을 비우면 공개 상세 페이지에도 표시되지 않습니다. 대표 사진은 목록과 상세에, 추가 사진은 상세 갤러리에 표시됩니다. 지도 위치는 장소명·주소를 입력하고 ‘주소로 위치 찾기’에서 실제 지점을 선택하면 자동으로 연결됩니다.','notice'));
 collection(current.data.activities,'activities',editor);
 const link=el('a','공개 Activities 페이지 보기 ↗','text-link');link.href='../#/life/activities';link.target='_blank';link.rel='noopener';editor.append(link);
 $('count').textContent=current.data.activities.length+'건';controls();return;
 }if(selected.id==='events'){
 if(!Array.isArray(current.data.events))current.data.events=[];
 editor.append(el('p','기존 아카이브의 확인된 행사를 관리합니다. 행사 제목·날짜·발표자·장소는 사실 확인 후 입력하고, 원문 상세 링크가 확인된 경우에는 sourceUrl을 해당 주소로 수정하세요. 행사 설명(summary)을 입력하면 상세 페이지에 표시되고, 비워 두면 설명 영역 자체가 표시되지 않습니다. 기존 행사 아카이브 링크는 공개 상세 페이지에 표시하지 않습니다. 대표 사진은 해당 행사에서 확보한 이미지만 등록하며, 공개 상세 페이지에만 표시합니다. 새 행사 등록 후 저장하면 공개 Events 목록과 상세 화면에 자동으로 반영됩니다.','notice'));
 collection(current.data.events,'events',editor);
 const link=el('a','공개 Events 페이지 보기 ↗','text-link');link.href='../#/life/events';link.target='_blank';link.rel='noopener';editor.append(link);
 $('count').textContent=current.data.events.length+'건';controls();return;
 }if(selected.id==='news'){
 if(!Array.isArray(current.data.news))current.data.news=[];
 const info=el('p','연구실 공식 성과·출판·언론 소식을 관리합니다. 교수 개인 칼럼이나 모집 안내는 각각 Books & Writings / Join Us에서 관리합니다. Read story는 ‘원문 출처 주소 (공개용)’만 사용하며 기존 연구실 사이트 주소로 대체하지 않습니다. 원문 출처가 비어 있으면 공개 페이지에는 버튼이 표시되지 않습니다. 발행일은 YYYY-MM-DD 형식으로 입력하세요. 대표 사진은 보관되더라도 News 목록에 표시되지 않습니다.','notice');editor.append(info);
 collection(current.data.news,'news',editor);
 const link=el('a','공개 News 페이지 보기 ↗','text-link');link.href='../#/life/news';link.target='_blank';link.rel='noopener';editor.append(link);
 $('count').textContent=current.data.news.length+'건';controls();return;
 }if(selected.id==='researchers'){
 if(!Array.isArray(current.data.researchers))current.data.researchers=[];
 const tip=el('p','카드 왼쪽의 ⠿ 핸들을 드래그하거나 위로·아래로 버튼을 눌러 표시 순서를 변경할 수 있습니다. 순서를 처음 지정하면 입학 연도·학기 자동 정렬보다 관리자 순서가 우선 적용됩니다. 연구원은 공개 홈페이지에서 Ph.D. / M.S. / Research Interns 등의 그룹별로 표시됩니다.','notice');editor.append(tip);
 collection(current.data.researchers,'researchers',editor);
 const link=el('a','공개 Researchers 페이지 보기 ↗','text-link');link.href='../#/people/researchers';link.target='_blank';link.rel='noopener';editor.append(link);
 $('count').textContent=current.data.researchers.length+'명';controls();return;
}if(selected.id==='alumni'||selected.id==='theses'){
 const key=selected.id;
 if(!Array.isArray(current.data[key]))current.data[key]=[];
 const info=el('p',key==='alumni'?'카드 왼쪽의 ⠿ 핸들을 드래그하거나 위로·아래로 버튼을 눌러 순서를 지정할 수 있습니다. 수동 순서를 지정하면 최신 졸업연도순 자동 정렬보다 우선 적용됩니다. 연구원 메뉴에서 「졸업생으로 이동」한 뒤 학위·졸업연도·소속을 입력할 수 있습니다.':'고려대학교 dCollection 개별 상세 주소와 확인된 DOI만 등록하세요. 기존 홈페이지 주소를 학위논문 원문 링크로 사용하지 않습니다.','notice');
 editor.append(info);
 collection(current.data[key],key,editor);
 const link=el('a',key==='alumni'?'공개 Alumni Directory 보기 ↗':'공개 Thesis Archive 보기 ↗','text-link');
 link.href=key==='alumni'?'../#/people/alumni':'../#/people/alumni/theses';link.target='_blank';link.rel='noopener';editor.append(link);
 $('count').textContent=current.data[key].length+(key==='alumni'?'명':'편');controls();return;
}
if(selected.id==='columns'||selected.id==='essays'){const key=selected.id;if(!Array.isArray(current.data[key]))current.data[key]=[];collection(current.data[key],key,editor);const tip=el('p',key==='columns'?'신문사 원문 링크와 실제 발행일을 입력하세요.':'에세이·연재 기고는 저자 확인 후 등록하세요. 원문이 공개된 경우 해당 매체의 직접 링크를 입력하세요.','notice');editor.append(tip);const link=el('a','공개 Books & Writings 보기 ↗','text-link');link.href='../#/people/professor/books';link.target='_blank';link.rel='noopener';editor.append(link);$('count').textContent=current.data[key].length+'개 항목';controls();return}if(selected.id==='people'){const {professor,career,...other}=current.data;fields(other,editor);$('count').textContent='';controls();return}if(selected.id==='research'&&window.ELSDRResearchEditor){window.ELSDRResearchEditor.render({data:current.data,editor,editable:!!token,changed,message,save:()=>$('save').click()});$('count').textContent=current.data.length+'개 항목';controls();return}if(Array.isArray(current.data)){collection(current.data,selected.id,editor);$('count').textContent=current.data.length+'개 항목'}else{fields(current.data,editor);$('count').textContent=''}controls()}
function render(){
 const active=document.activeElement;
 const focusKey=active?.closest?.('details.record')?.dataset.viewKey;
 const focusSelector=active?.matches?.('summary')?'summary':null;
 if(current)rememberEditorView();
 renderContent();
 if(current)restoreEditorView(selected.id);
 if(focusKey&&focusSelector){
  const card=[...$('editor').querySelectorAll('details.record')].find(x=>x.dataset.viewKey===focusKey);
  card?.querySelector(focusSelector)?.focus({preventScroll:true});
 }
}
function validate(value,path=''){if(Array.isArray(value)){const ids=value.filter(x=>x&&typeof x==='object'&&'id'in x).map(x=>x.id);if(ids.some(x=>!x)||new Set(ids).size!==ids.length)throw Error('고유 ID가 비어 있거나 중복되었습니다: '+path);value.forEach((v,i)=>validate(v,path+'/'+i))}else if(value&&typeof value==='object'){for(const [key,v]of Object.entries(value)){if(typeof v==='string'&&/^(url|sourceUrl|externalUrl|downloadUrl|fullTextUrl|libraryUrl|photo|cover)$/i.test(key)&&v){const resolved=new URL(v,location.origin+'/');if(!['http:','https:'].includes(resolved.protocol))throw Error('링크에는 http 또는 https 주소를 입력하세요: '+(labels[key]||key));if((key==='photo'||key==='cover')&&/\.svg(?:\?|$)/i.test(resolved.pathname))throw Error('사진에는 PNG, JPG, WebP를 사용하세요.')}if(typeof v==='number'&&!Number.isFinite(v))throw Error('숫자 입력을 확인하세요.');validate(v,path+'/'+key)}}}
$('connect-form').onsubmit=event=>{event.preventDefault();$('github-login').click()};
$('disconnect').onclick=()=>{if(busy)return;if(dirty&&!confirm('저장하지 않은 변경이 있습니다. 연결을 해제할까요?'))return;forgetSession();token='';dirty=false;cache.clear();$('connection').textContent='읽기 모드';$('disconnect').hidden=true;$('connect-panel').open=true;load(selected,true)};
$('reload').onclick=()=>load(selected,true);
$('save').onclick=async()=>{if(!token||busy||!current||!dirty)return;try{if(selected.id==='career'){sortCareer(current.data.career);current.data.career.forEach(item=>delete item.periodKo)}validate(current.data);if(selected.id==='research'&&window.ELSDRResearchEditor)window.ELSDRResearchEditor.validate(current.data)}catch(e){message(e.message,true);return}if(!confirm(selected.id==='research'?'연구성과 변경을 GitHub에 저장할까요? 공개 상태의 자료만 홈페이지에 표시됩니다.':'변경 내용을 저장하고 공개 홈페이지에 반영할까요?'))return;busy=true;controls();message('GitHub에 저장하는 중입니다. 페이지를 닫지 마세요.');try{const latest=await request('/contents/'+selected.file+'?ref=main');if(latest.sha!==current.sha)throw Error('다른 관리자가 이 자료를 수정했습니다. 입력 내용을 복사해 보관한 뒤 다시 불러오세요. 기존 자료는 덮어쓰지 않았습니다.');const saved=await request('/contents/'+selected.file,{method:'PUT',body:JSON.stringify({message:'Update '+selected.label+' from ELSDR admin',content:encode(serialize()),sha:current.sha,branch:'main'})});current.sha=saved.content.sha;dirty=false;cache.set(selected.file,structuredClone(current));if(selected.id==='career')render();rememberEditorView();message('저장했습니다. 홈페이지 반영에는 몇 분이 걸릴 수 있습니다.');const link=el('a','저장된 변경 기록 보기 ↗','saved-link');link.href=saved.commit.html_url;link.target='_blank';link.rel='noopener';$('status').append(link)}catch(e){message(e.message,true)}finally{busy=false;controls()}};
async function uploadImage(file,object,key,input,onUploaded){if(!file||busy)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>4*1024*1024){message('4MB 이하의 PNG, JPG, WebP 사진을 선택하세요.',true);return}if(!confirm('이 사진을 공개 홈페이지 저장소에 업로드할까요?'))return;busy=true;controls();const originalToken=token;try{const bytes=new Uint8Array(await file.arrayBuffer());let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));const extension={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[file.type];const path=(key==='cover'?'assets/people/books/':selected.id==='professor'?'assets/people/professor-':'assets/uploads/')+crypto.randomUUID()+'.'+extension;await request('/contents/'+path,{method:'PUT',body:JSON.stringify({message:'Upload website photo',content:btoa(raw),branch:'main'})});if(token!==originalToken)return;object[key]=path;photoPreviews.set(path,'data:'+file.type+';base64,'+btoa(raw));input.value='';changed();if(onUploaded)onUploaded();message('사진을 업로드했습니다. 항목에도 적용하려면 변경 내용 저장을 누르세요.')}catch(e){message(e.message,true)}finally{busy=false;controls()}}
/* Admin navigation follows the public site map. View-only entries open the live page. */
const siteMap=[
 {title:'Home',items:[{id:'home',name:'첫 화면 / Home',path:'home'}]},
 {title:'Research',items:[{id:'research',name:'Projects · Publications',path:'research'}]},
 {title:'People',items:[
  {id:'professor',name:'Professor / Profile',path:'people/professor'},
  {id:'career',name:'Career & Activities',path:'people/professor/career'},
  {id:'books',name:'Books',path:'people/professor/books'},
  {id:'columns',name:'Newspaper Columns',path:'people/professor/books'},
  {id:'essays',name:'Essays & Other Writings',path:'people/professor/books'},
  {id:'researchers',name:'Researchers',path:'people/researchers'},
  {id:'alumni',name:'Alumni Directory',path:'people/alumni'},
  {id:'theses',name:'Thesis Archive',path:'people/alumni/theses'}]},
 {title:'Study',items:[
  {id:'study',name:'Research Resources',path:'study/resources'}]},
 {title:'Life at ELSDR',items:[
  {id:'news',name:'News',path:'life/news'},
  {id:'events',name:'Events',path:'life/events'},
  {id:'activities',name:'Activities',path:'life/activities'}]},
 {title:'Contact',items:[{id:'contact',name:'Location · Join Us',path:'contact/location'}]}
];
const sitemapTarget=Object.fromEntries(siteMap.flatMap(group=>group.items.filter(item=>item.id).map(item=>[item.id,{group:group.title,...item}])));
const navigation=$('navigation');
function makeSitemapNavigation(){
 navigation.replaceChildren();
 siteMap.forEach((group,index)=>{
  const details=el('details',undefined,'admin-sitemap-group');
  details.dataset.section=group.title;
  details.open=index===0;
  const title=el('summary',undefined,'admin-sitemap-title');
  title.append(el('span',group.title));
  title.append(el('span',String(group.items.length).padStart(2,'0'),'admin-sitemap-total'));
  details.append(title);
  const items=el('div',undefined,'admin-sitemap-items');
  group.items.forEach(item=>{
   const url='../#/'+item.path;
   if(item.id){
    const config=configs.find(entry=>entry.id===item.id);
    if(!config)return;
    const button=el('button',item.name,'admin-sitemap-button');
    button.type='button';button.dataset.id=item.id;
    button.title='콘텐츠 관리 화면 열기';
    button.onclick=()=>{details.open=true;load(config);};
    items.append(button);
   }else{
    const a=el('a',item.name+' ↗','admin-sitemap-readonly');
    a.href=url;a.target='_blank';a.rel='noopener noreferrer';
    a.title='공개 페이지 보기 · 현재 관리자 입력 기능이 없는 고정 페이지입니다.';
    items.append(a);
   }
  });
  details.append(items);navigation.append(details);
 });
 
}
makeSitemapNavigation();
window.addEventListener('beforeunload',event=>{if(dirty||busy){event.preventDefault();event.returnValue=''}});
$('github-login').disabled=false;
$('github-login').onclick=async()=>{const password=$('token').value;$('token').value='';if(!password)return;try{const response=await fetch('https://elsdr-auth.elsdr501a.workers.dev/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});const result=await response.json();if(!response.ok||!result.session)throw Error(result.error||'로그인 실패');token='session:'+result.session;keepSession(token);connectedUI();if(current)render();message('관리자로 연결되었습니다.');}catch(e){message(e.message,true)}};
$('github-login-status').textContent='연구실 공용 관리자 암호를 입력하세요.';
$('connect-panel').open=true;
(async()=>{
 const hadSession=restoreSession();
 if(hadSession){
  try{
   // Confirm the session with the existing protected repository gateway.
   await request('/contents/home-records.js?ref=main');
   connectedUI();
   $('github-login-status').textContent='이 브라우저 탭에 관리자 세션이 유지되고 있습니다.';
  }catch{
   forgetSession();token='';
   $('connection').textContent='읽기 모드';$('disconnect').hidden=true;$('connect-panel').open=true;
  }
 }
 await load(configs.find(config=>config.id===adminView.menu)||configs[0]);
})();
})();
