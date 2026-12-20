// js/sistema-padrao.js
// Fonte única de verdades oficiais e conteúdos padrão do sistema PANTHEON

export const REGRAS_PADRAO = {
  pontosAtributoIniciais: 5,
  estagioInicial: 1,
  estagioMaturidadeVocacao: 3,
  tetosPorEstagio: { 1: 2, 2: 3, 3: 4, 4: 5 },
  pontosEvolucaoIniciais: 0,
  slotsRaizExtraCriacao: 0,
  passatemposFocados: 1,
  passatemposMistos: 1,
  travaAscendenteCarga: true,
  estigmasVisiveisJogadores: false,
  permitirEstigmaCriacao: false,
  pontosEstigmaSeparados: false
};

export const CONDICOES_FAMILIARES_PADRAO = {
  comum: {
    id: 'comum',
    nome: 'Raiz Comum',
    subtitulo: 'Pais com ofícios diferentes (2 Raízes)',
    descricao: 'Origem mista tradicional: concede acesso às 2 Árvores de Raiz básicas dos pais, sem ramos secretos.'
  },
  legado: {
    id: 'legado',
    nome: 'Legado Familiar',
    subtitulo: 'Negócio de família (1 Raiz + Ramo de Legado)',
    descricao: 'Ambos os pais compartilham o mesmo ofício: libera 1 Árvore de Raiz e desbloqueia seu Ramo Exclusivo de Legado Familiar.'
  },
  unico: {
    id: 'unico',
    nome: 'Ensinamento Único',
    subtitulo: 'Tutela isolada / Mestre (1 Raiz + Ramo Secreto)',
    descricao: 'Criado por apenas um dos pais ou por um tutor isolado: libera 1 Árvore de Raiz e seu Ramo Exclusivo de Truques & Segredos.'
  },
  orfao: {
    id: 'orfao',
    nome: 'Órfão / Autodidata',
    subtitulo: 'Sem ofício familiar (+1 Passatempo & Árvore Própria)',
    descricao: 'Aprendeu a sobreviver na marra: concede +1 Ponto de Atributo inicial, +1 Passatempo extra e acesso à Árvore do Órfão.'
  }
};

export const CATEGORIAS_ARVORE = {
  padrao: 'Padrão (Sobrevivente)',
  raiz: 'Raiz (Infância / Origem)',
  vocacao: 'Vocação (Profissão Adulta)',
  estigma: 'Estigma (Poder Único / Paranormal)'
};

export const PERICIAS_LIVRO = [
  'Sobrevivência', 'Furtividade', 'Encontrar', 'Atletismo', 'Tenacidade',
  'Luta', 'Pontaria', 'Defesa', 'Reflexo', 'Iniciativa', 'Tática',
  'Investigação', 'Erudição', 'Doutrina', 'Sigilos',
  'Ferramentas', 'Medicina', 'Culinária', 'Improviso',
  'Persuasão', 'Enganação', 'Intimidação', 'Intuição', 'Vontade'
];

export const RAIZES_PADRAO = {
  "Órfão": [2, -2, 2, 2],
  "Lenhador": [6, 0, 2, 0],
  "Ferreiro": [4, 0, 2, 2],
  "Guarda / Vigia": [4, 2, 2, 0],
  "Caçador": [2, 0, 4, 2],
  "Carpinteiro": [2, 0, 4, 2],
  "Cozinheiro / Padeiro": [2, 2, 2, 2],
  "Pastor / Criador": [2, 4, 2, 0],
  "Mercador": [0, 2, 2, 4],
  "Curandeiro": [0, 4, 0, 4],
  "Escriba / Devoto": [0, 6, 0, 2]
};

