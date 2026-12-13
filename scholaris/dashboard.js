"use strict";

const $ = id => document.getElementById(id);
const escapeText = value => String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));

const symbols = {
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  tasks: '<path d="M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M8 12h8M8 16h5"/><rect x="8" y="2" width="8" height="5" rx="2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  grades: '<path d="M4 20v-7m8 7V4m8 16V9" stroke-width="2.6"/>',
  folder: '<path d="M2 7V6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Zm0 3h20"/>',
  settings: '<path d="m9 4 1-2h4l1 2 2 1 2-.2 2 3.5-1 1.9v3.6l1 1.9-2 3.5-2-.2-2 1-1 2h-4l-1-2-2-1-2 .2-2-3.5 1-1.9v-3.6L3 8.3l2-3.5L7 5Z"/><circle cx="12" cy="12" r="3.5"/>',
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4 3c-1 .4-1 1-1 2m0 3h.01"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  bell: '<path d="M5 10a7 7 0 1 1 14 0q0 4 2 6 1 2-2 2H5q-3 0-2-2 2-2 2-6Zm5 11q2 2 4 0M12 3V2"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  upload: '<path d="M12 15V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  check: '<circle cx="12" cy="12" r="9.5"/><path d="m8 12 3 3 5-6"/>',
  award: '<circle cx="12" cy="9" r="6.8"/><path d="M8 15 6 22l6-3 6 3-2-7m-6-6 1.5 1.5L14 8"/>',
  filter: '<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.3"/><circle cx="15" cy="17" r="2.3"/>',
  code: '<path d="m6 7-5 5 5 5m12-10 5 5-5 5M14 4l-4 16"/>',
  math: '<path d="M3 12h4l3 8 5-16h7m-7 9 6 6m0-6-6 6"/>',
  atom: '<ellipse cx="12" cy="12" rx="11" ry="4.4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r=".8"/>',
  book: '<path d="M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  pen: '<path d="M3 21 6 7l8-2 5 5-2 8Zm0 0 7-7m3-10 3-3 7 7-3 3Z"/><circle cx="12" cy="12" r="2"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>'
};
function icon(name) {
  return `<svg class="icon icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
}
document.querySelectorAll("[data-icon]").forEach(el => el.innerHTML = icon(el.dataset.icon));

const colors = {
  blue: ["#387bf4", "#e8f1ff"], violet:["#8657ec","#f1eaff"],
  green:["#16ac81","#def8ef"], amber:["#f19b14","#fff2d9"],
  pink:["#e85b93","#ffe6ef"], orange:["#fa752b","#ffecdd"]
};
function paint(color) {
  const [tone,tint] = colors[color];
  return `--tone:${tone};--tint:${tint}`;
}
const tile = (name,color) => `<span class="tile" style="${paint(color)}">${icon(name)}</span>`;
const courses = [
  {name:"Computer Science", icon:"code", color:"blue"},
  {name:"Mathematics", icon:"math", color:"violet"},
  {name:"Physics", icon:"atom", color:"green"},
  {name:"English Literature", icon:"book", color:"amber"},
  {name:"Design", icon:"pen", color:"pink"}
];

// Dates use local calendar days, so a change of timezone offset does not shift a deadline.
function offset(date,n) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()+n);
}
function dayKey(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}
const today = () => offset(new Date(),0);
const format = (date,options) => date.toLocaleDateString("en-US",options);
const shortDate = date => format(date,{month:"short",day:"numeric"});
const longDate = date => format(date,{weekday:"long",month:"long",day:"numeric",year:"numeric"});
const daysAway = date => dayKey(date) - dayKey(today());
function read(key,fallback) {
  try { return localStorage.getItem("scholaris."+key) || fallback; }
  catch { return fallback; }
}
function save(key,value) {
  try { localStorage.setItem("scholaris."+key,value); return true; }
  catch { return false; }
}
const start = new Date(Number(read("start",+today())));
save("start",+start);
let student = read("name","Alex Morgan");

// Seed coursework for the local student demo. Each assignment keeps a stable ID.
const tasks = [
  ["Data Structures Lab",0,0,"Implement a stack and a queue. Include your source code, test cases and a short comparison of the two structures."],
  ["Calculus Problem Set",1,1,"Solve problems 1–10 on derivatives and limits. Show each step and explain your reasoning."],
  ["Motion & Forces Report",2,3,"Plot displacement against time and use your graph to explain the relationship between force and acceleration."],
  ["Poetry Analysis",3,7,"Compare the use of imagery in two poems from this unit. Include quotations and a short bibliography."],
  ["Typography Poster",4,9,"Design an A3 poster using two typefaces. Include a paragraph explaining the visual hierarchy."],
  ["Database Design",0,-1],
  ["Color Theory Study",4,-2],
  ["Linear Algebra Quiz",1,-3],
  ["Optics Lab Report",2,-4,95],
  ["Short Story Review",3,-5,88],
  ["Web Design Project",4,-6,94],
  ["Algorithm Analysis",0,-8,91],
  ["Vector Spaces",1,-9,92],
  ["Energy & Work",2,-10,96],
  ["Narrative Essay",3,-12,90],
  ["Visual Hierarchy",4,-15,93],
  ["Python Fundamentals",0,-18,89],
  ["Trigonometry Quiz",1,-19,92],
  ["Waves & Sound",2,-21,96],
  ["Literary Devices",3,-24,88]
].map(([title,course,day,detail],id) => ({
  id,title,course,due:offset(start,day),instructions:typeof detail==="string"?detail:"",
  grade:typeof detail==="number"?detail:null,submitted:day<0?offset(start,day):null
}));
const pending = () => tasks.filter(t=>!t.submitted);
const graded = () => tasks.filter(t=>t.grade!==null);
const average = group => Math.round(group.reduce((sum,t)=>sum+t.grade,0)/group.length);
const newest = (a,b) => b.submitted-a.submitted;
const pages = {
  dashboard:["Dashboard","dashboard"], assignments:["Assignments","tasks"],
  calendar:["Calendar","calendar"], grades:["Grades","grades"], files:["My files","folder"]
};
let page = "dashboard", courseId = -1, tab = "Pending", sort = "date", filter = -1;
let month = today(), selected = today();
function sidebar() {
  $("student-name").textContent=student;
  $("main-nav").innerHTML=Object.entries(pages).map(([key,[label,name]])=>
    `<a href="#${key}" ${page===key?'class="active" aria-current="page"':""}>${icon(name)}${label}${key==="assignments"&&pending().length?`<span class="badge">${pending().length}</span>`:""}</a>`
  ).join("");
  $("courses").innerHTML=courses.map((c,i)=>
    `<a href="#course-${i}" ${courseId===i?'class="active" aria-current="page"':""}><span class="dot" style="${paint(c.color)}"></span>${c.name}</a>`
  ).join("");
  $("bell").classList.toggle("unread",read("seen","")!==String(dayKey(today())));
}
function hero() {
  const count=pending().filter(t=>daysAway(t.due)>=0&&daysAway(t.due)<7).length;
  const late=pending().filter(t=>daysAway(t.due)<0).length;
  const n=late||count;
  return `<section class="hero">
    <div class="date">${icon("calendar")}${longDate(today())}</div>
    <h2>Welcome back, ${escapeText(student.split(" ")[0])}!</h2>
    <p>${n?`You have <b>${n} ${late?"overdue ":""}assignment${n===1?"":"s"}</b> ${late?"to submit.":"due in the next 7 days."}`:"You're all caught up for the next 7 days."}</p>
    ${submitButton()}
  </section>`;
}
const submitButton = () => pending().length ?
  `<button class="primary" data-action="submit">${icon("upload")}Submit assignment</button>` :
  `<a href="#assignments" class="primary">View assignments ${icon("arrow")}</a>`;

// Small trend charts show the sample term's assignment, submission and grade history.
function spark(index) {
  const series = [24,21,18,15,12,9,6,3,0].map(days=>{
    const date=offset(today(),-days);
    const assigned=tasks.filter(t=>offset(t.due,-10)<=date);
    const done=assigned.filter(t=>t.submitted && dayKey(t.submitted)<=dayKey(date));
    const scores=done.filter(t=>t.grade!==null);
    return [assigned.length,assigned.length-done.length,done.length,scores.length?average(scores):0][index];
  });
  const min=Math.min(...series),range=Math.max(...series)-min||1;
  const points=series.map((n,i)=>[i*10,27-(n-min)/range*22]);
  const path=points.reduce((d,[x,y],i)=>i?d+` C${x-6} ${points[i-1][1]} ${x-4} ${y} ${x} ${y}`:`M0 ${y}`,"");
  return `<svg class="spark" aria-hidden="true" viewBox="0 0 80 36" preserveAspectRatio="none">
    <defs><linearGradient id="fade${index}" x2="0" y2="1"><stop stop-color="var(--tone)" stop-opacity=".22"/><stop offset="1" stop-color="var(--tone)" stop-opacity="0"/></linearGradient></defs>
    <path fill="url(#fade${index})" d="${path}V36H0Z"/>
    <path d="${path}" pathLength="1" stroke="var(--tone)" fill="none" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}
