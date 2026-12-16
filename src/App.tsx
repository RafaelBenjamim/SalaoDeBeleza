import React, { useState, useEffect, useRef } from 'react';

/* ==========================================================================
   CONFIGURAÇÃO CENTRAL DO SALÃO (Edite aqui para atualizar todo o site)
   ========================================================================== */
const SITE = {
  nome: 'Dri Estetic Hair',
  especialista: 'Adrielle',
  subtituloHero:
    'Liso personalizado, terapia capilar com ozônio e diagnóstico por tricoscopia no Tibery, Uberlândia.',
  whatsappNumero: '5534991999554',
  telefoneExibicao: '(34) 99199-9554',
  instagramUsuario: '@driestetichair',
  instagramUrl: 'https://instagram.com/driestetichair',
  avaliacaoGoogle: {
    nota: '4,7',
    total: '98 avaliações no Google',
    depoimentoDestaque:
      '“Adrielle é além de uma grande profissional, sempre muito humana e amiga da gente! Tem uma energia muito leve e faz unha e cabelo como ninguém.”',
    autoraDestaque: 'Jamylle Narciso — Cliente verificada',
  },
  tricoscopia: {
    selo: 'Diferencial Clínico',
    titulo: 'O que é Tricoscopia?',
    texto:
      'É um exame óptico de alta ampliação que revela o estado real do couro cabeludo e da fibra capilar antes de qualquer procedimento. Assim, cada protocolo de liso ou terapia com ozônio é desenhado com segurança absoluta para o que o seu fio realmente precisa.',
  },
  servicos: [
    {
      id: 'liso-personalizado',
      numero: '01',
      nome: 'Liso Personalizado',
      categoria: 'Alinhamento & Brilho',
      preco: 'Sob avaliação',
      duracao: 'Média 3h a 4h',
      resumo:
        'Alinhamento térmico sob medida após diagnóstico da fibra, preservando a integridade, o balanço natural e a saúde do córtex.',
    },
    {
      id: 'terapia-ozonio',
      numero: '02',
      nome: 'Terapia Capilar com Ozônio',
      categoria: 'Saúde do Couro Cabeludo',
      preco: 'Sob avaliação',
      duracao: 'Média 1h30',
      resumo:
        'Oxigenação profunda e ação bactericida que controla oleosidade, descamação e queda, devolvendo vitalidade desde a raiz.',
    },
    {
      id: 'tricoscopia-diagnostica',
      numero: '03',
      nome: 'Avaliação & Tricoscopia',
      categoria: 'Diagnóstico Capilar',
      preco: 'Sob avaliação',
      duracao: 'Média 45min',
      resumo:
        'Mapeamento microscópico completo do folículo à ponta para montar seu cronograma individual ou preparar o cabelo para químicas.',
    },
    {
      id: 'reconstrucao-biolipidica',
      numero: '04',
      nome: 'Reconstrução & Reposição Lipídica',
      categoria: 'Tratamento de Fibra',
      preco: 'Sob avaliação',
      duracao: 'Média 1h30',
      resumo:
        'Protocolo intensivo para fios porosos, elásticos ou sensibilizados por descoloração e calor excessivo.',
    },
    {
      id: 'corte-finalizacao',
      numero: '05',
      nome: 'Corte Terapêutico & Finalização',
      categoria: 'Design & Acabamento',
      preco: 'Sob avaliação',
      duracao: 'Média 1h',
      resumo:
        'Remoção precisa de pontas duplas e design de movimento com escova modelada de longa duração.',
    },
    {
      id: 'manicure-cuidado',
      numero: '06',
      nome: 'Manicure & Pedicure',
      categoria: 'Cuidado Completo',
      preco: 'Sob avaliação',
      duracao: 'Média 1h30',
      resumo:
        'Cutilagem delicada, hidratação e esmaltação impecável no mesmo ambiente acolhedor enquanto você cuida dos fios.',
    },
  ],
  opcoesAgendamento: {
    dias: ['Hoje', 'Amanhã', 'Esta semana'],
    periodos: ['Manhã', 'Tarde', 'Noite'],
  },
  galeria: [
    {
      id: 'foto-1',
      titulo: 'Ondas & Brilho Acetinado',
      legenda: 'Finalização com movimento e brilho',
      imagem: '/Cabelo.png',
      proporcao: 'tall',
      tom: '#231D19',
    },
    {
      id: 'foto-2',
      titulo: 'Manicure & Pedicure',
      legenda: 'Cuidado completo para mãos e pés',
      imagem: '/PeMao.jpg',
      proporcao: 'wide',
      tom: '#D8CFC2',
    },
    {
      id: 'foto-3',
      titulo: 'Tranças & Finalização',
      legenda: 'Penteado com acabamento artesanal',
      imagem: '/Cabelo2.png',
      proporcao: 'square',
      tom: '#1E1A17',
    },
    {
      id: 'foto-4',
      titulo: 'Brilho Acetinado',
      legenda: 'Reposição lipídica pós-mechas',
      imagem: null,
      proporcao: 'square',
      tom: '#C9B99F',
    },
    {
      id: 'foto-5',
      titulo: 'Espaço Tibery',
      legenda: 'Atendimento individualizado e acolhedor',
      imagem: null,
      proporcao: 'wide',
      tom: '#2B241F',
    },
    {
      id: 'foto-6',
      titulo: 'Acabamento & Unhas',
      legenda: 'Cuidado completo em um só lugar',
      proporcao: 'tall',
      tom: '#DDD4C7',
      imagem: null,
    },
  ],
  endereco: {
    rua: 'R. Londres, 305 - Tibery',
    cidade: 'Uberlândia - MG, 38405-080',
    plusCode: '3PVW+W9 Tibery, Uberlândia - MG',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=R.+Londres,+305+-+Tibery,+Uberl%C3%A2ndia+-+MG,+38405-080',
  },
  horarios: [
    { dia: 'Segunda-feira', hora: 'Fechado' },
    { dia: 'Terça a Sexta', hora: '08:00 às 19:00' },
    { dia: 'Sábado', hora: '08:00 às 17:00' },
    { dia: 'Domingo', hora: 'Fechado' },
  ],
  selosInclusao: [
    'Empresa de empreendedoras',
    'Espaço acolhedor à comunidade LGBTQ+',
  ],
};

