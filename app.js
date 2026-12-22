"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const rgb=window.PRODUCT_DATA, film=$("movie"), monitor=$("monitor");
const entryFields=["action","result","explain","captureLimits","cue"];
const formParts=["start-time","end-time",...entryFields];
const dec=x=>String(x/1000000);
const digits=i=>String(i).padStart(2,"0");
const hh=sec=>digits(Math.floor(sec/60))+":"+digits(Math.floor(sec%60));
const us=value=>/^[0-9]+(?:[.][0-9]{1,6})?$/.test(value)?Math.round(Number(value)*1e6):NaN;
const emptyRow=(a,b)=>({"start-time":dec(a),"end-time":dec(b),action:"",result:"",explain:"",captureLimits:"",cue:""});
const initialRows=rgb.stages.map(x=>({
 "start-time":dec(x.at),"end-time":dec(x.end),
 action:x.action,result:x.result,explain:x.explain,cue:x.cue,captureLimits:rgb.warning
}));
const sample={name:rgb.source,rows:initialRows,duration:rgb.duration_us,active:0,
 url:film.canPlayType("video/webm")?"media/light.webm":"media/light.mp4",status:"illustration"};
let project=sample,localClip=null,cutStop=null;
let chapter=Number(loc.searchParams.get("shot")||3)-1;
if(!Number.isInteger(chapter)||!rgb.stages[chapter])chapter=2;
function setSlate(i){
 chapter=i;
 [...$("chapters").children].forEach((b,j)=>toggle(b,i===j));
 const s=rgb.stages[i];msg("ask",pair(s.cue));msg("happens",pair(s.result));
}
function goToChapter(i){
 film.pause();film.currentTime=rgb.stages[i].at/1e6+2;
 loc.searchParams.set("shot",String(i+1));sync();setSlate(i);
}
film.controls=false;
$("start-film").hidden=false;
$("start-film").onclick=()=>{
  $("start-film").hidden=true;film.controls=true;film.focus({preventScroll:true});
  film.play().catch(()=>{$("start-film").hidden=false;film.controls=false});
};
film.onplay=()=>{monitor.pause();setSlate(Math.min(3,Math.floor(film.currentTime/4)))};
film.ontimeupdate=()=>{
 if(film.played.length||film.currentTime>0)setSlate(Math.min(3,Math.floor(film.currentTime/4)));
};
film.onseeked=()=>setSlate(Math.min(3,Math.floor(film.currentTime/4)));
function renderMovie(){
 $("chapters").replaceChildren();
 rgb.stages.forEach((s,i)=>{
    const b=add($("chapters"),"button",pair(s.short));
    const tc=document.createElement("span");tc.textContent=hh(s.at/1e6);b.prepend(tc);
    b.onclick=()=>goToChapter(i);
 });
 setSlate(chapter);
}
const rowNow=()=>project.rows[project.active];
const field=(row,id)=>Array.isArray(row[id])?pair(row[id]):row[id];
function validateEdit(){
 let cursor=0;
 const cuts=[],notes=[];
 for(const [i,row] of project.rows.entries()){
   const a=us(row["start-time"]),b=us(row["end-time"]);
   const prefix="S"+digits(i+1)+" · ";
   if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<0||b<=a||b>project.duration)
      return {problem:prefix+t("入点要早于出点，且时间不能超过源片总长。最多输入六位小数。","Use a positive interval within the video, with at most six decimal places.")};
   const values=entryFields.map(k=>field(row,k).trim());
   if(values.some(v=>!v))return {problem:prefix+t("请填好操作、现象、解释、限制和提问。","Complete the action, observation, explanation, limits and question.")};
   const [act,result,explain,limits,cue]=values;
   notes.push([project.name,a,b,act,result,explain,limits]);
   cuts.push(["S"+digits(i+1),project.name,a,b,cursor,cursor+b-a,"",cue,project.status]);
   cursor+=b-a;
 }
 return {cuts,notes,cursor};
}
function auditEdit(){
 const r=validateEdit(),i=project.active,rows=project.rows;
 msg("total-edit",t(rows.length+" 个镜头",rows.length===1?"1 shot":rows.length+" shots")+
   (r.problem?"":"  /  "+dec(r.cursor)+" s"));
 msg("check",r.problem||t("原速连续剪接。请回放核对画面和提问。","Continuous 1× edit. Review the video against the notes."));
 $("check").dataset.issue=String(Boolean(r.problem));
 for(const k of ["export-index","export-shots"])$(k).disabled=Boolean(r.problem);
 const row=rowNow(),a=us(row["start-time"]),b=us(row["end-time"]);
 const correct=a>=0&&b>a&&b<=project.duration;
 $("preview-cut").disabled=!correct;
 msg("cut-info",correct?t("选段长度 ","Selected duration ")+dec(b-a)+" s  ·  "+(b-a)+" µs":t("请调整入点和出点。","Check the in and out points."));
 $("move-up").disabled=i===0;$("move-down").disabled=i===rows.length-1;
 $("remove").disabled=rows.length===1;
 $("restore").hidden=!project.undo;
 $("append").disabled=rows.length>=100;
 const el=$("segments").children[i];
 if(el)el.lastChild.textContent=correct?dec(b-a)+" s":"—";
}
function updateSlate(){
 $("segments").replaceChildren();
 for(const [i,row] of project.rows.entries()){
   const b=add($("segments"),"button","S"+digits(i+1));
   const a=us(row["start-time"]),end=us(row["end-time"]);
   add(b,"span",a>=0&&end>a&&end<=project.duration?dec(end-a)+" s":"—");
   b.onclick=()=>focusCut(i);toggle(b,i===project.active);
 }
 msg("shot-id","S"+digits(project.active+1));
 msg("shot-status",project===sample?t("教学示意","Simulation"):t("待人工检查","Review required"));
}
function focusCut(i,seek=true){
 project.active=i;
 const row=rowNow();
 for(const k of formParts)$(k).value=field(row,k);
 updateSlate();auditEdit();
 if(seek){
    monitor.pause();cutStop=null;
    const a=us(row["start-time"]);
    if(Number.isSafeInteger(a)&&a<project.duration)monitor.currentTime=a/1e6;
 }
}
for(const key of formParts)$(key).oninput=()=>{
  rowNow()[key]=$(key).value;project.modified=true;
  if(!entryFields.includes(key)){monitor.pause();cutStop=null}
  auditEdit();
};
function displaySource(){
 const demo=project===sample;
 msg("source-name",demo?t("教学示意 · 三色光","Simulation · RGB light"):t("本地素材 · ","Local file · ")+project.name);
 msg("source-time",dec(project.duration)+" s   /   "+project.duration+" µs");
 msg("check-command","python -B tools/cutlist.py check index.csv shots.csv --duration-us "+project.duration);
 $("local-choice").hidden=!localClip;
 toggle($("demo-choice"),demo);toggle($("local-choice"),!demo);
 $("example-note").hidden=!demo;$("alias").hidden=demo;
 msg("alias",t("本机选取的视频仅用别名 ","This local video is listed as ")+project.name+t("。请在本机保留对应关系。记得为实验条件和相机表现留下注释。",". Keep this mapping locally and note camera and experimental conditions."));
 for(const k of ["start-time","end-time"])$(k).max=dec(project.duration);
}
function selectSource(state){
 if(!state)return;
 film.pause();monitor.pause();cutStop=null;
 project=state;monitor.src=state.url;
 monitor.onloadedmetadata=()=>{
    const a=us(rowNow()["start-time"]);
    if(Number.isSafeInteger(a)&&a<state.duration)monitor.currentTime=a/1e6;
 };
 displaySource();focusCut(project.active,false);
}