function stats() {
  return '<section class="stats" aria-label="Assignment overview">'+[
    ["Total assignments",tasks.length,"tasks","violet","All"],
    ["Pending",pending().length,"clock","orange","Pending"],
    ["Submitted",tasks.length-pending().length,"check","green","Submitted"],
    ["Average grade",average(graded())+"%","award","blue","Graded"]
  ].map(([label,value,name,color,group],i)=>`<button class="stat" data-group="${group}" style="${paint(color)}">
    ${tile(name,color)}<span><span class="stat-label">${label}</span><strong>${value}</strong></span>${spark(i)}
  </button>`).join("")+'</section>';
}
function dateText(date) {
  const diff=daysAway(date);
  return diff===0?"Today":diff===1?"Tomorrow":diff===-1?"Yesterday":shortDate(date);
}
function dueInfo(task) {
  const diff=daysAway(task.due);
  if(task.grade!==null) return `<span class="deadline good">${icon("award")}<span>${task.grade}%<small>Graded</small></span></span>`;
  if(task.submitted) return `<span class="deadline good">${icon("check")}<span>Submitted<small>${dateText(task.submitted)}</small></span></span>`;
  const color=diff<=0?"urgent":diff===1?"soon":"";
  return `<span class="deadline ${color}">${icon("clock")}<span>${diff<0?"Overdue":dateText(task.due)}<small>${diff<0?shortDate(task.due):"11:59 PM"}</small></span></span>`;
}
function rows(list,message="No assignments here yet.") {
  if(!list.length) return `<p class="empty">${message}</p>`;
  return list.map(t=>{
    const c=courses[t.course];
    return `<article class="row">
      <button class="task" data-task="${t.id}">${tile(c.icon,c.color)}<span><b>${t.title}</b><small>${c.name}</small></span></button>
      ${dueInfo(t)}
      <button class="outline" data-task="${t.id}" aria-label="${t.submitted?"View":"Submit"} ${t.title}">${t.submitted?"View "+icon("right"):icon("upload")+"Submit"}</button>
    </article>`;
  }).join("");
}
function board() {
  const dashboard=page==="dashboard";
  const tabs=dashboard?["Pending","Submitted","Graded"]:["All","Pending","Submitted","Graded"];
  const course=courseId>=0?courseId:filter;
  const group={All:tasks,Pending:pending(),Submitted:tasks.filter(t=>t.submitted),Graded:graded()}[tab];
  let list=group.filter(t=>course===-1 || t.course===course);
  if(sort==="name") list.sort((a,b)=>a.title.localeCompare(b.title));
  else if(tab==="Submitted"||tab==="Graded") list.sort(newest);
  else list.sort((a,b)=>Number(!!a.submitted)-Number(!!b.submitted)||a.due-b.due);
  return `<section class="card" id="board">
    <div class="between"><h2>${dashboard?"My assignments":courseId>=0?"Course assignments":"All assignments"}</h2>
      ${dashboard?`<a class="text-link" href="#assignments">View all ${icon("arrow")}</a>`:""}
    </div>
    <div class="tab-bar">${tabs.map(name=>`<button class="tab" data-tab="${name}" aria-pressed="${tab===name}">${name}${tab===name?`<span class="badge">${list.length}</span>`:""}</button>`).join("")}
      <button class="icon-btn filter ${filter>=0||sort!=="date"?"selected":""}" data-action="filter" aria-label="Filter and sort assignments">${icon("filter")}</button>
    </div>
    <div class="rows">${rows(dashboard?list.slice(0,5):list,filter!==-1?"No matches. Try another course filter.":"No "+tab.toLowerCase()+" assignments.")}</div>
  </section>`;
}
function calendar() {
  const first=offset(month,1-month.getDate());
  const last=new Date(month.getFullYear(),month.getMonth()+1,0);
  const cells=Math.ceil((last.getDate()+first.getDay())/7)*7;
  const dates=new Set(pending().map(t=>dayKey(t.due)));
  const grid=Array.from({length:cells},(_,i)=>{
    const date=offset(first,i-first.getDay());
    const due=dates.has(dayKey(date));
    const active=daysAway(date)===0;
    const chosen=page==="calendar"&&dayKey(selected)===dayKey(date);
    return `<button class="day ${date.getMonth()!==month.getMonth()?"other":""} ${active?"today":""} ${chosen?"chosen":""} ${due?"due":""}"
      data-date="${+date}" aria-label="${longDate(date)}${due?", assignment due":""}" ${active?'aria-current="date"':""}>${date.getDate()}</button>`;
  }).join("");
  return `<section class="card calendar" id="calendar">
    <div class="between"><h2>${format(month,{month:"long",year:"numeric"})}</h2>
      <div class="arrows"><button class="icon-btn" data-month="-1" aria-label="Previous month">${icon("left")}</button>
      <button class="icon-btn" data-month="1" aria-label="Next month">${icon("right")}</button></div>
    </div>
    <div class="month">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(day=>`<span class="weekday">${day}</span>`).join("")}${grid}</div>
    <div class="legend">Assignment due</div>
  </section>`;
}
const item = (t,label,sub,graphic) => `<button class="item" data-task="${t.id}">${graphic}<span><b>${label}</b><small>${sub}</small></span></button>`;
function activity(n) {
  return tasks.filter(t=>t.submitted).sort((a,b)=> (b.gradedAt||b.submitted)-(a.gradedAt||a.submitted)).slice(0,n).map(t=>
    item(t,t.title,(t.grade===null?"Submitted":"Graded · "+t.grade+"%")+" · "+dateText(t.gradedAt||t.submitted), t.grade===null?tile("check","green"):tile("award","blue"))
  ).join("");
}
graded().forEach(t=>t.gradedAt=offset(t.submitted,4));
function agenda(date) {
  return rows(tasks.filter(t=>dayKey(t.due)===dayKey(date)),"No assignments due on this day.");
}
function render() {
  sidebar();
  const heading=courseId>=0?courses[courseId].name:pages[page][0];
  $("heading").textContent=heading;
  document.title=heading+" | Scholaris";
  let content="";
  if(page==="dashboard") {
    content=hero()+stats()+`<div class="columns">${board()}<div class="stack">${calendar()}
      <section class="card"><div class="between"><h2>Recent activity</h2><button class="text-link" data-action="activity">View all ${icon("arrow")}</button></div>${activity(3)}</section>
    </div></div>`;
  } else if(page==="grades") {
    content=`<section class="card summary">${tile("award","blue")}<strong>${average(graded())}%</strong> Average across ${graded().length} graded assignments</section>
      <section class="card"><h2>Grade history</h2>${rows(graded())}</section>`;
  } else if(page==="files") {
    const files=tasks.filter(t=>t.file).sort(newest);
    content=`<section class="card"><h2>Files saved in this browser</h2>${files.map(t=>item(t,escapeText(t.file.name),t.title+" · "+dateText(t.submitted),tile("folder","amber"))).join("")||'<p class="empty">Files you submit on this device will appear here.</p>'}</section>`;
  } else if(page==="calendar") {
    content=`<div class="columns"><div class="stack">
      <section class="card"><div class="between"><h2>${longDate(selected)}</h2><button class="text-link" data-action="today">Today</button></div>${agenda(selected)}</section>
      <section class="card"><h2>Pending assignments</h2>${rows(pending(),"No pending assignments.")}</section>
    </div>${calendar()}</div>`;
  } else {
    const group=courseId<0?tasks:tasks.filter(t=>t.course===courseId);
    content=`<section class="card summary">${courseId<0?tile("tasks","violet"):tile(courses[courseId].icon,courses[courseId].color)}
      <strong>${group.filter(t=>t.submitted).length} of ${group.length}</strong> submitted
      ${courseId<0?submitButton():""}</section>`+board();
  }
  $("main").innerHTML=content;
}
function navigate(group) {
  closeMenu();
  closeSearch();
  $("modal").close();
  const route=location.hash.slice(1);
  courseId=/^course-[0-4]$/.test(route)?Number(route.slice(-1)):-1;
  page=courseId!==-1?"course":Object.hasOwn(pages,route)?route:"dashboard";
  tab=page==="dashboard"?"Pending":group||"All";
  filter=-1;
  sort="date";
  month=selected=today();
  render();
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",()=>navigate());

let timer;
function toast(message) {
  clearTimeout(timer);
  $("toast").textContent=message;
  $("toast").hidden=false;
  timer=setTimeout(()=>$("toast").hidden=true,4000);
}
const modal=$("modal");
function show(title,body) {
  modal.innerHTML=`<div class="between"><h2 id="modal-title">${title}</h2><button class="icon-btn" aria-label="Close" data-action="close">${icon("x")}</button></div>${body}`;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
}
modal.addEventListener("click",e=>{
  if(e.target!==modal) return;
  const box=modal.getBoundingClientRect();
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom) modal.close();
});

