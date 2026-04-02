const menuBtn=document.getElementById('menuBtn');
const mobileMenu=document.getElementById('mobileMenu');

if(menuBtn){
  menuBtn.addEventListener('click',()=>mobileMenu.classList.toggle('open'));
}

document.querySelectorAll('.timeline-item').forEach((button)=>{
  button.addEventListener('click',()=>{
    const target=button.dataset.target;
    document.querySelectorAll('.timeline-item').forEach((item)=>item.classList.remove('active'));
    document.querySelectorAll('.detail').forEach((detail)=>detail.classList.remove('active'));
    button.classList.add('active');
    const panel=document.getElementById(target);
    if(panel) panel.classList.add('active');
  });
});

document.querySelectorAll('.mobile-menu a').forEach((link)=>{
  link.addEventListener('click',()=>mobileMenu.classList.remove('open'));
});
