    // Generadores de iconos y datos del catálogo
    function makeFeatherSVG(c1, c2, glow, label) {
      const id = label.replace(/\s+/g, '');
      return `
        <svg viewBox="0 0 80 88" width="66" height="72" style="margin:0 auto;display:block;filter:drop-shadow(0 0 8px ${glow})">
          <defs>
            <linearGradient id="fg-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${c1}"/>
              <stop offset="100%" stop-color="${c2}"/>
            </linearGradient>
          </defs>
          <path d="M40 4 L66 16 L62 52 L40 68 L18 52 L14 16 Z" fill="#12141a" stroke="url(#fg-${id})" stroke-width="3"/>
          <path d="M40 10 L60 20 L57 48 L40 61 L23 48 L20 20 Z" fill="${glow}" fill-opacity="0.16"/>
          <path d="M52 16 C38 18 27 30 24 47 L29 49 C34 38 44 29 54 24 C50 32 42 40 32 46 L35 50 C47 43 56 32 58 18 Z" fill="url(#fg-${id})" stroke="#fff" stroke-width="0.7" stroke-opacity="0.6"/>
          <path d="M22 52 L49 23" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
          <rect x="8" y="60" width="64" height="18" rx="5" fill="#0d0e12" stroke="url(#fg-${id})" stroke-width="2"/>
          <text x="40" y="72.5" text-anchor="middle" fill="#fff" font-family="ui-monospace, monospace" font-size="9" font-weight="800">${label}</text>
        </svg>`;
    }

    function makeProtectionSVG(c1, c2, glow) {
      const uid = c1.replace('#', '');
      return `
        <svg viewBox="0 0 80 80" width="64" height="64" style="margin:0 auto;display:block;filter:drop-shadow(0 0 8px ${glow})">
          <defs>
            <linearGradient id="pg-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${c1}"/>
              <stop offset="100%" stop-color="${c2}"/>
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="32" fill="${glow}" fill-opacity="0.14" stroke="url(#pg-${uid})" stroke-width="3.5"/>
          <polygon points="40,4 45,10 40,16 35,10" fill="${c1}"/>
          <polygon points="40,64 45,70 40,76 35,70" fill="${c1}"/>
          <polygon points="4,40 10,35 16,40 10,45" fill="${c1}"/>
          <polygon points="64,40 70,35 76,40 70,45" fill="${c1}"/>
          <polygon points="40,17 60,28 60,51 40,62 20,51 20,28" fill="#0f172a" fill-opacity="0.55" stroke="${c1}" stroke-width="2"/>
          <polygon points="40,22 53,36 40,56 27,36" fill="url(#pg-${uid})" stroke="#fff" stroke-width="1" stroke-opacity="0.7"/>
        </svg>`;
    }

    function makeKeySVG(c1, c2, glow, innerType) {
      const uid = c1.replace('#', '') + innerType;
      let inner = '';
      if (innerType === 'comet') inner = `<path d="M27 33 L49 17" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round"/><circle cx="29" cy="31" r="4.5" fill="#e0f2fe"/>`;
      else if (innerType === 'red') inner = `<circle cx="40" cy="26" r="11" fill="#dc2626"/><circle cx="37" cy="23" r="4" fill="#fca5a5" opacity="0.65"/>`;
      else if (innerType === 'sun') inner = `<circle cx="40" cy="26" r="11" fill="#f59e0b"/><circle cx="40" cy="26" r="7" fill="#fef08a"/>`;
      else if (innerType === 'dust') inner = `<circle cx="40" cy="26" r="10" fill="#a21caf" opacity="0.6"/><polygon points="40,14 43,23 52,26 43,29 40,38 37,29 28,26 37,23" fill="#f5d0fe"/>`;
      else if (innerType === 'nebula') inner = `<circle cx="40" cy="26" r="11" fill="#1e1b4b"/><path d="M31 26 Q40 14 49 26 Q40 38 31 26" fill="none" stroke="#818cf8" stroke-width="2.5"/><circle cx="40" cy="26" r="3.5" fill="#e0e7ff"/>`;
      else if (innerType === 'blackhole') inner = `<circle cx="40" cy="26" r="12" fill="none" stroke="#c084fc" stroke-width="3"/><circle cx="40" cy="26" r="7.5" fill="#050507" stroke="#e9d5ff" stroke-width="1"/>`;
      else inner = `<polygon points="40,12 43,22 54,26 43,30 40,40 37,30 26,26 37,22" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1"/>`;

      return `
        <svg viewBox="0 0 80 96" width="60" height="72" style="margin:0 auto;display:block;filter:drop-shadow(0 0 8px ${glow})">
          <defs>
            <linearGradient id="kg-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c1}"/>
              <stop offset="100%" stop-color="${c2}"/>
            </linearGradient>
          </defs>
          <rect x="35" y="45" width="10" height="44" rx="2" fill="url(#kg-${uid})" stroke="#0b0d12" stroke-width="2"/>
          <polygon points="45,62 57,62 59,68 45,70" fill="url(#kg-${uid})" stroke="#0b0d12" stroke-width="1.5"/>
          <polygon points="45,73 55,73 57,79 45,81" fill="url(#kg-${uid})" stroke="#0b0d12" stroke-width="1.5"/>
          <circle cx="40" cy="26" r="20" fill="#0d111a" stroke="url(#kg-${uid})" stroke-width="5"/>
          ${inner}
          <polygon points="40,2 45,7 40,12 35,7" fill="${c1}" stroke="#0b0d12" stroke-width="1"/>
          <polygon points="40,40 45,45 40,50 35,45" fill="${c1}" stroke="#0b0d12" stroke-width="1"/>
          <polygon points="16,26 21,21 26,26 21,31" fill="${c1}" stroke="#0b0d12" stroke-width="1"/>
          <polygon points="54,26 59,21 64,26 59,31" fill="${c1}" stroke="#0b0d12" stroke-width="1"/>
        </svg>`;
    }

    const rankProducts = [
      { id: 'astra', name: 'Astra', tempPrice: 3.63, permPrice: 6.05 },
      { id: 'hyperion', name: 'Hyperion', tempPrice: 7.26, permPrice: 12.10 },
      { id: 'nebula', name: 'Nebula', tempPrice: 10.89, permPrice: 18.15 },
      { id: 'pulsar', name: 'Pulsar', tempPrice: 14.52, permPrice: 20.00 },
      { id: 'magnetar', name: 'Magnetar', tempPrice: 18.15, permPrice: 30.25 },
      { id: 'supernova', name: 'Supernova', tempPrice: 21.78, permPrice: 36.30 },
      { id: 'quasar', name: 'Quasar', tempPrice: 21.00, permPrice: 42.35 },
      { id: 'sollaris', name: 'Sollaris', tempPrice: 29.04, permPrice: 48.40, isMax: true }
    ];

    function makeRankCategory(id, name, priceKey, isTemporary) {
      return {
        id,
        name,
        icon: '👑',
        rankType: isTemporary ? 'TEMP' : 'PERM',
        ranks: rankProducts.map(rank => ({
          id: `${rank.id}-${id}`,
          name: rank.name,
          image: `assets/ranks/${rank.id}.png`,
          price: rank[priceKey],
          isMax: Boolean(rank.isMax)
        }))
      };
    }

    const categories = [
      makeRankCategory('ranks-temp', 'RANGOS - TEMP', 'tempPrice', true),
      makeRankCategory('ranks-perm', 'RANGOS - PERM', 'permPrice', false),
      {
        id: 'commands',
        name: 'COMANDOS',
        icon: '🪶',
        items: [
          { id: 'fly-7d', name: 'FLY 7D', price: 2.42, svg: makeFeatherSVG('#38bdf8', '#1d4ed8', 'rgba(56,189,248,0.55)', '7 DÍAS') },
          { id: 'fly-15d', name: 'FLY 15D', price: 6.05, svg: makeFeatherSVG('#c084fc', '#6d28d9', 'rgba(192,132,252,0.55)', '15 DÍAS') },
          { id: 'fly-30d', name: 'FLY 30D', price: 12.10, svg: makeFeatherSVG('#fde047', '#d97706', 'rgba(250,204,21,0.55)', '30 DÍAS') },
          { id: 'fly-forever', name: 'FLY FOREVER', price: 18.15, svg: makeFeatherSVG('#f87171', '#b91c1c', 'rgba(248,113,113,0.55)', 'PERM.') }
        ]
      },
      {
        id: 'protections',
        name: 'PROTECCIONES',
        icon: '🛡️',
        items: [
          { id: 'prot-diamond', name: 'DIAMOND', price: 18.15, svg: makeProtectionSVG('#38bdf8', '#0284c7', 'rgba(56,189,248,0.55)') },
          { id: 'prot-emerald', name: 'EMERALD', price: 24.20, svg: makeProtectionSVG('#4ade80', '#15803d', 'rgba(74,222,128,0.55)') }
        ]
      },
      {
        id: 'keys',
        name: 'LLAVES',
        icon: '🗝️',
        items: [
          { id: 'key-cometa', name: 'COMETA', price: 2.42, svg: makeKeySVG('#38bdf8', '#0369a1', 'rgba(56,189,248,0.5)', 'comet') },
          { id: 'key-enana-roja', name: 'ENANA ROJA', price: 6.05, svg: makeKeySVG('#f87171', '#991b1b', 'rgba(239,68,68,0.5)', 'red') },
          { id: 'key-gigante-naranja', name: 'GIGANTE NARANJA', price: 9.68, svg: makeKeySVG('#fb923c', '#c2410c', 'rgba(251,146,60,0.5)', 'sun') },
          { id: 'key-polvo-comico', name: 'POLVO CÓMICO', price: 13.31, svg: makeKeySVG('#e879f9', '#86198f', 'rgba(232,121,249,0.5)', 'dust') },
          { id: 'key-nebula', name: 'NEBULA', price: 16.94, svg: makeKeySVG('#818cf8', '#312e81', 'rgba(129,140,248,0.5)', 'nebula') },
          { id: 'key-ton-618', name: 'TON-618', price: 20.57, svg: makeKeySVG('#a855f7', '#581c87', 'rgba(168,85,247,0.5)', 'blackhole') },
          { id: 'key-sollaris', name: 'SOLLARIS', price: 24.20, svg: makeKeySVG('#7dd3fc', '#1d4ed8', 'rgba(125,211,252,0.6)', 'sollaris') }
        ]
      },
      {
        id: 'boxpvp',
        name: 'BoxPvP',
        badge: 'EN PROCESO',
        icon: '⚔️',
        comingSoon: true
      }
    ];

