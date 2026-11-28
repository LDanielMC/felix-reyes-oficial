import { motion } from 'framer-motion';
import { ArrowLeft, ChevronUp, Menu, X, AlertTriangle, CreditCard, Fuel } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const post = {
  title: 'Pagos en Gasolineras y Casetas',
  date: '27 de noviembre, 2026',
  readTime: '4 min de lectura',
  category: 'Fiscal',
};

const tableOfContents = [
  { id: 'que-se-publico', title: '¿Qué se publicó?' },
  { id: 'objetivo', title: 'Objetivo de la medida' },
  { id: 'transicion', title: '¿Desde cuándo aplica?' },
  { id: 'formas-pago', title: '¿Cómo se podrá pagar?' },
  { id: 'excepciones', title: '¿Habrá excepciones?' },
  { id: 'recomendaciones', title: 'Recomendaciones' },
  { id: 'conclusion', title: 'Conclusión' },
];

const metodosPago = [
  'Tarjetas de débito y crédito',
  'Transferencias bancarias',
  'Códigos QR',
  'Dispositivos con tecnología NFC',
  'Sistemas de telepeaje',
];

const recomendaciones = [
  {
    group: 'Para todos',
    items: [
      'Ten siempre 2 formas de pago electrónico: tarjeta o transferencia por QR.',
      'Revisa que tus tarjetas no estén vencidas, bloqueadas o con límite bajo.',
      'Si pagas con app de banco o QR, lleva saldo suficiente y datos o WiFi.',
      'Guarda tus tickets y comprobantes para facturar y aclarar cobros.',
    ],
  },
  {
    group: 'Si viajas por carretera',
    items: [
      'Saca y recarga tu TAG de telepeaje (IAVE, PASE o TeleVia) antes de salir. Si no tienes TAG, lleva tarjeta física.',
      'Si viajas seguido, lleva un TAG de respaldo con saldo, por si tu tarjeta principal no pasa.',
    ],
  },
  {
    group: 'Si tienes flotilla',
    items: [
      'Revisa que todas tus tarjetas de combustible estén activas y con saldo.',
      'Asigna a cada chofer un método de pago; no dejes que todos dependan de una sola tarjeta del encargado.',
    ],
  },
  {
    group: 'Plan B',
    items: [
      'Ten un plan B para contingencias. La ley sí permite pagar en efectivo solo si hay falla técnica, pero no cuentes con eso: ten siempre una tarjeta de emergencia en la unidad.',
    ],
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const PagosGasolinerasCasetasPost = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [readingProgress, setReadingProgress] = useState(0);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [showTableOfContents, setShowTableOfContents] = useState(true);
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    const PAGE_URL = 'https://felixreyescontadores.com.mx/blog/pagos-gasolineras-casetas';
    const PAGE_TITLE = 'Pagos en Gasolineras y Casetas: pronto ya no se podrá pagar en efectivo | Félix Reyes Contadores';
    const PAGE_DESC = 'Acuerdo 177/2026 de la SHCP: pronto no se podrá pagar en efectivo en gasolineras y casetas. Conoce qué cambia y cómo prepararte.';
    const PAGE_IMAGE = 'https://felixreyescontadores.com.mx/pagos-gasolineras-casetas.webp';

    document.title = PAGE_TITLE;

    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('description', PAGE_DESC);
    setMeta('keywords', 'pagos gasolineras, pagos casetas, Acuerdo 177/2026, Ley de Economía Digital para Pagos Digitales y Electrónicos, pago electrónico, telepeaje, TAG IAVE PASE TeleVia, Félix Reyes Contadores');
    setMeta('og:title', PAGE_TITLE, true);
    setMeta('og:description', PAGE_DESC, true);
    setMeta('og:image', PAGE_IMAGE, true);
    setMeta('og:image:width', '1000', true);
    setMeta('og:image:height', '1000', true);
    setMeta('og:image:alt', 'Aviso importante: pagos en gasolineras y casetas, pronto ya no se podrá pagar en efectivo', true);
    setMeta('og:url', PAGE_URL, true);
    setMeta('og:type', 'article', true);
    setMeta('og:locale', 'es_MX', true);
    setMeta('article:published_time', '2026-11-27', true);
    setMeta('article:author', 'Félix Reyes Contadores', true);
    setMeta('article:section', 'Fiscal', true);
    setMeta('twitter:title', PAGE_TITLE);
    setMeta('twitter:description', PAGE_DESC);
    setMeta('twitter:image', PAGE_IMAGE);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
    const prevCanonical = canonical.href;
    canonical.setAttribute('href', PAGE_URL);

    const schema = document.createElement('script');
    schema.type = 'application/ld+json';
    schema.id = 'article-schema';
    schema.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      'headline': 'Pagos en Gasolineras y Casetas: pronto ya no se podrá pagar en efectivo',
      'description': PAGE_DESC,
      'image': PAGE_IMAGE,
      'datePublished': '2026-11-27',
      'dateModified': '2026-11-27',
      'author': { '@type': 'Organization', 'name': 'Félix Reyes Contadores', 'url': 'https://felixreyescontadores.com.mx' },
      'publisher': { '@type': 'Organization', 'name': 'Félix Reyes Contadores', 'logo': { '@type': 'ImageObject', 'url': 'https://felixreyescontadores.com.mx/favicon.png' } },
      'mainEntityOfPage': { '@type': 'WebPage', '@id': PAGE_URL },
      'inLanguage': 'es-MX',
      'keywords': 'pagos gasolineras, casetas, Acuerdo 177/2026, pagos digitales, telepeaje'
    });
    document.head.appendChild(schema);

    return () => {
      document.title = 'Félix Reyes Contadores - Servicios Contables y Fiscales Profesionales';
      canonical.setAttribute('href', prevCanonical);
      document.getElementById('article-schema')?.remove();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = (window.scrollY / documentHeight) * 100;
      setReadingProgress(scrolled);

      const footer = document.querySelector('footer');
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        const isNearFooter = footerRect.top < windowHeight;
        setShowTableOfContents(!isNearFooter);
      }

      const sections = tableOfContents.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(tableOfContents[i].id);
          setCurrentSectionIndex(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev' ? currentSectionIndex - 1 : currentSectionIndex + 1;
    if (newIndex >= 0 && newIndex < tableOfContents.length) {
      scrollToSection(tableOfContents[newIndex].id);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 md:pt-32 relative">
      {/* Barra de progreso de lectura */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-muted z-50">
        <motion.div
          className="h-full bg-primary"
          style={{ width: `${readingProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${readingProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-4 z-40 p-4 bg-primary text-white rounded-full shadow-2xl hover:bg-primary/90 transition-all hover:scale-110 active:scale-95"
          aria-label="Volver arriba"
        >
          <ChevronUp className="h-6 w-6" />
        </motion.button>
      )}

      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed bottom-8 left-4 z-40 lg:hidden p-4 bg-primary text-white rounded-full shadow-2xl hover:bg-primary/90 transition-all hover:scale-110 active:scale-95"
        aria-label="Tabla de contenidos"
      >
        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      <div className="fixed bottom-24 left-4 z-40 lg:hidden flex flex-col gap-2">
        {currentSectionIndex > 0 && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigateToSection('prev')}
            className="p-3 bg-background border-2 border-primary text-primary rounded-full shadow-lg hover:bg-primary hover:text-white transition-all"
            aria-label="Sección anterior"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </motion.button>
        )}
        {currentSectionIndex < tableOfContents.length - 1 && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigateToSection('next')}
            className="p-3 bg-background border-2 border-primary text-primary rounded-full shadow-lg hover:bg-primary hover:text-white transition-all"
            aria-label="Siguiente sección"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.button>
        )}
      </div>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Tabla de contenidos - Desktop sticky sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className={`fixed top-40 left-8 w-64 z-10 max-h-[calc(100vh-12rem)] overflow-y-auto bg-background/95 backdrop-blur-sm p-4 rounded-lg border border-border shadow-sm transition-opacity duration-300 ${
              showTableOfContents ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}>
              <h3 className="text-lg font-serif font-bold text-primary/90 mb-4">Contenido</h3>
              <nav className="space-y-2">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left text-sm px-3 py-2 rounded-md transition-colors ${
                      activeSection === item.id
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Mobile tabla de contenidos */}
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              className="fixed bottom-24 left-4 z-40 w-72 bg-background border border-border rounded-xl shadow-2xl p-4 lg:hidden"
            >
              <h3 className="text-lg font-serif font-bold text-primary/90 mb-3">Contenido</h3>
              <nav className="space-y-1">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left text-sm px-3 py-2 rounded-md transition-colors ${
                      activeSection === item.id
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}

          {/* Contenido principal */}
          <main className="lg:col-span-9">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6 }}
            >
              <Link
                to="/blog"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
              >
                <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Volver al blog
              </Link>

              {/* Header del artículo */}
              <div className="mb-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                    {post.category}
                  </span>
                  <span className="text-sm text-muted-foreground">{post.date}</span>
                  <span className="text-sm text-muted-foreground">·</span>
                  <span className="text-sm text-muted-foreground">{post.readTime}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight mb-4">
                  Pagos en Gasolineras y Casetas
                </h1>
                <p className="text-2xl font-serif text-primary font-semibold mb-6">
                  Aviso importante: pronto ya no se podrá pagar en efectivo
                </p>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  Este viernes <strong>27 de noviembre</strong> fue publicado el <strong>Acuerdo 177/2026</strong> de la Secretaría de Hacienda y Crédito Público, que determina los sectores estratégicos y actividades relevantes en términos del artículo 13 de la Ley de Economía Digital para Pagos Digitales y Electrónicos. <strong>Pronto ya no se va a poder pagar en efectivo en gasolineras y casetas.</strong>
                </p>
                {/* Portada: mismo formato que los demás posts (ancho completo, recorte al centro) */}
                {coverFailed ? (
                  <div
                    className="w-full aspect-video max-h-[500px] rounded-xl border border-dashed border-border bg-muted/40 flex flex-col items-center justify-center gap-3 text-muted-foreground"
                    role="img"
                    aria-label="Imagen de portada próximamente"
                  >
                    <Fuel className="h-10 w-10" />
                    <span className="text-sm">Imagen de portada próximamente</span>
                  </div>
                ) : (
                  <img
                    src="/pagos-gasolineras-casetas.webp"
                    alt="Aviso importante de Félix Reyes Contadores: pagos en gasolineras y casetas, pronto ya no se podrá pagar en efectivo, con terminal bancaria y pago con celular"
                    width={1000}
                    height={1000}
                    fetchPriority="high"
                    className="w-full h-auto max-h-[500px] object-cover rounded-xl shadow-lg"
                    onError={() => setCoverFailed(true)}
                  />
                )}
              </div>

              <div className="prose prose-lg max-w-none">

                {/* Aviso importante */}
                <motion.div
                  className="mb-12 flex gap-4 bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 rounded-r-lg p-5"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <AlertTriangle className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                  <div>
                    <h2 className="text-base font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400 mb-2">
                      Aviso importante
                    </h2>
                    <p className="text-sm md:text-base font-medium text-amber-900 dark:text-amber-100 leading-relaxed">
                      La eliminación de billetes y monedas <strong>no es inmediata</strong>. Las reglas específicas de cada sector, con su calendario de transición, aún deben publicarse. No esperes al último día: prepárate desde ahora.
                    </p>
                  </div>
                </motion.div>

                {/* Qué se publicó */}
                <motion.section
                  id="que-se-publico"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    ¿Qué se publicó?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    El <strong>Acuerdo 177/2026</strong> de la Secretaría de Hacienda y Crédito Público determina los <strong>sectores estratégicos y actividades relevantes</strong> a los que se refiere el artículo 13 de la <strong>Ley de Economía Digital para Pagos Digitales y Electrónicos</strong>.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Entre esas actividades se encuentran las <strong>gasolineras</strong> y las <strong>casetas de cobro</strong>, donde próximamente los pagos deberán hacerse por medios digitales o electrónicos.
                  </p>
                </motion.section>

                {/* Objetivo */}
                <motion.section
                  id="objetivo"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    Objetivo de la medida
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="bg-muted/40 rounded-lg p-5 border border-border/50">
                      <p className="font-semibold text-foreground mb-2">Gasolineras</p>
                      <p className="text-muted-foreground">
                        El gobierno busca combatir el comercio ilícito de combustibles y reducir los riesgos de seguridad asociados al manejo de efectivo.
                      </p>
                    </div>
                    <div className="bg-muted/40 rounded-lg p-5 border border-border/50">
                      <p className="font-semibold text-foreground mb-2">Casetas de cobro</p>
                      <p className="text-muted-foreground">
                        El objetivo principal es agilizar el tránsito y reducir filas.
                      </p>
                    </div>
                  </div>
                </motion.section>

                {/* Transición */}
                <motion.section
                  id="transicion"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    ¿Desde cuándo aplica?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Aunque el acuerdo entró en vigor este viernes, la eliminación de billetes y monedas <strong>no es inmediata</strong>.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Hacienda otorgó un plazo de <strong>15 días hábiles</strong> para que las autoridades competentes de cada sector emitan las reglas administrativas específicas, en las que se establecerán las condiciones, obligaciones y el calendario para realizar una <strong>transición gradual</strong>.
                  </p>
                </motion.section>

                {/* Formas de pago */}
                <motion.section
                  id="formas-pago"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    ¿Cómo se podrá pagar?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Una vez que se implemente la medida, los usuarios podrán pagar mediante:
                  </p>
                  <ul className="space-y-2">
                    {metodosPago.map((metodo) => (
                      <li key={metodo} className="flex items-center gap-3 text-muted-foreground">
                        <CreditCard className="h-5 w-5 shrink-0 text-primary" />
                        {metodo}
                      </li>
                    ))}
                  </ul>
                </motion.section>

                {/* Excepciones */}
                <motion.section
                  id="excepciones"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    ¿Habrá excepciones?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Conforme a la ley de la que emana, solo se permitirá aceptar efectivo o cheques ante <strong>contingencias extraordinarias</strong> que impidan <strong>técnicamente</strong> el cobro electrónico.
                  </p>
                  <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4">
                    <p className="text-muted-foreground font-medium">
                      El hecho de que un usuario <strong>no cuente con tarjeta o cuenta bancaria no se considerará una contingencia</strong>.
                    </p>
                  </div>
                </motion.section>

                {/* Recomendaciones */}
                <motion.section
                  id="recomendaciones"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    Recomendaciones
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Para evitar contratiempos cuando la medida entre en operación, te sugerimos lo siguiente:
                  </p>
                  <div className="space-y-4">
                    {recomendaciones.map((bloque) => (
                      <div key={bloque.group} className="border border-border/50 rounded-lg p-5">
                        <p className="font-semibold text-foreground mb-3">{bloque.group}</p>
                        <ul className="space-y-2">
                          {bloque.items.map((texto) => (
                            <li key={texto} className="flex gap-3 text-muted-foreground">
                              <span className="text-primary font-bold" aria-hidden="true">✓</span>
                              <span>{texto}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.section>

                {/* Conclusión */}
                <motion.section
                  id="conclusion"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    Conclusión
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    La transición será gradual, pero el rumbo es claro: <strong>pagos digitales y electrónicos</strong> en gasolineras y casetas.
                  </p>
                  <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4">
                    <p className="text-muted-foreground font-medium">
                      No esperes al último día. Lo mejor es estar preparados para los cambios.
                    </p>
                  </div>
                </motion.section>

                {/* CTA final */}
                <motion.div
                  className="mt-12 p-8 bg-primary/5 border border-primary/20 rounded-2xl text-center"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    ¿Tienes dudas sobre cómo te afecta esta medida?
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    En Félix Reyes Contadores te asesoramos para que tus gastos de combustible y casetas estén debidamente comprobados. Contáctanos para una consulta personalizada.
                  </p>
                  <Link
                    to="/contacto"
                    className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg"
                  >
                    Solicitar consulta
                  </Link>
                </motion.div>

              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default PagosGasolinerasCasetasPost;
