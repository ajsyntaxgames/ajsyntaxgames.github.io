(function () {
  'use strict';
  // The essential homepage is already written in HTML. If any JS fails, it stays visible.
  if (typeof SITE === 'undefined') return;
  const $ = (q) => document.querySelector(q);
  const put = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  put('heroLine1', SITE.heroLine1);
  put('heroLine2', SITE.heroLine2);
  put('heroDescription', SITE.heroDescription);
  put('siteTagline', SITE.tagline);
  put('aboutText', SITE.aboutText);
  const aboutHeading = $('#aboutHeading');
  if (aboutHeading) aboutHeading.textContent = SITE.aboutHeading;
  const logo = $('#brandLogo'); if (logo && SITE.logo) logo.src = SITE.logo;
  const navEmail = $('#navEmail'); if (navEmail) navEmail.href = `mailto:${SITE.email}`;
  const email = $('#contactEmail'); if (email) {email.href = `mailto:${SITE.email}`;email.innerHTML = `${escapeHTML(SITE.email)} <span>↗</span>`;}
  const about = $('#aboutContact'); if (about) about.href=`mailto:${SITE.email}`;
  put('copyright', `© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.`);
  $('#socialLinks').innerHTML = SITE.socials.map(s=>`<a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.name)} ↗</a>`).join('');
  $('#strengthGrid').innerHTML = SITE.strengths.map(s=>`<article class="strength"><div class="strength-top"><span class="strength-num">${escapeHTML(s.number)}</span><span class="strength-symbol" aria-hidden="true">${escapeHTML(s.symbol)}</span></div><h3>${escapeHTML(s.title)}</h3><p>${escapeHTML(s.description)}</p></article>`).join('');

  const storeLink=$('#developerStoreLink');if(storeLink&&SITE.developerStoreUrl){storeLink.href=SITE.developerStoreUrl;storeLink.hidden=false;}
  const games = SITE.games || [];
  const toolbar = $('#gameToolbar'), grid = $('#gameGrid'), empty=$('#gamesEmpty'), filters=$('#gameFilters'), count=$('#gamesCount');
  const genres = ['All', ...new Set(games.map(g=>g.genre).filter(Boolean))];
  let active='All';
  function drawGames(){
    const list=active==='All'?games:games.filter(g=>g.genre===active);
    grid.innerHTML=list.map((g,i)=>`<article class="game-card"><img src="${escapeHTML(g.image)}" alt="Screenshot for ${escapeHTML(g.title)}" loading="lazy" onerror="this.style.background='#e6dcff';this.removeAttribute('src')"><div class="game-card-body"><span class="badge">${escapeHTML(g.genre || 'MOBILE GAME')}</span><h3>${escapeHTML(g.title)}</h3><p>${escapeHTML(g.description)}</p><div class="game-bottom"><button type="button" data-game="${games.indexOf(g)}">View details ↗</button><a href="${escapeHTML(g.playUrl)}" target="_blank" rel="noopener noreferrer">Google Play ↗</a></div></div></article>`).join('');
    count.textContent=list.length+(list.length===1?' game':' games');
    filters.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.filter===active));
  }
  if (games.length){
    empty.hidden=true; empty.style.display='none'; toolbar.hidden=false;
    filters.innerHTML=genres.map(g=>`<button class="filter-btn ${g==='All'?'active':''}" data-filter="${escapeHTML(g)}" type="button">${escapeHTML(g)}</button>`).join('');
    filters.addEventListener('click',e=>{const btn=e.target.closest('button[data-filter]');if(btn){active=btn.dataset.filter;drawGames()}});
    drawGames();
  } else {empty.hidden=false;toolbar.hidden=true;}
  const modal=$('#gameModal');
  grid.addEventListener('click',e=>{const btn=e.target.closest('[data-game]');if(!btn)return;const g=games[Number(btn.dataset.game)];if(!g)return;
    $('#modalBody').innerHTML=`<img src="${escapeHTML(g.image)}" alt="${escapeHTML(g.title)}" onerror="this.style.background='#e6dcff';this.removeAttribute('src')"><p class="badge">${escapeHTML(g.genre||'Mobile Game')}</p><h3>${escapeHTML(g.title)}</h3><p>${escapeHTML(g.description)}</p><a class="modal-cta" href="${escapeHTML(g.playUrl)}" target="_blank" rel="noopener noreferrer">Open on Google Play ↗</a>`;
    modal.hidden=false;document.body.style.overflow='hidden';$('.modal-close').focus();
  });
  function closeModal(){modal.hidden=true;document.body.style.overflow='';}
  modal.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeModal()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal()});
  const menu=$('#menuToggle'),nav=$('#mainNav');
  menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Close menu':'Open menu');});
  nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
  function escapeHTML(t){return String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
