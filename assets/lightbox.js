(function(){
  if (window.__lightbox_installed) return; window.__lightbox_installed = true;
  const overlay = document.createElement('div');
  overlay.id = 'global-lightbox';
  overlay.className = 'fixed inset-0 hidden items-center justify-center bg-black/80 z-50';

  const wrapper = document.createElement('div');
  wrapper.className = 'relative max-w-[94%] max-h-[94%]';

  const img = document.createElement('img');
  img.className = 'w-full h-auto rounded-lg shadow-2xl';
  img.alt = '';

  const close = document.createElement('button');
  close.type = 'button';
  close.innerHTML = '×';
  close.className = 'absolute -top-4 -right-4 text-3xl text-white bg-transparent border-none cursor-pointer';

  wrapper.appendChild(img);
  wrapper.appendChild(close);
  overlay.appendChild(wrapper);
  document.body.appendChild(overlay);

  function open(src, alt){ img.src = src; img.alt = alt || ''; overlay.classList.remove('hidden'); overlay.classList.add('flex'); document.documentElement.style.overflow='hidden'; }
  function closeLB(){ overlay.classList.remove('flex'); overlay.classList.add('hidden'); img.src=''; document.documentElement.style.overflow=''; }

  overlay.addEventListener('click', (e)=>{ if (e.target === overlay) closeLB(); });
  close.addEventListener('click', closeLB);
  document.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closeLB(); });

  function attach(){
    document.querySelectorAll('img').forEach(i=>{
      if (i.closest('a')) return;
      if (i.__lightbox_attached) return;
      i.__lightbox_attached = true;
      i.classList.add('cursor-zoom-in');
      i.addEventListener('click', ()=> open(i.currentSrc || i.src, i.alt));
    });
  }

  // Attach now and after DOM mutations (in case images are added later)
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attach); else attach();

  // Observe for added images
  const obs = new MutationObserver(attach);
  obs.observe(document.body, { childList: true, subtree: true });
})();
