(()=>{
const modal=document.getElementById('welcome'), form=document.getElementById('identityForm'), surname=document.getElementById('surname'), given=document.getElementById('givenName'), identity=document.getElementById('identity'), studentField=document.getElementById('student');
let registered=false;
for(const field of [surname,given])field.addEventListener('input',()=>field.setCustomValidity(''));
form.addEventListener('submit',e=>{e.preventDefault();for(const field of [surname,given]){if(!field.value.trim()){field.setCustomValidity('Заполни это поле');field.reportValidity();return}}studentField.value=surname.value.trim()+' '+given.value.trim();identity.textContent=studentField.value;identity.title=studentField.value+' — изменить';registered=true;modal.close();});
modal.addEventListener('cancel',e=>{if(!registered)e.preventDefault()});
window.editIdentity=()=>{document.getElementById('startButton').textContent='Сохранить';modal.showModal()};
const sync=()=>{document.getElementById('progressFill').style.width=(done.size/tasks.length*100)+'%'};new MutationObserver(sync).observe(document.getElementById('topprogress'),{childList:true,subtree:true,characterData:true});sync();modal.showModal();
})();
