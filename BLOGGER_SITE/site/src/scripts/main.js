(()=>{
  const toggle=document.getElementById('ms-toggle');
  const sidebar=document.getElementById('ms-sidebar');
  if(!toggle||!sidebar)return;
  const mobile=matchMedia('(max-width: 1023px)');
  const setOpen=open=>{sidebar.classList.toggle('ms-active',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');};
  const close=restore=>{setOpen(false);if(restore&&mobile.matches)toggle.focus();};
  toggle.addEventListener('click',()=>setOpen(!sidebar.classList.contains('ms-active')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sidebar.classList.contains('ms-active'))close(true);});
  document.addEventListener('click',e=>{if(mobile.matches&&sidebar.classList.contains('ms-active')&&!sidebar.contains(e.target)&&!toggle.contains(e.target))close(false);});
  mobile.addEventListener('change',()=>close(false));
  const normalize=value=>{const url=new URL(value,location.href);url.searchParams.delete('m');url.searchParams.delete('max-results');return url.pathname.replace(/\/$/,'')+'?'+url.searchParams.toString();};
  for(const link of sidebar.querySelectorAll('a.ms-nav'))if(normalize(link.href)===normalize(location.href))link.setAttribute('aria-current','page');
  const search=sidebar.querySelector('input[name="q"]');
  if(search)search.value=new URLSearchParams(location.search).get('q')||'';
})();
