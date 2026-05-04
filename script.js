/* =============================================
   CAMAÇARI ATIVA – script.js
   Protótipo Front-end com LocalStorage
   ============================================= */

// ─── DADOS INICIAIS ───────────────────────────────────────────────
const ACOES_SEED = [
  {
    id: 1, nome: "Mutirão de Limpeza da Praia de Abrantes",
    desc: "Recolhimento de resíduos sólidos na faixa de areia e área de restinga. Trazemos sacos, luvas e materiais. Venha de roupa confortável!",
    bairro: "Abrantes", tipo: "Limpeza", data: "2025-06-14", hora: "07:30",
    local: "Acesso Principal da Praia de Abrantes", vagas: 80, participantes: 47,
    status: "ativa", impacto: { lixo: 350, arvores: 0, areas: 1200 }
  },
  {
    id: 2, nome: "Plantio de Mudas no Parque do Centro",
    desc: "Arborização urbana com espécies nativas da Mata Atlântica. Mudas fornecidas pela Secretaria do Meio Ambiente.",
    bairro: "Centro", tipo: "Plantio", data: "2025-06-21", hora: "06:00",
    local: "Parque Municipal, Av. Jorge Amado", vagas: 50, participantes: 31,
    status: "ativa", impacto: { lixo: 0, arvores: 40, areas: 2000 }
  },
  {
    id: 3, nome: "Revitalização da Praça do Portão",
    desc: "Pintura de meios-fios, bancos e brinquedos, além de limpeza e replantio do jardim central. Trazemos ferramentas!",
    bairro: "Portão", tipo: "Manutenção", data: "2025-06-28", hora: "08:00",
    local: "Praça Rui Barbosa, s/n – Portão", vagas: 40, participantes: 22,
    status: "ativa", impacto: { lixo: 80, arvores: 5, areas: 600 }
  },
  {
    id: 4, nome: "Oficina de Reciclagem para Jovens",
    desc: "Educação ambiental com atividades lúdicas para crianças e adolescentes sobre reciclagem e sustentabilidade.",
    bairro: "Novo Horizonte", tipo: "Educação", data: "2025-07-05", hora: "09:00",
    local: "CRAS Novo Horizonte – Rua das Flores, 200", vagas: 60, participantes: 58,
    status: "ativa", impacto: { lixo: 0, arvores: 0, areas: 0 }
  },
  {
    id: 5, nome: "Caminhada pela Saúde em Monte Gordo",
    desc: "Atividade física comunitária com orientação de educadores físicos, aferição de pressão e distribuição de material educativo.",
    bairro: "Monte Gordo", tipo: "Saúde", data: "2025-07-12", hora: "06:30",
    local: "Orla de Monte Gordo – ponto de encontro: quiosque nº 3", vagas: 120, participantes: 75,
    status: "ativa", impacto: { lixo: 0, arvores: 0, areas: 0 }
  },
  {
    id: 6, nome: "Limpeza do Canal da Barra do Jacuípe",
    desc: "Retirada de entulho e resíduos das margens do canal em parceria com a Secretaria de Infraestrutura.",
    bairro: "Barra do Jacuípe", tipo: "Limpeza", data: "2025-05-10", hora: "07:00",
    local: "Margem do Canal, perto da ponte principal", vagas: 60, participantes: 60,
    status: "concluida", impacto: { lixo: 520, arvores: 0, areas: 800 }
  },
  {
    id: 7, nome: "Horta Comunitária no Dias d'Ávila",
    desc: "Construção e implantação de uma horta comunitária com irrigação por gotejamento, beneficiando famílias do entorno.",
    bairro: "Dias d'Ávila", tipo: "Plantio", data: "2025-05-17", hora: "07:30",
    local: "Terreno comunitário – Rua B, Jd. das Pedras", vagas: 30, participantes: 30,
    status: "concluida", impacto: { lixo: 20, arvores: 15, areas: 300 }
  },
  {
    id: 8, nome: "Torneio de Futebol Solidário",
    desc: "Torneio social nos campinhos do bairro, com arrecadação de alimentos e integração entre comunidades.",
    bairro: "Centro", tipo: "Esporte", data: "2025-07-19", hora: "08:00",
    local: "Campo Society Municipal – Av. Central", vagas: 100, participantes: 43,
    status: "ativa", impacto: { lixo: 0, arvores: 0, areas: 0 }
  }
];

