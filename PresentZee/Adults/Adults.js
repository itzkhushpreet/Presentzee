// Adults/Adults.js
console.log('Adults page loaded');

document.addEventListener('DOMContentLoaded', ()=>{
  const buyBtns = document.querySelectorAll('.buy');
  buyBtns.forEach(b=>{
    b.addEventListener('click', ()=> {
      // optional: show small toast or console message
      console.log('Opening store in new tab...');
    });
  });
});