
    // Estado de la tienda
    let currency = 'USD';
    const rateEUR = 0.92;
    let cart = [];
    let isPanelOpen = true;

    function formatPrice(usdPrice) {
      if (currency === 'USD') return '$' + usdPrice.toFixed(2);
      return (usdPrice * rateEUR).toFixed(2) + ' €';
    }

    // Catálogo: búsqueda, categorías y renderizado de productos
    function renderCategories(filter = '') {
      const panel = document.getElementById('categories-panel');
      const lower = filter.toLowerCase().trim();

      const filtered = categories.filter(cat => {
        if (!lower) return true;
        const matchName = cat.name.toLowerCase().includes(lower);
        const matchRank = cat.ranks && cat.ranks.some(rank =>
          rank.name.toLowerCase().includes(lower)
        );
        const matchItem = cat.items && cat.items.some(item =>
          item.name.toLowerCase().includes(lower)
        );
        return matchName || matchRank || matchItem;
      });

      if (filtered.length === 0) {
        panel.innerHTML = `<div style="text-align:center;padding:24px 0;font-size:13px;color:#9ca3af;">No se encontraron paquetes para "${filter}"</div>`;
        return;
      }

      panel.innerHTML = filtered.map(cat => {
        const hasRanks = Boolean(cat.ranks);
        const hasItems = Boolean(cat.items);
        const isExpandable = hasRanks || hasItems;
        return `
          <div class="category-group ${isExpandable ? 'category-group-wide' : ''}">
            <button class="cat-btn" onclick="${isExpandable ? `toggleSub('${cat.id}')` : `showCategoryPackages('${cat.id}')`}">
              <div class="cat-left">
                <div class="cat-icon">${cat.icon}</div>
                <div>
                  <span class="cat-title">${cat.name}</span>
                  ${cat.badge ? `<span class="badge-pill font-pixel">${cat.badge}</span>` : ''}
                </div>
              </div>
              ${isExpandable
                ? `<svg id="chev-${cat.id}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2.5" style="transition:transform 0.2s"><polyline points="6 9 12 15 18 9"/></svg>`
                : (cat.comingSoon ? `<span style="font-size:12px;color:#fbbf24;">⏳</span>` : '')}
            </button>

            ${hasRanks ? `
              <div id="sub-${cat.id}" class="sub-container ${lower ? '' : 'hidden'}">
                ${cat.ranks.map(rank => `
                  <div class="rank-card ${rank.isMax ? 'is-max' : ''}">
                    <img class="rank-image" src="${rank.image}" alt="">
                    <div class="rank-header">
                      <div class="rank-name-wrap">
                        <span style="color:${rank.isMax ? '#ffb800' : '#fff'}">${rank.name}</span>
                      </div>
                      <span class="rank-price font-pixel">${formatPrice(rank.price)}</span>
                    </div>
                    <div class="rank-actions">
                      <button class="btn-gold" onclick="addToCart('${rank.id}', 'Rango ${rank.name} ${cat.rankType}', ${rank.price})">
                        CÓMPRALO
                      </button>
                      ${cat.rankType === 'TEMP' ? `
                        <button class="btn-sub font-pixel" onclick="addToCart('${rank.id}-sub', 'Rango ${rank.name} TEMP (suscripción)', ${rank.price})">
                          SUSCRÍBETE
                        </button>
                      ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            ${hasItems ? `
              <div id="sub-${cat.id}" class="sub-container ${lower ? '' : 'hidden'} item-list">
                <div class="extras-grid">
                  ${cat.items.map(item => `
                    <div class="extra-card">
                      <div>
                        ${item.svg}
                        <div class="extra-name">${item.name}</div>
                        <div class="extra-price font-pixel">${formatPrice(item.price)}</div>
                      </div>
                      <div class="extra-actions">
                        <button class="btn-gold font-pixel" style="font-size:10px;padding:7px 8px;" onclick="addToCart('${item.id}', '${item.name}', ${item.price})">
                          CÓMPRALO
                        </button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function toggleSub(catId) {
      const sub = document.getElementById('sub-' + catId);
      const chev = document.getElementById('chev-' + catId);
      if (!sub) return;
      sub.classList.toggle('hidden');
      chev.classList.toggle('rotate-180');
    }

    function showCategoryPackages(catId) {
      const cat = categories.find(c => c.id === catId);
      if (!cat) return;
      const container = document.getElementById('packages-container');
      const title = document.getElementById('packages-title');
      const grid = document.getElementById('packages-grid');
      title.textContent = cat.name;

      if (cat.comingSoon) {
        grid.innerHTML = `
          <div class="coming-soon-box">
            <div class="coming-icon">🔨</div>
            <h4 class="font-pixel" style="font-size:13px;color:#fcd34d;margin-bottom:6px;">BoxPvP — En proceso</h4>
            <p style="font-size:12px;color:#d1d5db;">BoxPvP está en proceso.</p>
          </div>`;
      } else if (cat.packages) {
        grid.innerHTML = cat.packages.map(pkg => `
          <div class="pkg-item">
            <div>
              <div style="font-size:13px;font-weight:700;color:#fff;">
                ${pkg.name}
                ${pkg.badge ? `<span class="badge-pill font-pixel">${pkg.badge}</span>` : ''}
              </div>
              <div class="font-pixel" style="font-size:12px;color:var(--gold);margin-top:4px;">${formatPrice(pkg.price)}</div>
            </div>
            <button class="btn-gold" style="width:auto;padding:8px 14px;" onclick="addToCart('${pkg.id}', '${pkg.name}', ${pkg.price})">Añadir</button>
          </div>
        `).join('');
      }
      container.classList.remove('hidden');
    }

    function clearPackageView() {
      document.getElementById('packages-container').classList.add('hidden');
    }

    function toggleCategoriesPanel() {
      const panel = document.getElementById('categories-panel');
      const chev = document.getElementById('shop-chevron');
      isPanelOpen = !isPanelOpen;
      panel.classList.toggle('hidden', !isPanelOpen);
      if (!isPanelOpen) clearPackageView();
      chev.classList.toggle('rotate-180', !isPanelOpen);
    }

    function handleSearch(val) {
      if (!isPanelOpen) toggleCategoriesPanel();
      renderCategories(val);
    }

    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        document.getElementById('search-input').focus();
      }
    });

    // Interacciones de moneda, IP, carrito y canjeos
    function toggleCurrency() {
      currency = currency === 'USD' ? 'EUR' : 'USD';
      document.getElementById('currency-btn').textContent = currency;
      renderCategories(document.getElementById('search-input').value);
      updateCartUI();
      showToast('Moneda cambiada a ' + currency);
    }

    function copyIP() {
      const ip = 'MC.SOLLARIS.NET';
      const el = document.createElement('textarea');
      el.value = ip;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
        showToast('¡IP ' + ip + ' copiada al portapapeles!');
      } catch (e) {
        showToast('IP: ' + ip);
      }
      document.body.removeChild(el);
    }

    function addToCart(id, name, price) {
      const existing = cart.find(i => i.id === id);
      if (existing) existing.qty += 1;
      else cart.push({ id, name, price, qty: 1 });
      updateCartUI();
      showToast(name + ' añadido al carrito');
    }

    function removeFromCart(id) {
      cart = cart.filter(i => i.id !== id);
      updateCartUI();
    }

    function updateCartUI() {
      const badge = document.getElementById('cart-badge');
      const count = cart.reduce((s, i) => s + i.qty, 0);
      if (count > 0) {
        badge.textContent = count;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }

      const body = document.getElementById('cart-items');
      if (cart.length === 0) {
        body.innerHTML = `<div style="text-align:center;padding:30px 0;color:#9ca3af;font-size:13px;">Tu carrito está vacío.</div>`;
      } else {
        body.innerHTML = cart.map(item => `
          <div class="cart-row">
            <div>
              <div style="font-size:13px;font-weight:700;">${item.name}</div>
              <div style="font-size:12px;color:#9ca3af;">${item.qty} × <span style="color:var(--gold);">${formatPrice(item.price)}</span></div>
            </div>
            <button onclick="removeFromCart('${item.id}')" style="background:transparent;border:0;color:#f87171;cursor:pointer;font-size:14px;padding:6px;">🗑</button>
          </div>
        `).join('');
      }
      const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
      document.getElementById('cart-total').textContent = formatPrice(total);
    }

    function openCart() {
      updateCartUI();
      document.getElementById('cart-modal').classList.add('open');
    }

    function closeCart() {
      document.getElementById('cart-modal').classList.remove('open');
    }

    function checkout() {
      if (cart.length === 0) {
        showToast('Añade productos antes de pagar');
        return;
      }
      showToast('Redirigiendo a la pasarela de pago...');
      closeCart();
    }

    function redeemCreatorCode() {
      const input = document.getElementById('creator-code-input');
      const code = input.value.trim().toUpperCase();
      if (!code) {
        showToast('Ingresa un código de creador válido');
        return;
      }
      showToast('¡Código "' + code + '" aplicado a tu apoyo!');
      input.value = '';
    }

    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-message').textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
    }

    // Efectos de fondo e inicialización
    // Nevadas animadas de fondo
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let particles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initParticles() {
      particles = [];
      const count = prefersReducedMotion ? 24 : Math.min(150, Math.max(55, Math.floor(window.innerWidth / 8)));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2.4 + 0.8,
          speedY: Math.random() * 1.3 + 0.55,
          drift: Math.random() * 0.55 + 0.15,
          phase: Math.random() * Math.PI * 2,
          rotation: Math.random() * Math.PI,
          rotationSpeed: (Math.random() - 0.5) * 0.025,
          opacity: Math.random() * 0.55 + 0.3
        });
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.y += p.speedY;
          p.phase += 0.015;
          p.x += Math.sin(p.phase) * p.drift;
          p.rotation += p.rotationSpeed;
          if (p.y > canvas.height + 10) { p.y = -10; p.x = Math.random() * canvas.width; }
          if (p.x > canvas.width + 10) p.x = -10;
          if (p.x < -10) p.x = canvas.width + 10;
        }
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = '#fff';
        if (p.size > 2.3) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          for (let arm = 0; arm < 3; arm++) {
            const angle = arm * Math.PI / 3;
            const dx = Math.cos(angle) * p.size * 1.6;
            const dy = Math.sin(angle) * p.size * 1.6;
            ctx.moveTo(-dx, -dy);
            ctx.lineTo(dx, dy);
          }
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!prefersReducedMotion) requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
    window.onload = () => {
      resizeCanvas();
      initParticles();
      animateParticles();
      renderCategories();
      updateCartUI();
    };
  