const RANKING_SEED = [
  { id: "r1", nome: "Ana Lima",       pts: 340, part: 7,  avatar: "👩" },
  { id: "r2", nome: "Carlos Souza",   pts: 280, part: 6,  avatar: "👨" },
  { id: "r3", nome: "Mariana Brito",  pts: 240, part: 5,  avatar: "👩‍🦱" },
  { id: "r4", nome: "João Ferreira",  pts: 200, part: 4,  avatar: "🧑" },
  { id: "r5", nome: "Paula Santos",   pts: 160, part: 3,  avatar: "👩‍🦳" },
  { id: "r6", nome: "Raimundo Costa", pts: 120, part: 2,  avatar: "👴" },
  { id: "r7", nome: "Fernanda Neves", pts: 80,  part: 2,  avatar: "👧" },
];

// ─── ESTADO DA APLICAÇÃO ──────────────────────────────────────────
let state = {
  acoes: [],
  participacoes: [],   // IDs das ações que o user participou
  ranking: [],
  meuPts: 0,
};

function loadState() {
  try {
    const saved = localStorage.getItem("camacari_ativa");
    if (saved) {
      const s = JSON.parse(saved);
      state.acoes = s.acoes || ACOES_SEED;
      state.participacoes = s.participacoes || [];
      state.ranking = s.ranking || RANKING_SEED;
      state.meuPts = s.meuPts || 0;
    } else {
      state.acoes = JSON.parse(JSON.stringify(ACOES_SEED));
      state.ranking = JSON.parse(JSON.stringify(RANKING_SEED));
    }
  } catch(e) {
    state.acoes = JSON.parse(JSON.stringify(ACOES_SEED));
    state.ranking = JSON.parse(JSON.stringify(RANKING_SEED));
  }
}

function saveState() {
  localStorage.setItem("camacari_ativa", JSON.stringify(state));
}

// ─── NAVEGAÇÃO ────────────────────────────────────────────────────
function showScreen(name, id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));

  const el = document.getElementById('screen-' + name);
  if (el) el.classList.add('active');

  const link = document.querySelector(`[data-screen="${name}"]`);
  if (link) link.classList.add('active');

  if (name === 'dashboard') renderAcoes();
  if (name === 'detalhe' && id !== undefined) renderDetalhe(id);
  if (name === 'impacto') renderImpacto();
  if (name === 'ranking') renderRanking();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

// ─── HELPER: COR POR TIPO ─────────────────────────────────────────
function tipoClass(tipo) {
  const map = { "Limpeza":"tipo-limpeza","Plantio":"tipo-plantio","Manutenção":"tipo-manutencao",
    "Educação":"tipo-educacao","Saúde":"tipo-saude","Esporte":"tipo-esporte" };
  return map[tipo] || "tipo-default";
}

function tipoEmoji(tipo) {
  const map = { "Limpeza":"🧹","Plantio":"🌱","Manutenção":"🔧","Educação":"📚","Saúde":"💊","Esporte":"⚽" };
  return map[tipo] || "📌";
}

function formatData(d) {
  if (!d) return "–";
  const [y,m,day] = d.split("-");
  return `${day}/${m}/${y}`;
}

function pct(p, v) { return v > 0 ? Math.min(100, Math.round((p / v) * 100)) : 0; }

