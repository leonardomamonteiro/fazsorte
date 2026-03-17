// ============================================
//   LOTERIAS BRASILEIRAS — script.js
// ============================================

// ── Constantes de dados ──────────────────────
const MESES = [
  'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
  'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
];

const TIMES = [
  'Flamengo','Corinthians','São Paulo','Palmeiras','Santos',
  'Grêmio','Internacional','Cruzeiro','Atlético-MG','Vasco',
  'Botafogo','Fluminense','Athletico-PR','Fortaleza','Ceará',
  'Sport','Bahia','Goiás','América-MG','Avaí'
];

const JOGOS = [
  'Flamengo','Palmeiras','Corinthians','São Paulo','Santos',
  'Grêmio','Internacional','Cruzeiro','Atlético-MG','Vasco',
  'Botafogo','Fluminense','Athletico-PR','Fortaleza','Ceará',
  'Sport','Bahia','Goiás','América-MG','Avaí','Bragantino','Cuiabá'
];

const RESULTADOS = ['Casa', 'Empate', 'Fora'];

// ── Definição das loterias ───────────────────
const LOTERIAS = [
  {
    id: 'megasena', name: 'Mega-Sena', icon: '🟢', cat: 'num',
    desc: '6 a 20 números de 1 a 60. Acerte 4, 5 ou 6 para ganhar.',
    badge: '1 a 60 · 6-20 números',
    config: [{ label: 'Qtd. de números', key: 'qty', min: 6, max: 20, val: 6 }],
    generate(cfg) {
      return { main: pick(cfg.qty, 1, 60), extra: [] };
    }
  },
  {
    id: 'lotofacil', name: 'Lotofácil', icon: '🟣', cat: 'num',
    desc: '15 a 20 números de 1 a 25. Acerte 11 a 15 para ganhar.',
    badge: '1 a 25 · 15-20 números',
    config: [{ label: 'Qtd. de números', key: 'qty', min: 15, max: 20, val: 15 }],
    generate(cfg) {
      return { main: pick(cfg.qty, 1, 25), extra: [] };
    }
  },
  {
    id: 'quina', name: 'Quina', icon: '🔵', cat: 'num',
    desc: '5 a 15 números de 1 a 80. Acerte 2 a 5 para ganhar.',
    badge: '1 a 80 · 5-15 números',
    config: [{ label: 'Qtd. de números', key: 'qty', min: 5, max: 15, val: 5 }],
    generate(cfg) {
      return { main: pick(cfg.qty, 1, 80), extra: [] };
    }
  },
  {
    id: 'lotomania', name: 'Lotomania', icon: '🟠', cat: 'num',
    desc: 'Exatamente 50 números de 1 a 100. Acerte 15-20 ou nenhum.',
    badge: '1 a 100 · 50 números fixos',
    config: [],
    generate() {
      return { main: pick(50, 1, 100), extra: [] };
    }
  },
  {
    id: 'duplasena', name: 'Dupla Sena', icon: '🔴', cat: 'num',
    desc: '6 a 15 números de 1 a 50. Dois sorteios por concurso.',
    badge: '1 a 50 · 6-15 números',
    config: [{ label: 'Qtd. de números', key: 'qty', min: 6, max: 15, val: 6 }],
    generate(cfg) {
      return {
        main: pick(cfg.qty, 1, 50),
        extra: pick(cfg.qty, 1, 50),
        extraLabel: '2° Sorteio'
      };
    }
  },
  {
    id: 'milionaria', name: '+Milionária', icon: '🔵', cat: 'num',
    desc: '6 números de 1 a 50 + 2 trevos de 1 a 6.',
    badge: '1-50 + Trevos 1-6',
    config: [],
    generate() {
      return {
        main: pick(6, 1, 50),
        extra: pick(2, 1, 6),
        extraLabel: 'Trevos',
        extraType: 'trevo'
      };
    }
  },
  {
    id: 'diasorte', name: 'Dia de Sorte', icon: '🟡', cat: 'num',
    desc: '7 a 15 números de 1 a 31 + um "Mês da Sorte".',
    badge: '1 a 31 · 7-15 números + Mês',
    config: [{ label: 'Qtd. de números', key: 'qty', min: 7, max: 15, val: 7 }],
    generate(cfg) {
      return {
        main: pick(cfg.qty, 1, 31),
        extra: [MESES[Math.floor(Math.random() * 12)]],
        extraLabel: 'Mês da Sorte',
        extraType: 'mes'
      };
    }
  },
  {
    id: 'supersete', name: 'Super Sete', icon: '🟢', cat: 'num',
    desc: '7 colunas com 1 número (0-9) cada. Acerte 3 a 7 colunas.',
    badge: '0 a 9 · 7 colunas',
    config: [],
    generate() {
      return {
        main: Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)),
        extra: [],
        type: 'supersete'
      };
    }
  },
  {
    id: 'loteca', name: 'Loteca', icon: '⚽', cat: 'esp',
    desc: 'Palpites para 14 jogos: Casa, Empate ou Fora.',
    badge: '14 jogos de futebol',
    config: [],
    generate() {
      const games = Array.from({ length: 14 }, () => {
        const t1 = JOGOS[Math.floor(Math.random() * JOGOS.length)];
        let t2;
        do { t2 = JOGOS[Math.floor(Math.random() * JOGOS.length)]; } while (t2 === t1);
        return { t1, t2, res: RESULTADOS[Math.floor(Math.random() * 3)] };
      });
      return { main: games, extra: [], type: 'loteca' };
    }
  },
  {
    id: 'timemania', name: 'Timemania', icon: '🏆', cat: 'esp',
    desc: '10 números de 1 a 80 + Time do Coração.',
    badge: '1 a 80 · 10 números + Time',
    config: [],
    generate() {
      return {
        main: pick(10, 1, 80),
        extra: [TIMES[Math.floor(Math.random() * TIMES.length)]],
        extraLabel: 'Time do Coração',
        extraType: 'time'
      };
    }
  }
];

