let pv=null;
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('#pLook .chip-sel').forEach(c=>c.onclick=()=>{document.querySelectorAll('#pLook .chip-sel').forEach(x=>x.classList.remove('on'));c.classList.add('on');pv=c.dataset.v;});
  document.getElementById('pSend').addEventListener('click',pageLead);
});
function pageLead(){
  const name=document.getElementById('pName').value.trim();
  const phone=document.getElementById('pPhone').value.replace(/\D/g,'');
  const email=document.getElementById('pEmail').value.trim();
  let ok=true;
  const fN=document.getElementById('pfName'),fP=document.getElementById('pfPhone');
  if(!name){fN.classList.add('bad');ok=false;}else fN.classList.remove('bad');
  if(phone.length<10){fP.classList.add('bad');ok=false;}else fP.classList.remove('bad');
  if(!ok)return;
  let m=`New enquiry from your website —\n\nName: ${name}\nPhone: ${phone}\n`;
  if(email)m+=`Email: ${email}\n`;
  m+=`Needs: ${pv||'Not specified'}\n`;
  window.open(`https://wa.me/917666369251?text=${encodeURIComponent(m)}`,'_blank','noopener');
}