/* Ícones minimalistas em SVG fino (1.5px stroke) */
const IconArrowUpRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconWhatsApp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path
      d="M20.5 11.5a8.5 8.5 0 0 1-12.5 7.4L3.5 20.5l1.6-4.5A8.5 8.5 0 1 1 20.5 11.5Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 9.2c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.6.4-1.6.5-2.8 0-1.8-.8-3.7-2.7-4.5-4.5-.5-1.2-.4-2.2 0-2.8Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconPin = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="11" r="2.2" />
  </svg>
);

export default function App() {
  const [servicoSelecionado, setServicoSelecionado] = useState(SITE.servicos[0].nome);
  const [diaSelecionado, setDiaSelecionado] = useState(SITE.opcoesAgendamento.dias[1]);
  const [periodoSelecionado, setPeriodoSelecionado] = useState(SITE.opcoesAgendamento.periodos[0]);
  const [servicoExpandido, setServicoExpandido] = useState(SITE.servicos[0].id);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, ativo: false });

  const agendamentoRef = useRef(null);

  /* Revelação suave ao rolar a página via IntersectionObserver */
  useEffect(() => {
    const elementos = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Detalhe óptico sutil que acompanha o ponteiro apenas em dispositivos com mouse */
  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    const handleMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY, ativo: true });
    };
    const handleLeave = () => {
      setCursorPos((prev) => ({ ...prev, ativo: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  /* Monta o link codificado para o WhatsApp no formato exigido */
  const gerarLinkWhatsApp = () => {
    const periodoMinusculo = periodoSelecionado.toLowerCase();
    const mensagem = `Oi! Vim pelo site e quero agendar: ${servicoSelecionado}, ${diaSelecionado}, pela ${periodoMinusculo}.`;
    return `https://wa.me/${SITE.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
  };

  /* Ao clicar em um serviço na lista, seleciona no agendamento e leva suavemente até o painel */
  const handleSelecionarServico = (servico) => {
    setServicoSelecionado(servico.nome);
    setServicoExpandido(servico.id);
    if (agendamentoRef.current) {
      agendamentoRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="page-shell">
      {/* Retículo óptico discreto no desktop */}
      <div
        className={`optical-reticle ${cursorPos.ativo ? 'is-active' : ''}`}
        style={{
          transform: `translate3d(${cursorPos.x - 18}px, ${cursorPos.y - 18}px, 0)`,
        }}
        aria-hidden="true"
      />

      {/* CABEÇALHO EDITORIAL */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#topo" className="brand-mark" aria-label={`${SITE.nome} — Início`}>
            <span className="brand-monogram">D</span>
            <div className="brand-text">
              <span className="brand-name">{SITE.nome}</span>
              <span className="brand-loc">Uberlândia · MG</span>
            </div>
          </a>

          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#tricoscopia">Tricoscopia</a>
            <a href="#servicos">Serviços</a>
            <a href="#galeria">Galeria</a>
            <a href="#onde-estamos">Local & Horários</a>
          </nav>

          <a href="#agendar" className="header-cta">
            Agendar
          </a>
        </div>
      </header>

      <main id="topo">
        {/* 1. HERO + BLOCO DE AGENDAMENTO NA PRIMEIRA DOBRA */}
        <section className="hero-section">
          {/* Elemento visual orgânico e técnico em SVG (Lente de Tricoscopia) */}
          <svg
            className="hero-optical-svg"
            viewBox="0 0 600 600"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="340" cy="260" r="230" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 7" />
            <circle cx="340" cy="260" r="175" stroke="currentColor" strokeWidth="0.6" />
            <path
              d="M150 340C210 170 430 110 510 250C590 390 420 530 260 470C130 420 110 450 150 340Z"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <line x1="340" y1="15" x2="340" y2="505" stroke="currentColor" strokeWidth="0.5" opacity="0.45" />
            <line x1="95" y1="260" x2="585" y2="260" stroke="currentColor" strokeWidth="0.5" opacity="0.45" />
          </svg>

          <div className="container hero-grid">
            {/* Coluna Editorial Esquerda */}
            <div className="hero-editorial">
              <p className="eyebrow reveal-line" style={{ '--delay': '0.05s' }}>
                <span>Especialista {SITE.especialista} · Nota {SITE.avaliacaoGoogle.nota} ({SITE.avaliacaoGoogle.total})</span>
              </p>

              <h1 className="hero-title">
                <span className="reveal-line" style={{ '--delay': '0.14s' }}>
                  <span>Ciência do fio,</span>
                </span>
                <span className="reveal-line" style={{ '--delay': '0.26s' }}>
                  <span>
                    <em>liso sob medida</em>
                  </span>
                </span>
                <span className="reveal-line" style={{ '--delay': '0.38s' }}>
                  <span>& terapia capilar.</span>
                </span>
              </h1>

              <p className="hero-subtitle reveal-fade" style={{ '--delay': '0.52s' }}>
                {SITE.subtituloHero}
              </p>

              <div className="hero-proof reveal-fade" style={{ '--delay': '0.64s' }}>
                <span className="proof-line" aria-hidden="true" />
                <p>{SITE.avaliacaoGoogle.depoimentoDestaque}</p>
              </div>
            </div>

            {/* Coluna Direita: Painel de Agendamento Rápido */}
            <aside
              id="agendar"
              ref={agendamentoRef}
              className="booking-panel reveal-fade"
              style={{ '--delay': '0.35s' }}
              aria-labelledby="titulo-agendamento"
            >
              <div className="booking-header">
                <span className="booking-kicker">Agenda Direta</span>
                <h2 id="titulo-agendamento" className="booking-title">
                  Reserve seu horário
                </h2>
              </div>

              <div className="booking-group">
                <label htmlFor="select-servico" className="booking-label">
                  1. Qual cuidado você procura?
                </label>
                <div className="select-wrapper">
                  <select
                    id="select-servico"
                    className="booking-select"
                    value={servicoSelecionado}
                    onChange={(e) => setServicoSelecionado(e.target.value)}
                  >
                    {SITE.servicos.map((item) => (
                      <option key={item.id} value={item.nome}>
                        {item.nome} — {item.preco}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="booking-group">
                <span className="booking-label" id="label-dia">
                  2. Quando fica melhor?
                </span>
                <div className="chip-row" role="group" aria-labelledby="label-dia">
                  {SITE.opcoesAgendamento.dias.map((dia) => {
                    const ativo = diaSelecionado === dia;
                    return (
                      <button
                        key={dia}
                        type="button"
                        className={`choice-chip ${ativo ? 'is-selected' : ''}`}
                        aria-pressed={ativo}
                        onClick={() => setDiaSelecionado(dia)}
                      >
                        {dia}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="booking-group">
                <span className="booking-label" id="label-periodo">
                  3. Período de preferência
                </span>
                <div className="chip-row" role="group" aria-labelledby="label-periodo">
                  {SITE.opcoesAgendamento.periodos.map((periodo) => {
                    const ativo = periodoSelecionado === periodo;
                    return (
                      <button
                        key={periodo}
                        type="button"
                        className={`choice-chip ${ativo ? 'is-selected' : ''}`}
                        aria-pressed={ativo}
                        onClick={() => setPeriodoSelecionado(periodo)}
                      >
                        {periodo}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="booking-preview">
                <span>Resumo:</span> {servicoSelecionado} · {diaSelecionado} ({periodoSelecionado.toLowerCase()})
              </div>

              <a
                href={gerarLinkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="booking-submit"
              >
                <IconWhatsApp />
                <span>Continuar no WhatsApp</span>
                <IconArrowUpRight />
              </a>
            </aside>
          </div>
        </section>

        {/* SEÇÃO DIFERENCIAL: TRICOSCOPIA EM DUAS FRASES */}
        <section id="tricoscopia" className="tricoscopia-section" data-reveal>
          <div className="container tricoscopia-grid">
            <div className="tricoscopia-badge-col">
              <div className="lens-emblem" aria-hidden="true">
                <span className="lens-ring outer" />
                <span className="lens-ring inner" />
                <span className="lens-core">200×</span>
              </div>
              <span className="tricoscopia-selo">{SITE.tricoscopia.selo}</span>
            </div>

            <div className="tricoscopia-content">
              <h2 className="section-title-light">{SITE.tricoscopia.titulo}</h2>
              <p className="tricoscopia-copy">{SITE.tricoscopia.texto}</p>
            </div>
          </div>
        </section>

        {/* 2. SERVIÇOS E PREÇOS (SOB AVALIAÇÃO) */}
        <section id="servicos" className="services-section" data-reveal>
          <div className="container">
            <div className="section-header-asymmetric">
              <div>
                <span className="eyebrow-dark">Menu de Protocolos</span>
                <h2 className="section-title">Serviços & Diagnóstico</h2>
              </div>
              <p className="section-lead">
                Cada cabelo responde de um jeito único. Toque em um procedimento para selecioná-lo automaticamente na agenda.
              </p>
            </div>

            <ul className="services-list">
              {SITE.servicos.map((servico) => {
                const isSelected = servicoSelecionado === servico.nome;
                const isExpanded = servicoExpandido === servico.id;

                return (
                  <li
                    key={servico.id}
                    className={`service-item ${isSelected ? 'is-active' : ''} ${isExpanded ? 'is-expanded' : ''}`}
                    onMouseEnter={() => setServicoExpandido(servico.id)}
                  >
                    <button
                      type="button"
                      className="service-trigger"
                      aria-pressed={isSelected}
                      onClick={() => handleSelecionarServico(servico)}
                    >
                      <span className="service-num">{servico.numero}</span>

                      <div className="service-main">
                        <span className="service-cat">{servico.categoria}</span>
                        <h3 className="service-name">{servico.nome}</h3>
                      </div>

                      <div className="service-meta">
                        <span className="service-price">{servico.preco}</span>
                        <span className="service-action-tag">
                          {isSelected ? 'Selecionado na agenda' : 'Agendar este'}
                          <IconArrowUpRight />
                        </span>
                      </div>
                    </button>

                    <div className="service-details">
                      <p>{servico.resumo}</p>
                      <span className="service-duration">Tempo estimado: {servico.duracao}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 3. GALERIA EDITORIAL */}
        <section id="galeria" className="gallery-section" data-reveal>
          <div className="container">
            <div className="section-header-asymmetric">
              <div>
                <span className="eyebrow-dark">Portfólio & Espaço</span>
                <h2 className="section-title">Resultados & Ambiente</h2>
              </div>
              <p className="section-lead">
                Brilho real, raiz tratada e o cuidado artesanal de quem acompanha cada etapa do processo.
              </p>
            </div>

            <div className="gallery-mosaic">
              {SITE.galeria.map((foto, index) => (
                <figure
                  key={foto.id}
                  className={`gallery-slot slot-${foto.proporcao}`}
                  style={{ '--slot-bg': foto.tom }}
                >
                  {foto.imagem ? (
                    <img className="gallery-image" src={foto.imagem} alt={foto.titulo} />
                  ) : (
                    <div className="slot-placeholder" role="img" aria-label={`Espaço reservado para foto: ${foto.titulo}`}>
                      <span className="slot-index">0{index + 1}</span>
                      <span className="slot-hint">Espaço para foto real</span>
                    </div>
                  )}
                  <figcaption className="slot-caption">
                    <strong>{foto.titulo}</strong>
                    <span>{foto.legenda}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ONDE ESTAMOS + HORÁRIOS + GOOGLE MAPS */}
        <section id="onde-estamos" className="location-section" data-reveal>
          <div className="container location-grid">
            <div className="location-info">
              <span className="eyebrow-gold">Visite o Estúdio</span>
              <h2 className="section-title-light">Tibery, Uberlândia</h2>

              <address className="address-block">
                <p className="address-street">{SITE.endereco.rua}</p>
                <p className="address-city">{SITE.endereco.cidade}</p>
                <p className="address-code">Plus Code: {SITE.endereco.plusCode}</p>
              </address>

              <div className="location-actions">
                <a
                  href={SITE.endereco.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maps-button"
                >
                  <IconPin />
                  <span>Abrir rotas no Google Maps</span>
                  <IconArrowUpRight />
                </a>

                <a href={`tel:+${SITE.whatsappNumero}`} className="phone-link">
                  Telefone / WhatsApp: {SITE.telefoneExibicao}
                </a>
              </div>

              <div className="inclusion-tags" aria-label="Diferenciais do espaço">
                {SITE.selosInclusao.map((selo) => (
                  <span key={selo} className="inclusion-pill">
                    {selo}
                  </span>
                ))}
              </div>
            </div>

            <div className="hours-card">
              <div className="hours-header">
                <span className="hours-kicker">Atendimento com hora marcada</span>
                <h3>Horários de funcionamento</h3>
              </div>

              <dl className="hours-list">
                {SITE.horarios.map((item) => (
                  <div key={item.dia} className="hours-row">
                    <dt>{item.dia}</dt>
                    <dd className={item.hora === 'Fechado' ? 'is-closed' : ''}>{item.hora}</dd>
                  </div>
                ))}
              </dl>

              <div className="review-footer-note">
                <span className="stars-row" aria-label="Nota 4,7 de 5 estrelas">
                  ★★★★★ {SITE.avaliacaoGoogle.nota}
                </span>
                <p>{SITE.avaliacaoGoogle.autoraDestaque}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. RODAPÉ COM INSTAGRAM */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <strong>{SITE.nome}</strong>
            <span>Terapia Capilar, Tricoscopia & Liso Personalizado</span>
          </div>

          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-link"
          >
            <span>Instagram {SITE.instagramUsuario}</span>
            <IconArrowUpRight />
          </a>

          <p className="footer-copy">
            © {new Date().getFullYear()} {SITE.nome} · Uberlândia, MG
          </p>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE DE WHATSAPP NO CELULAR */}
      <a
        href={gerarLinkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-floating-wa"
        aria-label="Agendar horário pelo WhatsApp"
      >
        <IconWhatsApp />
        <span>Agendar no WhatsApp</span>
      </a>
    </div>
  );
}