// ─── DASHBOARD ───────────────────────────────────────────────────
function renderAcoes() {
  const bairro = document.getElementById('filter-bairro').value;
  const tipo   = document.getElementById('filter-tipo').value;
  const busca  = document.getElementById('filter-search').value.toLowerCase();

  const ativas = state.acoes.filter(a => a.status === 'ativa');

  let filtered = state.acoes.filter(a => {
    if (bairro && a.bairro !== bairro) return false;
    if (tipo && a.tipo !== tipo) return false;
    if (busca && !a.nome.toLowerCase().includes(busca) && !a.desc.toLowerCase().includes(busca)) return false;
    return true;
  });

  // stats hero
  document.getElementById('stat-ativas').textContent = ativas.length;
  document.getElementById('stat-participantes').textContent =
    state.acoes.reduce((s,a) => s + a.participantes, 0);
  document.getElementById('stat-concluidas').textContent =
    state.acoes.filter(a => a.status === 'concluida').length;

  const grid = document.getElementById('acoes-grid');

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <div class="es-icon">🔍</div>
      <h3>Nenhuma ação encontrada</h3>
      <p>Tente ajustar os filtros ou crie uma nova ação.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(a => {
    const concluida = a.status === 'concluida';
    const jaParticipei = state.participacoes.includes(a.id);
    return `
    <div class="acao-card" onclick="showScreen('detalhe', ${a.id})">
      <div class="acao-card-top ${tipoClass(a.tipo)}"></div>
      <div class="acao-card-body">
        <div class="acao-badges">
          <span class="badge badge-tipo">${tipoEmoji(a.tipo)} ${a.tipo}</span>
          <span class="badge badge-bairro">📍 ${a.bairro}</span>
          ${concluida ? '<span class="badge badge-concluida">✅ Concluída</span>' : ''}
          ${jaParticipei ? '<span class="badge" style="background:#EDE9FE;color:#5B21B6">⭐ Participei</span>' : ''}
        </div>
        <div class="acao-title">${a.nome}</div>
        <div class="acao-desc">${a.desc}</div>
        <div class="acao-meta">
          <div class="acao-meta-item">📅 ${formatData(a.data)}</div>
          <div class="acao-meta-item">⏰ ${a.hora}</div>
        </div>
        <div class="acao-footer">
          <div class="participantes-bar-wrap">
            <div class="part-label">${a.participantes} / ${a.vagas} participantes</div>
            <div class="part-bar"><div class="part-fill" style="width:${pct(a.participantes, a.vagas)}%"></div></div>
          </div>
          <button class="btn-ver">Ver →</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ─── DETALHE ─────────────────────────────────────────────────────
function renderDetalhe(id) {
  const a = state.acoes.find(x => x.id === id);
  if (!a) return;
  const jaParticipei = state.participacoes.includes(a.id);
  const concluida = a.status === 'concluida';
  const lotada = a.participantes >= a.vagas;

  let btnLabel = "✅ Participar desta ação";
  let btnDisabled = "";
  if (jaParticipei) { btnLabel = "⭐ Você já está participando!"; btnDisabled = "disabled"; }
  else if (concluida) { btnLabel = "Ação concluída"; btnDisabled = "disabled"; }
  else if (lotada) { btnLabel = "Vagas esgotadas"; btnDisabled = "disabled"; }

  document.getElementById('detalhe-content').innerHTML = `
    <div class="detalhe-banner ${tipoClass(a.tipo)}"></div>
    <div class="detalhe-body">
      <div class="detalhe-header">
        <div class="detalhe-badges">
          <span class="badge badge-tipo">${tipoEmoji(a.tipo)} ${a.tipo}</span>
          <span class="badge badge-bairro">📍 ${a.bairro}</span>
          ${concluida ? '<span class="badge badge-concluida">✅ Ação Concluída</span>' : ''}
        </div>
        <div class="detalhe-title">${a.nome}</div>
        <div class="detalhe-desc">${a.desc}</div>
      </div>

      <div class="detalhe-info-grid">
        <div class="info-box"><div class="info-box-label">📅 Data</div><div class="info-box-val">${formatData(a.data)}</div></div>
        <div class="info-box"><div class="info-box-label">⏰ Horário</div><div class="info-box-val">${a.hora}</div></div>
        <div class="info-box"><div class="info-box-label">📍 Local</div><div class="info-box-val">${a.local}</div></div>
        <div class="info-box"><div class="info-box-label">🎟 Vagas</div><div class="info-box-val">${a.vagas - a.participantes} restantes</div></div>
      </div>

      <div class="detalhe-part">
        <div class="part-count">${a.participantes} <span>de ${a.vagas} participantes</span></div>
        <div class="part-bar" style="margin-top:10px;height:8px">
          <div class="part-fill" style="width:${pct(a.participantes, a.vagas)}%"></div>
        </div>
      </div>

      <button class="btn-participar" ${btnDisabled} onclick="participar(${a.id})">${btnLabel}</button>
    </div>`;
}

// ─── PARTICIPAÇÃO ─────────────────────────────────────────────────
function participar(id) {
  const a = state.acoes.find(x => x.id === id);
  if (!a || state.participacoes.includes(id)) return;

  a.participantes++;
  state.participacoes.push(id);
  state.meuPts += 50;

  // atualiza ranking (usuário "Você")
  const meIdx = state.ranking.findIndex(r => r.id === "me");
  if (meIdx === -1) {
    state.ranking.push({ id:"me", nome:"Você", pts: state.meuPts, part: 1, avatar:"🙋" });
  } else {
    state.ranking[meIdx].pts = state.meuPts;
    state.ranking[meIdx].part++;
  }

  state.ranking.sort((a, b) => b.pts - a.pts);
  saveState();

  document.getElementById('nav-pts').textContent = state.meuPts;
  showToast(`🎉 Participação confirmada! +50 pontos`);
  renderDetalhe(id);
}

// ─── IMPACTO ─────────────────────────────────────────────────────
function renderImpacto() {
  const concluidas = state.acoes.filter(a => a.status === 'concluida');
  let lixo = 0, arvores = 0, pessoas = 0, areas = 0;
  concluidas.forEach(a => {
    lixo += a.impacto.lixo || 0;
    arvores += a.impacto.arvores || 0;
    pessoas += a.participantes;
    areas += a.impacto.areas || 0;
  });

  animCount('imp-lixo', lixo, ' kg');
  animCount('imp-arvores', arvores, '');
  animCount('imp-pessoas', pessoas, '');
  animCount('imp-areas', areas, ' m²');

  document.getElementById('lista-concluidas').innerHTML = concluidas.length === 0
    ? '<p style="color:var(--text-light)">Nenhuma ação concluída ainda.</p>'
    : concluidas.map(a => `
      <div class="concluida-item">
        <div class="concluida-check">✓</div>
        <div class="concluida-info">
          <div class="concluida-nome">${a.nome}</div>
          <div class="concluida-meta">${a.bairro} · ${formatData(a.data)} · ${a.participantes} participantes</div>
        </div>
        <div class="concluida-pts">+50 pts</div>
      </div>`).join('');
}

function animCount(elId, target, suffix) {
  const el = document.getElementById(elId);
  if (!el) return;
  let cur = 0; const step = Math.max(1, Math.ceil(target / 40));
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = cur + suffix;
    if (cur >= target) clearInterval(t);
  }, 30);
}

// ─── RANKING ─────────────────────────────────────────────────────
function renderRanking() {
  const sorted = [...state.ranking].sort((a,b) => b.pts - a.pts);
  const meIdx = sorted.findIndex(r => r.id === "me");

  // Meu perfil
  const posLabel = meIdx === -1 ? "–" : `#${meIdx + 1}`;
  document.getElementById('meu-perfil').innerHTML = `
    <div class="perfil-avatar">🙋</div>
    <div class="perfil-info">
      <div class="perfil-name">Você</div>
      <div class="perfil-pts">${state.meuPts} pontos · ${state.participacoes.length} participações</div>
    </div>
    <div class="perfil-pos">${posLabel}</div>`;

  const medalha = ['🥇','🥈','🥉'];
  const posClass = ['gold','silver','bronze'];

  document.getElementById('ranking-list').innerHTML = sorted.map((r, i) => `
    <div class="ranking-item ${r.id === 'me' ? 'me' : ''}">
      <div class="rank-pos ${posClass[i] || ''}">${i + 1}</div>
      <div class="rank-avatar">${r.avatar}</div>
      <div class="rank-info">
        <div class="rank-name">${r.nome}${r.id === 'me' ? ' <span style="font-size:11px;color:var(--blue)">(você)</span>' : ''}</div>
        <div class="rank-sub">${r.part} participaç${r.part === 1 ? 'ão' : 'ões'}</div>
      </div>
      <div class="rank-pts">${r.pts} pts</div>
      <div class="rank-badge">${medalha[i] || ''}</div>
    </div>`).join('');
}

// ─── CRIAR AÇÃO (ADMIN) ──────────────────────────────────────────
function criarAcao() {
  const nome  = document.getElementById('f-nome').value.trim();
  const desc  = document.getElementById('f-desc').value.trim();
  const bairro= document.getElementById('f-bairro').value;
  const tipo  = document.getElementById('f-tipo').value;
  const data  = document.getElementById('f-data').value;
  const hora  = document.getElementById('f-hora').value;
  const local = document.getElementById('f-local').value.trim();
  const vagas = parseInt(document.getElementById('f-vagas').value) || 50;
  const msg   = document.getElementById('form-msg');

  msg.className = 'form-msg';

  if (!nome || !desc || !bairro || !tipo || !data || !hora || !local) {
    msg.textContent = '⚠️ Preencha todos os campos obrigatórios.';
    msg.className = 'form-msg error';
    return;
  }

  const newId = Math.max(...state.acoes.map(a => a.id)) + 1;
  state.acoes.push({
    id: newId, nome, desc, bairro, tipo, data, hora, local, vagas,
    participantes: 0, status: 'ativa',
    impacto: { lixo: 0, arvores: 0, areas: 0 }
  });
  saveState();

  msg.textContent = '✅ Ação publicada com sucesso!';
  msg.className = 'form-msg success';

  // limpa form
  ['f-nome','f-desc','f-bairro','f-tipo','f-data','f-hora','f-local','f-vagas'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  showToast('🎯 Nova ação publicada!');
  setTimeout(() => showScreen('dashboard'), 1800);
}

// ─── TOAST ────────────────────────────────────────────────────────
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3000);
}

// ─── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  document.getElementById('nav-pts').textContent = state.meuPts;
  showScreen('dashboard');
});