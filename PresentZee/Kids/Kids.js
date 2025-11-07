// Kids/Kids.js
document.addEventListener('DOMContentLoaded', ()=> {
  const cards = document.querySelectorAll('.gift-card');
  cards.forEach((c,i)=>{
    c.style.opacity = 0;
    setTimeout(()=>{ c.style.transition = 'all .5s ease'; c.style.opacity=1 }, i*120);
  });
});