import { motion } from 'framer-motion';
import { ArrowLeft, ChevronUp, Menu, X, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const post = {
  title: 'Reformas Fiscales Aplicables para Morelos 2027',
  date: '29 de diciembre, 2026',
  readTime: '6 min de lectura',
  category: 'Fiscal',
};

const tableOfContents = [
  { id: 'impuestos-sin-aumento', title: 'I. Impuestos que no aumentarán' },
  { id: 'buzon', title: 'II. Buzón tributario estatal' },
  { id: 'exencion-nomina', title: 'III. Exención del impuesto sobre nómina' },
  { id: 'cedulares', title: 'IV. Impuestos cedulares sobre inmuebles' },
  { id: 'diversiones', title: 'V. Diversiones y espectáculos públicos' },
  { id: 'multas', title: 'VI. Multas y fiscalización' },
  { id: 'disposiciones', title: 'VII. Disposiciones relevantes' },
  { id: 'recomendaciones', title: 'Nuestras recomendaciones' },
];

const sinAumento = [
  { concepto: 'Impuesto sobre nómina', valor: 'Permanece en 3%' },
  { concepto: 'Cedular por arrendamiento de inmuebles', valor: 'Permanece en 3%' },
  { concepto: 'Cedular por enajenación de inmuebles', valor: 'Permanece en 3%' },
  { concepto: 'Impuesto por emisión de gases a la atmósfera', valor: 'Permanece en 0.88 UMA por tonelada' },
  { concepto: 'Refrendo vehicular', valor: 'No hay incremento' },
];

const noAprobados = [
  'Cedular por actividades empresariales',
  'Cedular por servicios profesionales',
];

const arrendamiento = [
  { concepto: 'Tasa del impuesto cedular', valor: '3% sobre la base gravable' },
  { concepto: 'Retención por personas morales con domicilio fiscal en Morelos', valor: '1.5% sobre el monto de los pagos, sin deducción alguna' },
  { concepto: 'Declaración mensual', valor: 'A más tardar el día 20 del mes siguiente' },
  { concepto: 'Declaración anual', valor: 'A más tardar el 3 de mayo del año siguiente' },
  { concepto: 'Declaraciones sin impuesto a cargo', valor: 'Obligatorias hasta presentar los avisos que correspondan' },
];

const multas = [
  { concepto: 'Resistirse a visitas o no proporcionar información requerida', valor: '112.50 a 224.50' },
  { concepto: 'No conservar documentación dejada en calidad de depositario', valor: '37.50 a 187.00' },
  { concepto: 'No atender requerimientos para determinadas medidas de apremio', valor: '100 a 200' },
  { concepto: 'No habilitar o actualizar el buzón tributario estatal', valor: '100 a 200' },
];

const recomendaciones = [
  'Habilitar el buzón tributario estatal y mantener actualizados los medios de contacto.',
  'Revisar las obligaciones fiscales, retenciones y exenciones correspondientes a cada actividad económica.',
  'Cumplir oportunamente con la presentación de declaraciones.',
  'Conservar la documentación que acredite el cumplimiento de las obligaciones fiscales.',
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

type DataTableProps = {
  caption: string;
  headers: [string, string];
  rows: { concepto: string; valor: string }[];
};

const DataTable = ({ caption, headers, rows }: DataTableProps) => (
  <div className="overflow-x-auto rounded-lg border border-border/50">
    <table className="w-full text-left text-sm md:text-base">
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-primary/10 text-foreground">
        <tr>
          <th scope="col" className="px-4 py-3 font-semibold">{headers[0]}</th>
          <th scope="col" className="px-4 py-3 font-semibold">{headers[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((fila) => (
          <tr key={fila.concepto} className="border-t border-border/50 even:bg-muted/30">
            <th scope="row" className="px-4 py-3 font-normal text-muted-foreground">{fila.concepto}</th>
            <td className="px-4 py-3 text-foreground">{fila.valor}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ReformasFiscalesMorelos2027Post = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [readingProgress, setReadingProgress] = useState(0);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [showTableOfContents, setShowTableOfContents] = useState(true);

  useEffect(() => {
    const PAGE_URL = 'https://felixreyescontadores.com.mx/blog/reformas-fiscales-morelos-2027';
    const PAGE_TITLE = 'Reformas Fiscales Aplicables para Morelos 2027: decretos 2712 y 2713 | Félix Reyes Contadores';
    const PAGE_DESC = 'Resumen de los decretos 2712 y 2713 del Periódico Oficial Tierra y Libertad: impuestos que no aumentan, buzón tributario estatal, cedulares de inmuebles, multas y recomendaciones para Morelos 2027.';
    const PAGE_IMAGE = 'https://felixreyescontadores.com.mx/reformas-fiscales-morelos-2027.webp';

    document.title = PAGE_TITLE;

    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('description', PAGE_DESC);
    setMeta('keywords', 'reformas fiscales Morelos 2027, decretos 2712 y 2713, Periódico Oficial Tierra y Libertad, buzón tributario estatal Morelos, impuesto sobre nómina Morelos, cedular arrendamiento inmuebles Morelos, impuestos estatales 2027, Félix Reyes Contadores');
    setMeta('og:title', PAGE_TITLE, true);
    setMeta('og:description', PAGE_DESC, true);
    setMeta('og:image', PAGE_IMAGE, true);
    setMeta('og:image:width', '1000', true);
    setMeta('og:image:height', '1000', true);
    setMeta('og:image:alt', 'Reformas fiscales aplicables para Morelos 2027, con la catedral de Cuernavaca al fondo', true);
    setMeta('og:url', PAGE_URL, true);
    setMeta('og:type', 'article', true);
    setMeta('og:locale', 'es_MX', true);
    setMeta('article:published_time', '2026-12-29', true);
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
      'headline': 'Reformas Fiscales Aplicables para Morelos 2027',
      'description': PAGE_DESC,
      'image': PAGE_IMAGE,
      'datePublished': '2026-12-29',
      'dateModified': '2026-12-29',
      'author': { '@type': 'Organization', 'name': 'Félix Reyes Contadores', 'url': 'https://felixreyescontadores.com.mx' },
      'publisher': { '@type': 'Organization', 'name': 'Félix Reyes Contadores', 'logo': { '@type': 'ImageObject', 'url': 'https://felixreyescontadores.com.mx/favicon.png' } },
      'mainEntityOfPage': { '@type': 'WebPage', '@id': PAGE_URL },
      'inLanguage': 'es-MX',
      'keywords': 'reformas fiscales Morelos 2027, decretos 2712 y 2713, buzón tributario estatal, impuestos cedulares, impuesto sobre nómina'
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
                  Reformas Fiscales Aplicables para Morelos 2027
                </h1>
                <p className="text-2xl font-serif text-primary font-semibold mb-6">
                  Boletín: decretos 2712 y 2713 del Periódico Oficial
                </p>
                <p className="text-xl text-muted-foreground leading-relaxed mb-4">
                  El pasado <strong>28 de diciembre de 2026</strong> se publicaron los <strong>decretos 2712 y 2713</strong> en el Periódico Oficial <em>Tierra y Libertad</em>.
                </p>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  Las reformas aprobadas fortalecen la recaudación, los controles fiscales y el cumplimiento de las obligaciones administrativas de los contribuyentes. El <strong>Decreto 2712 entrará en vigor el 1 de enero de 2027</strong>.
                </p>
                <img
                  src="/reformas-fiscales-morelos-2027.webp"
                  alt="Reformas fiscales aplicables para Morelos 2027, con la catedral de Cuernavaca al fondo"
                  width={1000}
                  height={1000}
                  fetchPriority="high"
                  className="w-full h-auto max-h-[500px] object-cover rounded-xl shadow-lg"
                />
              </div>

              <div className="prose prose-lg max-w-none">

                {/* I. Impuestos que no aumentarán */}
                <motion.section
                  id="impuestos-sin-aumento"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    I. Impuestos que no aumentarán
                  </h2>
                  <DataTable
                    caption="Impuestos y derechos estatales que no aumentan en 2027"
                    headers={['Concepto', '2027']}
                    rows={sinAumento}
                  />
                  <div className="mt-6 bg-primary/5 border-l-4 border-primary rounded-r-lg p-4">
                    <p className="font-semibold text-foreground mb-2">Impuestos no aprobados</p>
                    <ul className="space-y-1">
                      {noAprobados.map((texto) => (
                        <li key={texto} className="flex gap-3 text-muted-foreground">
                          <span className="text-primary font-bold" aria-hidden="true">•</span>
                          <span>{texto}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.section>

                {/* II. Buzón tributario estatal */}
                <motion.section
                  id="buzon"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    II. Buzón tributario estatal
                  </h2>
                  <ul className="space-y-3 mb-6">
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold" aria-hidden="true">•</span>
                      <span>Se establecen multas de <strong>100 a 200 UMA</strong> por no habilitar el buzón tributario estatal o no registrar y actualizar los medios de contacto.</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold" aria-hidden="true">•</span>
                      <span>Los contribuyentes tendrán un periodo de transición de <strong>seis meses</strong>, por lo que se prevé la aplicación de sanciones a partir de <strong>julio de 2027</strong>.</span>
                    </li>
                  </ul>
                  <div className="flex gap-4 bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 rounded-r-lg p-5">
                    <AlertTriangle className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                    <p className="text-sm md:text-base font-medium text-amber-900 dark:text-amber-100 leading-relaxed">
                      El buzón estatal es <strong>independiente del buzón del SAT</strong>. Conoce cómo funciona en nuestro artículo{' '}
                      <Link to="/blog/buzon-tributario-estatal-morelos" className="font-semibold underline hover:no-underline">
                        Nuevo Buzón Tributario Estatal de Morelos
                      </Link>.
                    </p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mt-6">
                    Portal oficial:{' '}
                    <a
                      href="https://buzon-tributario.morelos.gob.mx/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-semibold hover:underline"
                    >
                      Buzón Tributario Estatal de Morelos
                    </a>.
                  </p>
                </motion.section>

                {/* III. Exención del impuesto sobre nómina */}
                <motion.section
                  id="exencion-nomina"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    III. Exención del impuesto sobre nómina
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Las instituciones sin fines de lucro comprendidas en las disposiciones de asistencia social deberán <strong>solicitar nuevamente su autorización de exención</strong>. Las autorizaciones anteriores quedarán sin efectos a partir del <strong>1 de enero de 2027</strong> y las nuevas tendrán una vigencia de dos años.
                  </p>
                </motion.section>

                {/* IV. Impuestos cedulares sobre inmuebles */}
                <motion.section
                  id="cedulares"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    IV. Impuestos cedulares sobre inmuebles
                  </h2>

                  <h3 className="text-xl font-serif font-bold text-primary mb-4">Arrendamiento de inmuebles</h3>
                  <DataTable
                    caption="Disposiciones del impuesto cedular por arrendamiento de inmuebles"
                    headers={['Concepto', 'Disposición']}
                    rows={arrendamiento}
                  />
                  <p className="text-muted-foreground leading-relaxed mt-6 mb-10">
                    Las declaraciones deberán presentarse incluso cuando no exista impuesto a cargo, hasta presentar los avisos correspondientes. El comprobante fiscal podrá sustituir la constancia de retención cuando cumpla los requisitos legales, <strong>sin eliminar la obligación de retener y enterar el impuesto</strong>.
                  </p>

                  <h3 className="text-xl font-serif font-bold text-primary mb-4">Enajenación de inmuebles</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Se mantiene la tasa del <strong>3%</strong> y el plazo de entero de <strong>15 días hábiles</strong>. Se refuerzan las obligaciones de los fedatarios públicos y los controles para la autorización de escrituras y el registro de transmisiones de dominio.
                  </p>
                </motion.section>

                {/* V. Diversiones y espectáculos públicos */}
                <motion.section
                  id="diversiones"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    V. Diversiones y espectáculos públicos
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Se precisan las actividades recreativas, deportivas y de entretenimiento sujetas a tributación, incluyendo aquellas comercializadas mediante plataformas digitales. Las plataformas, intermediarios y boleteras deberán emitir las constancias de retención a más tardar el <strong>día 10</strong> y enterar las retenciones el <strong>día 17</strong> del mes siguiente al evento.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Por su parte, las plataformas digitales de transporte deberán cubrir un aprovechamiento del <strong>1.5%</strong> sobre el valor de cada viaje realizado en Morelos, sin incluir IVA, a más tardar el día 17 del mes siguiente, además de un derecho anual de <strong>18 UMA por vehículo</strong>.
                  </p>
                </motion.section>

                {/* VI. Multas y fiscalización */}
                <motion.section
                  id="multas"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    VI. Multas y fiscalización
                  </h2>
                  <DataTable
                    caption="Multas en UMA por infracciones en materia de fiscalización"
                    headers={['Infracción', 'Multa (UMA)']}
                    rows={multas}
                  />
                </motion.section>

                {/* VII. Disposiciones relevantes */}
                <motion.section
                  id="disposiciones"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    VII. Disposiciones relevantes
                  </h2>
                  <div className="space-y-4">
                    <div className="bg-muted/40 rounded-lg p-5 border border-border/50">
                      <p className="font-semibold text-foreground mb-2">Prescripción de créditos fiscales</p>
                      <p className="text-muted-foreground">
                        Se mantiene el plazo general de cinco años y se establece un límite máximo de diez años, sin considerar los periodos de suspensión legal. Este límite aplica a créditos exigibles a partir del 1 de enero de 2019.
                      </p>
                    </div>
                    <div className="bg-muted/40 rounded-lg p-5 border border-border/50">
                      <p className="font-semibold text-foreground mb-2">Derechos y trámites</p>
                      <p className="text-muted-foreground">
                        Se actualizan diversas cuotas relacionadas con servicios y trámites estatales, por lo que se recomienda consultar las tarifas vigentes.
                      </p>
                    </div>
                    <div className="bg-muted/40 rounded-lg p-5 border border-border/50">
                      <p className="font-semibold text-foreground mb-2">Presupuesto de Egresos 2027</p>
                      <p className="text-muted-foreground">
                        Se aprobó un presupuesto de <strong>$42,694,327,423.00</strong>, cuya estimación de ingresos no contempla nuevo endeudamiento público.
                      </p>
                    </div>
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
                    Nuestras recomendaciones
                  </h2>
                  <ul className="space-y-2">
                    {recomendaciones.map((texto) => (
                      <li key={texto} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary font-bold" aria-hidden="true">✓</span>
                        <span>{texto}</span>
                      </li>
                    ))}
                  </ul>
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
                    ¿Tienes dudas sobre las obligaciones estatales en Morelos?
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    En Félix Reyes Contadores te asesoramos para cumplir en tiempo y forma con tus obligaciones fiscales estatales. Contáctanos para una consulta personalizada.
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

export default ReformasFiscalesMorelos2027Post;
