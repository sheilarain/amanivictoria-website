
const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
  });
}
const form=document.querySelector('[data-mailto]');
if(form){
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const fd=new FormData(form);
    const subject=encodeURIComponent('Amani Victoria machinery enquiry');
    const body=encodeURIComponent(
`Name: ${fd.get('name')||''}
Company / Project: ${fd.get('company')||''}
Contact: ${fd.get('contact')||''}
Product interest: ${fd.get('interest')||''}

Message:
${fd.get('message')||''}`
    );
    window.location.href=`mailto:sales@amanivictoria.com?subject=${subject}&body=${body}`;
  });
}
