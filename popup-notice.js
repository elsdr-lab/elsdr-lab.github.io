/* ELSDR announcement popup — content managed from Admin > Home. */
(()=>{
 'use strict';
 const source=window.ELSDR_HOME_DATA?.popup;
 if(!source||source.enabled!==true)return;
 const titleKo=String(source.titleKo||'').trim();
 const titleEn=String(source.titleEn||'').trim();
 const bodyKo=String(source.bodyKo||'').trim();
 const bodyEn=String(source.bodyEn||'').trim();
 const photo=String(source.photo||'').trim();
 if(!titleKo&&!titleEn&&!bodyKo&&!bodyEn&&!photo)return;
 const storageKey='elsdr.popup.snooze.v1';
 const sessionKey='elsdr.popup.closed.v1';
 try{
  if(sessionStorage.getItem(sessionKey)==='yes')return;
  const snooze=Number(localStorage.getItem(storageKey)||0);
  if(Number.isFinite(snooze)&&snooze>Date.now())return;
 }catch{}
 function safeUrl(raw){
  if(!raw)return '';
  try{
   const url=new URL(raw,location.href);
   if(!['http:','https:'].includes(url.protocol))return '';
   if(url.hostname==='edesign.korea.ac.kr')return '';
   return url.href;
  }catch{return ''}
 }
 function make(tag,className,text){
  const node=document.createElement(tag);
  if(className)node.className=className;
  if(text!==undefined)node.textContent=text;
  return node;
 }
 const screen=make('div','elsdr-popup-backdrop');
 const dialog=make('section','elsdr-popup');
 dialog.setAttribute('role','dialog');
 dialog.setAttribute('aria-modal','true');
 dialog.setAttribute('aria-label',titleKo||titleEn||'ELSDR 공지사항');
 dialog.tabIndex=-1;
 const header=make('div','elsdr-popup-header');
 header.append(make('span','elsdr-popup-eyebrow','ELSDR / NOTICE'));
 const close=make('button','elsdr-popup-close','×');
 close.type='button';close.setAttribute('aria-label','팝업 닫기');
 header.append(close);
 dialog.append(header);
 const imageUrl=safeUrl(photo);
 if(imageUrl){
  const image=make('img','elsdr-popup-image');
  image.src=imageUrl;
  image.alt=titleKo||titleEn||'공지 이미지';
  image.loading='eager';
  dialog.append(image);
 }
 const contents=make('div','elsdr-popup-content');
 const title=make('h2','elsdr-popup-title');
 for(const [name,value] of [['lang-ko',titleKo||titleEn],['lang-en',titleEn||titleKo]]){
  if(value)title.append(make('span',name,value));
 }
 if(title.childNodes.length)contents.append(title);
 const body=make('p','elsdr-popup-body');
 for(const [name,value] of [['lang-ko',bodyKo||bodyEn],['lang-en',bodyEn||bodyKo]]){
  if(value)body.append(make('span',name,value));
 }
 if(body.childNodes.length)contents.append(body);
 const buttonUrl=safeUrl(String(source.buttonUrl||'').trim());
 if(buttonUrl){
  const link=make('a','elsdr-popup-link');
  link.href=buttonUrl;
  if(new URL(buttonUrl).origin!==location.origin){link.target='_blank';link.rel='noopener noreferrer'}
  const ko=String(source.buttonKo||'').trim()||'자세히 보기';
  const en=String(source.buttonEn||'').trim()||'Learn more';
  link.append(make('span','lang-ko',ko),make('span','lang-en',en));
  contents.append(link);
 }
 dialog.append(contents);
 const footer=make('div','elsdr-popup-footer');
 const hideToday=make('button','elsdr-popup-today');
 hideToday.type='button';
 hideToday.append(make('span','lang-ko','오늘 하루 보지 않기'),make('span','lang-en','Do not show today'));
 footer.append(hideToday);
 dialog.append(footer);
 screen.append(dialog);
 const previousFocus=document.activeElement;
 const previousOverflow=document.body.style.overflow;
 function dismiss(snooze=false){
  if(snooze){
   try{localStorage.setItem(storageKey,String(Date.now()+24*60*60*1000))}catch{}
  }
  try{sessionStorage.setItem(sessionKey,'yes')}catch{}
  screen.remove();
  document.body.style.overflow=previousOverflow;
  document.removeEventListener('keydown',onKey);
  if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
 }
 function onKey(event){
  if(event.key==='Escape'){event.preventDefault();dismiss();return}
  if(event.key==='Tab'){
   const focusable=[...dialog.querySelectorAll('a[href],button:not([disabled])')];
   if(!focusable.length){event.preventDefault();dialog.focus();return}
   const first=focusable[0],last=focusable[focusable.length-1];
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  }
 }
 close.addEventListener('click',()=>dismiss());
 hideToday.addEventListener('click',()=>dismiss(true));
 screen.addEventListener('click',event=>{if(event.target===screen)dismiss()});
 document.addEventListener('keydown',onKey);
 document.body.append(screen);
 document.body.style.overflow='hidden';
 close.focus({preventScroll:true});
})();