export const PROFISSOES_LIVRO = {
  "Caçador":              { main: ["Sobrevivência", "Pontaria"],   world: "Encontrar",    sec: ["Furtividade", "Reflexo"] },
  "Lenhador":             { main: ["Atletismo", "Tenacidade"],     world: "Luta",         sec: ["Ferramentas", "Defesa"] },
  "Ferreiro":             { main: ["Ferramentas", "Tenacidade"],   world: "Erudição",     sec: ["Luta", "Improviso"] },
  "Carpinteiro":          { main: ["Ferramentas", "Improviso"],    world: "Encontrar",    sec: ["Atletismo", "Erudição"] },
  "Curandeiro":           { main: ["Medicina", "Erudição"],        world: "Intuição",     sec: ["Culinária", "Sigilos"] },
  "Cozinheiro / Padeiro": { main: ["Culinária", "Tenacidade"],     world: "Persuasão",    sec: ["Encontrar", "Medicina"] },
  "Pastor / Criador":     { main: ["Sobrevivência", "Tenacidade"], world: "Intuição",     sec: ["Encontrar", "Atletismo"] },
  "Mercador":             { main: ["Persuasão", "Enganação"],      world: "Erudição",     sec: ["Intuição", "Investigação"] },
  "Escriba / Devoto":     { main: ["Doutrina", "Erudição"],        world: "Investigação", sec: ["Persuasão", "Sigilos"] },
  "Guarda / Vigia":       { main: ["Defesa", "Encontrar"],         world: "Intimidação",  sec: ["Luta", "Tenacidade"] }
};

export const PASSATEMPOS_PADRAO = [
  // 12 Focados (+2)
  { nome: "Pique-Pega",         tipo: "focado", pericias: ["Atletismo"],                  desc: "+2 Atletismo" },
  { nome: "Rezar até Passar",   tipo: "focado", pericias: ["Vontade"],                    desc: "+2 Vontade" },
  { nome: "Briga de Rua",       tipo: "focado", pericias: ["Luta"],                       desc: "+2 Luta" },
  { nome: "Tiro ao Alvo",       tipo: "focado", pericias: ["Pontaria"],                   desc: "+2 Pontaria" },
  { nome: "Ficar de Vigia",     tipo: "focado", pericias: ["Encontrar"],                  desc: "+2 Encontrar" },
  { nome: "Caça ao Tesouro",    tipo: "focado", pericias: ["Investigação"],               desc: "+2 Investigação" },
  { nome: "Ler Livros",         tipo: "focado", pericias: ["Erudição"],                   desc: "+2 Erudição" },
  { nome: "Ajudar na Cozinha",  tipo: "focado", pericias: ["Culinária"],                  desc: "+2 Culinária" },
  { nome: "Trabalhar Duro",     tipo: "focado", pericias: ["Tenacidade"],                 desc: "+2 Tenacidade" },
  { nome: "Contar Histórias",   tipo: "focado", pericias: ["Persuasão"],                  desc: "+2 Persuasão" },
  { nome: "Desviar de Pedras",  tipo: "focado", pericias: ["Reflexo"],                    desc: "+2 Reflexo" },
  { nome: "Mentir",             tipo: "focado", pericias: ["Enganação"],                  desc: "+2 Enganação" },
  // 12 Mistos (+1 / +1)
  { nome: "Explorar o Mato",    tipo: "misto",  pericias: ["Sobrevivência", "Encontrar"], desc: "+1 Sobrevivência, +1 Encontrar" },
  { nome: "Subir em Telhados",  tipo: "misto",  pericias: ["Atletismo", "Reflexo"],       desc: "+1 Atletismo, +1 Reflexo" },
  { nome: "Brincar de Guarda",  tipo: "misto",  pericias: ["Defesa", "Intimidação"],      desc: "+1 Defesa, +1 Intimidação" },
  { nome: "Ouvir os Velhos",    tipo: "misto",  pericias: ["Doutrina", "Intuição"],       desc: "+1 Doutrina, +1 Intuição" },
  { nome: "Fazer Gambiarras",   tipo: "misto",  pericias: ["Improviso", "Ferramentas"],   desc: "+1 Improviso, +1 Ferramentas" },
  { nome: "Primeiros Socorros", tipo: "misto",  pericias: ["Medicina", "Vontade"],        desc: "+1 Medicina, +1 Vontade" },
  { nome: "Pique-Esconde",      tipo: "misto",  pericias: ["Furtividade", "Encontrar"],   desc: "+1 Furtividade, +1 Encontrar" },
  { nome: "Jogo de Queimado",   tipo: "misto",  pericias: ["Reflexo", "Pontaria"],        desc: "+1 Reflexo, +1 Pontaria" },
  { nome: "Estudo Dirigido",    tipo: "misto",  pericias: ["Erudição", "ESCOLHA"],        desc: "+1 Erudição, +1 à Escolha" },
  { nome: "Ajudar no Templo",   tipo: "misto",  pericias: ["Doutrina", "Vontade"],        desc: "+1 Doutrina, +1 Vontade" },
  { nome: "Lidar com Bichos",   tipo: "misto",  pericias: ["Sobrevivência", "Intuição"],  desc: "+1 Sobrevivência, +1 Intuição" },
  { nome: "Malandragem",        tipo: "misto",  pericias: ["Enganação", "Intuição"],      desc: "+1 Enganação, +1 Intuição" }
];

