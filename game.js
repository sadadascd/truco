/*
 * PERSONAGENS: OMI TOWER DEFENSE (POTW) — EDIÇÃO DELUXE 3D
 * Autor: Felipe (9C - Computação)
 * Motor 3D nativo em Canvas com 8 Guardiões originais, sistema de Banner/Summon,
 * evolução de torres (Nível 1 a 3) e desafios progressivos de Pensamento Lógico.
 */
(function () {
  "use strict";

  // Catálogo completo com 8 Guardiões originais (ispirado em sistemas de banner/summon)
  var GUARDIOES_CATALOGO = [
    {
      id: "agua",
      nome: "Kairo Maré",
      elemento: "Água",
      emoji: "💧",
      raridade: "Comum",
      arma: "tridente",
      cores3d: { topo: "#7dd3fc", frente: "#0284c7", lado: "#1e3a8a", aura: "#38bdf8", capa: "#0369a1" },
      habilidade: "Vence Fogo e apaga barreiras flamejantes (+100 pts)",
      bonusPontos: 100,
    },
    {
      id: "fogo",
      nome: "Zuko Brasa",
      elemento: "Fogo",
      emoji: "🔥",
      raridade: "Comum",
      arma: "espada",
      cores3d: { topo: "#fdba74", frente: "#ea580c", lado: "#7f1d1d", aura: "#fb923c", capa: "#991b1b" },
      habilidade: "Vence Planta e derrete armaduras de Gelo (+100 pts)",
      bonusPontos: 100,
    },
    {
      id: "terra",
      nome: "Tora Rocha",
      elemento: "Terra",
      emoji: "🪨",
      raridade: "Raro",
      arma: "escudo",
      cores3d: { topo: "#d6d3d1", frente: "#78716c", lado: "#292524", aura: "#f59e0b", capa: "#44403c" },
      habilidade: "Bloqueia Raio e reduz dano se errar (-15% em vez de -35%)",
      bonusPontos: 120,
    },
    {
      id: "planta",
      nome: "Lira Flora",
      elemento: "Planta",
      emoji: "🌿",
      raridade: "Raro",
      arma: "cajado",
      cores3d: { topo: "#86efac", frente: "#16a34a", lado: "#14532d", aura: "#4ade80", capa: "#15803d" },
      habilidade: "Absorve Água/Terra e cura +10% da Base ao acertar",
      bonusPontos: 130,
      curaBase: 10,
    },
    {
      id: "raio",
      nome: "Volt Jin",
      elemento: "Raio",
      emoji: "⚡",
      raridade: "Epico",
      arma: "lanca",
      cores3d: { topo: "#fef08a", frente: "#eab308", lado: "#4c1d95", aura: "#facc15", capa: "#6b21a8" },
      habilidade: "Sobrecarrega Drones mecânicos e dá +30 Gemas extras",
      bonusPontos: 160,
      bonusGemas: 30,
    },
    {
      id: "gelo",
      nome: "Nyx Cristal",
      elemento: "Gelo",
      emoji: "❄️",
      raridade: "Epico",
      arma: "cajado",
      cores3d: { topo: "#cffafe", frente: "#06b6d4", lado: "#164e63", aura: "#67e8f9", capa: "#0e7490" },
      habilidade: "Congela chefes velozes na pista 3D (+170 pts)",
      bonusPontos: 170,
    },
    {
      id: "sombra",
      nome: "Kage Eclipse",
      elemento: "Sombra",
      emoji: "🌑",
      raridade: "Lendario",
      arma: "espada",
      cores3d: { topo: "#e9d5ff", frente: "#7e22ce", lado: "#1e1b4b", aura: "#c084fc", capa: "#3b0764" },
      habilidade: "Anula ilusões lógicas e concede +200 pontos críticos",
      bonusPontos: 200,
    },
    {
      id: "estrela",
      nome: "Solis Omi",
      elemento: "Cósmico",
      emoji: "🌟",
      raridade: "Mitico",
      arma: "asas",
      cores3d: { topo: "#fef9c3", frente: "#ec4899", lado: "#4c0519", aura: "#fbbf24", capa: "#be123c" },
      habilidade: "Unidade Mítica: poder supremo e recupera +15% da Base (+260 pts)",
      bonusPontos: 260,
      curaBase: 15,
    },
  ];

  // 8 Ondas com dificuldade crescente de Pensamento Lógico
  var ONDAS = [
    {
      numero: 1,
      dificuldade: "★☆☆",
      temaClasse: "theme-floresta",
      bioma: "🌲 Floresta Ancestral 3D",
      ceuTopo: "#064e3b",
      ceuBase: "#022c22",
      chaoCor: "#14532d",
      trilhaCor: "#78350f",
      inimigoNome: "Chama Rubra",
      chefe: false,
      inimigoCores: { topo: "#fb923c", frente: "#dc2626", lado: "#7f1d1d" },
      tipoDesafio: "Condicional Simples (SE... ENTÃO)",
      pergunta: "SE o invasor é do elemento FOGO, ENTÃO qual guardião causa dano extra para apagá-lo?",
      corretaId: "agua",
      explicacaoAcerto: "Boa! Água tem vantagem elemental direta contra Fogo.",
      explicacaoErro: "Regra elemental: apenas o elemento Água apaga Fogo com dano crítico.",
    },
    {
      numero: 2,
      dificuldade: "★☆☆",
      temaClasse: "theme-floresta",
      bioma: "🌲 Floresta Ancestral 3D",
      ceuTopo: "#065f46",
      ceuBase: "#022c22",
      chaoCor: "#166534",
      trilhaCor: "#713f12",
      inimigoNome: "Golem de Musgo",
      chefe: false,
      inimigoCores: { topo: "#86efac", frente: "#15803d", lado: "#052e16" },
      tipoDesafio: "Condicional Simples (SE... ENTÃO)",
      pergunta: "SE o inimigo é feito de PLANTA seca, ENTÃO qual guardião deve entrar na torre?",
      corretaId: "fogo",
      explicacaoAcerto: "Perfeito! Fogo vence Planta e garante a defesa da onda.",
      explicacaoErro: "Atenção à regra: Planta é fraca contra o elemento Fogo.",
    },
    {
      numero: 3,
      dificuldade: "★★☆",
      temaClasse: "theme-vulcao",
      bioma: "🌋 Vulcão Ardente 3D",
      ceuTopo: "#7c2d12",
      ceuBase: "#450a0a",
      chaoCor: "#451a03",
      trilhaCor: "#9a3412",
      inimigoNome: "Colosso Elétrico",
      chefe: false,
      inimigoCores: { topo: "#fef08a", frente: "#ca8a04", lado: "#422006" },
      tipoDesafio: "Sequência Lógica Cíclica",
      pergunta: "Complete a sequência de elementos: Água ➔ Fogo ➔ Terra ➔ Água ➔ Fogo ➔ [ ? ]",
      corretaId: "terra",
      explicacaoAcerto: "Acertou! O ciclo repete Água, Fogo e Terra a cada 3 passos.",
      explicacaoErro: "Observe o padrão de 3 elementos: depois de Água e Fogo vem Terra.",
    },
    {
      numero: 4,
      dificuldade: "★★☆",
      temaClasse: "theme-vulcao",
      bioma: "🌋 Vulcão Ardente 3D",
      ceuTopo: "#9a3412",
      ceuBase: "#270606",
      chaoCor: "#7c2d12",
      trilhaCor: "#b91c1c",
      inimigoNome: "Hidra de Magma",
      chefe: true,
      inimigoCores: { topo: "#fde047", frente: "#ea580c", lado: "#450a0a" },
      tipoDesafio: "Operador Lógico E (Conjunção)",
      pergunta: "SE o Chefe absorve Terra E resiste ao Fogo, ENTÃO qual guardião da natureza vence a Terra?",
      corretaId: "planta",
      explicacaoAcerto: "Excelente! Raízes de Planta dominam o elemento Terra.",
      explicacaoErro: "Para vencer a Terra que o chefe absorveu, precisamos da força da Planta.",
    },
    {
      numero: 5,
      dificuldade: "★★☆",
      temaClasse: "theme-laboratorio",
      bioma: "🔬 Laboratório Omi 3D",
      ceuTopo: "#1e3a8a",
      ceuBase: "#0f172a",
      chaoCor: "#1e293b",
      trilhaCor: "#334155",
      inimigoNome: "Mecha Blindado",
      chefe: false,
      inimigoCores: { topo: "#e2e8f0", frente: "#64748b", lado: "#0f172a" },
      tipoDesafio: "Operador Lógico NÃO (Negação)",
      pergunta: "O Mecha bloqueia Fogo, Água e Planta. SE NÃO funciona nenhum desses, ENTÃO qual energia entra?",
      corretaId: "raio",
      explicacaoAcerto: "Boa dedução! Eliminando os elementos naturais, o Raio sobrecarrega o Mecha.",
      explicacaoErro: "Leia a negação: ele bloqueia Fogo, Água e Planta. Use Raio!",
    },
    {
      numero: 6,
      dificuldade: "★★★",
      temaClasse: "theme-gelo",
      bioma: "❄️ Geleira Cristalina 3D",
      ceuTopo: "#155e75",
      ceuBase: "#083344",
      chaoCor: "#0e7490",
      trilhaCor: "#bae6fd",
      inimigoNome: "Titã Glacial",
      chefe: false,
      inimigoCores: { topo: "#cffafe", frente: "#06b6d4", lado: "#164e63" },
      tipoDesafio: "Padrão Alternado Duplo",
      pergunta: "Descubra o próximo da fila lógica: Raio, Raio, Gelo, Gelo, Raio, [ ? ]",
      corretaId: "raio",
      explicacaoAcerto: "Isso! Cada elemento aparece em pares: faltava o segundo Raio.",
      explicacaoErro: "Observe as duplas: dois Raios, dois Gelos, então depois de um Raio vem outro Raio.",
    },
    {
      numero: 7,
      dificuldade: "★★★",
      temaClasse: "theme-gelo",
      bioma: "❄️ Geleira Cristalina 3D",
      ceuTopo: "#0e7490",
      ceuBase: "#042f2e",
      chaoCor: "#155e75",
      trilhaCor: "#e0f2fe",
      inimigoNome: "Espectro Nebuloso",
      chefe: false,
      inimigoCores: { topo: "#e9d5ff", frente: "#6b21a8", lado: "#1e1b4b" },
      tipoDesafio: "Dedução por Exclusão",
      pergunta: "SE o inimigo NÃO é físico (Terra/Planta) E NÃO é térmico (Fogo/Gelo), ENTÃO invoque o mestre das:",
      corretaId: "sombra",
      explicacaoAcerto: "Perfeito! Eliminando físico e térmico, resta o elemento Sombra.",
      explicacaoErro: "Exclua Terra, Planta, Fogo e Gelo. O único elemento oculto restante é Sombra.",
    },
    {
      numero: 8,
      dificuldade: "★★★",
      temaClasse: "theme-espaco",
      bioma: "🌌 Dimensão Omi 3D",
      ceuTopo: "#3b0764",
      ceuBase: "#090d16",
      chaoCor: "#1e1b4b",
      trilhaCor: "#4c1d95",
      inimigoNome: "Imperador Cósmico Omi",
      chefe: true,
      inimigoCores: { topo: "#f0abfc", frente: "#be123c", lado: "#2e1065" },
      tipoDesafio: "Desafio Mítico Final",
      pergunta: "SE todos os elementos comuns falham contra o Imperador, ENTÃO somente a unidade MÍTICA pode vencer:",
      corretaId: "estrela",
      explicacaoAcerto: "VITÓRIA MÍTICA! Solis Omi liberou o poder supremo e salvou todo o reino!",
      explicacaoErro: "Para o Chefe Final da Dimensão Omi, você precisa da sua unidade Mítica: Solis Omi!",
    },
  ];

  // Estado da partida
  var estado = {
    ondaAtual: 0,
    vidaBase: 100,
    gemas: 100,
    nivelTorre: 1,
    pontos: 0,
    inicioTempo: null,
    timerId: null,
    terminou: false,
    bloqueado: false,
    equipeIds: ["agua", "fogo"],
    proximoSorteioId: null,
    // Estado da cena 3D
    guardiaoAtivo: null,
    inimigoX: -180,
    inimigoAlvoX: -40,
    inimigoVidaVisual: 1,
    projetil: null,
    particulas: [],
    anguloMundo: 0,
    menosAnimacao: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };

  var els = {
    wave: document.getElementById("wave"),
    totalWaves: document.getElementById("total-waves"),
    baseHp: document.getElementById("base-hp"),
    gems: document.getElementById("gems"),
    score: document.getElementById("score"),
    timer: document.getElementById("timer"),
    arena: document.getElementById("arena"),
    biomeBadge: document.getElementById("biome-badge"),
    enemyBadge: document.getElementById("enemy-badge"),
    canvas3d: document.getElementById("canvas-3d"),
    logicType: document.getElementById("logic-type"),
    logicHintBadge: document.getElementById("logic-hint-badge"),
    logicPrompt: document.getElementById("logic-prompt"),
    feedback: document.getElementById("feedback"),
    btnUpgrade: document.getElementById("btn-upgrade"),
    teamCount: document.getElementById("team-count"),
    cardsGrid: document.getElementById("cards-grid"),
    restart: document.getElementById("restart"),
    summonModal: document.getElementById("summon-modal"),
    summonOrb: document.getElementById("summon-orb"),
    summonStatus: document.getElementById("summon-status"),
    btnSummon: document.getElementById("btn-summon"),
    btnNextWave: document.getElementById("btn-next-wave"),
    result: document.getElementById("result"),
    resultIcon: document.getElementById("result-icon"),
    resultTitle: document.getElementById("result-title"),
    resultText: document.getElementById("result-text"),
    playAgain: document.getElementById("play-again"),
  };

  var ctx = els.canvas3d.getContext("2d");

  // 1. Contrato com o portal
  window.parent.postMessage({ type: "vrgame:ready" }, "*");

  // =========================================================
  // MOTOR GRÁFICO 3D EM PERSPECTIVA
  // =========================================================
  function projetar3D(x, y, z) {
    var camY = 155;
    var camZ = 350;
    var fov = 460;

    var balancoX = estado.menosAnimacao ? 0 : Math.sin(estado.anguloMundo * 0.45) * 10;
    var rx = x - balancoX;
    var ry = camY - y;
    var rz = camZ + z;

    if (rz < 20) rz = 20;
    var escala = fov / rz;
    return {
      x: els.canvas3d.width / 2 + rx * escala,
      y: els.canvas3d.height * 0.44 + ry * escala,
      escala: escala,
    };
  }

  function desenharBloco3D(cx, cy, cz, larg, alt, prof, cores) {
    var hw = larg / 2;
    var hd = prof / 2;

    var p = {
      tfl: projetar3D(cx - hw, cy + alt, cz - hd),
      tfr: projetar3D(cx + hw, cy + alt, cz - hd),
      tbl: projetar3D(cx - hw, cy + alt, cz + hd),
      tbr: projetar3D(cx + hw, cy + alt, cz + hd),
      bfl: projetar3D(cx - hw, cy, cz - hd),
      bfr: projetar3D(cx + hw, cy, cz - hd),
      bbl: projetar3D(cx - hw, cy, cz + hd),
      bbr: projetar3D(cx + hw, cy, cz + hd),
    };

    // Face lateral
    if (cx < 0) {
      ctx.fillStyle = cores.lado;
      ctx.beginPath();
      ctx.moveTo(p.tfr.x, p.tfr.y);
      ctx.lineTo(p.tbr.x, p.tbr.y);
      ctx.lineTo(p.bbr.x, p.bbr.y);
      ctx.lineTo(p.bfr.x, p.bfr.y);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = cores.lado;
      ctx.beginPath();
      ctx.moveTo(p.tfl.x, p.tfl.y);
      ctx.lineTo(p.tbl.x, p.tbl.y);
      ctx.lineTo(p.bbl.x, p.bbl.y);
      ctx.lineTo(p.bfl.x, p.bfl.y);
      ctx.closePath();
      ctx.fill();
    }

    // Face frontal
    ctx.fillStyle = cores.frente;
    ctx.beginPath();
    ctx.moveTo(p.tfl.x, p.tfl.y);
    ctx.lineTo(p.tfr.x, p.tfr.y);
    ctx.lineTo(p.bfr.x, p.bfr.y);
    ctx.lineTo(p.bfl.x, p.bfl.y);
    ctx.closePath();
    ctx.fill();

    // Face superior
    ctx.fillStyle = cores.topo;
    ctx.beginPath();
    ctx.moveTo(p.tbl.x, p.tbl.y);
    ctx.lineTo(p.tbr.x, p.tbr.y);
    ctx.lineTo(p.tfr.x, p.tfr.y);
    ctx.lineTo(p.tfl.x, p.tfl.y);
    ctx.closePath();
    ctx.fill();
  }

  function desenharSombra3D(cx, cz, raio) {
    var centro = projetar3D(cx, 0, cz);
    ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
    ctx.beginPath();
    ctx.ellipse(centro.x, centro.y, raio * centro.escala, raio * 0.42 * centro.escala, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function criarExplosaoParticulas(x, y, z, cor) {
    if (estado.menosAnimacao) return;
    for (var i = 0; i < 16; i++) {
      estado.particulas.push({
        x: x,
        y: y,
        z: z,
        vx: (Math.random() - 0.5) * 9,
        vy: Math.random() * 7 + 2,
        vz: (Math.random() - 0.5) * 9,
        vida: 1,
        cor: cor,
      });
    }
  }

  function desenharPersonagemGuardiao3D(x, z, guardiao, flutuacao) {
    var escalaNv = 1 + (estado.nivelTorre - 1) * 0.14;
    desenharSombra3D(x, z, 32 * escalaNv);
    var c = guardiao.cores3d;

    // Pedestal da torre 3D (muda de cor conforme o nível da torre!)
    var corPedestal =
      estado.nivelTorre === 3
        ? { topo: "#fde047", frente: "#d97706", lado: "#78350f" }
        : estado.nivelTorre === 2
        ? { topo: "#93c5fd", frente: "#2563eb", lado: "#1e3a8a" }
        : { topo: "#94a3b8", frente: "#475569", lado: "#1e293b" };

    desenharBloco3D(x, 0, z, 52 * escalaNv, 14, 52 * escalaNv, corPedestal);

    // Aura circular no chão estilo ASTD
    var centroAura = projetar3D(x, 2, z);
    ctx.strokeStyle = c.aura;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(centroAura.x, centroAura.y, 44 * escalaNv * centroAura.escala, 18 * escalaNv * centroAura.escala, 0, 0, Math.PI * 2);
    ctx.stroke();

    var yBase = 14 + flutuacao;

    // Capa ou Asas 3D nas costas
    if (guardiao.arma === "asas") {
      desenharBloco3D(x - 24, yBase + 16, z + 12, 16, 28, 6, { topo: "#ffffff", frente: c.aura, lado: c.frente });
      desenharBloco3D(x + 24, yBase + 16, z + 12, 16, 28, 6, { topo: "#ffffff", frente: c.aura, lado: c.frente });
    } else {
      desenharBloco3D(x, yBase + 4, z + 12, 26, 28, 6, { topo: c.frente, frente: c.capa, lado: c.lado });
    }

    // Tronco / Armadura 3D
    desenharBloco3D(x, yBase, z, 30 * escalaNv, 32 * escalaNv, 24, c);

    // Ombreiras 3D
    desenharBloco3D(x - 19 * escalaNv, yBase + 20 * escalaNv, z, 11, 12, 18, c);
    desenharBloco3D(x + 19 * escalaNv, yBase + 20 * escalaNv, z, 11, 12, 18, c);

    // Arma 3D exclusiva na mão esquerda (voltada para o inimigo)
    var xArma = x - 24 * escalaNv;
    if (guardiao.arma === "espada" || guardiao.arma === "lanca") {
      desenharBloco3D(xArma, yBase + 14, z - 6, 6, 42 * escalaNv, 6, { topo: "#ffffff", frente: c.aura, lado: c.topo });
    } else if (guardiao.arma === "escudo") {
      desenharBloco3D(xArma, yBase + 10, z - 8, 8, 26 * escalaNv, 22, { topo: c.topo, frente: c.frente, lado: c.lado });
    } else {
      // Cajado ou Tridente
      desenharBloco3D(xArma, yBase + 6, z - 6, 5, 44 * escalaNv, 5, { topo: "#fde68a", frente: "#92400e", lado: "#451a03" });
      desenharBloco3D(xArma, yBase + 48 * escalaNv, z - 6, 12, 12, 12, { topo: "#ffffff", frente: c.aura, lado: c.frente });
    }

    // Cabeça / Elmo 3D
    desenharBloco3D(x, yBase + 32 * escalaNv, z, 22 * escalaNv, 20 * escalaNv, 22, { topo: "#ffffff", frente: c.topo, lado: c.frente });

    // Cristal elemental flutuando acima
    desenharBloco3D(x, yBase + 60 * escalaNv + flutuacao, z, 10, 10, 10, { topo: "#ffffff", frente: c.aura, lado: c.frente });

    // Nome e Nível da Torre
    var topoLabel = projetar3D(x, yBase + 80 * escalaNv, z);
    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(guardiao.nome + " [Nv." + estado.nivelTorre + "]", topoLabel.x, topoLabel.y);
  }

  function desenharInvasor3D(x, z, onda, passo) {
    var escalaChefe = onda.chefe ? 1.38 : 1;
    desenharSombra3D(x, z, 28 * escalaChefe);
    var c = onda.inimigoCores;
    var pulo = Math.abs(Math.sin(passo)) * 6;

    // Pernas 3D
    desenharBloco3D(x - 10 * escalaChefe, 0, z - 4, 10 * escalaChefe, 12 + pulo * 0.4, 10, { topo: c.frente, frente: c.lado, lado: "#0f172a" });
    desenharBloco3D(x + 10 * escalaChefe, 0, z + 4, 10 * escalaChefe, 12 + (6 - pulo) * 0.4, 10, { topo: c.frente, frente: c.lado, lado: "#0f172a" });

    // Tronco 3D
    desenharBloco3D(x, 12 + pulo, z, 36 * escalaChefe, 32 * escalaChefe, 30 * escalaChefe, c);

    // Chifres ou Coroa de Chefe
    desenharBloco3D(x - 14 * escalaChefe, 44 * escalaChefe + pulo, z, 7, 13 * escalaChefe, 7, { topo: "#fef08a", frente: "#f59e0b", lado: "#b45309" });
    desenharBloco3D(x + 14 * escalaChefe, 44 * escalaChefe + pulo, z, 7, 13 * escalaChefe, 7, { topo: "#fef08a", frente: "#f59e0b", lado: "#b45309" });

    // Olhos brilh