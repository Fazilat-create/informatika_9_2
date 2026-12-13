(()=>{
const key='oge14-trainer-progress-v1:'+location.pathname.replace(/index\.html$/,'');
const notice=document.createElement('p');notice.className='muted';notice.setAttribute('role','status');
const reset=document.createElement('button');reset.textContent='Начать заново';reset.type='button';
const bar=document.createElement('div');bar.className='taskbar';bar.append(notice,reset);document.querySelector('.panel').append(bar);
let states={},blocked=false,last='';
function capture(){states[idx]={answer:answer.value,feedback:feedback.textContent,feedbackClass:feedback.className,method:method.textContent,filters,filtersOn,sel,end};cache[idx]=data;}
function save(){if(blocked||!student.value.trim())return;try{capture();const raw=JSON.stringify({version:1,idx,cache,states,logs,done:[...done],surname:document.getElementById('surname').value,given:document.getElementById('givenName').value});if(raw!==last){localStorage.setItem(key,raw);last=raw;}notice.textContent='✓ Прогресс сохранён в этом браузере';}catch(e){notice.textContent='Не удалось сохранить прогресс. Скачай отчёт перед закрытием.';}}
function restoreTask(){const s=states[idx];if(!s)return;answer.value=s.answer||'';feedback.textContent=s.feedback||'';feedback.className=s.feedbackClass||'';method.textContent=s.method||'';filters=s.filters||{};filtersOn=!!s.filtersOn;sel=s.sel||[1,0];end=s.end||sel;draw();}
const previous=load;load=function(i){if(i<0||i>=tasks.length)return;capture();previous(i);restoreTask();save();};
try{const raw=localStorage.getItem(key);if(raw){const s=JSON.parse(raw);if(s.version!==1||s.logs.length!==tasks.length||!Number.isInteger(s.idx)||s.idx<0||s.idx>=tasks.length)throw Error('invalid');states=s.states||{};cache=s.cache||{};logs=s.logs;done=new Set(s.done);data=[];previous(s.idx);restoreTask();document.getElementById('surname').value=s.surname;document.getElementById('givenName').value=s.given;document.getElementById('identityForm').requestSubmit();last=raw;}}catch(e){notice.textContent='Не удалось восстановить сохранённую работу.';}
const later=()=>queueMicrotask(save);for(const ev of ['click','input','change','keyup','pointerup','submit'])document.addEventListener(ev,later,true);window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});setInterval(save,1000);
reset.onclick=()=>{if(!confirm('Удалить все результаты, формулы и отчёт на этом устройстве?'))return;blocked=true;try{localStorage.removeItem(key);location.reload()}catch(e){blocked=false;notice.textContent='Не удалось удалить сохранение.';}};save();
})();
