import {
  db, doc, addDoc, updateDoc, deleteDoc, getDocs, writeBatch,
  collection, query, where, onSnapshot, serverTimestamp
} from './firebase-config.js';
import {
  REGRAS_PADRAO,
  PERICIAS_LIVRO,
  RAIZES_PADRAO,
  PROFISSOES_LIVRO,
  PASSATEMPOS_PADRAO,
  ARVORES_PADRAO,
  armaUsaPotencia,
  rolarFormulaDados
} from './sistema-padrao.js';

const ATRIBUTOS = [
  ['potencia', 'POT', 'Potência', '#f87171'],
  ['vigor', 'VIG', 'Vigor', '#f87171'],
  ['destreza', 'DES', 'Destreza', '#f87171'],
  ['percepcao', 'PER', 'Percepção', '#60a5fa'],
  ['erudicao', 'ERU', 'Erudição', '#60a5fa'],
  ['autoridade', 'AUT', 'Autoridade', '#c084fc'],
  ['impeto', 'ÍMP', 'Ímpeto', '#c084fc']
];

const ESTRUTURA_RECURSOS = [
  ['hp', 'HP', '#d64545'],
  ['san', 'SAN', '#9b59d0'],
  ['pef', 'PE-F', '#e0a030'],
  ['pem', 'PE-M', '#3da5d9']
];

const BONUS_ORFAO = RAIZES_PADRAO['Órfão'] || [2, -2, 2, 2];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

function siglaAttr(chave) {
  return ATRIBUTOS.find(a => a[0] === chave)?.[1] || String(chave || '').toUpperCase().slice(0, 3);
}

function normalizarCondicaoFamiliar(tipoRaw) {
  const mapa = {
    singular: 'comum', comum: 'comum',
    dupla: 'legado', legado: 'legado',
    heranca: 'unico', unico: 'unico',
    auto: 'orfao', orfao: 'orfao'
  };
  return mapa[tipoRaw] || 'comum';
}

function obterCategoriaArvore(arv) {
  if (!arv) return 'vocacao';
  if (arv.categoriaArvore) return arv.categoriaArvore;
  if (arv.isPadrao) return 'padrao';
  const r = String(arv.raizAssociada || '').trim().toLowerCase();
  if (['padrão', 'padrao', 'comum', 'geral'].includes(r)) return 'padrao';
  if (r === 'estigma' || arv.isEstigma) return 'estigma';
  return 'vocacao';
}

function obterProfissoesMescladas(mesaDados) {
  return { ...PROFISSOES_LIVRO, ...(mesaDados?.profissoesDisponiveis || {}) };
}

function obterArvoresMescladas(mesaDados) {
  const daMesa = mesaDados?.arvores || [];
  const idsMesa = new Set(daMesa.map(a => a.id));
  return [...ARVORES_PADRAO.filter(a => !idsMesa.has(a.id)), ...daMesa];
}

function obterCatalogoPassatempos(mesaDados) {
  const mapa = new Map(PASSATEMPOS_PADRAO.map(p => [p.nome, p]));
  (mesaDados?.passatemposDisponiveis || []).forEach(item => {
    if (typeof item === 'string') {
      if (!mapa.has(item)) mapa.set(item, { nome: item, tipo: 'focado', pericias: [item], desc: `+2 ${item}` });
    } else if (item && item.nome) {
      mapa.set(item.nome, item);
    }
  });
  return [...mapa.values()];
}

function obterListaPassatempos(fichaDoc, mesaDados) {
  const pass = fichaDoc?.passatempos || {};
  if (Array.isArray(pass.lista)) return pass.lista;
  const cat = new Map(obterCatalogoPassatempos(mesaDados).map(p => [p.nome, p]));
  const out = [];
  (pass.focados || []).filter(Boolean).forEach(nome => out.push({ nome, tipo: 'focado', escolha: '' }));
  (pass.mistos || []).forEach((nome, i) => {
    if (nome) out.push({ nome, tipo: 'misto', escolha: (pass.mistosEscolha || [])[i] || '' });
  });
  (pass.extrasOrfao || []).forEach((nome, i) => {
    if (nome) {
      const obj = cat.get(nome);
      out.push({ nome, tipo: obj?.tipo || 'misto', escolha: (pass.extrasOrfaoEscolha || [])[i] || '' });
    }
  });
  return out;
}

export function calcularEstadoFicha(fichaDoc, mesaDados) {
  const f = fichaDoc || {};
  const regras = {
    ...REGRAS_PADRAO,
    ...(mesaDados?.regras || {}),
    tetosPorEstagio: { ...REGRAS_PADRAO.tetosPorEstagio, ...(mesaDados?.regras?.tetosPorEstagio || {}) }
  };
  const RAIZES = { ...RAIZES_PADRAO, ...(mesaDados?.raizesDisponiveis || {}) };
  const h = f.raizesHeranca || { tipo: 'comum', r1: '', r2: '', secEscolhida: '', secEscolhida2: '' };
  const cond = normalizarCondicaoFamiliar(h.tipo);
  const estagio = f.estagioBiologico || 1;
  const teto = f.tetoIndividualOverride || regras.tetosPorEstagio[estagio] || 2;
  const profissoes = obterProfissoesMescladas(mesaDados);

  const attrBase = {
    potencia: 0, vigor: 0, destreza: 0, percepcao: 0, erudicao: 0, autoridade: 0, impeto: 0,
    ...(f.atributosBase || {})
  };
  const attrArvore = { potencia: 0, vigor: 0, destreza: 0, percepcao: 0, erudicao: 0, autoridade: 0, impeto: 0 };
  const attrMaestria = { potencia: 0, vigor: 0, destreza: 0, percepcao: 0, erudicao: 0, autoridade: 0, impeto: 0 };

  (f.conversoesMaestria || []).forEach(c => {
    if (c.atributo && attrMaestria[c.atributo] !== undefined) attrMaestria[c.atributo] += 1;
  });

  const pericias = {};
  const habilidades = [];
  const bonusRecArvore = { hp: 0, san: 0, pef: 0, pem: 0 };

  const addPericia = (pNome, pVal, fonte) => {
    if (!pNome || pNome === 'ESCOLHA') return;
    if (!pericias[pNome]) pericias[pNome] = { val: 0, fontes: [] };
    pericias[pNome].val += pVal;
    pericias[pNome].fontes.push(`${fonte} (+${pVal})`);
  };

  if (cond === 'orfao') {
    addPericia('Sobrevivência', 2, 'Órfão');
    addPericia('Atletismo', 2, 'Órfão');
    addPericia('Reflexo', 1, 'Órfão');
    addPericia('Intuição', 1, 'Órfão');
  } else {
    if (h.r1 && profissoes[h.r1]) {
      const prof1 = profissoes[h.r1];
      const sec1 = prof1.sec.includes(h.secEscolhida) ? h.secEscolhida : prof1.sec[0];
      if (cond === 'comum') {
        addPericia(prof1.main[0], 2, `Raiz 1 (${h.r1})`);
        addPericia(prof1.main[1], 2, `Raiz 1 (${h.r1})`);
        if (sec1) addPericia(sec1, 1, `Sec. Raiz 1 (${h.r1})`);
        addPericia(prof1.world, 1, `Mundo Raiz 1 (${h.r1})`);
      } else if (cond === 'unico') {
        addPericia(prof1.main[0], 3, `Ensinamento Único (${h.r1})`);
        addPericia(prof1.main[1], 3, `Ensinamento Único (${h.r1})`);
        if (sec1) addPericia(sec1, 2, `Secundária (${h.r1})`);
        addPericia(prof1.world, 2, `Mundo (${h.r1})`);
      } else if (cond === 'legado') {
        addPericia(prof1.main[0], 3, `Legado Familiar (${h.r1})`);
        addPericia(prof1.main[1], 2, `Legado Familiar (${h.r1})`);
        prof1.sec.forEach(s => addPericia(s, 1, `Secundária (${h.r1})`));
        addPericia(prof1.world, 2, `Mundo (${h.r1})`);
      }
    }
    if (cond === 'comum' && h.r2 && profissoes[h.r2]) {
      const prof2 = profissoes[h.r2];
      addPericia(prof2.main[0], 2, `Raiz 2 (${h.r2})`);
      addPericia(prof2.main[1], 1, `Raiz 2 (${h.r2})`);
      addPericia(prof2.world, 1, `Mundo Raiz 2 (${h.r2})`);
    }
  }

  const catPass = obterCatalogoPassatempos(mesaDados);
  const mapPass = new Map(catPass.map(p => [p.nome, p]));
  obterListaPassatempos(f, mesaDados).forEach(item => {
    const obj = mapPass.get(item.nome);
    if (!obj) {
      addPericia(item.nome, item.tipo === 'focado' ? 2 : 1, item.nome);
      return;
    }
    if (obj.tipo === 'focado') {
      addPericia(obj.pericias[0], 2, obj.nome);
    } else {
      obj.pericias.forEach(p => {
        if (p === 'ESCOLHA') {
          if (item.escolha) addPericia(item.escolha, 1, `${obj.nome} (Escolha)`);
        } else {
          addPericia(p, 1, obj.nome);
        }
      });
    }
  });

  const addHabilidadeDeObj = (id, titulo, c, origemTag = 'Geral') => {
    if (c.efTipo && ['hp', 'san', 'pef', 'pem'].includes(c.efTipo)) {
      bonusRecArvore[c.efTipo] += (parseInt(c.efVal) || 0);
    }
    habilidades.push({
      id,
      nome: titulo,
      raiz: origemTag,
      cat: c.cat || 'passivo',
      f: Math.max(0, parseInt(c.f) || 0),
      m: Math.max(0, parseInt(c.m) || 0),
      ef: c.efTipo === 'teste' ? { k: 'teste', v: parseInt(c.efVal) || 0 } : null,
      critMod: parseInt(c.critMod) || 0,
      desc: c.descricao || ''
    });
  };

  const arvoresDisponiveis = obterArvoresMescladas(mesaDados);
  Object.entries(f.nosDesbloqueados || {}).forEach(([arvId, nosIds]) => {
    const arv = arvoresDisponiveis.find(a => a.id === arvId);
    if (!arv) return;
    const catArv = obterCategoriaArvore(arv);
    const origemTag = catArv === 'padrao' ? 'Padrão'
      : catArv === 'estigma' ? `Estigma · ${arv.nome}`
      : catArv === 'raiz' ? `Raiz · ${arv.raizAssociada || arv.nome}`
      : `Vocação · ${arv.raizAssociada || arv.nome}`;

    [...new Set(nosIds || [])].forEach(noId => {
      const no = (arv.nos || []).find(n => n.id === noId);
      if (!no) return;

      if (no.tipoRecompensa === 'atributo' || no.tipoRecompensa === 'ambiguo') {
        const escOpt = (f.escolhasAmbiguas || {})[no.id] || 'a';
        const opt = (no.opcoesAmbiguas || []).find(o => o.idOpcao === escOpt) || no.opcoesAmbiguas?.[0];
        if (opt) {
          const tipoOpt = opt.tipo || (opt.attr ? 'atributo' : (opt.periciaNome ? 'pericia' : (opt.habilidade ? 'habilidade' : 'narrativo')));
          if (tipoOpt === 'atributo' && opt.attr && attrArvore[opt.attr] !== undefined) {
            attrArvore[opt.attr] += (parseInt(opt.val) || 1);
          } else if (tipoOpt === 'pericia' && opt.periciaNome) {
            addPericia(opt.periciaNome, (parseInt(opt.periciaVal) || 1), no.titulo);
          } else if (tipoOpt === 'habilidade' && opt.habilidade) {
            addHabilidadeDeObj(`${no.id}_${escOpt}`, opt.habilidade.nome || no.titulo, opt.habilidade, origemTag);
          }
        }
      }

      if (no.conteudo?.bonusPericia) {
        Object.entries(no.conteudo.bonusPericia).forEach(([pNome, pVal]) => {
          addPericia(pNome, (parseInt(pVal) || 0), no.titulo);
        });
      }

      if (no.tipoRecompensa === 'habilidade') {
        addHabilidadeDeObj(no.id, no.titulo, no.conteudo || {}, origemTag);
      }
    });
  });

  (f.conversoesMaestria || []).forEach(c => {
    if (c.pericia && pericias[c.pericia]) {
      pericias[c.pericia].val = Math.max(0, pericias[c.pericia].val - 5);
      pericias[c.pericia].fontes.push('Maestria (-5)');
    }
  });

  const ehAdulto = Boolean(f.adultoLiberado) || estagio >= (regras.estagioMaturidadeVocacao || 3);
  const tetoPericia = ehAdulto ? 10 : 7;
  Object.values(pericias).forEach(info => {
    if (info.val > tetoPericia) {
      info.val = tetoPericia;
      info.fontes.push(`Teto Máx (${tetoPericia})`);
    }
  });

  const attr = {};
  ATRIBUTOS.forEach(([k]) => {
    attr[k] = (attrBase[k] || 0) + (attrArvore[k] || 0) + (attrMaestria[k] || 0);
  });

  const b = cond === 'orfao' ? BONUS_ORFAO : (RAIZES[h.r1] || [0, 0, 0, 0]);
  const maxRec = {
    hp: 10 + attr.vigor * 3 + (b[0] || 0) + bonusRecArvore.hp,
    san: 10 + attr.impeto * 3 + (b[1] || 0) + bonusRecArvore.san,
    pef: 5 + attr.destreza + attr.vigor + (b[2] || 0) + bonusRecArvore.pef,
    pem: 5 + attr.impeto + attr.erudicao + (b[3] || 0) + bonusRecArvore.pem
  };

  let rd = 0, penDesl = 0, penDes = 0;
  (f.inventario || []).forEach(it => {
    if (!it.equipado) return;
    if (it.categoria === 'armadura') {
      rd += parseInt(it.rd) || 0;
      penDesl += parseInt(it.penalidadeDesl) || 0;
      penDes += typeof it.penalidadeDes === 'number' ? it.penalidadeDes : (it.peso === 'pesado' ? -2 : 0);
    }
    if (it.categoria === 'escudo' && it.peso === 'pesado') penDesl -= 1;
    if (it.habilidade?.nome) {
      const cStr = String(it.habilidade.custo || '');
      const mF = cStr.match(/(\d+)\s*PE-?F/i);
      const mM = cStr.match(/(\d+)\s*PE-?M/i);
      const fItem = mF ? parseInt(mF[1]) : 0;
      const mItem = mM ? parseInt(mM[1]) : 0;
      habilidades.push({
        id: `item_${it.uid}`,
        nome: `${it.habilidade.nome} (${it.nome})`,
        raiz: 'Equipamento',
        cat: 'ativo',
        f: fItem,
        m: mItem,
        custoTxt: (fItem || mItem) ? '' : cStr,
        ef: null,
        critMod: 0,
        desc: it.habilidade.efeito || ''
      });
    }
  });

  return {
    estagio,
    teto,
    attrBase,
    attr,
    pericias,
    habilidades: habilidades.filter(hab => !String(hab.nome || '').trim().startsWith('+')),
    maxRec,
    rd,
    penDes,
    desl: Math.max(1, 5 + attr.destreza + penDesl)
  };
}