// ── Estado da aplicação ──────────────────────
const history = [];
let selected  = null;
let cfgValues = {};

// ── Funções utilitárias ──────────────────────

/**
 * Sorteia `n` números únicos no intervalo [min, max], ordenados.
 */
function pick(n, min, max) {
  const pool = [];
  for (let i = min; i <= max; i++) pool.push(i);
  const out = [];
  while (out.length < n) {
    const idx = Math.floor(Math.random() * pool.length);
    out.push(pool.splice(idx, 1)[0]);
  }
  return out.sort((a, b) => a - b);
}

/**
 * Retorna o gradiente de cor de cada loteria.
 */
function ballColor(id) {
  const map = {
    megasena:   'linear-gradient(135deg,#209869,#0d5c3f)',
    lotofacil:  'linear-gradient(135deg,#9b2fc5,#5c1a78)',
    quina:      'linear-gradient(135deg,#3b73c8,#1e3f73)',
    lotomania:  'linear-gradient(135deg,#f5a623,#8a5e14)',
    duplasena:  'linear-gradient(135deg,#e03e3e,#7a1c1c)',
    milionaria: 'linear-gradient(135deg,#00bcd4,#005f6b)',
    diasorte:   'linear-gradient(135deg,#ff9800,#7a4800)',
    supersete:  'linear-gradient(135deg,#8bc34a,#3d6121)',
    loteca:     'linear-gradient(135deg,#607d8b,#2c3e50)',
    timemania:  'linear-gradient(135deg,#d32f2f,#6a0000)',
  };
  return map[id] || 'linear-gradient(135deg,#f5c518,#7a5e00)';
}

// ── Renderização dos cards ───────────────────