function openFilter() {
  show("Filter and sort",`<form id="filters">
    ${courseId<0?`<label>Course<select name="course"><option value="-1">All courses</option>${courses.map((c,i)=>`<option value="${i}" ${filter===i?"selected":""}>${c.name}</option>`).join("")}</select></label>`:""}
    <label>Sort by<select name="order"><option value="date">${["Graded","Submitted"].includes(tab)?"Recently submitted":"Due date"}</option><option value="name" ${sort==="name"?"selected":""}>Assignment name</option></select></label>
    <div class="actions"><button type="button" class="outline" data-action="reset">Reset</button><button class="primary">Apply</button></div>
  </form>`);
  $("filters").onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    filter=Number(data.get("course")??-1);
    sort=data.get("order");
    updateBoard();
  };
}
function updateBoard() {
  modal.close();
  $("board").outerHTML=board();
}
function settings() {
  show("Student settings",`<form id="settings">
    <label>Display name<input type="text" name="name" required pattern=".*\\S.*" maxlength="32" value="${escapeText(student)}"></label>
    <label class="toggle"><input type="checkbox" name="motion" ${read("motion","")==="off"?"checked":""}>Reduce animations</label>
    <p class="muted">These preferences are saved in this browser.</p>
    <button class="primary">Save changes</button>
  </form>`);
  $("settings").onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    const name=data.get("name").trim().replace(/\s+/g," ");
    student=name;
    const saved=save("name",student)&&save("motion",data.has("motion")?"off":"on");
    document.body.classList.toggle("still",data.has("motion"));
    render();
    modal.close();
    toast(saved?"Settings saved":"Settings changed for this session only");
  };
}
// Store the attachment and its submission metadata together in one IndexedDB record.
let db;
function openDatabase() {
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open("scholaris-student",1);
    request.onupgradeneeded=()=>request.result.createObjectStore("submissions",{keyPath:"id"});
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
function records(record) {
  return new Promise((resolve,reject)=>{
    const transaction=db.transaction("submissions",record?"readwrite":"readonly");
    const store=transaction.objectStore("submissions");
    const query=record?store.put(record):store.getAll();
    transaction.oncomplete=()=>resolve(query.result);
    transaction.onabort=()=>reject(transaction.error);
  });
}
function detail(t) {
  if(!t.submitted) return submitForm(t);
  const c=courses[t.course];
  show(t.title,`<div class="detail">
    <div class="item">${tile(c.icon,c.color)}<span><b>${c.name}</b><small>Due ${longDate(t.due)}</small></span></div>
    <p class="good">${t.grade!==null?`Grade received · ${t.grade}%`:"Submitted · Awaiting grade"}</p>
    <p>Submitted ${longDate(t.submitted)}${t.file?" at "+t.submitted.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}):""}</p>
    ${t.file?`<p class="muted">Local copy · ${escapeText(t.file.name)}</p>
      ${t.note?`<p class="note">${escapeText(t.note)}</p>`:""}
      <div class="actions"><button class="outline" data-replace="${t.id}">Replace file</button>
      <button class="primary" data-download="${t.id}">Download</button></div>`:'<p class="muted">Sample submission. No file is attached.</p>'}
  </div>`);
}
function submitForm(initial) {
  let current=initial||pending()[0];
  if(!current) return;
  const replace=!!current.file;
  show(replace?"Replace submission":"Submit assignment",`<form id="submission">
    ${initial?`<h3>${current.title}</h3>`:
    `<label>Assignment<select id="assignment">${pending().map(t=>`<option value="${t.id}">${t.title}</option>`).join("")}</select></label>`}
    <div id="brief"></div>
    <label id="drop">
      <input id="attachment" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.png,.jpg,.jpeg,.zip" aria-label="Choose an assignment file">
      ${icon("upload")}<b id="filename">Choose a file or drop it here</b>
      <small>PDF, Word, PowerPoint, TXT, PNG, JPG or ZIP · Up to 20 MB</small>
    </label>
    <label>Comment (optional)<textarea maxlength="1000" placeholder="Add a note about your work...">${escapeText(current.note||"")}</textarea></label>
    <p class="muted">Demo only. Your work stays in this browser and won't be sent to a teacher.</p>
    <p class="urgent" id="error" role="alert" hidden></p>
    <button class="primary" id="send" ${db?"":"disabled"}>${icon("upload")}${replace?"Replace saved file":"Submit assignment"}</button>
  </form>`);
  const brief=()=>{
    $("brief").innerHTML=`<b>${courses[current.course].name} · Due ${dateText(current.due)}, 11:59 PM</b>
      <p>${current.instructions}</p>`;
  };
  brief();
  if(!initial) $("assignment").onchange=e=>{
    current=tasks[e.target.value];
    brief();
  };
  let file;
  const error=message=>{
    $("error").hidden=!message;
    $("error").textContent=message;
  };
  function choose(files) {
    file=null;
    $("filename").textContent="Choose a file or drop it here";
    if(files.length!==1) return error("Choose one file.");
    const chosen=files[0];
    if(!/\.(pdf|docx?|pptx?|txt|png|jpe?g|zip)$/i.test(chosen.name)) return error("Choose one of the file types listed above.");
    if(chosen.size>20*1024*1024||!chosen.size) return error("Choose a non-empty file up to 20 MB.");
    file=chosen;
    $("filename").textContent=file.name+" · "+Math.ceil(file.size/1024)+" KB";
    error("");
  }
  $("attachment").onchange=e=>choose(e.target.files);
  const drop=$("drop");
  drop.ondragover=e=>{ e.preventDefault(); drop.classList.add("over"); };
  drop.ondragleave=()=>drop.classList.remove("over");
  drop.ondrop=e=>{
    e.preventDefault();
    drop.classList.remove("over");
    choose(e.dataTransfer.files);
  };
  if(!db) error("Local storage is unavailable. Allow browser storage and reload to submit.");
  $("submission").onsubmit=async e=>{
    e.preventDefault();
    if(!file) return error("Choose a file before submitting.");
    const form=e.target;
    const record={id:current.id,file,note:form.querySelector("textarea").value.trim(),submitted:new Date()};
    $("send").disabled=true;
    try {
      await records(record);
      Object.assign(tasks[record.id],record);
      if(form.isConnected) modal.close();
      render();
      toast(replace?"Saved file replaced":"Assignment submitted · Saved locally");
    } catch {
      if(form.isConnected) {
        $("send").disabled=false;
        error("Could not save your work. Check available browser storage and try again.");
      } else toast("The submission could not be saved.");
    }
  };
}

const search=$("search"), results=$("results");
function searchTasks() {
  const query=search.value.toLowerCase().trim();
  const matches=tasks.filter(t=>(t.title+" "+courses[t.course].name).toLowerCase().includes(query));
  results.innerHTML=matches.map(t=>{
    const c=courses[t.course];
    return item(t,t.title,c.name+" · "+(t.submitted?"Submitted":"Due "+dateText(t.due)),tile(c.icon,c.color));
  }).join("")||'<p class="empty">No assignments found.</p>';
  results.hidden=false;
}
function closeSearch() {
  results.hidden=true;
  search.value="";
  search.parentNode.classList.remove("expanded");
}
search.oninput=searchTasks;
search.onfocus=searchTasks;
search.onkeydown=e=>{
  if(e.key==="Enter") results.querySelector("button")?.click();
  if(e.key==="ArrowDown") {
    e.preventDefault();
    results.querySelector("button")?.focus();
  }
};
document.addEventListener("focusin",e=>{
  if(!e.target.closest(".search")) closeSearch();
});
function closeMenu() {
  $("sidebar").classList.remove("open");
  $("shade").hidden=true;
  $("open-menu").setAttribute("aria-expanded","false");
  $("workspace").inert=false;
}
$("open-menu").onclick=()=>{
  $("sidebar").classList.add("open");
  $("shade").hidden=false;
  $("open-menu").setAttribute("aria-expanded","true");
  $("workspace").inert=true;
  $("close-menu").focus();
};
$("shade").onclick=$("close-menu").onclick=closeMenu;
matchMedia("(max-width: 960px)").onchange=closeMenu;
document.addEventListener("keydown",e=>{
  if(modal.open) return;
  if(e.key==="Escape") {
    closeMenu();
    closeSearch();
    search.blur();
  }
  if(e.key==="/"&&e.target!==search&&!e.ctrlKey&&!e.altKey&&!e.metaKey) {
    e.preventDefault();
    closeMenu();
    actions.search();
  }
});
const actions={
  search:()=>{
    search.parentNode.classList.add("expanded");
    search.focus();
    searchTasks();
  },
  submit:()=>submitForm(),
  filter:openFilter,
  reset:()=>{filter=-1;sort="date";updateBoard();},
  close:()=>modal.close(),
  settings,
  today:()=>{selected=month=today();render();},
  activity:()=>show("Recent activity",activity(tasks.length)),
  notifications:()=>{
    save("seen",String(dayKey(today())));
    $("bell").classList.remove("unread");
    const due=pending().filter(t=>daysAway(t.due)<7);
    show("Notifications",due.map(t=>item(t,t.title,(daysAway(t.due)<0?"Overdue · ":"Due ")+dateText(t.due)+" · 11:59 PM",tile("clock","orange"))).join("")+activity(3));
  },
  help:()=>show("Help center",`<div class="detail">
    <h3>How do I submit work?</h3><p>Choose a pending assignment, attach one file up to 20 MB and select Submit assignment. To change it, open My files and select Replace file.</p>
    <h3>Who can see my files?</h3><p>This dashboard uses sample courses and grades. Your submissions stay in this browser on this device. They aren't sent to a school. Clearing site data removes saved work.</p>
    <h3>How do I find an assignment?</h3><p>Press / to search by title or course. Select a date in the calendar to see what's due.</p></div>`)
};
document.addEventListener("click",e=>{
  if(!e.target.closest(".search")) closeSearch();
  const target=e.target.closest("button,a");
  if(!target) return;
  if(target.closest("#sidebar")) closeMenu();
  const d=target.dataset;
  if(d.action) actions[d.action]();
  else if(d.group) {
    history.pushState(null,"",d.group==="Graded"?"#grades":"#assignments");
    navigate(d.group);
  } else if(d.tab) {
    tab=d.tab;
    updateBoard();
    document.querySelector('[data-tab="'+tab+'"]').focus({preventScroll:true});
  } else if(d.month) {
    month=new Date(month.getFullYear(),month.getMonth()+Number(d.month),1);
    $("calendar").outerHTML=calendar();
    document.querySelector('[data-month="'+d.month+'"]').focus({preventScroll:true});
  } else if(d.date) {
    selected=new Date(Number(d.date));
    if(page==="calendar") { month=selected;render(); }
    else show(longDate(selected),agenda(selected));
  } else if(d.task) {
    closeSearch();
    detail(tasks[d.task]);
  } else if(d.replace) submitForm(tasks[d.replace]);
  else if(d.download) {
    const link=document.createElement("a");
    const file=tasks[d.download].file;
    link.download=file.name;
    link.href=URL.createObjectURL(file);
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  }
});

async function init() {
  document.body.classList.toggle("still",read("motion","")==="off");
  try {
    db=await openDatabase();
    for(const record of await records()) {
      if(tasks[record.id]) Object.assign(tasks[record.id],record);
    }
  } catch {
    db=null;
    toast("Local storage unavailable. Submissions are disabled.");
  }
  navigate();
}
init();
