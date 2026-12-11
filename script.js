const langToggle=document.getElementById('langToggle');
let currentLang='ar';
function setLanguage(lang){
  currentLang=lang;
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.body.setAttribute('dir',lang==='ar'?'rtl':'ltr');
  document.body.setAttribute('lang',lang);
  document.querySelectorAll('[data-ar][data-en]').forEach(el=>{el.innerHTML=el.dataset[lang];});
  document.querySelectorAll('option[data-ar][data-en]').forEach(el=>{el.textContent=el.dataset[lang];});
  langToggle.textContent=lang==='ar'?'EN':'عربي';
}
langToggle.addEventListener('click',()=>setLanguage(currentLang==='ar'?'en':'ar'));
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  const form=new FormData(e.currentTarget);
  const name=form.get('name'),phone=form.get('phone'),service=form.get('service'),message=form.get('message');
  const body=currentLang==='ar'
    ? `مرحباً، أنا ${name}\\nرقم الهاتف: ${phone}\\nالخدمة المطلوبة: ${service}\\nالتفاصيل: ${message}`
    : `Hello, my name is ${name}\\nPhone: ${phone}\\nService: ${service}\\nDetails: ${message}`;
  // Replace this number with the company's WhatsApp number in international format, digits only.
  const whatsappNumber='9647XXXXXXXXX';
  if(whatsappNumber.includes('X')){alert(currentLang==='ar'?'يرجى إضافة رقم واتساب الشركة في ملف script.js قبل استقبال الطلبات.':'Please add the company WhatsApp number in script.js before receiving enquiries.');return;}
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`,'_blank');
});