function renderCards() {
  const gridNum = document.getElementById('grid-num');
  const gridEsp = document.getElementById('grid-esp');

  LOTERIAS.forEach(l => {
    const card = document.createElement('div');
    card.className  = 'lottery-card';
    card.dataset.id = l.id;
    card.innerHTML  = `
      <div class="card-header">
        <div class="card-icon">${l.icon}</div>
        <div class="card-name">${l.name}</div>
      </div>
      <div class="card-desc">${l.desc}</div>
      <div class="card-badge">${l.badge}</div>
    `;
    card.onclick = () => selectLottery(l.id);
    (l.cat === 'num' ? gridNum : gridEsp).appendChild(card);
  });
}

// ── Seleção de loteria ───────────────────────

function selectLottery(id) {
  selected  = LOTERIAS.find(l => l.id === id);
  cfgValues = {};
  selected.config.forEach(c => (cfgValues[c.key] = c.val));

  // Atualiza estado visual dos cards
  document.querySelectorAll('.lottery-card').forEach(c => c.classList.remove('active'));
  document.querySelector(`.lottery-card[data-id="${id}"]`).classList.add('active');

  // Monta painel de configuração
  document.getElementById('configTitle').textContent = `⚙ Configurar — ${selected.name}`;

  const content = document.getElementById('configContent');
  if (selected.config.length === 0) {
    content.innerHTML = `<p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:0.5rem;">
      Esta loteria não tem configurações adicionais.
    </p>`;
  } else {
    content.innerHTML = selected.config.map(c => `
      <div class="config-row">
        <div class="config-label">${c.label}</div>
        <div class="slider-wrap">
          <input type="range" min="${c.min}" max="${c.max}" value="${c.val}"
            oninput="cfgValues['${c.key}']=+this.value;
                     document.getElementById('val_${c.key}').textContent=this.value">
          <div class="slider-value" id="val_${c.key}">${c.val}</div>
        </div>
      </div>
    `).join('');
  }

  const panel = document.getElementById('configPanel');
  panel.classList.add('visible');
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ── Geração dos números ──────────────────────

function generateNumbers() {
  if (!selected) return;

  const result  = selected.generate(cfgValues);
  const display = document.getElementById('numbersDisplay');
  const bg      = ballColor(selected.id);

  document.getElementById('resultName').textContent = selected.name;
  display.innerHTML = '';

  if (result.type === 'supersete') {
    renderSuperSete(display, result, bg);
  } else if (result.type === 'loteca') {
    renderLoteca(display, result);
  } else {
    renderDefault(display, result, bg);
  }

  saveHistory(result);

  const section = document.getElementById('resultSection');
  section.classList.add('visible');
  section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ── Renderers de resultado ───────────────────

function renderSuperSete(display, result, bg) {
  const wrap = document.createElement('div');
  wrap.className = 'numbers-wrap';
  result.main.forEach((n, i) => {
    const col  = document.createElement('div');
    col.className = 'supersete-col';
    col.innerHTML = `<div class="col-label">COL ${i + 1}</div>`;
    const ball = document.createElement('div');
    ball.className = 'ball';
    ball.style.cssText = `background:${bg}; color:white; animation-delay:${i * 0.07}s`;
    ball.textContent = n;
    col.appendChild(ball);
    wrap.appendChild(col);
  });
  display.appendChild(wrap);
}

function renderLoteca(display, result) {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

  result.main.forEach((g, i) => {
    const row = document.createElement('div');
    row.style.cssText = `display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;
      animation:slideIn 0.3s both;animation-delay:${i * 0.05}s`;

    const num = document.createElement('span');
    num.style.cssText = 'font-family:JetBrains Mono,monospace;font-size:0.7rem;color:var(--text-muted);min-width:20px;';
    num.textContent = `${i + 1}.`;

    const label = document.createElement('span');
    label.style.cssText = 'font-size:0.8rem;color:var(--text);flex:1;min-width:180px;';
    label.textContent = `${g.t1} × ${g.t2}`;

    const res = document.createElement('div');
    const resClass = g.res === 'Casa' ? 'win' : g.res === 'Empate' ? 'draw' : 'loss';
    res.className = `ball football-result ${resClass}`;
    res.style.animationDelay = `${i * 0.06}s`;
    res.textContent = g.res;

    row.append(num, label, res);
    wrap.appendChild(row);
  });
  display.appendChild(wrap);
}

function renderDefault(display, result, bg) {
  // Label se houver extras
  if (result.extraLabel && result.main.length > 0) {
    const lbl = document.createElement('div');
    lbl.className   = 'section-label';
    lbl.textContent = 'Números';
    display.appendChild(lbl);
  }

  // Números principais
  const mainWrap = document.createElement('div');
  mainWrap.className = 'numbers-wrap';
  result.main.forEach((n, i) => {
    const ball = document.createElement('div');
    ball.className = 'ball';
    ball.style.cssText = `background:${bg}; color:white; animation-delay:${i * 0.07}s`;
    ball.textContent = String(n).padStart(2, '0');
    mainWrap.appendChild(ball);
  });
  display.appendChild(mainWrap);

  // Extras (trevos, mês, time, 2° sorteio)
  if (result.extra && result.extra.length > 0) {
    const lbl = document.createElement('div');
    lbl.className   = 'section-label';
    lbl.textContent = result.extraLabel || 'Extra';
    display.appendChild(lbl);

    const extraWrap = document.createElement('div');
    extraWrap.className   = 'numbers-wrap';
    extraWrap.style.marginTop = '1rem';

    result.extra.forEach((n, i) => {
      const ball = document.createElement('div');
      ball.style.animationDelay = `${(result.main.length + i) * 0.07}s`;

      if (result.extraType === 'trevo') {
        ball.className   = 'ball trevo-ball';
        ball.textContent = String(n).padStart(2, '0');
      } else if (result.extraType === 'mes') {
        ball.className   = 'ball mes-ball';
        ball.textContent = n;
      } else if (result.extraType === 'time') {
        ball.className   = 'ball time-ball';
        ball.textContent = n;
      } else {
        ball.className = 'ball';
        ball.style.background = bg;
        ball.style.color = 'white';
        ball.textContent = String(n).padStart(2, '0');
      }
      extraWrap.appendChild(ball);
    });
    display.appendChild(extraWrap);
  }
}

// ── Histórico ────────────────────────────────

function saveHistory(result) {
  const ts = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  let numStr = '';

  if (result.type === 'loteca') {
    numStr = result.main
      .map(g => `${g.t1.split('-')[0]} ${g.res[0]} ${g.t2.split('-')[0]}`)
      .slice(0, 5).join(' · ') + '...';
  } else if (result.type === 'supersete') {
    numStr = result.main.join('-');
  } else {
    numStr = result.main.join(', ');
    if (result.extra && result.extra.length > 0 && result.extraLabel !== '2° Sorteio') {
      numStr += ` + ${result.extra.join(', ')}`;
    }
  }

  history.unshift({ name: selected.name, nums: numStr, time: ts });
  if (history.length > 8) history.pop();
  renderHistory();
}

function renderHistory() {
  const list = document.getElementById('historyList');
  if (history.length === 0) {
    list.innerHTML = '<div class="no-history">Nenhum sorteio realizado ainda.</div>';
    return;
  }
  list.innerHTML = history.map(h => `
    <div class="history-item">
      <span style="color:var(--accent)">${h.name}</span>
      <span class="history-nums">${h.nums}</span>
      <span style="color:var(--text-muted);font-size:0.6rem;">${h.time}</span>
    </div>
  `).join('');
}

function clearHistory() {
  history.length = 0;
  renderHistory();
}

// ── Copiar números ────────────────────────────

function copyNumbers() {
  const balls = document.querySelectorAll('#numbersDisplay .ball');
  const nums  = Array.from(balls).map(b => b.textContent.trim()).join(', ');
  navigator.clipboard.writeText(`${selected?.name}: ${nums}`).then(() => {
    const btn = document.querySelector('.copy-btn');
    btn.textContent = '✓ Copiado!';
    setTimeout(() => (btn.textContent = '📋 Copiar'), 2000);
  });
}

// ── Inicialização ─────────────────────────────
renderCards();
renderHistory();