export const ITENS_PADRAO = [
  // ARMAS BRANCAS LEVES (GA 1 / GD 1 · Alcance Curto)
  {
    id: 'livro_arma_soco_ingles', nome: 'Soco Inglês', categoria: 'arma', peso: 'miudeza',
    dano: '1d3', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 0, gd: 0, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Reforço metálico para os punhos. Ocultável como miudeza.'
  },
  {
    id: 'livro_arma_faca', nome: 'Faca', categoria: 'arma', peso: 'leve',
    dano: '1d4', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 1, gd: 1, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Lâmina curta utilitária e ágil para combate próximo.'
  },
  {
    id: 'livro_arma_faca_militar', nome: 'Faca Militar', categoria: 'arma', peso: 'leve',
    dano: '1d3', criticoMargem: 20, criticoMult: 3, criticoExtra: '', ga: 1, gd: 1, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Adaga tática balanceada para perfurações letais (Crítico ×3).'
  },
  {
    id: 'livro_arma_martelo', nome: 'Martelo', categoria: 'arma', peso: 'leve',
    dano: '1d4', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 1, gd: 1, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Ferramenta de impacto curto, simples e resistente.'
  },
  {
    id: 'livro_arma_pe_de_cabra', nome: 'Pé de Cabra', categoria: 'arma', peso: 'leve',
    dano: '1d5', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 1, gd: 1, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Alavanca de ferro pesada; útil tanto para arrombar quanto para golpear.'
  },
  {
    id: 'livro_arma_marreta', nome: 'Marreta Leve', categoria: 'arma', peso: 'leve',
    dano: '1d5', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 1, gd: 1, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Cabeça de impacto concentrado para quebrar defesas.'
  },
  {
    id: 'livro_arma_machado_pequeno', nome: 'Machado Pequeno', categoria: 'arma', peso: 'leve',
    dano: '1d6', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 1, gd: 1, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Machadinha de mão leve e equilibrada para cortes rápidos.'
  },

  // ARMAS BRANCAS MÉDIAS (GA 2 / GD 2)
  {
    id: 'livro_arma_taco', nome: 'Taco', categoria: 'arma', peso: 'medio',
    dano: '1d6', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 2, gd: 2, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Porrete de madeira reforçada de fácil manuseio.'
  },
  {
    id: 'livro_arma_cano_metal', nome: 'Cano de Metal', categoria: 'arma', peso: 'medio',
    dano: '1d6+1', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 2, gd: 2, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Barra cilíndrica maciça improvisada com alto impacto contundente.'
  },
  {
    id: 'livro_arma_marreta_media', nome: 'Marreta Média', categoria: 'arma', peso: 'medio',
    dano: '1d8', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 2, gd: 2, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Martelo de duas mãos ou punho longo para golpes demolidores.'
  },
  {
    id: 'livro_arma_maca', nome: 'Maça', categoria: 'arma', peso: 'medio',
    dano: '1d8+1', criticoMargem: 20, criticoMult: 3, criticoExtra: '', ga: 2, gd: 2, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Arma flanged de aço capaz de esmagar armaduras (Crítico ×3).'
  },
  {
    id: 'livro_arma_machete', nome: 'Machete', categoria: 'arma', peso: 'medio',
    dano: '1d8', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 2, gd: 2, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Lâmina larga de corte profundo, ideal para mata fechada e combate.'
  },
  {
    id: 'livro_arma_machado_medio', nome: 'Machado Médio', categoria: 'arma', peso: 'medio',
    dano: '1d8', criticoMargem: 20, criticoMult: 3, criticoExtra: '', ga: 2, gd: 2, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Machado de batalha versátil com gume pesado (Crítico ×3).'
  },
  {
    id: 'livro_arma_espada', nome: 'Espada', categoria: 'arma', peso: 'medio',
    dano: '1d10', criticoMargem: 19, criticoMult: 2, criticoExtra: '', ga: 2, gd: 3, armaDefensiva: true, alcance: 'Curto',
    descricao: 'Lâmina reta balanceada de excelente precisão e guarda defensiva (+1 GD).'
  },
  {
    id: 'livro_arma_lanca', nome: 'Lança', categoria: 'arma', peso: 'medio',
    dano: '1d8', criticoMargem: 19, criticoMult: 3, criticoExtra: '', ga: 2, gd: 2, armaDefensiva: false, alcance: 'Haste (3m) / Arremesso Curto',
    descricao: 'Arma de haste (3m / 2 ▢): mantém 1 inimigo contido à distância; sofre -3 se o alvo colar em 1,5m. Pode ser arremessada à mão (soma POT).'
  },

  // ARMAS BRANCAS PESADAS (GA 3 / GD 3)
  {
    id: 'livro_arma_espada_longa', nome: 'Espada Longa', categoria: 'arma', peso: 'pesado',
    dano: '1d12', criticoMargem: 18, criticoMult: 2, criticoExtra: '', ga: 3, gd: 3, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Montante longo de fio mortal e ampla margem de crítico (18-20).'
  },
  {
    id: 'livro_arma_machado_combate', nome: 'Machado de Combate', categoria: 'arma', peso: 'pesado',
    dano: '2d6', criticoMargem: 20, criticoMult: 3, criticoExtra: '', ga: 3, gd: 3, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Machado pesado de lâmina dupla feito para partir escudos.'
  },
  {
    id: 'livro_arma_foice_grande', nome: 'Foice Grande', categoria: 'arma', peso: 'pesado',
    dano: '2d6', criticoMargem: 19, criticoMult: 2, criticoExtra: '', ga: 3, gd: 3, armaDefensiva: false, alcance: 'Haste (3m)',
    descricao: 'Arma de haste (3m / 2 ▢) com varredura ampla: mantém 1 inimigo contido a 3m; sofre -3 se o alvo colar em 1,5m.'
  },
  {
    id: 'livro_arma_maca_giratoria', nome: 'Maça Giratória', categoria: 'arma', peso: 'pesado',
    dano: '2d8+2', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 3, gd: 3, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Mangual pesado de corrente. Requer POT 3+ (com POT < 3, perde a ação de movimento ao atacar).',
    habilidade: {
      nome: 'Golpe Giratório',
      custo: '1 PE-F',
      efeito: 'Gira a corrente antes do impacto para adicionar +1d8 ao dano do ataque.'
    }
  },
  {
    id: 'livro_arma_martelao', nome: 'Martelão', categoria: 'arma', peso: 'pesado',
    dano: '2d8', criticoMargem: 20, criticoMult: 3, criticoExtra: '', ga: 3, gd: 3, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Marreta colossal de guerra (Crítico ×3). Com POT < 3, perde a ação de movimento ao atacar.'
  },
  {
    id: 'livro_arma_espadao', nome: 'Espadão', categoria: 'arma', peso: 'pesado',
    dano: '3d6', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 3, gd: 3, armaDefensiva: false, alcance: 'Curto',
    descricao: 'Lâmina colossal de duas mãos. Requisito obrigatório: Potência 3 ou maior.'
  },

  // ARMAS À DISTÂNCIA & PÓLVORA PRIMITIVA (Não somam POT no dano; ataques rápidos à distância)
  {
    id: 'livro_arma_estilingue', nome: 'Estilingue', categoria: 'arma', peso: 'miudeza',
    dano: '1d4', criticoMargem: 20, criticoMult: 2, criticoExtra: '', ga: 0, gd: 0, armaDefensiva: false, somaPot: false, ataqueRapidoDistancia: true, alcance: 'Médio',
    descricao: 'Forquilha elástica discreta para disparos rápidos com pedras ou esferas.'
  },
  {
    id: 'livro_arma_arco_curto', nome: 'Arco Curto', categoria: 'arma', peso: 'leve',
    dano: '1d6', criticoMargem: 20, criticoMult: 3, criticoExtra: '', ga: 1, gd: 0, armaDefensiva: false, somaPot: false, ataqueRapidoDistancia: true, alcance: 'Médio',
    descricao: 'Arco ágil de caça, ideal para emboscadas e disparos em movimento.'
  },
  {
    id: 'livro_arma_arco_longo', nome: 'Arco Longo', categoria: 'arma', peso: 'medio',
    dano: '1d8', criticoMargem: 19, criticoMult: 3, criticoExtra: '', ga: 2, gd: 0, armaDefensiva: false, somaPot: false, ataqueRapidoDistancia: true, alcance: 'Longo',
    descricao: 'Arco alto de grande tensão e alcance extremo.'
  },
  {
    id: 'livro_arma_besta_leve', nome: 'Besta Leve', categoria: 'arma', peso: 'medio',
    dano: '1d8', criticoMargem: 19, criticoMult: 2, criticoExtra: '', ga: 2, gd: 0, armaDefensiva: false, somaPot: false, ataqueRapidoDistancia: true, alcance: 'Médio',
    descricao: 'Besta mecânica de virotes rápidos; exige 1 ação de movimento para recarregar.'
  },
  {
    id: 'livro_arma_besta_pesada', nome: 'Besta Pesada', categoria: 'arma', peso: 'pesado',
    dano: '1d12', criticoMargem: 19, criticoMult: 2, criticoExtra: '', ga: 3, gd: 0, armaDefensiva: false, somaPot: false, ataqueRapidoDistancia: true, alcance: 'Longo',
    descricao: 'Besta de manivela de altíssima perfuração; exige 1 ação padrão para recarregar.'
  },
  {
    id: 'livro_arma_pistola_pederneira', nome: 'Pistola de Pederneira', categoria: 'arma', peso: 'leve',
    dano: '2d6', criticoMargem: 19, criticoMult: 3, criticoExtra: '', ga: 1, gd: 0, armaDefensiva: false, somaPot: false, ataqueRapidoDistancia: true, alcance: 'Curto / Médio',
    descricao: 'Arma de fogo primitiva de tiro único com pólvora negra. Exige 1 ação padrão para recarregar e emite estrondo alto.'
  },
  {
    id: 'livro_arma_mosquete', nome: 'Mosquete Primitivo', categoria: 'arma', peso: 'pesado',
    dano: '2d10', criticoMargem: 19, criticoMult: 3, criticoExtra: '', ga: 3, gd: 0, armaDefensiva: false, somaPot: false, ataqueRapidoDistancia: true, alcance: 'Longo',
    descricao: 'Cano longo de pólvora negra e pederneira com poder devastador. Exige 1 ação completa para recarregar.'
  },

  // ARMADURAS, ESCUDOS, CURA E UTILITÁRIOS DO LIVRO
  {
    id: 'livro_armadura_leve', nome: 'Armadura Leve', categoria: 'armadura', peso: 'leve',
    rd: 2, penalidadeDesl: 0,
    descricao: 'Couro acolchoado, gibões de pano grosso ou peles simples. Sem penalidades.'
  },
  {
    id: 'livro_armadura_media', nome: 'Armadura Média', categoria: 'armadura', peso: 'medio',
    rd: 4, penalidadeDesl: 0,
    descricao: 'Couro batido reforçado, brigandina ou cota de malha leve.'
  },
  {
    id: 'livro_armadura_pesada', nome: 'Armadura Pesada', categoria: 'armadura', peso: 'pesado',
    rd: 6, penalidadeDesl: -2, penalidadeDes: -2,
    descricao: 'Cota de malha pesada ou placas de aço. Impõe -2m no Deslocamento e -2 em rolagens com Destreza.'
  },
  {
    id: 'livro_escudo_leve', nome: 'Escudo Leve (Broquel)', categoria: 'escudo', peso: 'leve',
    gd: 2,
    descricao: 'Concede GD 2 (+4 no teste de Bloqueio) e deixa a mão livre para itens leves.'
  },
  {
    id: 'livro_escudo_medio', nome: 'Escudo Médio (Gota / Redondo)', categoria: 'escudo', peso: 'medio',
    gd: 3,
    descricao: 'Concede GD 3 (+6 no teste de Bloqueio).'
  },
  {
    id: 'livro_escudo_pesado', nome: 'Escudo Pesado (Pavês / Torre)', categoria: 'escudo', peso: 'pesado',
    gd: 4,
    descricao: 'Concede GD 4 (+8 Bloqueio), Cobertura Parcial (+2 Defesa vs projéteis) e -1m Deslocamento.'
  },
  {
    id: 'livro_kit_medico', nome: 'Kit Médico', categoria: 'cura', peso: 'leve',
    curaFormula: '2d8', curaBonus: 2, usosMax: 3,
    descricao: 'Exige Habilidade Medicina. Concede +2 no teste de cura (+4 em estabilização) e cura 2d8 HP.'
  },
  {
    id: 'livro_bandagem', nome: 'Bandagem', categoria: 'cura', peso: 'miudeza',
    curaFormula: '2d4', curaBonus: 0, usosMax: 3,
    descricao: 'Não exige habilidade. Cura 2d4 HP e concede +2 no teste de estabilização.'
  },
  {
    id: 'livro_item_improvisado', nome: 'Curativo Improvisado', categoria: 'cura', peso: 'miudeza',
    curaFormula: '1d4', curaBonus: 0, usosMax: 1,
    descricao: 'Cura 1d4 HP apenas com Habilidade Medicina; leigos usam apenas para estabilizar.'
  },
  {
    id: 'livro_racao', nome: 'Ração de Viagem & Água', categoria: 'utilitario', peso: 'leve',
    descricao: 'Recupera 1d6 + Vigor (PE-F) e 1d6 + Ímpeto (PE-M) durante uma Pausa Curta.'
  },
  {
    id: 'livro_corda', nome: 'Corda de Cânhamo (15m)', categoria: 'utilitario', peso: 'medio',
    descricao: 'Corda resistente para escalada, amarração e travessias.'
  },
  {
    id: 'livro_tocha', nome: 'Tocha', categoria: 'utilitario', peso: 'leve',
    descricao: 'Ilumina uma área de 9 metros por até 1 hora.'
  }
];