export function iniciarRolagemMapa({ mesaId, fichaIdInicial = '', toast = () => {}, onErro = console.error }) {
  const state = {
    usuario: null,
    mesaDados: null,
    souMestre: false,
    fichas: [],
    rolagens: [],
    unsubRolagens: null,

    abertoMotor: false,
    abertoHist: false,
    abertoResumo: false,
    resumoFoco: 'tudo', // 'tudo' | 'attr' | 'per' | 'hab' | 'equip'
    resumoFiltroPerTodas: false,
    resumoFiltroHabModo: 'bonus', // 'bonus' | 'elegiveis' | 'todas'
    resumoBusca: '',
    naoLidas: 0,
    primeiroSnapshotHist: true,

    // Origem: '__mestre__' ou fichaId
    origemId: fichaIdInicial || '',
    origemDefinidaManual: false,
    rolagemSecreta: false,

    // Seleção do teste da ficha
    selecao: { attrs: [], per: null, hab: null, equipUid: '', modoEq: 'ataque', modExtra: 0 },
    mostrarNaoEquipados: false,
    ultimoResultadoHtml: '',

    // Form teste livre mestre
    mestreD20: { rotulo: '', pool: 2, bonus: 0, crit: 20 },
    livre: { rotulo: '', qtd: 1, faces: 6, mod: 0, modo: 'soma' },

    // Aba interna do motor ('montar' | 'salvos' | 'recursos')
    abaMotor: 'montar',
    mostrarFormPers: false
  };

  const elMotor = document.getElementById('drawer-rolagem');
  const elResumo = document.getElementById('telinha-resumo');
  const elHist = document.getElementById('drawer-historico');
  const btnMotor = document.getElementById('btn-toggle-rolagem');
  const btnHist = document.getElementById('btn-toggle-historico');
  const badgeHist = document.getElementById('badge-hist-novas');
  const linkMinhaFicha = document.getElementById('link-ficha-cabecalho');

  // Impede eventos do canvas quando interage com os drawers
  [elMotor, elResumo, elHist].forEach(el => {
    if (!el) return;
    el.addEventListener('pointerdown', e => e.stopPropagation());
    el.addEventListener('wheel', e => e.stopPropagation());
    el.addEventListener('dblclick', e => e.stopPropagation());
  });

  function fichasPermitidas() {
    if (state.souMestre) return state.fichas;
    return state.fichas.filter(f => f.donoId === state.usuario?.uid);
  }

  function garantirOrigemValida() {
    const permitidas = fichasPermitidas();
    if (state.souMestre) {
      if (!state.origemId) {
        if (fichaIdInicial && permitidas.some(f => f.id === fichaIdInicial)) {
          state.origemId = fichaIdInicial;
        } else {
          state.origemId = '__mestre__';
        }
      } else if (state.origemId !== '__mestre__' && !permitidas.some(f => f.id === state.origemId)) {
        state.origemId = '__mestre__';
      }
    } else {
      if (state.origemId && permitidas.some(f => f.id === state.origemId)) return;
      if (fichaIdInicial && permitidas.some(f => f.id === fichaIdInicial)) {
        state.origemId = fichaIdInicial;
      } else {
        state.origemId = permitidas[0]?.id || '';
      }
    }
  }

  function fichaAtiva() {
    if (!state.origemId || state.origemId === '__mestre__') return null;
    return fichasPermitidas().find(f => f.id === state.origemId) || null;
  }

  function computarAtiva() {
    const f = fichaAtiva();
    if (!f) return null;
    return calcularEstadoFicha(f, state.mesaDados);
  }

  function obterRecursosAtuais(f, comp) {
    const r = f.recursosAtuais || {};
    return {
      hp: r.hp ?? comp.maxRec.hp,
      san: r.san ?? comp.maxRec.san,
      pef: r.pef ?? comp.maxRec.pef,
      pem: r.pem ?? comp.maxRec.pem
    };
  }

  function atualizarLinkCabecalho() {
    if (!linkMinhaFicha) return;
    const f = fichaAtiva() || fichasPermitidas()[0];
    if (f) {
      linkMinhaFicha.href = `ficha.html?mesaId=${mesaId}&fichaId=${f.id}`;
      linkMinhaFicha.classList.remove('hidden');
      linkMinhaFicha.classList.add('flex');
      linkMinhaFicha.title = `Abrir ficha: ${f.nome || 'Personagem'}`;
    } else {
      linkMinhaFicha.classList.add('hidden');
      linkMinhaFicha.classList.remove('flex');
    }
  }

  function atualizarBotoesHeader() {
    btnMotor?.classList.toggle('!border-gold-400', state.abertoMotor);
    btnMotor?.classList.toggle('!text-gold-300', state.abertoMotor);
    btnHist?.classList.toggle('!border-gold-400', state.abertoHist);
    btnHist?.classList.toggle('!text-gold-300', state.abertoHist);

    if (badgeHist) {
      if (state.naoLidas > 0 && !state.abertoHist) {
        badgeHist.textContent = state.naoLidas > 9 ? '9+' : String(state.naoLidas);
        badgeHist.classList.remove('hidden');
      } else {
        badgeHist.classList.add('hidden');
      }
    }
  }

  function toggleMotor(forcar) {
    state.abertoMotor = typeof forcar === 'boolean' ? forcar : !state.abertoMotor;
    if (!state.abertoMotor) state.abertoResumo = false;
    elMotor.classList.toggle('hidden', !state.abertoMotor);
    elMotor.classList.toggle('flex', state.abertoMotor);
    elResumo.classList.toggle('hidden', !(state.abertoMotor && state.abertoResumo));
    elResumo.classList.toggle('flex', state.abertoMotor && state.abertoResumo);
    atualizarBotoesHeader();
    if (state.abertoMotor) {
      renderMotor();
      if (state.abertoResumo) renderResumo();
    }
  }

  function toggleHist(forcar) {
    state.abertoHist = typeof forcar === 'boolean' ? forcar : !state.abertoHist;
    if (state.abertoHist) state.naoLidas = 0;
    elHist.classList.toggle('hidden', !state.abertoHist);
    elHist.classList.toggle('flex', state.abertoHist);
    atualizarBotoesHeader();
    if (state.abertoHist) renderHistorico();
  }

  function abrirResumo(foco = 'tudo') {
    if (!fichaAtiva()) return toast('Selecione uma ficha primeiro.');
    if (state.abertoResumo && state.resumoFoco === foco && foco !== 'tudo') {
      fecharResumo();
      return;
    }
    state.resumoFoco = foco;
    state.abertoResumo = true;
    // Se não houver habilidades com bônus numérico, inicia em 'elegiveis' para facilitar
    const comp = computarAtiva();
    if (comp) {
      const comBonus = comp.habilidades.filter(h => (h.ef && h.ef.v) || h.critMod);
      if (state.resumoFiltroHabModo === 'bonus' && comBonus.length === 0) {
        state.resumoFiltroHabModo = 'elegiveis';
      }
    }
    elResumo.classList.remove('hidden');
    elResumo.classList.add('flex');
    renderResumo();
  }

  function fecharResumo() {
    state.abertoResumo = false;
    elResumo.classList.add('hidden');
    elResumo.classList.remove('flex');
  }

  btnMotor?.addEventListener('click', () => toggleMotor());
  btnHist?.addEventListener('click', () => toggleHist());

  /* ========================================================= */
  /* REGISTRO DE ROLAGEM NO FIRESTORE                          */
  /* ========================================================= */
  async function registrarRolagem({ total, descricao, detalhes, personagemNome, fichaId = null, ehMestre = false, secreta = false }) {
    if (secreta && state.souMestre) {
      toast(`🙈 Secreta: ${total} (${descricao})`, 'info');
      return;
    }
    try {
      await addDoc(collection(db, 'rolagens'), {
        mesaId,
        ...(fichaId ? { fichaId } : {}),
        ...(ehMestre ? { ehMestre: true } : {}),
        personagemNome: personagemNome || (ehMestre ? '👑 Mestre' : 'Personagem'),
        total,
        descricao,
        detalhes,
        criadoEm: serverTimestamp()
      });
    } catch (e) {
      onErro(e);
    }
  }

  function exibirResultadoLocal({ total, tagTexto, tagCor, formula, dados = [], indiceEscolhido = -1, secreta = false }) {
    state.ultimoResultadoHtml = `
      <div class="bg-stone-950 border ${secreta ? 'border-purple-600/70' : 'border-gold-600/60'} rounded-lg p-2.5 space-y-1.5">
        <div class="flex justify-between items-baseline gap-2">
          <span class="font-cinzel text-2xl font-black text-gold-400 leading-none">${total}</span>
          <span class="text-[10px] font-mono px-1.5 py-0.5 rounded border ${tagCor || 'border-stone-700 text-stone-300'}">${esc(tagTexto)}${secreta ? ' · 🙈 Secreta' : ''}</span>
        </div>
        <div class="font-mono text-[10px] text-stone-400 break-words">${esc(formula)}</div>
        ${dados.length ? `<div class="flex flex-wrap gap-1">${dados.map((d, i) => `
          <span class="min-w-[24px] h-6 px-1.5 rounded inline-flex items-center justify-center font-mono text-xs font-bold border ${i === indiceEscolhido ? 'bg-gold-600 text-stone-950 border-gold-300' : 'bg-stone-900 text-stone-300 border-stone-700'}">${d}</span>
        `).join('')}</div>` : ''}
      </div>`;
  }

  /* ========================================================= */
  /* EXECUÇÃO DE ROLAGENS (FICHA & MESTRE)                     */
  /* ========================================================= */
  async function rolarTesteFicha() {
    const f = fichaAtiva();
    const comp = computarAtiva();
    if (!f || !comp) return toast('Selecione uma ficha.');
    if (!state.selecao.attrs.length) return toast('Adicione ao menos um atributo.');

    const habObj = state.selecao.hab && comp.habilidades.find(h => h.id === state.selecao.hab);
    if (habObj && (habObj.f > 0 || habObj.m > 0)) {
      const cur = obterRecursosAtuais(f, comp);
      if (cur.pef < habObj.f || cur.pem < habObj.m) return toast('PE insuficiente!', 'erro');
      cur.pef -= habObj.f;
      cur.pem -= habObj.m;
      await updateDoc(doc(db, 'fichas', f.id), { recursosAtuais: cur }).catch(onErro);
    }

    const qtdDados = state.selecao.attrs.reduce((t, k) => t + (comp.attr[k] || 0), 0);
    const rolard20 = () => 1 + Math.floor(Math.random() * 20);
    const ehDeficiencia = qtdDados === 0;
    const dadosRolados = ehDeficiencia ? [rolard20(), rolard20()] : Array.from({ length: qtdDados }, rolard20);
    const dadoEscolhido = ehDeficiencia ? Math.min(...dadosRolados) : Math.max(...dadosRolados);

    const eq = (f.inventario || []).find(i => i.uid === state.selecao.equipUid);
    const modoEq = state.selecao.modoEq || 'ataque';

    const margemBase = eq?.categoria === 'arma' ? (parseInt(eq.criticoMargem) || 20) : 20;
    const margemCrit = Math.max(2, margemBase + (habObj?.critMod || 0));

    const qtd20 = dadosRolados.filter(d => d === 20).length;
    const qtd1 = dadosRolados.filter(d => d === 1).length;
    const critico = (qtd20 - qtd1) * 2;
    const atingiuMargem = dadoEscolhido >= margemCrit;
    const deuDanoCritico = atingiuMargem && qtd1 === 0;
    const critAnulado = atingiuMargem && qtd1 > 0;

    const bonusPericia = state.selecao.per ? (comp.pericias[state.selecao.per]?.val || 0) : 0;
    const bonusHabilidade = habObj?.ef ? habObj.ef.v : 0;
    const bonusEquip = eq && modoEq === 'ataque'
      ? (parseInt(eq.ga) || 0) * 2
      : (eq && modoEq === 'bloqueio' ? (parseInt(eq.gd) || 0) * 2 : 0);
    const penArmadura = state.selecao.attrs.includes('destreza') ? (comp.penDes || 0) : 0;
    const modExtra = parseInt(state.selecao.modExtra) || 0;

    const total = dadoEscolhido + bonusPericia + bonusHabilidade + bonusEquip + penArmadura + modExtra + critico;
    const indiceEscolhido = dadosRolados.indexOf(dadoEscolhido);
    const secreta = state.souMestre && state.rolagemSecreta;

    const tagTexto = deuDanoCritico
      ? `💥 CRÍTICO (${margemCrit}+)${critico > 0 ? ` · +${critico}` : ''}`
      : critAnulado
        ? `Crítico anulado por 1 (${critico})`
        : critico > 0
          ? `20 Nat. +${critico}`
          : critico < 0
            ? `Desastre ${critico}`
            : `Padrão (${margemCrit}+)`;
    const tagCor = (deuDanoCritico || critico > 0)
      ? 'border-emerald-600 text-emerald-300 bg-emerald-950/60'
      : (critAnulado || critico < 0) ? 'border-red-600 text-red-300 bg-red-950/60' : 'border-stone-700 text-stone-300';

    const attrStr = state.selecao.attrs.map(siglaAttr).join('+');
    const armTxt = penArmadura ? ` + Arm:${penArmadura}` : '';
    const modTxt = modExtra ? ` + Mod:${modExtra}` : '';
    exibirResultadoLocal({
      total,
      tagTexto,
      tagCor,
      formula: `[${attrStr}] d20:${dadoEscolhido} + Per:${bonusPericia} + Hab:${bonusHabilidade} + Eq:${bonusEquip}${armTxt}${modTxt} + Crít:${critico}`,
      dados: dadosRolados,
      indiceEscolhido,
      secreta
    });

    const desc = `[${attrStr}]${state.selecao.per ? ` · ${state.selecao.per}` : ''}${habObj ? ` · ${habObj.nome}` : ''}${eq && modoEq !== 'none' ? ` · ${eq.nome}` : ''}${deuDanoCritico ? ' · 💥 CRÍTICO' : critAnulado ? ' · Crít. anulado' : ''}`;
    const det = `Dados [${dadosRolados.join(',')}] · Per +${bonusPericia} · Hab +${bonusHabilidade} · Eq +${bonusEquip}${penArmadura ? ` · Arm ${penArmadura}` : ''}${modExtra ? ` · Mod ${modExtra > 0 ? '+' : ''}${modExtra}` : ''} · Crít ${critico}`;

    await registrarRolagem({
      total,
      descricao: desc,
      detalhes: det,
      personagemNome: f.nome || 'Personagem',
      fichaId: f.id,
      ehMestre: false,
      secreta
    });
    renderMotor();
  }

  async function rolarDanoArma(equipUid = state.selecao.equipUid, forcarCrit = null) {
    const f = fichaAtiva();
    const comp = computarAtiva();
    if (!f || !comp) return;
    const eq = (f.inventario || []).find(i => i.uid === equipUid);
    if (!eq || eq.categoria !== 'arma') return toast('Selecione uma arma.');

    const ehCrit = forcarCrit !== null
      ? forcarCrit
      : confirm(`O ataque com ${eq.nome} foi CRÍTICO (×${eq.criticoMult || 2})?\n\nOK = Dano Crítico\nCancelar = Dano Normal`);

    const m = String(eq.dano || '1d6').match(/^(\d+)d(\d+)([+-]\d+)?$/i);
    const qtd = m ? parseInt(m[1]) : 1, faces = m ? parseInt(m[2]) : 6, b = m ? parseInt(m[3] || 0) : 0;
    const dados = Array.from({ length: qtd }, () => 1 + Math.floor(Math.random() * faces));
    const mult = ehCrit ? (parseInt(eq.criticoMult) || 2) : 1;
    const usaPot = armaUsaPotencia(eq);
    const pot = usaPot ? (comp.attr.potencia || 0) : 0;
    const extraCrit = ehCrit ? rolarFormulaDados(eq.criticoExtra) : { total: 0, texto: '' };
    const total = ((dados.reduce((a, x) => a + x, 0) + b) * mult) + pot + extraCrit.total;
    const secreta = state.souMestre && state.rolagemSecreta;

    const desc = `Dano ${ehCrit ? 'CRÍTICO ' : ''}(${eq.nome})`;
    const det = `${eq.dano} [${dados.join(',')}]${ehCrit ? ` ×${mult}` : ''}${usaPot ? ` + POT(${pot})` : ' (à distância)'}${extraCrit.texto ? ` + Extra(${extraCrit.texto})` : ''}`;

    exibirResultadoLocal({
      total,
      tagTexto: ehCrit ? `💥 Crítico ×${mult}` : '💥 Dano Normal',
      tagCor: ehCrit ? 'border-amber-500 text-amber-300 bg-amber-950/60' : 'border-red-700 text-red-300 bg-red-950/40',
      formula: `${desc} → ${det}`,
      dados,
      secreta
    });

    await registrarRolagem({
      total, descricao: desc, detalhes: det,
      personagemNome: f.nome || 'Personagem', fichaId: f.id, secreta
    });
    renderMotor();
  }

  async function rolarTesteLivreMestre(cfg = state.mestreD20) {
    const pool = Math.max(0, Math.min(20, parseInt(cfg.pool) || 0));
    const bonus = parseInt(cfg.bonus) || 0;
    const margemCrit = Math.max(2, Math.min(20, parseInt(cfg.crit) || 20));
    const rotulo = String(cfg.rotulo || '').trim();
    const rolard20 = () => 1 + Math.floor(Math.random() * 20);
    const ehDef = pool === 0;
    const dados = ehDef ? [rolard20(), rolard20()] : Array.from({ length: pool }, rolard20);
    const escolhido = ehDef ? Math.min(...dados) : Math.max(...dados);
    const qtd20 = dados.filter(d => d === 20).length;
    const qtd1 = dados.filter(d => d === 1).length;
    const critico = (qtd20 - qtd1) * 2;
    const deuCrit = escolhido >= margemCrit && qtd1 === 0;
    const total = escolhido + bonus + critico;
    const secreta = state.souMestre && state.rolagemSecreta;

    const tagTexto = deuCrit ? `💥 CRÍTICO (${margemCrit}+)${critico > 0 ? ` · +${critico}` : ''}` : critico > 0 ? `20 Nat. +${critico}` : critico < 0 ? `Desastre ${critico}` : (ehDef ? 'Deficiência' : `Padrão (${margemCrit}+)`);
    const tagCor = (deuCrit || critico > 0)
      ? 'border-emerald-600 text-emerald-300 bg-emerald-950/60'
      : critico < 0 ? 'border-red-600 text-red-300 bg-red-950/60' : 'border-stone-700 text-stone-300';

    const desc = `${rotulo ? rotulo + ' · ' : ''}${ehDef ? 'Deficiência 2d20' : `${pool}d20`}${bonus ? ` ${bonus > 0 ? '+' : ''}${bonus}` : ''}`;
    const det = `Dados [${dados.join(',')}] · Bônus ${bonus >= 0 ? '+' : ''}${bonus} · Crít ${critico}`;

    exibirResultadoLocal({
      total, tagTexto, tagCor,
      formula: `${desc} → ${det}`,
      dados, indiceEscolhido: dados.indexOf(escolhido), secreta
    });

    const f = fichaAtiva();
    await registrarRolagem({
      total, descricao: desc, detalhes: det,
      personagemNome: f ? (f.nome || 'Personagem') : '👑 Mestre',
      fichaId: f?.id || null,
      ehMestre: !f,
      secreta
    });
    renderMotor();
  }

  async function rolarDadoLivre(cfg = state.livre) {
    const qtd = Math.max(1, Math.min(30, parseInt(cfg.qtd) || 1));
    const faces = Math.max(2, Math.min(1000, parseInt(cfg.faces) || 6));
    const mod = parseInt(cfg.mod) || 0;
    const modo = cfg.modo || 'soma';
    const rotulo = String(cfg.rotulo || '').trim();
    const dados = Array.from({ length: qtd }, () => 1 + Math.floor(Math.random() * faces));
    const base = modo === 'soma'
      ? dados.reduce((a, b) => a + b, 0)
      : (modo === 'maior' ? Math.max(...dados) : Math.min(...dados));
    const total = base + mod;
    const secreta = state.souMestre && state.rolagemSecreta;
    const modStr = mod !== 0 ? (mod > 0 ? ` + ${mod}` : ` - ${Math.abs(mod)}`) : '';
    const desc = `${rotulo ? rotulo + ' · ' : 'Dado Livre: '}${qtd}d${faces} (${modo})${modStr}`;
    const det = `[${dados.join(',')}]${modStr}`;
    const idx = modo === 'soma' ? -1 : dados.indexOf(base);

    exibirResultadoLocal({
      total,
      tagTexto: `${qtd}d${faces} (${modo})`,
      tagCor: 'border-sky-700 text-sky-300 bg-sky-950/40',
      formula: `${desc} → ${det}`,
      dados, indiceEscolhido: idx, secreta
    });

    const f = fichaAtiva();
    await registrarRolagem({
      total, descricao: desc, detalhes: det,
      personagemNome: f ? (f.nome || 'Personagem') : '👑 Mestre',
      fichaId: f?.id || null,
      ehMestre: !f,
      secreta
    });
    renderMotor();
  }

  /* ========================================================= */
  /* AÇÕES DA FICHA (CURA, PE, RECURSOS, DESCANSO, MACROS)     */
  /* ========================================================= */
  async function gastarPeHabilidade(hab) {
    const f = fichaAtiva();
    const comp = computarAtiva();
    if (!f || !comp) return;
    const cur = obterRecursosAtuais(f, comp);
    if (cur.pef < hab.f || cur.pem < hab.m) return toast('PE insuficiente!', 'erro');
    cur.pef -= hab.f;
    cur.pem -= hab.m;
    await updateDoc(doc(db, 'fichas', f.id), { recursosAtuais: cur }).catch(onErro);
    toast(`"${hab.nome}" ativada!`, 'ok');
  }

  async function usarItemCura(uid) {
    const f = fichaAtiva();
    const comp = computarAtiva();
    if (!f || !comp) return;
    const inv = (f.inventario || []).map(x => ({ ...x }));
    const item = inv.find(i => i.uid === uid);
    if (!item) return;
    const usos = item.usosAtuais ?? item.usosMax ?? 1;
    if (usos <= 0) return toast('Sem usos restantes!', 'erro');

    const dtStr = prompt(`DT do teste de Medicina (ERU+DES+Med) para ${item.nome}:\n14 = Leve | 15 = Médio | 18 = Grave | 0 = Sem teste`, '15');
    if (dtStr === null) return;
    const dt = parseInt(dtStr) || 0;
    const emCombate = confirm('Está em combate?\n\nOK = Sim (cura reduzida pela metade)\nCancelar = Não (cura integral)');

    item.usosAtuais = usos - 1;
    const secreta = state.souMestre && state.rolagemSecreta;
    let detalhesTeste = '';

    if (dt > 0) {
      const qtdDados = (comp.attr.erudicao || 0) + (comp.attr.destreza || 0);
      const r20 = () => 1 + Math.floor(Math.random() * 20);
      const ehDef = qtdDados === 0;
      const dadosT = ehDef ? [r20(), r20()] : Array.from({ length: qtdDados }, r20);
      const escDado = ehDef ? Math.min(...dadosT) : Math.max(...dadosT);
      const modCrit = (dadosT.filter(d => d === 20).length - dadosT.filter(d => d === 1).length) * 2;
      const med = comp.pericias['Medicina']?.val || 0;
      const bItem = parseInt(item.curaBonus) || 0;
      const penArm = comp.penDes || 0;
      const resTeste = escDado + med + bItem + penArm + modCrit;
      detalhesTeste = `Teste ERU+DES+Med: ${resTeste} vs DT ${dt} ([${dadosT.join(',')}] + Med:${med}${bItem ? ` + Item:${bItem}` : ''}${penArm ? ` + Arm:${penArm}` : ''}${modCrit ? ` + Crít:${modCrit}` : ''}) · `;

      if (resTeste < dt) {
        await updateDoc(doc(db, 'fichas', f.id), { inventario: inv }).catch(onErro);
        await registrarRolagem({
          total: resTeste, descricao: `Cura FALHOU (${item.nome})`,
          detalhes: detalhesTeste + 'Uso consumido, 0 HP recuperados.',
          personagemNome: f.nome || 'Personagem', fichaId: f.id, secreta
        });
        return toast(`Teste de Medicina falhou (${resTeste} vs DT ${dt})!`, 'erro');
      }
    }

    const rol = rolarFormulaDados(item.curaFormula || '1d4');
    const curaBruta = Math.max(1, rol.total);
    const curaFinal = emCombate ? Math.max(1, Math.floor(curaBruta / 2)) : curaBruta;

    const cur = obterRecursosAtuais(f, comp);
    cur.hp = Math.min(comp.maxRec.hp, cur.hp + curaFinal);

    await updateDoc(doc(db, 'fichas', f.id), { inventario: inv, recursosAtuais: cur }).catch(onErro);
    await registrarRolagem({
      total: curaFinal,
      descricao: `Cura${emCombate ? ' (Combate ½)' : ''} (${item.nome})`,
      detalhes: `${detalhesTeste}${rol.texto}${emCombate ? ` ÷2 = ${curaFinal}` : ''} → HP ${cur.hp}/${comp.maxRec.hp}`,
      personagemNome: f.nome || 'Personagem',
      fichaId: f.id,
      secreta
    });
    toast(`+${curaFinal} HP recuperados!`, 'ok');
  }

  async function ajustarRecurso(chave, delta, paraMax = false) {
    const f = fichaAtiva();
    const comp = computarAtiva();
    if (!f || !comp) return;
    const cur = obterRecursosAtuais(f, comp);
    cur[chave] = paraMax ? comp.maxRec[chave] : Math.min(comp.maxRec[chave], Math.max(0, cur[chave] + delta));
    await updateDoc(doc(db, 'fichas', f.id), { recursosAtuais: cur }).catch(onErro);
  }

  async function executarDescanso(tipo) {
    const f = fichaAtiva();
    const comp = computarAtiva();
    if (!f || !comp) return;
    const cur = obterRecursosAtuais(f, comp);
    const vig = comp.attr.vigor || 0;
    const imp = comp.attr.impeto || 0;
    const secreta = state.souMestre && state.rolagemSecreta;
    if (tipo === 'curto') {
      const comRacao = confirm('Pausa Curta com Ração e Água?\n\nOK = Com Ração (1d6+VIG / 1d6+ÍMP)\nCancelar = Sem Ração (1d4 / 1d4)');
      const r1 = comRacao ? (1 + Math.floor(Math.random() * 6)) + vig : (1 + Math.floor(Math.random() * 4));
      const r2 = comRacao ? (1 + Math.floor(Math.random() * 6)) + imp : (1 + Math.floor(Math.random() * 4));
      cur.pef = Math.min(comp.maxRec.pef, cur.pef + r1);
      cur.pem = Math.min(comp.maxRec.pem, cur.pem + r2);
      await updateDoc(doc(db, 'fichas', f.id), { recursosAtuais: cur }).catch(onErro);
      await registrarRolagem({
        total: r1 + r2, descricao: `Pausa Curta (${comRacao ? 'Com Ração' : 'Sem Ração'})`,
        detalhes: `+${r1} PE-F e +${r2} PE-M`,
        personagemNome: f.nome || 'Personagem', fichaId: f.id, secreta
      });
      toast(`Pausa Curta: +${r1} PE-F, +${r2} PE-M`, 'ok');
    } else {
      const seguro = confirm('O Descanso Longo é em Local Seguro / Confortável?\n\nOK = Seguro (1d6+VIG×2 HP, 1+ÍMP×2 SAN)\nCancelar = Inóspito (1d4+VIG HP, 1+ÍMP SAN)');
      const rHp = seguro ? (1 + Math.floor(Math.random() * 6)) + (vig * 2) : (1 + Math.floor(Math.random() * 4)) + vig;
      const rSan = seguro ? 1 + (imp * 2) : 1 + imp;
      cur.hp = Math.min(comp.maxRec.hp, cur.hp + rHp);
      cur.san = Math.min(comp.maxRec.san, cur.san + rSan);
      cur.pef = comp.maxRec.pef;
      cur.pem = comp.maxRec.pem;
      await updateDoc(doc(db, 'fichas', f.id), { recursosAtuais: cur }).catch(onErro);
      await registrarRolagem({
        total: rHp + rSan, descricao: `Descanso Longo (${seguro ? 'Seguro' : 'Inóspito'})`,
        detalhes: `PEs restaurados · +${rHp} HP e +${rSan} SAN`,
        personagemNome: f.nome || 'Personagem', fichaId: f.id, secreta
      });
      toast(`Descanso Longo: +${rHp} HP, +${rSan} SAN, PEs cheios!`, 'ok');
    }
  }

  async function salvarMacroFicha() {
    const f = fichaAtiva();
    if (!f) return;
    if (!state.selecao.attrs.length) return toast('Adicione ao menos um atributo.');
    const padrao = `${state.selecao.attrs.map(siglaAttr).join(' + ')} (${state.selecao.per || 'Geral'})`;
    const nome = prompt('Nome do teste salvo:', padrao);
    if (!nome || !nome.trim()) return;
    const novo = {
      nome: nome.trim(),
      attrs: [...state.selecao.attrs],
      per: state.selecao.per || null,
      hab: state.selecao.hab || null,
      ...(state.selecao.equipUid ? { equipUid: state.selecao.equipUid, modoEq: state.selecao.modoEq } : {}),
      ...(state.selecao.modExtra ? { modExtra: state.selecao.modExtra } : {})
    };
    const macros = [...(f.macros || []), novo];
    await updateDoc(doc(db, 'fichas', f.id), { macros }).catch(onErro);
    toast('Teste salvo na ficha!', 'ok');
  }

  async function excluirMacroFicha(idx) {
    const f = fichaAtiva();
    if (!f) return;
    const novas = [...(f.macros || [])];
    novas.splice(idx, 1);
    await updateDoc(doc(db, 'fichas', f.id), { macros: novas }).catch(onErro);
  }

  async function salvarTestePersonalizado(item) {
    const f = fichaAtiva();
    if (f) {
      const lista = [...(f.testesPersonalizados || []), item];
      await updateDoc(doc(db, 'fichas', f.id), { testesPersonalizados: lista }).catch(onErro);
      toast('Teste personalizado salvo na ficha!', 'ok');
    } else if (state.souMestre) {
      const lista = [...(state.mesaDados?.testesMestre || []), item];
      await updateDoc(doc(db, 'mesas', mesaId), { testesMestre: lista }).catch(onErro);
      toast('Teste salvo para o Mestre!', 'ok');
    }
  }

  async function excluirTestePersonalizado(idx) {
    const f = fichaAtiva();
    if (f) {
      const lista = [...(f.testesPersonalizados || [])];
      lista.splice(idx, 1);
      await updateDoc(doc(db, 'fichas', f.id), { testesPersonalizados: lista }).catch(onErro);
    } else if (state.souMestre) {
      const lista = [...(state.mesaDados?.testesMestre || [])];
      lista.splice(idx, 1);
      await updateDoc(doc(db, 'mesas', mesaId), { testesMestre: lista }).catch(onErro);
    }
  }

  function executarTestePersonalizado(item) {
    if (item.tipo === 'd20') {
      rolarTesteLivreMestre({ rotulo: item.nome, pool: item.pool, bonus: item.bonus, crit: item.crit });
    } else {
      rolarDadoLivre({ rotulo: item.nome, qtd: item.qtd, faces: item.faces, mod: item.mod, modo: item.modo });
    }
  }

  /* ========================================================= */
  /* RENDERIZAÇÃO: MOTOR DE ROLAGEM                            */
  /* ========================================================= */
  function renderMotor() {
    if (!state.abertoMotor) return;
    garantirOrigemValida();
    atualizarLinkCabecalho();

    const permitidas = fichasPermitidas();
    const f = fichaAtiva();
    const comp = computarAtiva();

    // Limpa seleções inválidas ao trocar de ficha
    if (f && comp) {
      state.selecao.attrs = state.selecao.attrs.filter(k => comp.attr[k] != null);
      if (state.selecao.per && !(state.selecao.per in comp.pericias) && !PERICIAS_LIVRO.includes(state.selecao.per)) state.selecao.per = null;
      if (state.selecao.hab && !comp.habilidades.some(h => h.id === state.selecao.hab)) state.selecao.hab = null;
      if (state.selecao.equipUid && !(f.inventario || []).some(i => i.uid === state.selecao.equipUid)) state.selecao.equipUid = '';
    }

    const opcoesOrigem = [];
    if (state.souMestre) opcoesOrigem.push(`<option value="__mestre__" ${state.origemId === '__mestre__' ? 'selected' : ''}>👑 Teste Livre (Mestre)</option>`);
    permitidas.forEach(fi => {
      const sufixo = state.souMestre && fi.donoNome ? ` (${fi.donoNome})` : '';
      opcoesOrigem.push(`<option value="${fi.id}" ${state.origemId === fi.id ? 'selected' : ''}>📜 ${esc(fi.nome || 'Sem nome')}${esc(sufixo)}</option>`);
    });

    let corpo = '';

    if (!f && !state.souMestre) {
      // Jogador sem ficha: mostra aviso + dado livre
      corpo = `
        <div class="bloco text-stone-400 text-[11px] space-y-1">
          <p>Você ainda não tem nenhuma ficha nesta mesa.</p>
          <p class="text-stone-500">Crie uma ficha na página da mesa ou use o Dado Livre abaixo.</p>
        </div>
        ${renderBlocoDadoLivre(false)}
      `;
    } else if (!f && state.souMestre) {
      // MODO LIVRE DO MESTRE
      const salvosMestre = state.mesaDados?.testesMestre || [];
      corpo = `
        <div class="flex border-b border-stone-800 -mx-3 px-3 mb-2">
          <button class="tab-btn ${state.abaMotor !== 'salvos' ? 'ativo' : ''}" data-aba-motor="montar"><i class="fa-solid fa-dice-d20"></i> Rolar Livre</button>
          <button class="tab-btn ${state.abaMotor === 'salvos' ? 'ativo' : ''}" data-aba-motor="salvos"><i class="fa-solid fa-bookmark"></i> Salvos (${salvosMestre.length})</button>
        </div>
        ${state.abaMotor === 'salvos'
          ? renderBlocoTestesPersonalizados(salvosMestre, true)
          : `
            <div class="bloco space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-cinzel font-bold text-gold-300 text-[11px] uppercase"><i class="fa-solid fa-dice-d20"></i> Teste d20 (Sistema)</span>
                <span class="text-[10px] text-stone-500">Pool 0 = Deficiência</span>
              </div>
              <input id="rm-m-rotulo" class="campo" placeholder="Rótulo (ex: Ataque Lobo, Percepção...)" value="${esc(state.mestreD20.rotulo)}">
              <div class="grid grid-cols-3 gap-1.5">
                <div><span class="rotulo">Dados (d20)</span><input type="number" id="rm-m-pool" min="0" max="20" class="campo font-mono text-center" value="${state.mestreD20.pool}"></div>
                <div><span class="rotulo">Bônus (±)</span><input type="number" id="rm-m-bonus" class="campo font-mono text-center" value="${state.mestreD20.bonus}"></div>
                <div>
                  <span class="rotulo">Crítico</span>
                  <select id="rm-m-crit" class="campo font-mono">
                    <option value="20" ${state.mestreD20.crit == 20 ? 'selected' : ''}>20</option>
                    <option value="19" ${state.mestreD20.crit == 19 ? 'selected' : ''}>19+</option>
                    <option value="18" ${state.mestreD20.crit == 18 ? 'selected' : ''}>18+</option>
                  </select>
                </div>
              </div>
              <div class="flex gap-1.5">
                <button id="rm-m-rolar" class="flex-1 px-3 py-1.5 rounded bg-gold-600 hover:bg-gold-500 text-stone-950 font-cinzel font-bold text-xs">🎲 Girar d20</button>
                <button id="rm-m-salvar" class="btn-mini" title="Salvar este teste"><i class="fa-solid fa-bookmark"></i></button>
              </div>
            </div>
            ${renderBlocoDadoLivre(true)}
            ${state.ultimoResultadoHtml}
          `
        }
      `;
    } else {
      // MODO FICHA (JOGADOR OU MESTRE USANDO UMA FICHA)
      const cur = obterRecursosAtuais(f, comp);
      const macros = f.macros || [];
      const personalizados = f.testesPersonalizados || [];
      const totalSalvos = macros.length + personalizados.length;

      const somaAttrs = state.selecao.attrs.reduce((t, k) => t + (comp.attr[k] || 0), 0);
      const habObj = state.selecao.hab && comp.habilidades.find(h => h.id === state.selecao.hab);
      const inv = f.inventario || [];
      const equips = inv.filter(i => (state.mostrarNaoEquipados || i.equipado) && (i.categoria === 'arma' || i.categoria === 'escudo'));
      const eqAtual = inv.find(i => i.uid === state.selecao.equipUid);
      const margemBase = eqAtual?.categoria === 'arma' ? (parseInt(eqAtual.criticoMargem) || 20) : 20;
      const margemCrit = Math.max(2, margemBase + (habObj?.critMod || 0));

      const resumoRecBar = `
        <div class="grid grid-cols-4 gap-1 text-center">
          ${ESTRUTURA_RECURSOS.map(([k, lbl, cor]) => {
            const pct = comp.maxRec[k] ? Math.round((cur[k] / comp.maxRec[k]) * 100) : 0;
            return `<button data-goto-rec="1" class="bg-stone-950 border border-stone-800 hover:border-stone-600 rounded px-1.5 py-1 text-left" title="Clique para ajustar recursos">
              <div class="flex justify-between text-[9px] font-bold"><span style="color:${cor}">${lbl}</span><span class="font-mono text-stone-200">${cur[k]}/${comp.maxRec[k]}</span></div>
              <div class="h-1 bg-stone-800 rounded overflow-hidden mt-0.5"><div style="width:${Math.max(0, Math.min(100, pct))}%; background:${cor}" class="h-full"></div></div>
            </button>`;
          }).join('')}
        </div>
        <div class="flex justify-between items-center text-[10px] text-stone-400 px-0.5">
          <span>🛡️ RD: <b class="text-sky-300 font-mono">${comp.rd}</b> · 🏃 Desl: <b class="text-emerald-300 font-mono">${comp.desl}m</b></span>
          <a href="ficha.html?mesaId=${mesaId}&fichaId=${f.id}" class="text-gold-400 hover:underline font-cinzel">Abrir ficha ↗</a>
        </div>
      `;

      let abaConteudo = '';
      if (state.abaMotor === 'montar') {
        abaConteudo = `
          <div class="bloco space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-cinzel font-bold text-gold-300 text-[11px] uppercase">Montar Teste</span>
              <button id="rm-abrir-resumo" class="px-2.5 py-1 rounded ${state.abertoResumo ? 'bg-gold-600 text-stone-950 font-bold' : 'bg-amber-950/80 border border-amber-600/70 text-amber-200 hover:border-amber-400'} font-cinzel text-[10px]">
                <i class="fa-solid fa-table-list"></i> ${state.abertoResumo ? 'Fechar Resumo' : 'Telinha Resumida'}
              </button>
            </div>

            <!-- Atributos -->
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[10px] text-stone-400 w-14 shrink-0 font-cinzel">Atributos</span>
              <div class="flex flex-wrap gap-1 flex-1">
                ${state.selecao.attrs.map(k => `
                  <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-stone-900 border border-gold-600/60 text-[11px] text-gold-200">
                    ${siglaAttr(k)} <b class="font-mono">${comp.attr[k]}</b>
                    <button data-rm-attr="${k}" class="text-stone-400 hover:text-red-400">✕</button>
                  </span>`).join('')}
                ${state.selecao.attrs.length < 2 ? `<button data-open-resumo="attr" class="btn-mini !py-0.5 !text-[10px]">+ Atributo</button>` : ''}
              </div>
            </div>

            <!-- Perícia -->
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[10px] text-stone-400 w-14 shrink-0 font-cinzel">Perícia</span>
              <div class="flex flex-wrap gap-1 flex-1">
                ${state.selecao.per ? `
                  <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-stone-900 border border-sky-600/60 text-[11px] text-sky-200">
                    ${esc(state.selecao.per)} <b class="font-mono">+${comp.pericias[state.selecao.per]?.val || 0}</b>
                    <button id="rm-clear-per" class="text-stone-400 hover:text-red-400">✕</button>
                  </span>` : `<button data-open-resumo="per" class="btn-mini !py-0.5 !text-[10px]">+ Perícia</button>`}
              </div>
            </div>

            <!-- Habilidade -->
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[10px] text-stone-400 w-14 shrink-0 font-cinzel">Habilid.</span>
              <div class="flex flex-wrap gap-1 flex-1">
                ${habObj ? `
                  <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-stone-900 border border-purple-500/60 text-[11px] text-purple-200">
                    ${esc(habObj.nome)}${habObj.ef ? ` <b class="font-mono">+${habObj.ef.v}</b>` : ''}${habObj.critMod ? ` <b class="font-mono">Crít ${habObj.critMod}</b>` : ''}
                    <button id="rm-clear-hab" class="text-stone-400 hover:text-red-400">✕</button>
                  </span>` : `<button data-open-resumo="hab" class="btn-mini !py-0.5 !text-[10px]">+ Habilidade</button>`}
              </div>
            </div>

            <!-- Equipamento + Mod Extra -->
            <div class="grid grid-cols-12 gap-1.5 pt-1 border-t border-stone-800/80">
              <div class="col-span-6">
                <span class="rotulo">Equipamento</span>
                <select id="rm-sel-equip" class="campo text-[11px]">
                  <option value="">Desarmado</option>
                  ${equips.map(eq => `<option value="${eq.uid}" ${state.selecao.equipUid === eq.uid ? 'selected' : ''}>${esc(eq.nome)} (${eq.categoria === 'arma' ? `GA:${eq.ga} Crít:${eq.criticoMargem}+` : `GD:${eq.gd}`})${!eq.equipado ? ' [mochila]' : ''}</option>`).join('')}
                </select>
              </div>
              <div class="col-span-4">
                <span class="rotulo">Modo</span>
                <select id="rm-sel-modo-eq" class="campo text-[11px]">
                  <option value="ataque" ${state.selecao.modoEq === 'ataque' ? 'selected' : ''}>⚔ GA×2</option>
                  <option value="bloqueio" ${state.selecao.modoEq === 'bloqueio' ? 'selected' : ''}>🛡 GD×2</option>
                  <option value="none" ${state.selecao.modoEq === 'none' ? 'selected' : ''}>Sem bônus</option>
                </select>
              </div>
              <div class="col-span-2">
                <span class="rotulo" title="Bônus/penalidade extra">±Mod</span>
                <input type="number" id="rm-mod-extra" class="campo font-mono text-center !px-1" value="${state.selecao.modExtra || 0}">
              </div>
            </div>

            <!-- Resumo do Pool -->
            <div class="flex justify-between items-center text-[11px] bg-stone-900/80 rounded px-2 py-1 border border-stone-800">
              <span class="font-mono font-bold ${!state.selecao.attrs.length ? 'text-stone-500' : somaAttrs === 0 ? 'text-red-400' : 'text-gold-300'}">
                ${!state.selecao.attrs.length ? 'Escolha um atributo' : (somaAttrs === 0 ? 'DEFICIÊNCIA 2d20 (menor)' : `${somaAttrs}d20 (maior) · Crít ${margemCrit}+`)}
              </span>
              <span class="text-[10px] text-stone-400 font-mono">
                ${habObj ? `PE ${habObj.f}F/${habObj.m}M` : '0 PE'}
              </span>
            </div>

            <!-- Botões de Ação -->
            <div class="flex gap-1.5">
              <button id="rm-btn-rolar" class="flex-1 px-3 py-1.5 rounded bg-gold-600 hover:bg-gold-500 text-stone-950 font-cinzel font-bold text-xs">🎲 Girar Teste</button>
              ${eqAtual?.categoria === 'arma' ? `<button id="rm-btn-dano" class="px-2.5 py-1.5 rounded bg-red-950 border border-red-600/70 hover:bg-red-900 text-red-200 font-cinzel font-bold text-xs" title="Rolar dano de ${esc(eqAtual.nome)}">💥 Dano</button>` : ''}
              <button id="rm-btn-salvar-macro" class="btn-mini" title="Salvar como Teste Salvo (Macro)">🔖</button>
              <button id="rm-btn-limpar" class="btn-mini" title="Limpar seleção">✕</button>
            </div>
          </div>

          ${state.ultimoResultadoHtml}
          ${renderBlocoDadoLivre(true)}
        `;
      } else if (state.abaMotor === 'salvos') {
        abaConteudo = `
          <div class="bloco space-y-2">
            <div class="flex items-center justify-between">
              <span class="font-cinzel font-bold text-gold-300 text-[11px] uppercase">🔖 Macros da Ficha</span>
              <span class="text-[10px] text-stone-500">${macros.length}</span>
            </div>
            ${macros.length ? macros.map((m, i) => `
              <div class="bg-stone-950 border border-stone-800 rounded p-2 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="font-cinzel font-bold text-stone-200 text-[11px] truncate">${esc(m.nome)}</div>
                  <div class="font-mono text-[10px] text-stone-500 truncate">
                    ${(m.attrs || []).map(siglaAttr).join('+')}${m.per ? ` · ${esc(m.per)}` : ''}${m.modExtra ? ` · ${m.modExtra > 0 ? '+' : ''}${m.modExtra}` : ''}
                  </div>
                </div>
                <div class="flex gap-1 shrink-0">
                  <button data-rolar-macro="${i}" class="px-2 py-1 rounded bg-gold-600 hover:bg-gold-500 text-stone-950 font-cinzel font-bold text-[10px]">🎲</button>
                  <button data-carregar-macro="${i}" class="btn-mini !px-1.5" title="Carregar no montador"><i class="fa-solid fa-pen"></i></button>
                  <button data-del-macro="${i}" class="btn-mini !px-1.5 hover:!text-red-400" title="Excluir"><i class="fa-solid fa-trash"></i></button>
                </div>
              </div>`).join('')
              : `<p class="text-stone-500 italic text-[11px]">Nenhum teste salvo. Monte um teste e clique em 🔖 para salvar.</p>`}
          </div>
          ${renderBlocoTestesPersonalizados(personalizados, false)}
        `;
      } else {
        // ABA RECURSOS & UTILIDADES DA FICHA
        const itensCura = inv.filter(i => i.categoria === 'cura');
        abaConteudo = `
          <div class="bloco space-y-2">
            <span class="font-cinzel font-bold text-gold-300 text-[11px] uppercase">❤️ Ajustar Recursos</span>
            ${ESTRUTURA_RECURSOS.map(([k, lbl, cor]) => `
              <div class="flex items-center gap-1.5">
                <span class="w-10 font-cinzel font-bold text-[11px]" style="color:${cor}">${lbl}</span>
                <span class="font-mono text-[11px] text-stone-200 w-14">${cur[k]}/${comp.maxRec[k]}</span>
                <button data-rec-delta="${k}:-5" class="btn-mini !px-1.5">-5</button>
                <button data-rec-delta="${k}:-1" class="btn-mini !px-1.5">-1</button>
                <button data-rec-delta="${k}:1" class="btn-mini !px-1.5">+1</button>
                <button data-rec-delta="${k}:5" class="btn-mini !px-1.5">+5</button>
                <button data-rec-max="${k}" class="btn-mini !px-1.5 ml-auto text-emerald-300" title="Restaurar ao máximo">Máx</button>
              </div>
            `).join('')}
          </div>

          <div class="bloco space-y-2">
            <span class="font-cinzel font-bold text-gold-300 text-[11px] uppercase">🏕 Descanso</span>
            <div class="grid grid-cols-2 gap-1.5">
              <button id="rm-descanso-curto" class="btn-mini text-left p-2">
                <div class="font-cinzel font-bold text-gold-300">⏳ Curto</div>
                <div class="text-[10px] text-stone-400">1d6+VIG/ÍMP PEs</div>
              </button>
              <button id="rm-descanso-longo" class="btn-mini text-left p-2">
                <div class="font-cinzel font-bold text-emerald-300">🌙 Longo</div>
                <div class="text-[10px] text-stone-400">PEs máx + 1d4 HP/SAN</div>
              </button>
            </div>
          </div>

          ${itensCura.length ? `
            <div class="bloco space-y-1.5">
              <span class="font-cinzel font-bold text-emerald-400 text-[11px] uppercase">🩹 Itens de Cura</span>
              ${itensCura.map(it => {
                const usos = it.usosAtuais ?? it.usosMax ?? 1;
                return `<div class="flex items-center justify-between gap-2 bg-stone-950 border border-stone-800 rounded p-1.5">
                  <div class="min-w-0">
                    <div class="text-stone-200 truncate">${esc(it.nome)}</div>
                    <div class="text-[10px] font-mono text-stone-500">${esc(it.curaFormula || '1d4')} · Usos: ${usos}</div>
                  </div>
                  <button data-usar-cura="${it.uid}" ${usos <= 0 ? 'disabled' : ''} class="btn-mini !text-emerald-300 disabled:opacity-40">Usar</button>
                </div>`;
              }).join('')}
            </div>` : ''}
        `;
      }

      corpo = `
        ${resumoRecBar}
        <div class="flex border-b border-stone-800 -mx-3 px-3">
          <button class="tab-btn ${state.abaMotor === 'montar' ? 'ativo' : ''}" data-aba-motor="montar"><i class="fa-solid fa-dice-d20"></i> Teste</button>
          <button class="tab-btn ${state.abaMotor === 'salvos' ? 'ativo' : ''}" data-aba-motor="salvos"><i class="fa-solid fa-bookmark"></i> Salvos (${totalSalvos})</button>
          <button class="tab-btn ${state.abaMotor === 'recursos' ? 'ativo' : ''}" data-aba-motor="recursos"><i class="fa-solid fa-heart-pulse"></i> Ficha</button>
        </div>
        ${abaConteudo}
      `;
    }

    elMotor.innerHTML = `
      <div class="px-3 py-2 border-b border-gold-600/40 flex items-center justify-between gap-2 shrink-0 bg-parchment-dark/90 rounded-t-xl">
        <span class="font-cinzel font-bold text-gold-400 text-xs flex items-center gap-1.5">
          <i class="fa-solid fa-dice-d20"></i> Motor de Rolagem
        </span>
        <div class="flex items-center gap-2">
          ${state.souMestre ? `
            <label class="flex items-center gap-1 text-[10px] cursor-pointer ${state.rolagemSecreta ? 'text-purple-300' : 'text-stone-400'}" title="Rolagem secreta (não aparece no histórico público)">
              <input type="checkbox" id="rm-secreta" ${state.rolagemSecreta ? 'checked' : ''} class="accent-purple-500"> 🙈 Secreta
            </label>` : ''}
          <button id="rm-fechar" class="text-stone-400 hover:text-white px-1 text-xs" title="Fechar">✕</button>
        </div>
      </div>

      <div class="px-3 py-2 border-b border-stone-800 bg-stone-950/70 shrink-0">
        <span class="rotulo">${state.souMestre ? 'Rolar como (Mestre Livre ou qualquer Ficha)' : 'Sua Ficha'}</span>
        <select id="rm-sel-origem" class="campo font-semibold text-gold-200">${opcoesOrigem.join('') || '<option value="">Nenhuma ficha disponível</option>'}</select>
      </div>

      <div class="flex-1 overflow-y-auto p-3 space-y-2.5 text-xs">
        ${corpo}
      </div>
    `;

    vincularEventosMotor();
  }

  function renderBlocoDadoLivre(podeSalvar) {
    return `
      <div class="bloco space-y-2">
        <span class="font-cinzel font-bold text-stone-300 text-[11px] uppercase"><i class="fa-solid fa-dice"></i> Dado Livre</span>
        <input id="rm-lv-rotulo" class="campo text-[11px]" placeholder="Rótulo opcional (ex: Dano queda, Iniciativa...)" value="${esc(state.livre.rotulo)}">
        <div class="grid grid-cols-12 gap-1">
          <input type="number" id="rm-lv-qtd" min="1" max="30" value="${state.livre.qtd}" class="col-span-2 campo font-mono text-center !px-1" title="Quantidade">
          <select id="rm-lv-faces" class="col-span-3 campo font-mono !px-1">
            ${[4, 6, 8, 10, 12, 16, 20, 100].map(v => `<option value="${v}" ${state.livre.faces == v ? 'selected' : ''}>d${v}</option>`).join('')}
          </select>
          <input type="number" id="rm-lv-mod" value="${state.livre.mod}" class="col-span-3 campo font-mono text-center !px-1" title="Modificador">
          <select id="rm-lv-modo" class="col-span-4 campo !px-1">
            <option value="soma" ${state.livre.modo === 'soma' ? 'selected' : ''}>Soma</option>
            <option value="maior" ${state.livre.modo === 'maior' ? 'selected' : ''}>Maior</option>
            <option value="menor" ${state.livre.modo === 'menor' ? 'selected' : ''}>Menor</option>
          </select>
        </div>
        <div class="flex gap-1.5">
          <button id="rm-lv-rolar" class="flex-1 btn-mini !py-1.5 font-cinzel font-bold">🎲 Rolar Dado Livre</button>
          ${podeSalvar ? `<button id="rm-lv-salvar" class="btn-mini" title="Salvar nos Testes Personalizados">🔖</button>` : ''}
        </div>
      </div>
    `;
  }

  function renderBlocoTestesPersonalizados(lista, ehMestreLivre) {
    return `
      <div class="bloco space-y-2">
        <div class="flex items-center justify-between">
          <span class="font-cinzel font-bold text-amber-300 text-[11px] uppercase">✨ ${ehMestreLivre ? 'Testes Salvos do Mestre' : 'Testes Personalizados'}</span>
          <button id="rm-toggle-form-pers" class="btn-mini !py-0.5 !text-[10px]">${state.mostrarFormPers ? 'Cancelar' : '+ Novo'}</button>
        </div>

        ${state.mostrarFormPers ? `
          <div class="bg-stone-950 border border-amber-700/50 rounded p-2 space-y-2">
            <input id="rm-pers-nome" class="campo" placeholder="Nome (ex: Mordida Lobo, Teste Furtivo...)">
            <select id="rm-pers-tipo" class="campo">
              <option value="livre">🎲 Dados Livres (XdY + mod)</option>
              <option value="d20">🏛️ Teste d20 do Sistema (Pool + bônus)</option>
            </select>
            <div id="rm-pers-campos-livre" class="grid grid-cols-4 gap-1">
              <div><span class="rotulo">Qtd</span><input type="number" id="rm-pers-qtd" value="1" min="1" max="30" class="campo font-mono text-center"></div>
              <div><span class="rotulo">Dado</span>
                <select id="rm-pers-faces" class="campo font-mono">
                  ${[4, 6, 8, 10, 12, 16, 20, 100].map(v => `<option value="${v}" ${v === 6 ? 'selected' : ''}>d${v}</option>`).join('')}
                </select>
              </div>
              <div><span class="rotulo">Mod</span><input type="number" id="rm-pers-mod" value="0" class="campo font-mono text-center"></div>
              <div><span class="rotulo">Modo</span>
                <select id="rm-pers-modo" class="campo">
                  <option value="soma">Soma</option><option value="maior">Maior</option><option value="menor">Menor</option>
                </select>
              </div>
            </div>
            <div id="rm-pers-campos-d20" class="hidden grid grid-cols-3 gap-1">
              <div><span class="rotulo">Pool d20</span><input type="number" id="rm-pers-pool" value="2" min="0" max="20" class="campo font-mono text-center"></div>
              <div><span class="rotulo">Bônus</span><input type="number" id="rm-pers-bonus" value="0" class="campo font-mono text-center"></div>
              <div><span class="rotulo">Crít</span><input type="number" id="rm-pers-crit" value="20" min="2" max="20" class="campo font-mono text-center"></div>
            </div>
            <button id="rm-pers-criar" class="w-full px-3 py-1 rounded bg-gold-600 hover:bg-gold-500 text-stone-950 font-cinzel font-bold text-[11px]">Salvar Teste Personalizado</button>
          </div>` : ''}

        ${lista.length ? lista.map((t, i) => `
          <div class="bg-stone-950 border border-stone-800 rounded p-2 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="font-cinzel font-bold text-stone-200 text-[11px] truncate">${esc(t.nome)}</div>
              <div class="font-mono text-[10px] text-stone-500 truncate">
                ${t.tipo === 'd20'
                  ? `${t.pool == 0 ? 'Deficiência 2d20' : `${t.pool}d20`} ${t.bonus >= 0 ? '+' : ''}${t.bonus} (Crít ${t.crit}+)`
                  : `${t.qtd}d${t.faces}${t.mod ? (t.mod > 0 ? `+${t.mod}` : t.mod) : ''} (${t.modo})`}
              </div>
            </div>
            <div class="flex gap-1 shrink-0">
              <button data-rolar-pers="${i}" class="px-2 py-1 rounded bg-gold-600 hover:bg-gold-500 text-stone-950 font-cinzel font-bold text-[10px]">🎲</button>
              <button data-del-pers="${i}" class="btn-mini !px-1.5 hover:!text-red-400" title="Excluir"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>`).join('')
          : `<p class="text-stone-500 italic text-[11px]">Nenhum teste personalizado salvo.</p>`}
      </div>
    `;
  }

  function vincularEventosMotor() {
    const on = (id, ev, fn) => { const e = document.getElementById(id); if (e) e.addEventListener(ev, fn); };

    on('rm-fechar', 'click', () => toggleMotor(false));
    on('rm-secreta', 'change', (e) => { state.rolagemSecreta = e.target.checked; renderMotor(); });
    on('rm-sel-origem', 'change', (e) => {
      state.origemId = e.target.value;
      state.origemDefinidaManual = true;
      state.selecao = { attrs: [], per: null, hab: null, equipUid: '', modoEq: 'ataque', modExtra: 0 };
      state.ultimoResultadoHtml = '';
      if (!fichaAtiva()) fecharResumo();
      renderMotor();
      if (state.abertoResumo) renderResumo();
    });

    elMotor.querySelectorAll('[data-aba-motor]').forEach(b => b.onclick = () => {
      state.abaMotor = b.dataset.abaMotor;
      renderMotor();
    });
    elMotor.querySelectorAll('[data-goto-rec]').forEach(b => b.onclick = () => {
      state.abaMotor = 'recursos';
      renderMotor();
    });

    on('rm-abrir-resumo', 'click', () => {
      if (state.abertoResumo) fecharResumo();
      else abrirResumo('tudo');
    });
    elMotor.querySelectorAll('[data-open-resumo]').forEach(b => b.onclick = () => abrirResumo(b.dataset.openResumo));

    elMotor.querySelectorAll('[data-rm-attr]').forEach(b => b.onclick = () => {
      state.selecao.attrs = state.selecao.attrs.filter(k => k !== b.dataset.rmAttr);
      renderMotor(); if (state.abertoResumo) renderResumo();
    });
    on('rm-clear-per', 'click', () => { state.selecao.per = null; renderMotor(); if (state.abertoResumo) renderResumo(); });
    on('rm-clear-hab', 'click', () => { state.selecao.hab = null; renderMotor(); if (state.abertoResumo) renderResumo(); });

    on('rm-sel-equip', 'change', (e) => { state.selecao.equipUid = e.target.value; renderMotor(); if (state.abertoResumo) renderResumo(); });
    on('rm-sel-modo-eq', 'change', (e) => { state.selecao.modoEq = e.target.value; });
    on('rm-mod-extra', 'input', (e) => { state.selecao.modExtra = parseInt(e.target.value) || 0; });

    on('rm-btn-rolar', 'click', rolarTesteFicha);
    on('rm-btn-dano', 'click', () => rolarDanoArma());
    on('rm-btn-salvar-macro', 'click', salvarMacroFicha);
    on('rm-btn-limpar', 'click', () => {
      state.selecao = { attrs: [], per: null, hab: null, equipUid: '', modoEq: 'ataque', modExtra: 0 };
      renderMotor(); if (state.abertoResumo) renderResumo();
    });

    // Mestre d20 livre
    on('rm-m-rotulo', 'input', (e) => { state.mestreD20.rotulo = e.target.value; });
    on('rm-m-pool', 'input', (e) => { state.mestreD20.pool = parseInt(e.target.value) || 0; });
    on('rm-m-bonus', 'input', (e) => { state.mestreD20.bonus = parseInt(e.target.value) || 0; });
    on('rm-m-crit', 'change', (e) => { state.mestreD20.crit = parseInt(e.target.value) || 20; });
    on('rm-m-rolar', 'click', () => rolarTesteLivreMestre());
    on('rm-m-salvar', 'click', () => {
      const nome = prompt('Nome para salvar este teste do Mestre:', state.mestreD20.rotulo || `${state.mestreD20.pool}d20 ${state.mestreD20.bonus >= 0 ? '+' : ''}${state.mestreD20.bonus}`);
      if (!nome || !nome.trim()) return;
      salvarTestePersonalizado({ tipo: 'd20', nome: nome.trim(), pool: state.mestreD20.pool, bonus: state.mestreD20.bonus, crit: state.mestreD20.crit });
    });

    // Dado livre
    on('rm-lv-rotulo', 'input', (e) => { state.livre.rotulo = e.target.value; });
    on('rm-lv-qtd', 'input', (e) => { state.livre.qtd = parseInt(e.target.value) || 1; });
    on('rm-lv-faces', 'change', (e) => { state.livre.faces = parseInt(e.target.value) || 6; });
    on('rm-lv-mod', 'input', (e) => { state.livre.mod = parseInt(e.target.value) || 0; });
    on('rm-lv-modo', 'change', (e) => { state.livre.modo = e.target.value; });
    on('rm-lv-rolar', 'click', () => rolarDadoLivre());
    on('rm-lv-salvar', 'click', () => {
      const padrao = state.livre.rotulo || `${state.livre.qtd}d${state.livre.faces}${state.livre.mod ? (state.livre.mod > 0 ? `+${state.livre.mod}` : state.livre.mod) : ''}`;
      const nome = prompt('Nome do teste personalizado:', padrao);
      if (!nome || !nome.trim()) return;
      salvarTestePersonalizado({ tipo: 'livre', nome: nome.trim(), qtd: state.livre.qtd, faces: state.livre.faces, mod: state.livre.mod, modo: state.livre.modo });
    });

    // Macros da ficha
    const f = fichaAtiva();
    const comp = computarAtiva();
    elMotor.querySelectorAll('[data-rolar-macro]').forEach(b => b.onclick = () => {
      const m = (f?.macros || [])[+b.dataset.rolarMacro];
      if (!m || !comp) return;
      state.selecao = {
        attrs: [...(m.attrs || [])],
        per: m.per && (m.per in comp.pericias || PERICIAS_LIVRO.includes(m.per)) ? m.per : null,
        hab: m.hab && comp.habilidades.some(h => h.id === m.hab) ? m.hab : null,
        equipUid: m.equipUid || state.selecao.equipUid || '',
        modoEq: m.modoEq || state.selecao.modoEq || 'ataque',
        modExtra: m.modExtra || 0
      };
      state.abaMotor = 'montar';
      rolarTesteFicha();
    });
    elMotor.querySelectorAll('[data-carregar-macro]').forEach(b => b.onclick = () => {
      const m = (f?.macros || [])[+b.dataset.carregarMacro];
      if (!m || !comp) return;
      state.selecao = {
        attrs: [...(m.attrs || [])],
        per: m.per && (m.per in comp.pericias || PERICIAS_LIVRO.includes(m.per)) ? m.per : null,
        hab: m.hab && comp.habilidades.some(h => h.id === m.hab) ? m.hab : null,
        equipUid: m.equipUid || '',
        modoEq: m.modoEq || 'ataque',
        modExtra: m.modExtra || 0
      };
      state.abaMotor = 'montar';
      renderMotor(); if (state.abertoResumo) renderResumo();
    });
    elMotor.querySelectorAll('[data-del-macro]').forEach(b => b.onclick = () => excluirMacroFicha(+b.dataset.delMacro));

    // Testes personalizados
    on('rm-toggle-form-pers', 'click', () => { state.mostrarFormPers = !state.mostrarFormPers; renderMotor(); });
    on('rm-pers-tipo', 'change', (e) => {
      document.getElementById('rm-pers-campos-livre')?.classList.toggle('hidden', e.target.value !== 'livre');
      document.getElementById('rm-pers-campos-d20')?.classList.toggle('hidden', e.target.value !== 'd20');
    });
    on('rm-pers-criar', 'click', () => {
      const nome = document.getElementById('rm-pers-nome')?.value.trim();
      if (!nome) return toast('Informe um nome para o teste.');
      const tipo = document.getElementById('rm-pers-tipo')?.value || 'livre';
      const item = tipo === 'd20'
        ? {
            tipo: 'd20', nome,
            pool: parseInt(document.getElementById('rm-pers-pool')?.value) || 0,
            bonus: parseInt(document.getElementById('rm-pers-bonus')?.value) || 0,
            crit: parseInt(document.getElementById('rm-pers-crit')?.value) || 20
          }
        : {
            tipo: 'livre', nome,
            qtd: Math.max(1, parseInt(document.getElementById('rm-pers-qtd')?.value) || 1),
            faces: parseInt(document.getElementById('rm-pers-faces')?.value) || 6,
            mod: parseInt(document.getElementById('rm-pers-mod')?.value) || 0,
            modo: document.getElementById('rm-pers-modo')?.value || 'soma'
          };
      state.mostrarFormPers = false;
      salvarTestePersonalizado(item);
    });

    const listaPers = f ? (f.testesPersonalizados || []) : (state.mesaDados?.testesMestre || []);
    elMotor.querySelectorAll('[data-rolar-pers]').forEach(b => b.onclick = () => {
      const it = listaPers[+b.dataset.rolarPers];
      if (it) executarTestePersonalizado(it);
    });
    elMotor.querySelectorAll('[data-del-pers]').forEach(b => b.onclick = () => excluirTestePersonalizado(+b.dataset.delPers));

    // Recursos, Descanso, Cura
    elMotor.querySelectorAll('[data-rec-delta]').forEach(b => b.onclick = () => {
      const [k, d] = b.dataset.recDelta.split(':');
      ajustarRecurso(k, parseInt(d), false);
    });
    elMotor.querySelectorAll('[data-rec-max]').forEach(b => b.onclick = () => ajustarRecurso(b.dataset.recMax, 0, true));
    on('rm-descanso-curto', 'click', () => executarDescanso('curto'));
    on('rm-descanso-longo', 'click', () => executarDescanso('longo'));
    elMotor.querySelectorAll('[data-usar-cura]').forEach(b => b.onclick = () => usarItemCura(b.dataset.usarCura));
  }

  /* ========================================================= */
  /* RENDERIZAÇÃO: TELINHA RESUMIDA DE MONTAGEM                */
  /* ========================================================= */
  function renderResumo() {
    if (!state.abertoResumo || !state.abertoMotor) return;
    const f = fichaAtiva();
    const comp = computarAtiva();
    if (!f || !comp) { fecharResumo(); return; }

    const cur = obterRecursosAtuais(f, comp);
    const busca = state.resumoBusca.trim().toLowerCase();

    // Perícias
    const todasPericias = [...new Set([...PERICIAS_LIVRO, ...Object.keys(comp.pericias)])];
    const periciasLista = todasPericias
      .map(nome => ({ nome, val: comp.pericias[nome]?.val || 0 }))
      .filter(p => (state.resumoFiltroPerTodas || p.val > 0) && (!busca || p.nome.toLowerCase().includes(busca)))
      .sort((a, b) => b.val - a.val || a.nome.localeCompare(b.nome));

    // Habilidades
    const ehBonus = (h) => Boolean(h.ef && h.ef.v) || Boolean(h.critMod);
    const ehElegivel = (h) => h.cat === 'ativo' || h.cat === 'reativo' || ehBonus(h);
    const qtdBonus = comp.habilidades.filter(ehBonus).length;
    const qtdEleg = comp.habilidades.filter(ehElegivel).length;

    const habsLista = comp.habilidades.filter(h => {
      if (state.resumoFiltroHabModo === 'bonus' && !ehBonus(h)) return false;
      if (state.resumoFiltroHabModo === 'elegiveis' && !ehElegivel(h)) return false;
      if (busca && !h.nome.toLowerCase().includes(busca) && !(h.desc || '').toLowerCase().includes(busca)) return false;
      return true;
    });

    const armasEscudos = (f.inventario || []).filter(i => i.categoria === 'arma' || i.categoria === 'escudo');
    const foco = state.resumoFoco;
    const mostra = (sec) => foco === 'tudo' || foco === sec;

    const focoAntes = document.activeElement?.id === 'rs-busca';
    const selStart = focoAntes ? document.activeElement.selectionStart : null;

    elResumo.innerHTML = `
      <div class="px-3 py-2 border-b border-gold-600/40 flex items-center justify-between gap-2 shrink-0 bg-parchment-dark/95 rounded-t-xl">
        <div class="min-w-0">
          <div class="font-cinzel font-bold text-gold-400 text-xs truncate">📋 Resumo · ${esc(f.nome || 'Personagem')}</div>
          <div class="text-[10px] text-stone-400">Clique para montar o teste</div>
        </div>
        <button id="rs-fechar" class="text-stone-400 hover:text-white px-1 text-xs">✕</button>
      </div>

      <div class="px-2.5 py-1.5 border-b border-stone-800 flex items-center gap-1 bg-stone-950/70 shrink-0 flex-wrap">
        ${[['tudo', 'Tudo'], ['attr', 'Atrib.'], ['per', 'Perícias'], ['hab', 'Habilid.'], ['equip', 'Equip.']].map(([k, lbl]) => `
          <button data-rs-foco="${k}" class="px-2 py-0.5 rounded text-[10px] font-cinzel font-bold ${foco === k ? 'bg-gold-600 text-stone-950' : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'}">${lbl}</button>
        `).join('')}
        <input id="rs-busca" class="campo !py-0.5 text-[11px] mt-1" placeholder="🔍 Filtrar perícia ou habilidade..." value="${esc(state.resumoBusca)}">
      </div>

      <div class="flex-1 overflow-y-auto p-2.5 space-y-3 text-xs">
        ${mostra('attr') ? `
          <div class="space-y-1.5">
            <div class="flex justify-between items-center">
              <span class="font-cinzel font-bold text-gold-300 text-[10px] uppercase">Atributos (até 2)</span>
              <span class="text-[10px] text-stone-500 font-mono">${state.selecao.attrs.length}/2</span>
            </div>
            <div class="grid grid-cols-4 gap-1">
              ${ATRIBUTOS.map(([k, sig, nome, cor]) => {
                const ativo = state.selecao.attrs.includes(k);
                return `<button data-pick-attr="${k}" title="${nome}"
                  class="rounded border px-1.5 py-1.5 text-center transition ${ativo ? 'border-gold-400 bg-gold-600/25 shadow' : 'border-stone-800 bg-stone-950 hover:border-stone-600'}">
                  <div class="font-cinzel text-[10px] font-bold" style="color:${cor}">${sig}</div>
                  <div class="font-mono text-sm font-bold text-stone-100 leading-tight">${comp.attr[k] ?? 0}</div>
                </button>`;
              }).join('')}
            </div>
          </div>` : ''}

        ${mostra('per') ? `
          <div class="space-y-1.5">
            <div class="flex justify-between items-center gap-2">
              <span class="font-cinzel font-bold text-sky-300 text-[10px] uppercase">Perícias ${state.resumoFiltroPerTodas ? '(todas)' : '(com bônus)'}</span>
              <label class="flex items-center gap-1 text-[10px] text-stone-400 cursor-pointer">
                <input type="checkbox" id="rs-per-todas" ${state.resumoFiltroPerTodas ? 'checked' : ''} class="accent-amber-500"> Mostrar +0
              </label>
            </div>
            ${periciasLista.length ? `
              <div class="grid grid-cols-2 gap-1">
                ${periciasLista.map(p => {
                  const ativo = state.selecao.per === p.nome;
                  return `<button data-pick-per="${esc(p.nome)}"
                    class="flex items-center justify-between gap-1 px-2 py-1 rounded border text-left ${ativo ? 'border-sky-400 bg-sky-900/40 text-sky-100' : 'border-stone-800 bg-stone-950 hover:border-stone-600 text-stone-300'}">
                    <span class="truncate text-[11px]">${esc(p.nome)}</span>
                    <span class="font-mono font-bold text-[11px] ${p.val > 0 ? 'text-gold-300' : 'text-stone-600'}">+${p.val}</span>
                  </button>`;
                }).join('')}
              </div>` : `<p class="text-stone-500 italic text-[11px]">Nenhuma perícia com bônus encontrada.</p>`}
          </div>` : ''}

        ${mostra('hab') ? `
          <div class="space-y-1.5">
            <div class="flex justify-between items-center flex-wrap gap-1">
              <span class="font-cinzel font-bold text-purple-300 text-[10px] uppercase">Habilidades</span>
              <div class="flex gap-1">
                <button data-hab-modo="bonus" class="px-1.5 py-0.5 rounded text-[9px] font-cinzel border ${state.resumoFiltroHabModo === 'bonus' ? 'border-gold-400 bg-gold-600/20 text-gold-200' : 'border-stone-800 text-stone-400'}">🎯 Bônus (${qtdBonus})</button>
                <button data-hab-modo="elegiveis" class="px-1.5 py-0.5 rounded text-[9px] font-cinzel border ${state.resumoFiltroHabModo === 'elegiveis' ? 'border-gold-400 bg-gold-600/20 text-gold-200' : 'border-stone-800 text-stone-400'}">⚡ Elegíveis (${qtdEleg})</button>
                <button data-hab-modo="todas" class="px-1.5 py-0.5 rounded text-[9px] font-cinzel border ${state.resumoFiltroHabModo === 'todas' ? 'border-gold-400 bg-gold-600/20 text-gold-200' : 'border-stone-800 text-stone-400'}">Todas (${comp.habilidades.length})</button>
              </div>
            </div>
            ${habsLista.length ? `
              <div class="space-y-1">
                ${habsLista.map(h => {
                  const ativo = state.selecao.hab === h.id;
                  const eleg = ehElegivel(h);
                  const semPe = cur.pef < (h.f || 0) || cur.pem < (h.m || 0);
                  const badges = [
                    h.ef?.v ? `<span class="px-1 rounded bg-emerald-950 border border-emerald-600/60 text-emerald-300 font-mono text-[9px]">+${h.ef.v} Teste</span>` : '',
                    h.critMod ? `<span class="px-1 rounded bg-amber-950 border border-amber-600/60 text-amber-300 font-mono text-[9px]">Crít ${h.critMod}</span>` : ''
                  ].filter(Boolean).join(' ');
                  return `<div data-pick-hab="${esc(h.id)}" data-eleg="${eleg ? '1' : '0'}"
                    class="rounded border p-2 transition ${eleg ? 'cursor-pointer' : 'opacity-70'} ${ativo ? 'border-purple-400 bg-purple-950/40' : 'border-stone-800 bg-stone-950 hover:border-stone-600'}">
                    <div class="flex items-start justify-between gap-1.5">
                      <span class="font-cinzel font-bold text-[11px] text-stone-100">${esc(h.nome)}</span>
                      <span class="flex items-center gap-1 shrink-0">${badges} <span class="text-[9px] px-1 rounded bg-stone-900 border border-stone-700 text-stone-400">${esc(h.cat)}</span></span>
                    </div>
                    ${h.desc ? `<p class="text-[10px] text-stone-400 mt-0.5 line-clamp-2">${esc(h.desc)}</p>` : ''}
                    <div class="flex items-center justify-between mt-1 text-[10px] text-stone-500">
                      <span class="font-mono ${semPe ? 'text-red-400' : ''}">${h.custoTxt ? `Custo: ${esc(h.custoTxt)}` : `PE ${h.f}F / ${h.m}M`}</span>
                      ${(h.f > 0 || h.m > 0) ? `<button data-ativar-hab="${esc(h.id)}" ${semPe ? 'disabled' : ''} class="btn-mini !py-0 !px-1.5 !text-[10px] disabled:opacity-40">Ativar</button>` : ''}
                    </div>
                  </div>`;
                }).join('')}
              </div>` : `<p class="text-stone-500 italic text-[11px]">Nenhuma habilidade neste filtro.</p>`}
          </div>` : ''}

        ${mostra('equip') ? `
          <div class="space-y-1.5">
            <div class="flex justify-between items-center">
              <span class="font-cinzel font-bold text-emerald-300 text-[10px] uppercase">Armas & Escudos</span>
              <label class="flex items-center gap-1 text-[10px] text-stone-400 cursor-pointer">
                <input type="checkbox" id="rs-nao-equip" ${state.mostrarNaoEquipados ? 'checked' : ''} class="accent-amber-500"> Ver mochila
              </label>
            </div>
            ${armasEscudos.filter(i => state.mostrarNaoEquipados || i.equipado).length ? `
              <div class="space-y-1">
                ${armasEscudos.filter(i => state.mostrarNaoEquipados || i.equipado).map(eq => {
                  const ativo = state.selecao.equipUid === eq.uid;
                  return `<div class="flex items-center justify-between gap-2 p-1.5 rounded border ${ativo ? 'border-emerald-400 bg-emerald-950/30' : 'border-stone-800 bg-stone-950'}">
                    <button data-pick-equip="${eq.uid}" class="flex-1 text-left min-w-0">
                      <div class="text-[11px] font-semibold text-stone-200 truncate">${eq.categoria === 'arma' ? '⚔️' : '🛡️'} ${esc(eq.nome)} ${!eq.equipado ? '<span class="text-[9px] text-stone-500">(mochila)</span>' : ''}</div>
                      <div class="text-[10px] font-mono text-stone-500">${eq.categoria === 'arma' ? `Dano ${esc(eq.dano || '1d6')} · GA:${eq.ga} GD:${eq.gd} · Crít ${eq.criticoMargem}+ (×${eq.criticoMult})` : `GD:${eq.gd}`}</div>
                    </button>
                    ${eq.categoria === 'arma' ? `<button data-dano-equip="${eq.uid}" class="btn-mini !text-red-300 !px-1.5" title="Rolar dano">💥</button>` : ''}
                  </div>`;
                }).join('')}
              </div>` : `<p class="text-stone-500 italic text-[11px]">Nenhuma arma ou escudo equipado.</p>`}
          </div>` : ''}
      </div>
    `;

    // Eventos da telinha resumida
    document.getElementById('rs-fechar')?.addEventListener('click', fecharResumo);
    elResumo.querySelectorAll('[data-rs-foco]').forEach(b => b.onclick = () => { state.resumoFoco = b.dataset.rsFoco; renderResumo(); });

    const inpBusca = document.getElementById('rs-busca');
    if (inpBusca) {
      inpBusca.oninput = (e) => { state.resumoBusca = e.target.value; renderResumo(); };
      if (focoAntes) { inpBusca.focus(); if (selStart !== null) inpBusca.setSelectionRange(selStart, selStart); }
    }

    document.getElementById('rs-per-todas')?.addEventListener('change', (e) => { state.resumoFiltroPerTodas = e.target.checked; renderResumo(); });
    document.getElementById('rs-nao-equip')?.addEventListener('change', (e) => { state.mostrarNaoEquipados = e.target.checked; renderResumo(); renderMotor(); });

    elResumo.querySelectorAll('[data-hab-modo]').forEach(b => b.onclick = () => { state.resumoFiltroHabModo = b.dataset.habModo; renderResumo(); });

    elResumo.querySelectorAll('[data-pick-attr]').forEach(b => b.onclick = () => {
      const k = b.dataset.pickAttr;
      const idx = state.selecao.attrs.indexOf(k);
      if (idx >= 0) state.selecao.attrs.splice(idx, 1);
      else if (state.selecao.attrs.length >= 2) return toast('Máximo de 2 atributos. Remova um primeiro.');
      else state.selecao.attrs.push(k);
      renderMotor(); renderResumo();
    });

    elResumo.querySelectorAll('[data-pick-per]').forEach(b => b.onclick = () => {
      const nome = b.dataset.pickPer;
      state.selecao.per = state.selecao.per === nome ? null : nome;
      renderMotor(); renderResumo();
    });

    elResumo.querySelectorAll('[data-pick-hab]').forEach(card => card.onclick = (e) => {
      if (e.target.closest('[data-ativar-hab]')) return;
      if (card.dataset.eleg !== '1') return toast('Esta habilidade passiva não altera rolagens.');
      const id = card.dataset.pickHab;
      state.selecao.hab = state.selecao.hab === id ? null : id;
      renderMotor(); renderResumo();
    });

    elResumo.querySelectorAll('[data-ativar-hab]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const hab = comp.habilidades.find(h => h.id === b.dataset.ativarHab);
      if (hab) gastarPeHabilidade(hab);
    });

    elResumo.querySelectorAll('[data-pick-equip]').forEach(b => b.onclick = () => {
      const uid = b.dataset.pickEquip;
      state.selecao.equipUid = state.selecao.equipUid === uid ? '' : uid;
      renderMotor(); renderResumo();
    });

    elResumo.querySelectorAll('[data-dano-equip]').forEach(b => b.onclick = () => rolarDanoArma(b.dataset.danoEquip));
  }

  /* ========================================================= */
  /* RENDERIZAÇÃO: HISTÓRICO DE ROLAGENS                       */
  /* ========================================================= */
  function renderHistorico() {
    if (!state.abertoHist) return;
    elHist.innerHTML = `
      <div class="px-3 py-2 border-b border-gold-600/40 flex items-center justify-between gap-2 shrink-0 bg-parchment-dark/90 rounded-t-xl">
        <span class="font-cinzel font-bold text-gold-400 text-xs flex items-center gap-1.5">
          <i class="fa-solid fa-scroll"></i> Histórico da Mesa
        </span>
        <div class="flex items-center gap-1.5">
          ${state.souMestre ? `<button id="hist-limpar" class="btn-mini !py-0.5 !text-[10px] hover:!text-red-400" title="Limpar histórico público">Limpar</button>` : ''}
          <button id="hist-fechar" class="text-stone-400 hover:text-white px-1 text-xs" title="Fechar">✕</button>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto p-2.5 space-y-2 text-xs">
        ${state.rolagens.length ? state.rolagens.map(r => `
          <div class="bg-stone-950 border ${r.ehMestre ? 'border-gold-700/60' : 'border-stone-800'} rounded-lg p-2 space-y-0.5">
            <div class="flex justify-between items-baseline gap-2">
              <strong class="font-cinzel text-[11px] truncate ${r.ehMestre ? 'text-amber-400' : 'text-gold-300'}">${esc(r.personagemNome || 'Personagem')}</strong>
              <span class="font-cinzel font-black text-base text-gold-400 shrink-0">${esc(r.total)}</span>
            </div>
            <div class="text-[11px] text-stone-200">${esc(r.descricao || '')}</div>
            <div class="font-mono text-[10px] text-stone-500 break-words">${esc(r.detalhes || '')}</div>
          </div>
        `).join('') : `<p class="text-stone-500 italic text-center py-6">Nenhuma rolagem ainda.</p>`}
      </div>
    `;

    document.getElementById('hist-fechar')?.addEventListener('click', () => toggleHist(false));
    document.getElementById('hist-limpar')?.addEventListener('click', async () => {
      if (!state.souMestre || !confirm('Apagar todas as rolagens do histórico público?')) return;
      try {
        const snap = await getDocs(query(collection(db, 'rolagens'), where('mesaId', '==', mesaId)));
        for (let i = 0; i < snap.docs.length; i += 400) {
          const batch = writeBatch(db);
          snap.docs.slice(i, i + 400).forEach(d => batch.delete(doc(db, 'rolagens', d.id)));
          await batch.commit();
        }
      } catch (e) { onErro(e); }
    });
  }

  function iniciarListenerRolagens() {
    if (state.unsubRolagens) return;
    let idsAnteriores = new Set();
    state.unsubRolagens = onSnapshot(query(collection(db, 'rolagens'), where('mesaId', '==', mesaId)), (snap) => {
      const lista = [];
      snap.forEach(d => lista.push({ id: d.id, ...d.data() }));
      lista.sort((a, b) => (b.criadoEm?.toMillis?.() || Date.now()) - (a.criadoEm?.toMillis?.() || Date.now()));
      const top = lista.slice(0, 35);

      if (!state.primeiroSnapshotHist) {
        const novas = top.filter(r => !idsAnteriores.has(r.id));
        if (novas.length && !state.abertoHist) {
          state.naoLidas += novas.length;
          const ult = novas[0];
          toast(`🎲 ${ult.personagemNome || 'Alguém'}: ${ult.total} (${ult.descricao || ''})`);
        }
      }
      state.primeiroSnapshotHist = false;
      idsAnteriores = new Set(top.map(r => r.id));
      state.rolagens = top;
      atualizarBotoesHeader();
      if (state.abertoHist) renderHistorico();
    }, onErro);
  }

  return {
    atualizarContexto({ usuario, mesaDados, souMestre, fichas }) {
      if (usuario) state.usuario = usuario;
      if (mesaDados) state.mesaDados = mesaDados;
      if (typeof souMestre === 'boolean') state.souMestre = souMestre;
      if (Array.isArray(fichas)) state.fichas = fichas;

      if (state.usuario && !state.unsubRolagens) iniciarListenerRolagens();
      garantirOrigemValida();
      atualizarLinkCabecalho();
      const digitandoNoMotor = elMotor?.contains(document.activeElement) && ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
      if (state.abertoMotor && !digitandoNoMotor) renderMotor();
      if (state.abertoResumo) renderResumo();
      if (state.abertoHist) renderHistorico();
    },
    fecharSobreposicoes() {
      if (state.abertoResumo) { fecharResumo(); return true; }
      return false;
    }
  };
}