function move(delta){
 const a=project.active,b=a+delta,r=project.rows;
 if(b<0||b>=r.length)return;
 [r[a],r[b]]=[r[b],r[a]];project.modified=true;focusCut(b);
}
$("move-up").onclick=()=>move(-1);
$("move-down").onclick=()=>move(1);
$("append").onclick=()=>{
 if(project.rows.length>=100)return;
 const end=us(rowNow()["end-time"]),duration=project.duration;
 const start=Number.isSafeInteger(end)&&end<duration?end:0;
 project.rows.push(emptyRow(start,Math.min(duration,start+4000000)));
 project.modified=true;focusCut(project.rows.length-1);$("action").focus();
};
$("remove").onclick=()=>{
 if(project.rows.length<=1)return;
 const i=project.active;
 project.undo=[i,project.rows.splice(i,1)[0]];project.modified=true;
 focusCut(Math.min(i,project.rows.length-1));
};
$("restore").onclick=()=>{
 if(!project.undo||project.rows.length>=100)return;
 const [i,row]=project.undo;
 project.rows.splice(i,0,row);delete project.undo;focusCut(i);
};
monitor.onplay=()=>film.pause();
monitor.ontimeupdate=()=>{
 if(cutStop!==null&&monitor.currentTime>=cutStop){
   monitor.pause();const b=cutStop;cutStop=null;monitor.currentTime=b;
 }
};
monitor.onended=()=>{cutStop=null};
$("preview-cut").onclick=()=>{
 const row=rowNow();monitor.currentTime=us(row["start-time"])/1e6;
 cutStop=us(row["end-time"])/1e6;
 monitor.play().catch(()=>{cutStop=null;msg("cut-info",t("请使用播放器的播放按钮。","Press Play on the video."))});
};
for(const [id,target] of [["mark-in","start-time"],["mark-out","end-time"]]){
 $(id).onclick=()=>{
  monitor.pause();cutStop=null;
  $(target).value=dec(Math.min(project.duration,Math.round(monitor.currentTime*1e6)));
  $(target).dispatchEvent(new Event("input"));
 };
}
$("to-studio").onclick=()=>{selectSource(sample);focusCut(Math.min(chapter,sample.rows.length-1))};
$("demo-choice").onclick=()=>selectSource(sample);
$("local-choice").onclick=()=>selectSource(localClip);
function fileChoice(){
 $("footage").value="";$("footage").click();
}
$("my-film").onclick=$("choose").onclick=fileChoice;
let fileNumber=0;
$("footage").onchange=()=>{
 const file=$("footage").files[0];
 if(!file)return;
 if(localClip?.modified&&!confirm(t("换片将清除上一段本地视频的选片记录。请确认已下载两张表。继续吗？","Replacing the video clears its local notes. Continue only if you have the CSVs.")))return;
 const order=++fileNumber;
 const handle=URL.createObjectURL(file),peek=document.createElement("video");
 peek.preload="metadata";$("file-error").hidden=true;
 let ended=false;
 const timer=setTimeout(()=>finish(false),14000);
 function finish(ok){
   if(ended)return;
   ended=true;clearTimeout(timer);
   const duration=Math.round(peek.duration*1e6);
   peek.removeAttribute("src");peek.load();
   if(order!==fileNumber){URL.revokeObjectURL(handle);return}
   if(!ok||!Number.isSafeInteger(duration)||duration<1||duration>=1e15){
     URL.revokeObjectURL(handle);
     $("file-error").hidden=false;msg("file-error",t("无法读取视频时长。请选用浏览器支持的 MP4 或 WebM，已填写内容仍保留。","The browser could not read this video. Try a supported MP4 or WebM. Previous cuts are intact."));
   }else{
     const previous=localClip;
     const match=/[.](mp4|m4v|mov|webm|ogv|mkv)$/i.exec(file.name);
     localClip={name:"clip-01"+(match?"."+match[1].toLowerCase():""),duration,url:handle,rows:[emptyRow(0,duration)],active:0,status:"needs-review"};
     selectSource(localClip);
     if(previous)URL.revokeObjectURL(previous.url);
   }
   $("studio").scrollIntoView();
 }
 peek.onloadedmetadata=()=>finish(peek.videoWidth>0);
 peek.onerror=()=>finish(false);
 peek.src=handle;
};
$("copy-check").onclick=()=>take($("check-command").textContent);
function csvField(input){
 let text=String(input);
 if(typeof input==="string"&&/^[=+@-]/.test(text.trimStart()))text="'"+text;
 return /[",\n\r]/.test(text)?'"'+text.replaceAll('"','""')+'"':text;
}
function exportCSV(kind){
 const checked=validateEdit();
 if(checked.problem){auditEdit();return}
 const data=kind==="index"?checked.notes:checked.cuts;
 const header=kind==="index"?"source,in_us,out_us,observed_action,observed_result,interpretation,limits":
 "shot_id,source,in_us,out_us,start_us,end_us,narration_id,on_screen_text,status";
 const text="\uFEFF"+header+"\r\n"+data.map(row=>row.map(csvField).join(",")).join("\r\n")+"\r\n";
 const url=URL.createObjectURL(new Blob([text],{type:"text/csv;charset=utf-8"}));
 const a=add(document.body,"a","");a.download=kind+".csv";a.href=url;a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),10000);
}
$("export-index").onclick=()=>exportCSV("index");
$("export-shots").onclick=()=>exportCSV("shots");
let started=false;
function product(){
 renderMovie();
 $("read-guide").href=c.repo+"/blob/main/docs/"+t("light-lab.md","light-lab.en.md");
 if(!started){
  started=true;selectSource(sample);
  if(loc.searchParams.has("shot"))goToChapter(chapter);
 }else{displaySource();focusCut(project.active,false)}
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
