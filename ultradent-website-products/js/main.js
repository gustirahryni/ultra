// main.js
document.addEventListener('DOMContentLoaded', function(){
  // IntersectionObserver for fade-in
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('visible');
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.fade-in').forEach(el=>io.observe(el));
  // Mobile nav toggle
  const btn = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.navlinks');
  if(btn) btn.addEventListener('click', ()=> nav.classList.toggle('open'));
  // Contact form simulation
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.elements['name'].value || 'Pengguna';
      const message = form.elements['message'].value || '';
      alert(`Terima kasih ${name}! Pesanmu telah "dikirim". (simulasi)\n\nPesan: ${message}`);
      form.reset();
    });
  }
});