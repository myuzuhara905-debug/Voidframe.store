const menuBtn=document.getElementById('menuBtn');
const nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.filter').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f=btn.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card=>{
      card.style.display=(f==='all'||card.dataset.category===f)?'block':'none';
    });
  });
});
const dialog=document.getElementById('productDialog');
document.querySelectorAll('.buy-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.getElementById('dialogTitle').textContent=btn.dataset.product;
    dialog.showModal();
  });
});
document.getElementById('closeDialog').addEventListener('click',()=>dialog.close());
document.getElementById('okDialog').addEventListener('click',()=>dialog.close());