export const ARVORES_PADRAO = [
  {
    "id": "arvore_padrao_sobrevivente",
    "nome": "Caminho do Sobrevivente",
    "categoriaArvore": "padrao",
    "raizAssociada": "",
    "isPadrao": true,
    "isEstigma": false,
    "descricao": "Árvore básica comum a todos os personagens. Ensina fundamentos de fôlego, prontidão, sobrevivência e adaptação sem depender de ofício familiar.",
    "nos": [
      {
        "id": "pad_no_1",
        "titulo": "Instinto de Sobrevivência",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [],
        "_depth": 0,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Uma vez por descanso longo, ao falhar em um teste de sobrevivência ou resistência física por até 2 pontos, você pode gastar 1 PE-F para transformar a falha em sucesso."
        }
      },
      {
        "id": "pad_no_2",
        "titulo": "Passo Ligeiro",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 2,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_1"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao gastar 1 PE-F no início do seu turno, recebe +1,5m (1 quadrado) de deslocamento até o fim da rodada."
        }
      },
      {
        "id": "pad_no_3",
        "titulo": "Atenção Redobrada",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Treino para reagir rápido ao primeiro sinal de perigo.",
          "bonusPericia": {
            "Iniciativa": 1,
            "Encontrar": 1
          }
        }
      },
      {
        "id": "pad_no_4",
        "titulo": "Fuga Limpa",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_3"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Você aprende a ler a abertura do oponente para recuar: o custo em PE-F para Desengajar cai de 2 PE-F para 1 PE-F."
        }
      },
      {
        "id": "pad_no_5",
        "titulo": "+2 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_4"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Fôlego extra para manobras, corridas e reações."
        }
      },
      {
        "id": "pad_no_6",
        "titulo": "Saque Prático",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_3"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Reduz em 2 pontos o custo de Iniciativa para saque rápido (armas Leves/Médias custam -1 na Iniciativa; Pesadas custam -3)."
        }
      },
      {
        "id": "pad_no_7",
        "titulo": "Reflexo de Estrada",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_6"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "Acostumado a desviar de pedras, galhos e golpes imprevistos.",
          "bonusPericia": {
            "Reflexo": 2
          }
        }
      },
      {
        "id": "pad_no_8",
        "titulo": "Corpo Calejado",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 2,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_1"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Concede +2 HP máximo e reduz pela metade o tempo para recuperar fadiga leve."
        }
      },
      {
        "id": "pad_no_9",
        "titulo": "Fôlego de Marcha",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_8"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Resistência contínua em trilhas longas, frio e escassez.",
          "bonusPericia": {
            "Tenacidade": 1,
            "Atletismo": 1
          }
        }
      },
      {
        "id": "pad_no_10",
        "titulo": "Primeiros Cuidados",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_9"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Conhecimento básico de ataduras, estancamento e limpeza de feridas.",
          "bonusPericia": {
            "Medicina": 1,
            "Sobrevivência": 1
          }
        }
      },
      {
        "id": "pad_no_11",
        "titulo": "Último Fôlego",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_10"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao entrar em estado Morrendo (0 HP), recebe +2 no teste de Vigor + Tenacidade para se manter vivo a cada rodada."
        }
      },
      {
        "id": "pad_no_12",
        "titulo": "Mente Firme",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_1"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Concede +2 SAN máxima para manter a lucidez diante do desconhecido."
        }
      },
      {
        "id": "pad_no_13",
        "titulo": "Leitura de Ambiente",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_12"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Observação calma para perceber intenções e perigos ocultos.",
          "bonusPericia": {
            "Percepção": 1,
            "Intuição": 1
          }
        }
      },
      {
        "id": "pad_no_14",
        "titulo": "Improviso Prático",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_13"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 1 PE-M para improvisar uma solução ou ferramenta de emergência, recebendo +2 em um teste de Improviso ou Ofício."
        }
      },
      {
        "id": "pad_no_15",
        "titulo": "+2 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_13"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Reserva mental adicional para concentração e suporte."
        }
      },
      {
        "id": "pad_no_16",
        "titulo": "Vontade de Ferro",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_15"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "Firmeza emocional para resistir a pânico, intimidação e traumas.",
          "bonusPericia": {
            "Vontade": 2
          }
        }
      },
      {
        "id": "pad_no_17",
        "titulo": "Adaptabilidade",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_14"
        ],
        "_depth": 4,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "vigor",
            "val": 1,
            "efeito": "+1 VIG"
          },
          {
            "idOpcao": "b",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          }
        ],
        "conteudo": {
          "descricao": "Escolha entre endurecer sua constituição física (+1 VIG) ou aguçar sua leitura do mundo (+1 PER)."
        }
      },
      {
        "id": "pad_no_18",
        "titulo": "Mochila Bem Arrumada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_9"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Você pode sacar um item utilitário ou de cura da mochila como Ação Livre uma vez por cena sem provocar Ataque de Oportunidade."
        }
      }
    ]
  },
  {
    "id": "arvore_raiz_orfao",
    "nome": "Caminho do Órfão (Autodidata)",
    "categoriaArvore": "raiz",
    "raizAssociada": "Órfão",
    "isPadrao": false,
    "isEstigma": false,
    "descricao": "Árvore exclusiva para quem cresceu sem ofício familiar, aprendendo na rua a improvisar, escapar de perigos e resistir à dureza dos ermos.",
    "nos": [
      {
        "id": "orf_no_1",
        "titulo": "Sobreviver na Marra",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [],
        "_depth": 0,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Acostumado a se virar sem recursos: ignora a penalidade de ferramentas improvisadas em testes simples e reduz em 1 o dano de quedas ou armadilhas comuns."
        }
      },
      {
        "id": "orf_no_2",
        "titulo": "Olhos nas Costas",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 2,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_1"
        ],
        "_depth": 1,
        "conteudo": {
          "descricao": "Atenção constante contra emboscadas e batedores.",
          "bonusPericia": {
            "Encontrar": 1,
            "Iniciativa": 1
          }
        }
      },
      {
        "id": "orf_no_3",
        "titulo": "Esquiva de Beco",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Reflexo rápido para sair da trajetória de golpes e sair de cantos apertados.",
          "bonusPericia": {
            "Reflexo": 2
          }
        }
      },
      {
        "id": "orf_no_4",
        "titulo": "Escorregadio",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_3"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F para ganhar +2 em testes para escapar de agarrões, amarras ou sair de brechas em Ocupação."
        }
      },
      {
        "id": "orf_no_5",
        "titulo": "+2 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_4"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Energia física adicional para correr, escalar e reagir."
        }
      },
      {
        "id": "orf_no_6",
        "titulo": "Sombra Urbana",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Mover-se sem chamar atenção em multidões, becos e mato.",
          "bonusPericia": {
            "Furtividade": 2
          }
        }
      },
      {
        "id": "orf_no_7",
        "titulo": "Golpe Sujo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_6"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F para atacar usando areia, poeira ou finta baixa (+1 no teste). Se acertar, o alvo fica Distraído (-2 em percepção e -3 em reações) até o próximo turno."
        }
      },
      {
        "id": "orf_no_8",
        "titulo": "Estômago de Ferro",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 2,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_1"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 3,
          "critMod": 0,
          "descricao": "Concede +3 HP máximo e resistência natural contra comida estragada e água turva."
        }
      },
      {
        "id": "orf_no_9",
        "titulo": "Pele Dura",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_8"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Aguenta fome, frio e desgaste sem ceder.",
          "bonusPericia": {
            "Tenacidade": 2
          }
        }
      },
      {
        "id": "orf_no_10",
        "titulo": "Descanso em Qualquer Canto",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_9"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Durante Pausa Curta mesmo sem ração completa, recupera +1 PE-F adicional; em Descanso Longo inóspito, recupera +1 SAN extra."
        }
      },
      {
        "id": "orf_no_11",
        "titulo": "+2 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_10"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Equilibra o trauma da solidão com resiliência mental."
        }
      },
      {
        "id": "orf_no_12",
        "titulo": "Malandragem",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_1"
        ],
        "_depth": 1,
        "conteudo": {
          "descricao": "Ler intenções e inventar desculpas convincentes sob pressão.",
          "bonusPericia": {
            "Intuição": 1,
            "Enganação": 1
          }
        }
      },
      {
        "id": "orf_no_13",
        "titulo": "Mãos Leves",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_12"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Destreza fina para abrir trancas simples, esconder objetos e improvisar.",
          "bonusPericia": {
            "Improviso": 2
          }
        }
      },
      {
        "id": "orf_no_14",
        "titulo": "Olho de Oportunista",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_13"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 1 PE-M para receber +2 em um teste de Enganação, Intuição ou Investigação rápida em busca de rotas de fuga."
        }
      },
      {
        "id": "orf_no_15",
        "titulo": "+2 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_14"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Astúcia mental extra para sustentar blefes e atenção."
        }
      },
      {
        "id": "orf_no_16",
        "titulo": "Têmpera da Rua",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_7"
        ],
        "_depth": 4,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "destreza",
            "val": 1,
            "efeito": "+1 DES"
          },
          {
            "idOpcao": "b",
            "tipo": "atributo",
            "attr": "impeto",
            "val": 1,
            "efeito": "+1 ÍMP"
          }
        ],
        "conteudo": {
          "descricao": "Escolha entre agilidade corporal (+1 DES) ou garra instintiva (+1 ÍMP)."
        }
      },
      {
        "id": "orf_no_17",
        "titulo": "Faro para Abrigo",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_8"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Achar água, esconderijos e passagens seguras nos ermos ou ruínas.",
          "bonusPericia": {
            "Sobrevivência": 1
          }
        }
      },
      {
        "id": "orf_no_18",
        "titulo": "Correr do Perigo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_17"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "reativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Reação ao iniciar o combate ou ao ser cercado por 2+ inimigos: gasta 1 PE-F para mover-se metade do deslocamento antes de ficar Engajado."
        }
      }
    ]
  }
];

export function armaUsaPotencia(eq) {
  if (!eq) return true;
  if (typeof eq.somaPot === 'boolean') return eq.somaPot;
  const nome = String(eq.nome || '').toLowerCase();
  return !/\b(arco|besta|pistola|mosquete|bacamarte|estilingue|espingarda|rifle|revólver|revolver|trabuco)\b/.test(nome);
}

export function rolarFormulaDados(formula) {
  const s = String(formula || '').trim();
  if (!s || s === '0') return { total: 0, dados: [], texto: '' };
  const m = s.match(/^[+]?(\d+)d(\d+)([+-]\d+)?$/i);
  if (m) {
    const qtd = parseInt(m[1]), faces = parseInt(m[2]), b = parseInt(m[3] || 0);
    const dados = Array.from({ length: qtd }, () => 1 + Math.floor(Math.random() * faces));
    return { total: dados.reduce((a, x) => a + x, 0) + b, dados, texto: `${qtd}d${faces}${b ? (b > 0 ? `+${b}` : b) : ''}[${dados.join(',')}]` };
  }
  const num = parseInt(s);
  if (!isNaN(num)) return { total: num, dados: [], texto: `${num > 0 ? '+' : ''}${num}` };
  return { total: 0, dados: [], texto: '' };
}