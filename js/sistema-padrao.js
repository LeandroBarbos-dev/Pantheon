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
    "raizAssociada": "Padrão",
    "isPadrao": true,
    "isEstigma": false,
    "descricao": "Árvore padrão acessível a todos os personagens. Cinco pilares distintos de evolução (Corpo, Agilidade/Tática, Mente/Foco, Social/Amparo e Campo/Ofício) com restrição rígida para valorizar escolhas de build dentro e fora de combate.",
    "nos": [
      {
        "id": "pad_no_0",
        "titulo": "Esquiva Garantida",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 5,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [],
        "_depth": 0,
        "conteudo": {
          "descricao": "1 vez por cena, ao ser alvo de um ataque, você pode gastar 3 PE-F para realizar uma Esquiva garantida (anula 100% do dano sem precisar rolar).",
          "cat": "reativo",
          "f": 3,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "pad_1_0",
        "titulo": "+3 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_1_1",
        "titulo": "Atletismo",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1_0"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Condicionamento físico para correr, escalar, saltar e empurrar.",
          "bonusPericia": {
            "Atletismo": 1
          }
        }
      },
      {
        "id": "pad_1a_1",
        "titulo": "+2 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "",
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 2,
          "critMod": 0
        }
      },
      {
        "id": "pad_1a_2",
        "titulo": "+5 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "",
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 5,
          "critMod": 0
        }
      },
      {
        "id": "pad_1a_3",
        "titulo": "Último Fôlego",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao entrar em estado Morrendo (0 HP), você recebe +2 no teste de Vigor + Tenacidade por rodada para permanecer vivo."
        }
      },
      {
        "id": "pad_1a_4",
        "titulo": "Despertar do Vigor",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1a_3"
        ],
        "_depth": 6,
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
            "tipo": "habilidade",
            "efeito": "+5 HP",
            "habilidade": {
              "nome": "+5 HP",
              "cat": "passivo",
              "f": 0,
              "m": 0,
              "efTipo": "hp",
              "efVal": 5,
              "critMod": 0,
              "descricao": ""
            }
          }
        ],
        "conteudo": {
          "descricao": "Ápice da vitalidade (+1 VIG, ou +5 HP se já estiver no teto)."
        }
      },
      {
        "id": "pad_1b_1",
        "titulo": "+3 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "",
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 3,
          "critMod": 0
        }
      },
      {
        "id": "pad_1b_2",
        "titulo": "+4 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "",
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 4,
          "critMod": 0
        }
      },
      {
        "id": "pad_1b_3",
        "titulo": "Postura de Guarda",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "Gasta 1 Ação Simples e 2 PE-F: até o início do seu próximo turno, recebe +3 em testes de Bloqueio e não pode ser empurrado ou derrubado.",
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "pad_1b_4",
        "titulo": "Despertar da Potência",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_1b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "potencia",
            "val": 1,
            "efeito": "+1 POT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Atletismo",
            "periciaVal": 2,
            "efeito": "+2 Atletismo"
          }
        ],
        "conteudo": {
          "descricao": "Ápice do impacto físico (+1 POT, ou +2 Atletismo se já estiver no teto)."
        }
      },
      {
        "id": "pad_2_0",
        "titulo": "+2 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_2_1",
        "titulo": "Passo Ligeiro",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2_0"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Ao gastar 1 PE-F no início do seu turno, você recebe +1,5m (1 quadrado) de deslocamento até o fim da rodada.",
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "pad_2a_1",
        "titulo": "Reflexo",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Agilidade corporal para desviar de golpes e perigos imediatos.",
          "bonusPericia": {
            "Reflexo": 1
          }
        }
      },
      {
        "id": "pad_2a_2",
        "titulo": "Iniciativa",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "Prontidão para agir antes no início dos confrontos.",
          "bonusPericia": {
            "Iniciativa": 2
          }
        }
      },
      {
        "id": "pad_2a_3",
        "titulo": "Saque Prático",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2a_2"
        ],
        "_depth": 5,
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
        "id": "pad_2a_4",
        "titulo": "Despertar da Destreza",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2a_3"
        ],
        "_depth": 6,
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
            "tipo": "pericia",
            "periciaNome": "Reflexo",
            "periciaVal": 2,
            "efeito": "+2 Reflexo"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da agilidade (+1 DES, ou +2 Reflexo se já estiver no teto)."
        }
      },
      {
        "id": "pad_2b_1",
        "titulo": "Tática",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Leitura básica de combate em equipe e posicionamento.",
          "bonusPericia": {
            "Tática": 2
          }
        }
      },
      {
        "id": "pad_2b_2",
        "titulo": "+3 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_2b_3",
        "titulo": "Desengajar Ágil",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "O custo em PE-F para Desengajar de um combate Engajado cai de 2 PE-F para 1 PE-F."
        }
      },
      {
        "id": "pad_2b_4",
        "titulo": "Despertar da Percepção",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_2b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Tática",
            "periciaVal": 2,
            "efeito": "+2 Tática"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da leitura tática (+1 PER, ou +2 Tática se já estiver no teto)."
        }
      },
      {
        "id": "pad_3_0",
        "titulo": "+3 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_3_1",
        "titulo": "Vontade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3_0"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Firmeza mental para resistir a medo, intimidação e pressão psicológica.",
          "bonusPericia": {
            "Vontade": 2
          }
        }
      },
      {
        "id": "pad_3a_1",
        "titulo": "+2 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3_1"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_3a_2",
        "titulo": "+5 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 5,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_3a_3",
        "titulo": "Firmeza no Caos",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "1 vez por cena, ao falhar em um teste de Vontade gasta 2 PE-M para rolar o teste novamente.",
          "cat": "reativo",
          "f": 0,
          "m": 2,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "pad_3a_4",
        "titulo": "Despertar do Ímpeto",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3a_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "impeto",
            "val": 1,
            "efeito": "+1 ÍMP"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Vontade",
            "periciaVal": 2,
            "efeito": "+2 Vontade"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da estabilidade espiritual (+1 ÍMP, ou +2 Vontade se já estiver no teto)."
        }
      },
      {
        "id": "pad_3b_1",
        "titulo": "Encontrar",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Atenção para notar armadilhas, emboscadas e detalhes escondidos.",
          "bonusPericia": {
            "Encontrar": 2
          }
        }
      },
      {
        "id": "pad_3b_2",
        "titulo": "+3 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_3b_3",
        "titulo": "Ler Abertura",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "1 vez por cena, gasta 1 Ação Simples e 3 PE-M para analisar 1 inimigo visível em alcance médio e ganhar +2 em testes de Luta (corpo a corpo) ou Tática contra ele até o fim do turno.",
          "cat": "ativo",
          "f": 0,
          "m": 3,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0
        }
      },
      {
        "id": "pad_3b_4",
        "titulo": "Despertar da Erudição",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_3b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "erudicao",
            "val": 1,
            "efeito": "+1 ERU"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Encontrar",
            "periciaVal": 2,
            "efeito": "+2 Encontrar"
          }
        ],
        "conteudo": {
          "descricao": "Ápice do discernimento e preparo (+1 ERU, ou +2 Encontrar se já estiver no teto)."
        }
      },
      {
        "id": "pad_4_0",
        "titulo": "+2 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_4_1",
        "titulo": "Persuasão",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4_0"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Lábia, negociação e construção de acordos em cenas sociais.",
          "bonusPericia": {
            "Persuasão": 1
          }
        }
      },
      {
        "id": "pad_4a_1",
        "titulo": "Intuição",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Leitura emocional para perceber intenções ocultas, hesitações e mentiras.",
          "bonusPericia": {
            "Intuição": 2
          }
        }
      },
      {
        "id": "pad_4a_2",
        "titulo": "+4 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_4a_3",
        "titulo": "Voz de Amparo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 2,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Durante Interlúdio ou Descanso, gasta 2 PE-M ao realizar Apoio Moral em um aliado para somar +2 ao teste (Autoridade + Percepção) e restaurar +1 SAN adicional."
        }
      },
      {
        "id": "pad_4a_4",
        "titulo": "Despertar da Autoridade",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4a_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "autoridade",
            "val": 1,
            "efeito": "+1 AUT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Intuição",
            "periciaVal": 2,
            "efeito": "+2 Intuição"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da presença e amparo (+1 AUT, ou +2 Intuição se já estiver no teto)."
        }
      },
      {
        "id": "pad_4b_1",
        "titulo": "Intimidação",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Imposição moral para coagir, dissuadir ou extrair confissões.",
          "bonusPericia": {
            "Intimidação": 2
          }
        }
      },
      {
        "id": "pad_4b_2",
        "titulo": "Enganação",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "Disfarçar intenções, blefar e sustentar histórias falsas sob pressão.",
          "bonusPericia": {
            "Enganação": 2
          }
        }
      },
      {
        "id": "pad_4b_3",
        "titulo": "Leitura de Salão",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "1 vez por cena social, gasta 1 PE-M para receber +2 em um teste de Persuasão, Enganação ou Intimidação contra um interlocutor."
        }
      },
      {
        "id": "pad_4b_4",
        "titulo": "Presença Imponente",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_4b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "autoridade",
            "val": 1,
            "efeito": "+1 AUT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Persuasão",
            "periciaVal": 2,
            "efeito": "+2 Persuasão"
          }
        ],
        "conteudo": {
          "descricao": "Ápice do comando e influência (+1 AUT, ou +2 Persuasão se já estiver no teto)."
        }
      },
      {
        "id": "pad_5_0",
        "titulo": "+2 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "pad_5_1",
        "titulo": "Improviso",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5_0"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Desenvoltura para improvisar soluções práticas e contornar imprevistos fora de combate.",
          "bonusPericia": {
            "Improviso": 2
          }
        }
      },
      {
        "id": "pad_5a_1",
        "titulo": "Sobrevivência",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Orientação, rastreio, abrigo e gestão de recursos em viagem e nos ermos.",
          "bonusPericia": {
            "Sobrevivência": 2
          }
        }
      },
      {
        "id": "pad_5a_2",
        "titulo": "Furtividade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "Mover-se em silêncio e aproveitar sombras ou terreno para evitar detecção.",
          "bonusPericia": {
            "Furtividade": 2
          }
        }
      },
      {
        "id": "pad_5a_3",
        "titulo": "Mochila Equilibrada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Distribuição prática de peso: sua capacidade de carga aumenta em +1 item Médio antes de entrar em Sobrecarga."
        }
      },
      {
        "id": "pad_5a_4",
        "titulo": "Faro de Explorador",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5a_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Sobrevivência",
            "periciaVal": 2,
            "efeito": "+2 Sobrevivência"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da travessia e vigilância (+1 PER, ou +2 Sobrevivência se já estiver no teto)."
        }
      },
      {
        "id": "pad_5b_1",
        "titulo": "Investigação",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5_1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Examinar pistas, decifrar vestígios e conectar informações da cena.",
          "bonusPericia": {
            "Investigação": 2
          }
        }
      },
      {
        "id": "pad_5b_2",
        "titulo": "Medicina",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "Noções práticas de primeiros socorros, sutura e estabilização de feridos.",
          "bonusPericia": {
            "Medicina": 2
          }
        }
      },
      {
        "id": "pad_5b_3",
        "titulo": "Primeiros Socorros Firmes",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Você recebe +2 em testes de Medicina (Erudição + Destreza + Medicina) para Estabilizar aliado Morrendo ou aplicar Primeiros Socorros, além de possuir o conhecimento necessário para usar Kit Médico."
        }
      },
      {
        "id": "pad_5b_4",
        "titulo": "Mente Metódica",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 5,
        "condicaoRequerida": "todas",
        "requisitos": [
          "pad_5b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "erudicao",
            "val": 1,
            "efeito": "+1 ERU"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Investigação",
            "periciaVal": 2,
            "efeito": "+2 Investigação"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da análise e socorros (+1 ERU, ou +2 Investigação se já estiver no teto)."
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
    "descricao": "Árvore única e expandida para quem cresceu sem ofício familiar. Dividida em dois grandes troncos (Instinto Corporal e Astúcia de Rua) com 6 pilares e 12 trilhas focadas em habilidades de sobrevivência, combate com armas leves/duplas, furtividade, ermos, lábia, engenhoca e socorros. Limita os ganhos de Atributo da árvore a no máximo 2 (somando no máximo 3 com o ponto extra de criação).",
    "nos": [
      {
        "id": "orf_no_0",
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
          "descricao": "Você ignora penalidades por usar ferramentas ou utensílios improvisados fora de combate."
        }
      },
      {
        "id": "orf_A",
        "titulo": "+5 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 4,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 5,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "orf_A1",
        "titulo": "+4 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "orf_A1a_1",
        "titulo": "Furtividade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Mover-se sem ser notado em becos, multidões e mata.",
          "bonusPericia": {
            "Furtividade": 2
          }
        }
      },
      {
        "id": "orf_A1a_2",
        "titulo": "Golpe Sujo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A1a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F ao atacar (+1 no teste). Se acertar, o alvo fica Distraído (-3 em reações e -2 em Percepção) até o próximo turno."
        }
      },
      {
        "id": "orf_A1a_3",
        "titulo": "Mãos Leves",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A1a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Em distância corpo a corpo de um alvo, você pode gastar 2 PE-F para furtar um item Leve/Miudeza (não empunhado) ou plantar um pequeno objeto nele sem ser notado (Percepção DT 20 para alguém perceber)."
        }
      },
      {
        "id": "orf_A1a_4",
        "titulo": "Têmpera da Sombra",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A1a_3"
        ],
        "_depth": 6,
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
            "tipo": "pericia",
            "periciaNome": "Furtividade",
            "periciaVal": 2,
            "efeito": "+2 Furtividade"
          }
        ],
        "conteudo": {
          "descricao": "Ápice do caminho furtivo (+1 DES, ou +2 Furtividade se já estiver no teto)."
        }
      },
      {
        "id": "orf_A1b_1",
        "titulo": "Reflexo",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Esquiva rápida treinada para sair da trajetória de golpes.",
          "bonusPericia": {
            "Reflexo": 2
          }
        }
      },
      {
        "id": "orf_A1b_2",
        "titulo": "Passo de Beco",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A1b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Você ignora penalidades de deslocamento em Terreno Difícil por escombros, vielas estreitas ou vegetação."
        }
      },
      {
        "id": "orf_A1b_3",
        "titulo": "Escorregadio",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A1b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "Gasta 1 PE-F para ganhar +2 no teste para escapar por Brechas em Ocupação ou de agarrões.",
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0
        }
      },
      {
        "id": "orf_A1b_4",
        "titulo": "Olho Vivo",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A1b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Reflexo",
            "periciaVal": 2,
            "efeito": "+2 Reflexo"
          }
        ],
        "conteudo": {
          "descricao": "Ápice do reflexo evasivo (+1 PER, ou +2 Reflexo se já estiver no teto)."
        }
      },
      {
        "id": "orf_A2",
        "titulo": "Tenacidade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Resistência física aprendida na escassez e no relento.",
          "bonusPericia": {
            "Tenacidade": 2
          }
        }
      },
      {
        "id": "orf_A2a_1",
        "titulo": "+6 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 6,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "orf_A2a_2",
        "titulo": "Defesa",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A2a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "Postura firme para aparar ou segurar impactos pesados.",
          "bonusPericia": {
            "Defesa": 2
          }
        }
      },
      {
        "id": "orf_A2a_3",
        "titulo": "Pele Calejada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A2a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "Reação Básica ao sofrer dano físico: gasta 2 PE-F para reduzir o dano recebido em 1d6 pontos.",
          "cat": "reativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "orf_A2a_4",
        "titulo": "Corpo Inquebrável",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A2a_3"
        ],
        "_depth": 6,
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
            "tipo": "habilidade",
            "efeito": "+6 HP",
            "habilidade": {
              "nome": "+6 HP",
              "cat": "passivo",
              "f": 0,
              "m": 0,
              "efTipo": "hp",
              "efVal": 6,
              "critMod": 0,
              "descricao": ""
            }
          }
        ],
        "conteudo": {
          "descricao": "Ápice da resistência física (+1 VIG, ou +6 HP se já estiver no teto)."
        }
      },
      {
        "id": "orf_A2b_1",
        "titulo": "Sobrevivência",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A2"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Encontrar água, abrigo e orientação longe da cidade.",
          "bonusPericia": {
            "Sobrevivência": 2
          }
        }
      },
      {
        "id": "orf_A2b_2",
        "titulo": "Vigília Resistente",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A2b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 3,
          "critMod": 0,
          "descricao": "Em Sono Parcial (4–6h), recebe +3 no teste de Ímpeto + Vigor (DT 13) para não acionar a condição Cansado."
        }
      },
      {
        "id": "orf_A2b_3",
        "titulo": "Descanso em Qualquer Canto",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A2b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "Em Pausa Curta sem ração, recupera +3 PE-F e +2 PE-M adicionais; em Descanso Longo inóspito, recupera +1 SAN adicional.",
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "orf_A2b_4",
        "titulo": "Força dos Ermos",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A2b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "potencia",
            "val": 1,
            "efeito": "+1 POT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Sobrevivência",
            "periciaVal": 2,
            "efeito": "+2 Sobrevivência"
          }
        ],
        "conteudo": {
          "descricao": "Ápice do vigor selvagem (+1 POT, ou +2 Sobrevivência se já estiver no teto)."
        }
      },
      {
        "id": "orf_A3",
        "titulo": "+4 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "orf_A3a_1",
        "titulo": "Luta",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A3"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Briga de rua sem técnica formal, usando peso, joelhos e improviso.",
          "bonusPericia": {
            "Luta": 2
          }
        }
      },
      {
        "id": "orf_A3a_2",
        "titulo": "Arma de Ocasião",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A3a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "descricao": "Armas Leves ou improvisadas usadas por você causam +2 de dano adicional em ataques corpo a corpo.",
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "orf_A3a_3",
        "titulo": "Gume Duplo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A3a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "Permite lutar empunhando 2 armas Leves simultaneamente: após realizar seu ataque corpo a corpo (Ação Simples), gasta 2 PE-F para desferir 1 ataque adicional com a segunda arma Leve no mesmo turno (sem somar Potência no dano extra).",
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "orf_A3a_4",
        "titulo": "Punho da Sobrevivência",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A3a_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "potencia",
            "val": 1,
            "efeito": "+1 POT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Luta",
            "periciaVal": 2,
            "efeito": "+2 Luta"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da briga de rua (+1 POT, ou +2 Luta se já estiver no teto)."
        }
      },
      {
        "id": "orf_A3b_1",
        "titulo": "Pontaria",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A3"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Arremesso certeiro com pedras, facas, estilingues e arcos improvisados.",
          "bonusPericia": {
            "Pontaria": 2
          }
        }
      },
      {
        "id": "orf_A3b_2",
        "titulo": "Saque Oculto",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A3b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "1 vez por turno, você pode sacar ou esconder uma arma Leve ou arremessável como Ação Livre sem custo de Iniciativa, e ganha +1 no ataque no turno em que sacar uma arma oculta."
        }
      },
      {
        "id": "orf_A3b_3",
        "titulo": "Recuo Instintivo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A3b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "reativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Reação Básica ao ser cercado por 2 ou mais inimigos: gasta 1 PE-F para se mover metade do deslocamento antes de completar 1 turno Engajado."
        }
      },
      {
        "id": "orf_A3b_4",
        "titulo": "Mira de Vielas",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_A3b_3"
        ],
        "_depth": 6,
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
            "tipo": "pericia",
            "periciaNome": "Pontaria",
            "periciaVal": 2,
            "efeito": "+2 Pontaria"
          }
        ],
        "conteudo": {
          "descricao": "Ápice do disparo rápido (+1 DES, ou +2 Pontaria se já estiver no teto)."
        }
      },
      {
        "id": "orf_B",
        "titulo": "+5 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 4,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 5,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "orf_B1",
        "titulo": "+4 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "orf_B1a_1",
        "titulo": "Enganação",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Disfarçar intenções e inventar histórias convincentes sob pressão.",
          "bonusPericia": {
            "Enganação": 2
          }
        }
      },
      {
        "id": "orf_B1a_2",
        "titulo": "Despistamento Rápido",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B1a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Em cenas urbanas ou multidões, você pode usar Enganação no lugar de Furtividade com +1 no teste para sumir sem chamar atenção."
        }
      },
      {
        "id": "orf_B1a_3",
        "titulo": "Rosto da Rua",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B1a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 1 PE-M para receber +2 em Persuasão ou Enganação ao pechinchar, despistar guardas ou buscar boatos nas ruas."
        }
      },
      {
        "id": "orf_B1a_4",
        "titulo": "Voz das Ruas",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B1a_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "autoridade",
            "val": 1,
            "efeito": "+1 AUT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Enganação",
            "periciaVal": 2,
            "efeito": "+2 Enganação"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da lábia e presença (+1 AUT, ou +2 Enganação se já estiver no teto)."
        }
      },
      {
        "id": "orf_B1b_1",
        "titulo": "Vontade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B1"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Firmeza para resistir a pânico e pressão psicológica.",
          "bonusPericia": {
            "Vontade": 2
          }
        }
      },
      {
        "id": "orf_B1b_2",
        "titulo": "Postura Endurecida",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B1b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Você recebe +2 em testes de Intimidação quando estiver abaixo da metade do HP máximo ou em desvantagem numérica."
        }
      },
      {
        "id": "orf_B1b_3",
        "titulo": "Sangue Frio da Rua",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B1b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "1 vez por cena, ao sofrer a condição Abalado ou Pânico, gasta 1 PE-M para ignorar os efeitos da condição por 1 rodada inteira.",
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0
        }
      },
      {
        "id": "orf_B1b_4",
        "titulo": "Alma Insubmissa",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B1b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "impeto",
            "val": 1,
            "efeito": "+1 ÍMP"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Vontade",
            "periciaVal": 2,
            "efeito": "+2 Vontade"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da resistência mental (+1 ÍMP, ou +2 Vontade se já estiver no teto)."
        }
      },
      {
        "id": "orf_B2",
        "titulo": "Improviso",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Soluções rápidas e gambiarras úteis sem ferramenta adequada.",
          "bonusPericia": {
            "Improviso": 2
          }
        }
      },
      {
        "id": "orf_B2a_1",
        "titulo": "Ferramentas",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B2"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Manuseio autodidata de chaves, arames, fechaduras e reparos rápidos.",
          "bonusPericia": {
            "Ferramentas": 2
          }
        }
      },
      {
        "id": "orf_B2a_2",
        "titulo": "Armadilha de Sucata",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B2a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 2 PE-F e 1 Ação Completa (usando sucata ou corda) para armar um laço no chão (Destreza + Erudição + Improviso). Quem pisar sofre 1d6 de dano e fica Distraído (-3 em reações) até o próximo turno."
        }
      },
      {
        "id": "orf_B2a_3",
        "titulo": "Gazua Improvisada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B2a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F para ganhar +2 em Ferramentas ou Improviso ao destrancar fechaduras, desarmar armadilhas mecânicas ou fazer reparos de campo."
        }
      },
      {
        "id": "orf_B2a_4",
        "titulo": "Mãos Hábeis",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B2a_3"
        ],
        "_depth": 6,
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
            "tipo": "pericia",
            "periciaNome": "Ferramentas",
            "periciaVal": 2,
            "efeito": "+2 Ferramentas"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da destreza manual (+1 DES, ou +2 Ferramentas se já estiver no teto)."
        }
      },
      {
        "id": "orf_B2b_1",
        "titulo": "Investigação",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B2"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Ligar pistas dispersas, farejar armadilhas sociais e notar mudanças de rotina.",
          "bonusPericia": {
            "Investigação": 2
          }
        }
      },
      {
        "id": "orf_B2b_2",
        "titulo": "Faro de Emboscada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B2b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Você recebe +2 em testes de Encontrar ou Intuição para perceber emboscadas, armadilhas e segundas intenções."
        }
      },
      {
        "id": "orf_B2b_3",
        "titulo": "Olho Clínico",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B2b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 1 PE-M para receber +2 em um teste de Investigação ou Intuição."
        }
      },
      {
        "id": "orf_B2b_4",
        "titulo": "Leitura Afiada",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B2b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Investigação",
            "periciaVal": 2,
            "efeito": "+2 Investigação"
          }
        ],
        "conteudo": {
          "descricao": "Ápice da percepção humana (+1 PER, ou +2 Investigação se já estiver no teto)."
        }
      },
      {
        "id": "orf_B3",
        "titulo": "+6 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 6,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "orf_B3a_1",
        "titulo": "Medicina",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B3"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Aprender na prática a limpar feridas, estancar sangue e cuidar de si mesmo.",
          "bonusPericia": {
            "Medicina": 2
          }
        }
      },
      {
        "id": "orf_B3a_2",
        "titulo": "Estancar na Marra",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B3a_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "1 vez por cena, gasta 1 Ação Simples e 1 PE-F para tentar estabilizar 1 aliado Morrendo ou conter o próprio sangramento sem gastar carga de Kit Médico (rolagem sem bônus de item)."
        }
      },
      {
        "id": "orf_B3a_3",
        "titulo": "Remendo de Emergência",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B3a_2"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Concede a habilidade necessária para curar HP com Item Improvisado ou usar Kit Médico, e soma +2 em Medicina ao tratar ou estabilizar a si mesmo."
        }
      },
      {
        "id": "orf_B3a_4",
        "titulo": "Senso Prático",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B3a_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "erudicao",
            "val": 1,
            "efeito": "+1 ERU"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Medicina",
            "periciaVal": 2,
            "efeito": "+2 Medicina"
          }
        ],
        "conteudo": {
          "descricao": "Ápice dos socorros autodidatas (+1 ERU, ou +2 Medicina se já estiver no teto)."
        }
      },
      {
        "id": "orf_B3b_1",
        "titulo": "Erudição",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B3"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Conhecimento reunido por conta própria em livros velhos, conversas e observação.",
          "bonusPericia": {
            "Erudição": 2
          }
        }
      },
      {
        "id": "orf_B3b_2",
        "titulo": "+5 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B3b_1"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 5,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "orf_B3b_3",
        "titulo": "Aprender Olhando",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B3b_2"
        ],
        "_depth": 5,
        "conteudo": {
          "descricao": "1 vez por cena, gasta 2 PE-M após observar alguém executar uma tarefa técnica ou manual para ganhar +2 no mesmo teste que observou, ignorando debuffs que teria caso não saiba fazer ou não tenha habilidade necessária.",
          "cat": "ativo",
          "f": 0,
          "m": 2,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0
        }
      },
      {
        "id": "orf_B3b_4",
        "titulo": "Mente Autodidata",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "todas",
        "requisitos": [
          "orf_B3b_3"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "erudicao",
            "val": 1,
            "efeito": "+1 ERU"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Erudição",
            "periciaVal": 2,
            "efeito": "+2 Erudição"
          }
        ],
        "conteudo": {
          "descricao": "Ápice do saber conquistado sozinho (+1 ERU, ou +2 Erudição se já estiver no teto)."
        }
      }
    ]
  },
  {
    "id": "arvore_raiz_cacador",
    "nome": "Raiz do Caçador",
    "categoriaArvore": "raiz",
    "raizAssociada": "Caçador",
    "isPadrao": false,
    "isEstigma": false,
    "descricao": "Árvore de infância e formação para caçadores iniciantes (48 nós): mantém a estrutura de 5 trilhas comuns (36 nós, do básico de arco à leitura da mata) com habilidades leves e práticas, somada às 2 trilhas exclusivas de ★ Legado Familiar e ✦ Ensinamento Único.",
    "nos": [
      {
        "id": "cac_no_0",
        "titulo": "Arco de Treino",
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
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Ao usar arcos leves, fundas ou facas de arremesso em Alcance Curto, recebe +1 no teste de Pontaria no primeiro turno de combate ou contra alvos distraídos."
        }
      },
      {
        "id": "cac_p1",
        "titulo": "Postura de Aprendiz",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Se permanecer parado sem gastar deslocamento no turno, recebe +1 em testes de Pontaria até o fim do turno."
        }
      },
      {
        "id": "cac_1a_2",
        "titulo": "Pontaria",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_p1"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Treino básico de tensão de corda e compensação de vento com arco curto.",
          "bonusPericia": {
            "Pontaria": 2
          }
        }
      },
      {
        "id": "cac_1a_3",
        "titulo": "Tiro em Postura Baixa",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1a_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Ao disparar sob Cobertura Parcial ou agachado, recebe +1 no teste de Pontaria."
        }
      },
      {
        "id": "cac_1a_4",
        "titulo": "Mira de Passarinho",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1a_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Se andar no máximo metade do seu deslocamento no turno, ignora penalidade de movimento ao disparar armas Leves."
        }
      },
      {
        "id": "cac_1a_5",
        "titulo": "Pulso de Caçadorzinho",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1a_4"
        ],
        "_depth": 5,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "potencia",
            "val": 1,
            "efeito": "+1 POT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Luta",
            "periciaVal": 2,
            "efeito": "+2 Luta"
          }
        ],
        "conteudo": {
          "descricao": "Tensão firme para puxar a corda (+1 POT, ou +2 Luta se já estiver no teto)."
        }
      },
      {
        "id": "cac_1a_6",
        "titulo": "Virote Econômico",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1a_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F ao disparar em Alcance Médio para reduzir a penalidade de distância daquele tiro em 1 ponto."
        }
      },
      {
        "id": "cac_1a_7",
        "titulo": "Flecha de Aviso",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1a_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F para atirar perto dos pés do alvo (sem causar dano): se vencer Pontaria vs Vontade, o alvo sofre -1 em sua próxima ação ou reação."
        }
      },
      {
        "id": "cac_1b_2",
        "titulo": "Tenacidade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_p1"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Resistência física para aguentar caminhadas longas e noites frias na mata.",
          "bonusPericia": {
            "Tenacidade": 2
          }
        }
      },
      {
        "id": "cac_1b_3",
        "titulo": "+3 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1b_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_1b_4",
        "titulo": "Caminhada Silvestre",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1b_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Em viagens ou marchas fora de estrada, recebe +2 em Tenacidade ou Atletismo contra cansaço de caminhada e chuva."
        }
      },
      {
        "id": "cac_1b_5",
        "titulo": "Corte no Calcanhar",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1b_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "1 vez por cena, gasta 1 PE-F ao acertar um ataque com faca ou flecha: o alvo perde 1,5m (1 quadrado) de deslocamento no próximo turno."
        }
      },
      {
        "id": "cac_1b_6",
        "titulo": "Aproveitar Caça",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1b_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Fora de combate, sabe limpar animais pequenos, extrair peles e preparar carne sem desperdiçar (+2 em Sobrevivência ou Culinária)."
        }
      },
      {
        "id": "cac_1b_7",
        "titulo": "Instinto de Emboscado",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_1b_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "reativo",
          "f": 2,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Reação Básica ao ser atacado enquanto estiver [Desprevenido]: gasta 2 PE-F para ganhar +2 no teste de reação defensiva naquele golpe."
        }
      },
      {
        "id": "cac_p2",
        "titulo": "Leitura da Mata",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 3,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Recebe +1 em testes de Sobrevivência e Encontrar para identificar trilhas e pegadas recentes na natureza."
        }
      },
      {
        "id": "cac_2a_2",
        "titulo": "Furtividade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_p2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Aproximar-se sem estalar galhos ou assustar animais.",
          "bonusPericia": {
            "Furtividade": 2
          }
        }
      },
      {
        "id": "cac_2a_3",
        "titulo": "Camuflagem de Folhas",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2a_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Com 1 minuto usando folhagem ou lama em ambiente natural, recebe +2 em Furtividade enquanto ficar parado em vegetação."
        }
      },
      {
        "id": "cac_2a_4",
        "titulo": "+2 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2a_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_2a_5",
        "titulo": "+2 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2a_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_2a_6",
        "titulo": "Agilidade da Mata",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2a_5"
        ],
        "_depth": 6,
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
            "tipo": "pericia",
            "periciaNome": "Reflexo",
            "periciaVal": 2,
            "efeito": "+2 Reflexo"
          }
        ],
        "conteudo": {
          "descricao": "Passos ligeiros por galhos e mato (+1 DES, ou +2 Reflexo se já estiver no teto)."
        }
      },
      {
        "id": "cac_2a_7",
        "titulo": "Disparo de Moita",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2a_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao atirar de cobertura vegetal, gasta 1 PE-F para impor -2 em Encontrar de quem tentar localizar sua posição à distância."
        }
      },
      {
        "id": "cac_2a_8",
        "titulo": "Deslizar para o Tronco",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2a_7"
        ],
        "_depth": 8,
        "conteudo": {
          "cat": "reativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "1 vez por cena, ao terminar o turno sem estar Engajado, gasta 2 PE-F para dar um passo extra de 1,5m (1 quadrado) até a cobertura mais próxima."
        }
      },
      {
        "id": "cac_2b_2",
        "titulo": "Sobrevivência",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_p2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Achar água, abrigo improvisado e orientação em trilhas desconhecidas.",
          "bonusPericia": {
            "Sobrevivência": 2
          }
        }
      },
      {
        "id": "cac_2b_3",
        "titulo": "Laço de Caça Miúda",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2b_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Prepara armadilha simples de corda/cipó fora de combate (Destreza + Sobrevivência) para capturar caça pequena ou atrasar criatura que pisar (-1,5m de deslocamento)."
        }
      },
      {
        "id": "cac_2b_4",
        "titulo": "+2 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2b_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_2b_5",
        "titulo": "+2 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2b_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_2b_6",
        "titulo": "Discernimento de Campo",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2b_5"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "erudicao",
            "val": 1,
            "efeito": "+1 ERU"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Investigação",
            "periciaVal": 2,
            "efeito": "+2 Investigação"
          }
        ],
        "conteudo": {
          "descricao": "Conhecimento prático sobre fauna e sinais (+1 ERU, ou +2 Investigação se já estiver no teto)."
        }
      },
      {
        "id": "cac_2b_7",
        "titulo": "Leitura de Vento",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2b_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 1 PE-M ao ar livre para ler direção do vento e odores (fumaça/sangue), ganhando +2 em Encontrar para localizar acampamentos ou animais em Alcance Longo."
        }
      },
      {
        "id": "cac_2b_8",
        "titulo": "Gravetos e Espinhos",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_2b_7"
        ],
        "_depth": 8,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F e usa espinhos/galhos do local para cobrir 1 quadrado (1,5m): o primeiro inimigo que entrar sofre 1d4 de dano perfurante e reduz 1,5m de deslocamento no turno."
        }
      },
      {
        "id": "cac_p3",
        "titulo": "Chamado de Pássaro",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 PE-M para imitar piados de pássaros e enviar sinais curtos combinados aos aliados em Alcance Médio sem parecer alerta humano."
        }
      },
      {
        "id": "cac_3_2",
        "titulo": "Encontrar",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_p3"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Treino de olhar atento para notar movimento na folhagem e trilhas.",
          "bonusPericia": {
            "Encontrar": 2
          }
        }
      },
      {
        "id": "cac_3_3",
        "titulo": "+4 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_3_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_3_4",
        "titulo": "Sentidos de Aprendiz",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_3_3"
        ],
        "_depth": 4,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Atletismo",
            "periciaVal": 2,
            "efeito": "+2 Atletismo"
          }
        ],
        "conteudo": {
          "descricao": "Instinto atento aos arredores (+1 PER, ou +2 Atletismo se já estiver no teto)."
        }
      },
      {
        "id": "cac_3_5",
        "titulo": "Olho para Armadilhas",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_3_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Recebe +2 em Encontrar para notar fios esticados, fossos cobertos e armadilhas naturais antes de acioná-los."
        }
      },
      {
        "id": "cac_3_6",
        "titulo": "Erva de Acampamento",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_3_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Em ambiente natural, gasta 1 PE-M e 10 minutos (Sobrevivência DT 12) para fazer um chá simples que cura +2 HP em 1 pessoa na Pausa Curta ou Descanso."
        }
      },
      {
        "id": "cac_3_7",
        "titulo": "Vigília Silenciosa",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "cac_3_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Recebe +2 no teste de Ímpeto + Vigor (DT 13) para evitar a condição Cansado quando dormir pouco em turnos de guarda na mata."
        }
      },
      {
        "id": "cac_leg_1",
        "titulo": "+4 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "legado",
        "requisitos": [
          "cac_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_leg_2",
        "titulo": "Arco da Família",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "cac_leg_1"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Empunhando um arco ou besta mantido sob a tradição familiar, seus disparos causam +1 de dano adicional em Alcance Curto."
        }
      },
      {
        "id": "cac_leg_3",
        "titulo": "Reflexo",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "cac_leg_2"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Disciplina corporal treinada por ambos os pais para reagir a feras.",
          "bonusPericia": {
            "Reflexo": 2
          }
        }
      },
      {
        "id": "cac_leg_4",
        "titulo": "Recuperar Flechas",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "cac_leg_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Após o combate, consegue recuperar e endireitar até metade das flechas ou virotes disparados sem quebrar."
        }
      },
      {
        "id": "cac_leg_5",
        "titulo": "Caçada em Dupla",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "legado",
        "requisitos": [
          "cac_leg_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Quando um aliado em Alcance Curto acertar um alvo no turno, gasta 2 PE-F para ganhar +2 no seu próximo disparo contra esse mesmo alvo."
        }
      },
      {
        "id": "cac_leg_6",
        "titulo": "Sangue de Montaria",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "legado",
        "requisitos": [
          "cac_leg_5"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Encontrar",
            "periciaVal": 2,
            "efeito": "+2 Encontrar"
          }
        ],
        "conteudo": {
          "descricao": "Legado da linhagem de batedores (+1 PER, ou +2 Encontrar se já estiver no teto)."
        }
      },
      {
        "id": "cac_uni_1",
        "titulo": "+4 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "unico",
        "requisitos": [
          "cac_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_uni_2",
        "titulo": "Isca Sonora",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "cac_uni_1"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F para arremessar pedra ou criar som em Alcance Médio, desviando a atenção de 1 criatura fora de combate por 1 rodada (Percepção DT 15)."
        }
      },
      {
        "id": "cac_uni_3",
        "titulo": "+3 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "cac_uni_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "cac_uni_4",
        "titulo": "Resina Irritante",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "unico",
        "requisitos": [
          "cac_uni_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 2,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Aplica resina silvestre em 1 flecha ou lâmina (2 PE-M): o próximo acerto reduz em 1,5m (1 quadrado) o deslocamento do alvo no próximo turno."
        }
      },
      {
        "id": "cac_uni_5",
        "titulo": "Paciência de Tocaia",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "cac_uni_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Acostumado a esperar horas imóvel na mata, mantém tocaia fora de combate sem sofrer penalidade de desconforto ou distração comum."
        }
      },
      {
        "id": "cac_uni_6",
        "titulo": "Instinto Solitário",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "unico",
        "requisitos": [
          "cac_uni_5"
        ],
        "_depth": 6,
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
            "tipo": "pericia",
            "periciaNome": "Furtividade",
            "periciaVal": 2,
            "efeito": "+2 Furtividade"
          }
        ],
        "conteudo": {
          "descricao": "Segredo de emboscada do tutor isolado (+1 DES, ou +2 Furtividade se já estiver no teto)."
        }
      }
    ]
  },
  {
    "id": "arvore_raiz_lenhador",
    "nome": "Raiz do Lenhador",
    "categoriaArvore": "raiz",
    "raizAssociada": "Lenhador",
    "isPadrao": false,
    "isEstigma": false,
    "descricao": "Árvore de infância e formação para lenhadores iniciantes (48 nós): mantém a estrutura de 5 trilhas comuns (36 nós, do cabo de machado ao trabalho na floresta) com habilidades leves e iniciantes, somada às 2 trilhas exclusivas de ★ Legado Familiar e ✦ Ensinamento Único.",
    "nos": [
      {
        "id": "len_no_0",
        "titulo": "Calejado de Lenha",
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
          "descricao": "Ao usar machados ou ferramentas contra objetos, caixotes e portas de madeira, causa +2 de dano e não sofre desgaste comum na lâmina."
        }
      },
      {
        "id": "len_p1",
        "titulo": "Firmeza no Cabo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Ao segurar machados ou armas Médias/Pesadas com as duas mãos, recebe +1 no teste de Luta."
        }
      },
      {
        "id": "len_1a_2",
        "titulo": "Luta",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_p1"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Golpes amplos treinados rachando toras desde cedo.",
          "bonusPericia": {
            "Luta": 2
          }
        }
      },
      {
        "id": "len_1a_3",
        "titulo": "Corte Certeiro",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1a_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F em golpe corpo a corpo com arma de corte Média/Pesada para causar +2 de dano contra alvos sem Armadura Pesada."
        }
      },
      {
        "id": "len_1a_4",
        "titulo": "Desequilibrar Guarda",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1a_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Quando um inimigo bloquear seu golpe com Bloqueio Parcial, gasta 2 PE-F para impor -1 na próxima defesa dele até seu próximo turno."
        }
      },
      {
        "id": "len_1a_5",
        "titulo": "Pulso de Serraria",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1a_4"
        ],
        "_depth": 5,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "potencia",
            "val": 1,
            "efeito": "+1 POT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Luta",
            "periciaVal": 2,
            "efeito": "+2 Luta"
          }
        ],
        "conteudo": {
          "descricao": "Impulso físico de impacto (+1 POT, ou +2 Luta se já estiver no teto)."
        }
      },
      {
        "id": "len_1a_6",
        "titulo": "Empurrão de Machado",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1a_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 2 PE-F para usar uma ação de empurrão corpo a corpo com +2 em Potência + Atletismo e afastar o alvo 1,5m (1 quadrado)."
        }
      },
      {
        "id": "len_1a_7",
        "titulo": "Pancada no Flanco",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1a_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Contra alvos que já estejam sob Ocupação ou [Distraídos], seus ataques corpo a corpo com machado ou ferramenta Pesada causam +1 de dano."
        }
      },
      {
        "id": "len_1b_2",
        "titulo": "Defesa",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_p1"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Aprender a segurar impacto de galhos e golpes usando o cabo da ferramenta.",
          "bonusPericia": {
            "Defesa": 2
          }
        }
      },
      {
        "id": "len_1b_3",
        "titulo": "+4 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1b_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_1b_4",
        "titulo": "Base Firme",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1b_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Recebe +2 em testes de Atletismo ou Tenacidade para resistir a empurrões e tentativas de deixá-lo [Derrubado]."
        }
      },
      {
        "id": "len_1b_5",
        "titulo": "Aparar com o Cabo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1b_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "reativo",
          "f": 1,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Reação Básica ao Bloquear usando arma Média/Pesada de duas mãos (sem escudo): gasta 1 PE-F para ganhar +1 na Defesa contra aquele ataque."
        }
      },
      {
        "id": "len_1b_6",
        "titulo": "+3 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1b_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_1b_7",
        "titulo": "Absorver Pancada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_1b_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "reativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "1 vez por cena, Reação Básica ao sofrer dano físico contundente: gasta 2 PE-F para reduzir o dano recebido em 2 pontos."
        }
      },
      {
        "id": "len_p2",
        "titulo": "Ombros de Carga",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 3,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Recebe +2 em testes de Atletismo para erguer, arrastar ou carregar lenha e cargas pesadas fora de combate."
        }
      },
      {
        "id": "len_2a_2",
        "titulo": "Tenacidade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_p2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Resistência adquirida trabalhando no frio e sob chuva desde criança.",
          "bonusPericia": {
            "Tenacidade": 2
          }
        }
      },
      {
        "id": "len_2a_3",
        "titulo": "Pele de Inverno",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2a_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Recebe +2 em testes de Tenacidade contra frio intenso, chuva e exaustão de marcha."
        }
      },
      {
        "id": "len_2a_4",
        "titulo": "+3 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2a_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_2a_5",
        "titulo": "+2 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2a_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_2a_6",
        "titulo": "Fôlego de Fronteira",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2a_5"
        ],
        "_depth": 6,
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
            "tipo": "pericia",
            "periciaNome": "Sobrevivência",
            "periciaVal": 2,
            "efeito": "+2 Sobrevivência"
          }
        ],
        "conteudo": {
          "descricao": "Corpo calejado pelos bosques (+1 VIG, ou +2 Sobrevivência se já estiver no teto)."
        }
      },
      {
        "id": "len_2a_7",
        "titulo": "Brado de Esforço",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2a_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 2,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "1 vez por cena, gasta 2 PE-M para ignorar por 1 turno a penalidade de -1 causada pela condição [Cansado]."
        }
      },
      {
        "id": "len_2a_8",
        "titulo": "Fincado no Chão",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2a_7"
        ],
        "_depth": 8,
        "conteudo": {
          "cat": "reativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Reação Básica em combate Engajado: gasta 1 PE-F para ganhar +2 contra empurrões ou manobras que tentem movê-lo."
        }
      },
      {
        "id": "len_2b_2",
        "titulo": "Ferramentas",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_p2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Uso seguro de machados, serrotes, cunhas e cordas.",
          "bonusPericia": {
            "Ferramentas": 2
          }
        }
      },
      {
        "id": "len_2b_3",
        "titulo": "Conhecimento da Madeira",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2b_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Identifica madeiras úteis para fogueira/obra e pontos fracos em portas ou pontes (+2 em Ferramentas ou Encontrar com estruturas de madeira)."
        }
      },
      {
        "id": "len_2b_4",
        "titulo": "+2 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2b_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_2b_5",
        "titulo": "+2 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2b_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_2b_6",
        "titulo": "Olho de Serraria",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2b_5"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Investigação",
            "periciaVal": 2,
            "efeito": "+2 Investigação"
          }
        ],
        "conteudo": {
          "descricao": "Atenção para rachaduras e pontos frágeis (+1 PER, ou +2 Investigação se já estiver no teto)."
        }
      },
      {
        "id": "len_2b_7",
        "titulo": "Conserto de Cabo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2b_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Durante Pausa Curta, conserta cabos quebrados de armas, escudos simples de madeira ou ferramentas comuns usando madeira local."
        }
      },
      {
        "id": "len_2b_8",
        "titulo": "Corte em Barricada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_2b_7"
        ],
        "_depth": 8,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 PE-F ao golpear portas, caixotes ou barreiras comuns de madeira para causar +3 de dano estrutural."
        }
      },
      {
        "id": "len_p3",
        "titulo": "Embalo do Machado",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao avançar pelo menos 3m (2 quadrados) em linha reta antes de atacar com arma de corte Média ou Pesada, recebe +1 de dano no golpe."
        }
      },
      {
        "id": "len_3_2",
        "titulo": "Atletismo",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_p3"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Força diária de carregar toras e escalar encostas.",
          "bonusPericia": {
            "Atletismo": 2
          }
        }
      },
      {
        "id": "len_3_3",
        "titulo": "+4 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_3_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_3_4",
        "titulo": "Costas Largas",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_3_3"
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
            "tipo": "habilidade",
            "efeito": "+4 HP",
            "habilidade": {
              "nome": "+4 HP",
              "cat": "passivo",
              "f": 0,
              "m": 0,
              "efTipo": "hp",
              "efVal": 4,
              "critMod": 0,
              "descricao": ""
            }
          }
        ],
        "conteudo": {
          "descricao": "Estrutura física robusta (+1 VIG, ou +4 HP se já estiver no teto)."
        }
      },
      {
        "id": "len_3_5",
        "titulo": "Fogueira Rápida",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_3_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Consegue acender fogo mesmo com madeira úmida usando lascas secas e machadinha, reduzindo pela metade o tempo para montar acampamento."
        }
      },
      {
        "id": "len_3_6",
        "titulo": "Carregar Aliado",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_3_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao carregar ou apoiar um aliado ferido/desacordado para fora de perigo, reduz pela metade a penalidade no seu deslocamento."
        }
      },
      {
        "id": "len_3_7",
        "titulo": "Último Impulso",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "len_3_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "1 vez por cena, se seu PE-F chegar a 0, pode gastar 2 HP para ativar uma habilidade ou manobra que custe 1 PE-F."
        }
      },
      {
        "id": "len_leg_1",
        "titulo": "+5 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "legado",
        "requisitos": [
          "len_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 5,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_leg_2",
        "titulo": "Ritmo de Serra",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "len_leg_1"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Ao atuar em distância corpo a corpo de 1 aliado, gasta 2 PE-F para que você e esse aliado somem +1 em Atletismo ou Luta neste turno."
        }
      },
      {
        "id": "len_leg_3",
        "titulo": "Tenacidade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "len_leg_2"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Resiliência transmitida por gerações de trabalho pesado no bosque.",
          "bonusPericia": {
            "Tenacidade": 2
          }
        }
      },
      {
        "id": "len_leg_4",
        "titulo": "Lâmina Bem Afiada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "len_leg_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao gastar 10 minutos na Pausa Curta amolando sua arma de corte, o primeiro acerto dela na cena seguinte causa +2 de dano."
        }
      },
      {
        "id": "len_leg_5",
        "titulo": "Queda Controlada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "legado",
        "requisitos": [
          "len_leg_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Gasta 2 PE-F ao tentar derrubar um inimigo, coluna ou árvore: recebe +2 no teste de Potência + Atletismo e escolhe para qual lado cai [Derrubado]."
        }
      },
      {
        "id": "len_leg_6",
        "titulo": "Tronco da Linhagem",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "legado",
        "requisitos": [
          "len_leg_5"
        ],
        "_depth": 6,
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
            "tipo": "habilidade",
            "efeito": "+5 HP",
            "habilidade": {
              "nome": "+5 HP",
              "cat": "passivo",
              "f": 0,
              "m": 0,
              "efTipo": "hp",
              "efVal": 5,
              "critMod": 0,
              "descricao": ""
            }
          }
        ],
        "conteudo": {
          "descricao": "Legado de vitalidade dos lenhadores (+1 VIG, ou +5 HP se já estiver no teto)."
        }
      },
      {
        "id": "len_uni_1",
        "titulo": "+4 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "unico",
        "requisitos": [
          "len_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_uni_2",
        "titulo": "Alavanca de Cunha",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "len_uni_1"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Ao usar cunhas ou barras de ferro/madeira para forçar portas, mover pedras ou travar engrenagens, recebe +2 no teste."
        }
      },
      {
        "id": "len_uni_3",
        "titulo": "+4 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "len_uni_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "len_uni_4",
        "titulo": "Machadinha Giratória",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "unico",
        "requisitos": [
          "len_uni_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "ativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 2 PE-F para arremessar machadinha ou arma Leve de corte até Alcance Curto somando Potência no dano."
        }
      },
      {
        "id": "len_uni_5",
        "titulo": "Queda Silenciosa",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "len_uni_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Sabe derrubar galhos, portas ou barricadas amortecendo o estrondo (-2 em Encontrar inimigo para ouvir a queda à distância)."
        }
      },
      {
        "id": "len_uni_6",
        "titulo": "Pulso do Ermitão",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "unico",
        "requisitos": [
          "len_uni_5"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "potencia",
            "val": 1,
            "efeito": "+1 POT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Atletismo",
            "periciaVal": 2,
            "efeito": "+2 Atletismo"
          }
        ],
        "conteudo": {
          "descricao": "Força refinada pelo tutor isolado (+1 POT, ou +2 Atletismo se já estiver no teto)."
        }
      }
    ]
  },
  {
    "id": "arvore_raiz_guarda",
    "nome": "Raiz do Guarda / Vigia",
    "categoriaArvore": "raiz",
    "raizAssociada": "Guarda / Vigia",
    "isPadrao": false,
    "isEstigma": false,
    "descricao": "Árvore de infância e formação para guardas e vigias iniciantes (48 nós): mantém a estrutura de 5 trilhas comuns (36 nós, do portão e escudo à ronda urbana) com habilidades leves e iniciantes, somada às 2 trilhas exclusivas de ★ Legado Familiar e ✦ Ensinamento Único.",
    "nos": [
      {
        "id": "gua_no_0",
        "titulo": "Olhos na Muralha",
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
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Durante vigílias, revistas ou rondas, recebe +1 em Encontrar para notar aproximações suspeitas ou objetos escondidos."
        }
      },
      {
        "id": "gua_p1",
        "titulo": "Troca de Passo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "exclusiva",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Se não usar todo seu deslocamento no turno, recebe +1 em Defesa contra o primeiro ataque físico até o próximo turno."
        }
      },
      {
        "id": "gua_1a_2",
        "titulo": "Luta",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_p1"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Manejo básico de bastão, espada curta e lança de guarita.",
          "bonusPericia": {
            "Luta": 2
          }
        }
      },
      {
        "id": "gua_1a_3",
        "titulo": "Golpe de Cabo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1a_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Ao declarar golpe não-letal com bastão, lança ou cabo de arma, ignora penalidade por não querer matar e ganha +1 no acerto."
        }
      },
      {
        "id": "gua_1a_4",
        "titulo": "Pontada de Haste",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1a_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao atacar com lança ou arma de haste em distância Curta, recebe +1 para impedir que o alvo encurte a distância até o próximo turno."
        }
      },
      {
        "id": "gua_1a_5",
        "titulo": "Agilidade de Patrulha",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1a_4"
        ],
        "_depth": 5,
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
            "tipo": "pericia",
            "periciaNome": "Reflexo",
            "periciaVal": 2,
            "efeito": "+2 Reflexo"
          }
        ],
        "conteudo": {
          "descricao": "Coordenação rápida de vigia (+1 DES, ou +2 Reflexo se já estiver no teto)."
        }
      },
      {
        "id": "gua_1a_6",
        "titulo": "Toque de Alarme",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1a_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "1 vez por cena ao acertar ataque no 1º turno, gasta 1 PE-F para bradar alerta: aliados em Alcance Médio ganham +1 na Iniciativa ou próxima reação."
        }
      },
      {
        "id": "gua_1a_7",
        "titulo": "Engate de Portão",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1a_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Quando um inimigo tentar sair de sua distância corpo a corpo sem Desengajar, seu Ataque de Oportunidade recebe +1 no teste."
        }
      },
      {
        "id": "gua_1b_2",
        "titulo": "Defesa",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_p1"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Postura de portão para segurar empurrões e golpes frontais.",
          "bonusPericia": {
            "Defesa": 2
          }
        }
      },
      {
        "id": "gua_1b_3",
        "titulo": "+4 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1b_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_1b_4",
        "titulo": "Escudo de Guarita",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1b_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "reativo",
          "f": 1,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Reação Básica ao bloquear com escudo: gasta 1 PE-F para ganhar +1 no teste de Defesa contra o golpe."
        }
      },
      {
        "id": "gua_1b_5",
        "titulo": "Empurrão de Borda",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1b_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "reativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Após conseguir um Bloqueio Completo com escudo, gasta 1 PE-F para empurrar o atacante 1,5m (1 quadrado) para trás."
        }
      },
      {
        "id": "gua_1b_6",
        "titulo": "+3 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1b_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_1b_7",
        "titulo": "Parede de Madeira",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_1b_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao usar escudo e obter Bloqueio Parcial em Cobertura Parcial, reduz o dano sofrido em +1 ponto adicional."
        }
      },
      {
        "id": "gua_p2",
        "titulo": "Cobertura de Ronda",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "restritiva",
        "limiteNosSecundarios": 3,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Quando estiver adjacente a 1 aliado ao iniciar uma cena ou vigília, ambos somam +1 em Encontrar."
        }
      },
      {
        "id": "gua_2a_2",
        "titulo": "Intimidação",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_p2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Tom de voz firme para dispersar confusões e conter baderna.",
          "bonusPericia": {
            "Intimidação": 2
          }
        }
      },
      {
        "id": "gua_2a_3",
        "titulo": "Revista Minuciosa",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2a_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Recebe +2 em Encontrar ou Investigação ao revistar mochilas, carroças, bolsos ou caixotes em busca de itens escondidos."
        }
      },
      {
        "id": "gua_2a_4",
        "titulo": "+3 PE-F",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2a_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pef",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_2a_5",
        "titulo": "+2 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2a_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_2a_6",
        "titulo": "Autoridade de Portão",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2a_5"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "autoridade",
            "val": 1,
            "efeito": "+1 AUT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Investigação",
            "periciaVal": 2,
            "efeito": "+2 Investigação"
          }
        ],
        "conteudo": {
          "descricao": "Postura de comando treinada na guarita (+1 AUT, ou +2 Investigação se já estiver no teto)."
        }
      },
      {
        "id": "gua_2a_7",
        "titulo": "Voz de Alto!",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2a_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 2,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "1 vez por cena social ou pré-combate, gasta 2 PE-M para ordenar parada: recebe +2 em Intimidação ou Persuasão para conter civis ou suspeitos."
        }
      },
      {
        "id": "gua_2a_8",
        "titulo": "Nó de Algema",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2a_7"
        ],
        "_depth": 8,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Após vencer teste de agarrão corpo a corpo, gasta 1 PE-F para amarrar corda ou travar algemas nos pulsos do alvo como Ação Livre (requer corda ou algema)."
        }
      },
      {
        "id": "gua_2b_2",
        "titulo": "Atletismo",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_p2"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Condicionamento para patrulhas a pé e perseguição em vielas.",
          "bonusPericia": {
            "Atletismo": 2
          }
        }
      },
      {
        "id": "gua_2b_3",
        "titulo": "Passo de Escolta",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2b_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Ao caminhar escoltando um aliado ferido ou civil lento, mantém sua velocidade sem sofrer penalidade leve de terreno urbano."
        }
      },
      {
        "id": "gua_2b_4",
        "titulo": "+3 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2b_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_2b_5",
        "titulo": "+2 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2b_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 2,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_2b_6",
        "titulo": "Vigor de Escolta",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2b_5"
        ],
        "_depth": 6,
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
            "tipo": "pericia",
            "periciaNome": "Tenacidade",
            "periciaVal": 2,
            "efeito": "+2 Tenacidade"
          }
        ],
        "conteudo": {
          "descricao": "Resistência para suportar turnos longos em pé (+1 VIG, ou +2 Tenacidade se já estiver no teto)."
        }
      },
      {
        "id": "gua_2b_7",
        "titulo": "Interpor o Corpo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2b_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "reativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Reação Básica quando um aliado adjacente sofrer um ataque físico: gasta 2 PE-F para conceder +2 na Defesa daquele aliado."
        }
      },
      {
        "id": "gua_2b_8",
        "titulo": "Puxar da Linha",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_2b_7"
        ],
        "_depth": 8,
        "conteudo": {
          "cat": "ativo",
          "f": 1,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 Ação Simples e 1 PE-F para puxar 1 aliado adjacente ferido em até 1,5m (1 quadrado) para trás de cobertura."
        }
      },
      {
        "id": "gua_p3",
        "titulo": "Sinal de Apito",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 1,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Gasta 1 PE-M ao soar apito ou grito combinado antes do combate: até 2 aliados em Alcance Médio recebem +1 na Iniciativa do 1º turno."
        }
      },
      {
        "id": "gua_3_2",
        "titulo": "Encontrar",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_p3"
        ],
        "_depth": 2,
        "conteudo": {
          "descricao": "Olhar treinado na guarita para perceber detalhes estranhos na rua.",
          "bonusPericia": {
            "Encontrar": 2
          }
        }
      },
      {
        "id": "gua_3_3",
        "titulo": "+4 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_3_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_3_4",
        "titulo": "Instinto de Ronda",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_3_3"
        ],
        "_depth": 4,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "potencia",
            "val": 1,
            "efeito": "+1 POT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Reflexo",
            "periciaVal": 2,
            "efeito": "+2 Reflexo"
          }
        ],
        "conteudo": {
          "descricao": "Firmeza para agir depressa em tumultos (+1 POT, ou +2 Reflexo se já estiver no teto)."
        }
      },
      {
        "id": "gua_3_5",
        "titulo": "Memória de Rosto",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_3_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Em cenas urbanas, recebe +2 em Encontrar ou Intuição para reconhecer rostos vistos em portões ou identificar disfarces simples."
        }
      },
      {
        "id": "gua_3_6",
        "titulo": "Troca de Turno",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_3_5"
        ],
        "_depth": 6,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Ao organizar revezamento de vigília durante descansos do grupo, concede +1 no teste de todos contra Cansado em Sono Parcial."
        }
      },
      {
        "id": "gua_3_7",
        "titulo": "Chamado de Reforço",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "todas",
        "requisitos": [
          "gua_3_6"
        ],
        "_depth": 7,
        "conteudo": {
          "cat": "ativo",
          "f": 0,
          "m": 2,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "1 vez por cena, gasta 2 PE-M para ditar posicionamento rápido: aliados em Alcance Curto ganham +1 em Tática ou Defesa até seu próximo turno."
        }
      },
      {
        "id": "gua_leg_1",
        "titulo": "+4 HP",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "legado",
        "requisitos": [
          "gua_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "hp",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_leg_2",
        "titulo": "Cerco Treinado",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "gua_leg_1"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Quando você e pelo menos 1 aliado mantiverem Ocupação sobre o mesmo inimigo, a DT de Brecha para o alvo escapar aumenta em +2."
        }
      },
      {
        "id": "gua_leg_3",
        "titulo": "Tenacidade",
        "tipoRecompensa": "pericia",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "gua_leg_2"
        ],
        "_depth": 3,
        "conteudo": {
          "descricao": "Firmeza corporal herdada de gerações na guarnição da cidade.",
          "bonusPericia": {
            "Tenacidade": 2
          }
        }
      },
      {
        "id": "gua_leg_4",
        "titulo": "Muralha de Dois",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "legado",
        "requisitos": [
          "gua_leg_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 1,
          "critMod": 0,
          "descricao": "Quando estiver adjacente a um aliado com escudo empunhado, ambos recebem +1 em testes de Defesa corpo a corpo."
        }
      },
      {
        "id": "gua_leg_5",
        "titulo": "Quebrar Ritmo",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "legado",
        "requisitos": [
          "gua_leg_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "reativo",
          "f": 2,
          "m": 0,
          "efTipo": "nenhum",
          "efVal": 0,
          "critMod": 0,
          "descricao": "Reação Básica ao realizar uma Defesa Completa: gasta 2 PE-F para impor -1 no próximo ataque ou reação do agressor neste turno."
        }
      },
      {
        "id": "gua_leg_6",
        "titulo": "Sangue de Sentinela",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "legado",
        "requisitos": [
          "gua_leg_5"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "potencia",
            "val": 1,
            "efeito": "+1 POT"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Defesa",
            "periciaVal": 2,
            "efeito": "+2 Defesa"
          }
        ],
        "conteudo": {
          "descricao": "Legado marcial da guarda familiar (+1 POT, ou +2 Defesa se já estiver no teto)."
        }
      },
      {
        "id": "gua_uni_1",
        "titulo": "+4 SAN",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 1,
        "condicaoRequerida": "unico",
        "requisitos": [
          "gua_no_0"
        ],
        "_depth": 1,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "san",
          "efVal": 4,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_uni_2",
        "titulo": "Turno da Madrugada",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "gua_uni_1"
        ],
        "_depth": 2,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 3,
          "critMod": 0,
          "descricao": "Acostumado a vigílias solitárias à noite, recebe +3 no teste de Ímpeto + Vigor (DT 13) para evitar Cansado após Sono Parcial (4–6h)."
        }
      },
      {
        "id": "gua_uni_3",
        "titulo": "+3 PE-M",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "gua_uni_2"
        ],
        "_depth": 3,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "pem",
          "efVal": 3,
          "critMod": 0,
          "descricao": ""
        }
      },
      {
        "id": "gua_uni_4",
        "titulo": "Lanterna no Escuro",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 3,
        "condicaoRequerida": "unico",
        "requisitos": [
          "gua_uni_3"
        ],
        "_depth": 4,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Em locais escuros ou névoa leve, recebe +2 em Encontrar e Pontaria em Alcance Curto para identificar movimentos."
        }
      },
      {
        "id": "gua_uni_5",
        "titulo": "Passo de Ruela",
        "tipoRecompensa": "habilidade",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 2,
        "condicaoRequerida": "unico",
        "requisitos": [
          "gua_uni_4"
        ],
        "_depth": 5,
        "conteudo": {
          "cat": "passivo",
          "f": 0,
          "m": 0,
          "efTipo": "teste",
          "efVal": 2,
          "critMod": 0,
          "descricao": "Em rondas noturnas urbanas, recebe +2 em Furtividade para vigiar suspeitos sem ser percebido antes de abordar."
        }
      },
      {
        "id": "gua_uni_6",
        "titulo": "Olhos de Coruja",
        "tipoRecompensa": "atributo",
        "tipoRamificacao": "livre",
        "limiteNosSecundarios": 1,
        "custoPontos": 4,
        "condicaoRequerida": "unico",
        "requisitos": [
          "gua_uni_5"
        ],
        "_depth": 6,
        "opcoesAmbiguas": [
          {
            "idOpcao": "a",
            "tipo": "atributo",
            "attr": "percepcao",
            "val": 1,
            "efeito": "+1 PER"
          },
          {
            "idOpcao": "b",
            "tipo": "pericia",
            "periciaNome": "Intuição",
            "periciaVal": 2,
            "efeito": "+2 Intuição"
          }
        ],
        "conteudo": {
          "descricao": "Percepção apurada da escola noturna (+1 PER, ou +2 Intuição se já estiver no teto)."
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