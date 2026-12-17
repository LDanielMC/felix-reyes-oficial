import { motion } from 'framer-motion';
import { ArrowLeft, ChevronUp, Menu, X, AlertTriangle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const post = {
  title: 'Jornada Laboral 2027: Registro Electrónico Obligatorio',
  date: '17 de diciembre, 2026',
  readTime: '5 min de lectura',
  category: 'Laboral',
};

const tableOfContents = [
  { id: 'que-se-publico', title: '¿Qué se publicó?' },
  { id: 'contenido-registro', title: '¿Qué debe contener el registro?' },
  { id: 'obligaciones', title: 'Obligaciones de las empresas' },
  { id: 'plazos', title: 'Plazos según el tamaño de empresa' },
  { id: 'excepciones', title: '¿Quiénes están exentos?' },
  { id: 'recomendaciones', title: 'Recomendaciones' },
  { id: 'conclusion', title: 'Conclusión' },
];

const contenidoRegistro = [
  'Fecha y hora de entrada y salida de cada trabajador.',
  'Horas ordinarias y extraordinarias laboradas.',
  'Incidencias y, en su caso, periodos de descanso.',
  'Datos de identificación del patrón y del trabajador.',
];

const obligaciones = [
  'Implementar sistemas electrónicos que garanticen la seguridad, integridad e inalterabilidad de la información.',
  'Adecuar los contratos individuales y, en su caso, colectivos de trabajo.',
  'Capacitar a sus trabajadores en el uso de los sistemas electrónicos.',
  'Conservar los registros del último año y durante un año posterior a la terminación de la relación laboral.',
  'Garantizar la protección de los datos personales de sus trabajadores.',
  'Proporcionar los registros electrónicos cuando sean requeridos por la autoridad laboral.',
];

const plazos = [
  { tamano: 'Grandes', trabajadores: '251 o más', fecha: '1 de mayo de 2027' },
  { tamano: 'Medianas', trabajadores: 'De 51 a 250', fecha: '1 de enero de 2029' },
  { tamano: 'Pequeñas', trabajadores: 'De 11 a 50', fecha: '1 de enero de 2030' },
  { tamano: 'Microempresas', trabajadores: 'De 1 a 10', fecha: 'Exentas' },
];

const excepciones = [
  'Personal de confianza, directores, gerentes, administradores, contralores, auditores, jefes de departamento y supervisores de área, en función de su autonomía efectiva para organizar su jornada laboral.',
  'Agentes de comercio, seguros, vendedores y promotores que desarrollen sus actividades fuera del domicilio del patrón.',
  'Trabajadores del autotransporte, industria familiar, trabajadores a domicilio y otras actividades expresamente señaladas en las disposiciones.',
];

const recomendaciones = [
  'Identificar la fecha en que deberán dar cumplimiento a esta nueva obligación.',
  'Comenzar oportunamente la revisión de sus sistemas de control de asistencia.',
  'Presupuestar las inversiones tecnológicas que, en su caso, resulten necesarias.',
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const JornadaLaboral2027Post = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [readingProgress, setReadingProgress] = useState(0);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [showTableOfContents, setShowTableOfContents] = useState(true);

  useEffect(() => {
    const PAGE_URL = 'https://felixreyescontadores.com.mx/blog/jornada-laboral-2027';
    const PAGE_TITLE = 'Registro Electrónico de la Jornada Laboral 2027: obligaciones y plazos | Félix Reyes Contadores';
    const PAGE_DESC = 'La STPS publicó en el DOF las disposiciones para el registro electrónico de la jornada laboral, vigentes desde el 1 de enero de 2027. Conoce plazos por tamaño de empresa, excepciones y obligaciones.';
    const PAGE_IMAGE = 'https://felixreyescontadores.com.mx/jornada-laboral-2027.webp';

    document.title = PAGE_TITLE;

    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('description', PAGE_DESC);
    setMeta('keywords', 'registro electrónico jornada laboral, jornada laboral 2027, artículo 132 fracción XXXIV Ley Federal del Trabajo, STPS DOF, jornada de 40 horas, control de asistencia, horas extraordinarias, obligaciones patronales, Félix Reyes Contadores');
    setMeta('og:title', PAGE_TITLE, true);
    setMeta('og:description', PAGE_DESC, true);
    setMeta('og:image', PAGE_IMAGE, true);
    setMeta('og:image:width', '1000', true);
    setMeta('og:image:height', '1000', true);
    setMeta('og:image:alt', 'Registro electrónico de la jornada laboral 2027, obligatorio a partir del 1 de enero de 2027', true);
    setMeta('og:url', PAGE_URL, true);
    setMeta('og:type', 'article', true);
    setMeta('og:locale', 'es_MX', true);
    setMeta('article:published_time', '2026-12-17', true);
    setMeta('article:author', 'Félix Reyes Contadores', true);
    setMeta('article:section', 'Laboral', true);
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
      'headline': 'Registro Electrónico de la Jornada Laboral 2027: obligaciones y plazos',
      'description': PAGE_DESC,
      'image': PAGE_IMAGE,
      'datePublished': '2026-12-17',
      'dateModified': '2026-12-17',
      'author': { '@type': 'Organization', 'name': 'Félix Reyes Contadores', 'url': 'https://felixreyescontadores.com.mx' },
      'publisher': { '@type': 'Organization', 'name': 'Félix Reyes Contadores', 'logo': { '@type': 'ImageObject', 'url': 'https://felixreyescontadores.com.mx/favicon.png' } },
      'mainEntityOfPage': { '@type': 'WebPage', '@id': PAGE_URL },
      'inLanguage': 'es-MX',
      'keywords': 'registro electrónico jornada laboral, jornada laboral 2027, STPS, Ley Federal del Trabajo, control de asistencia'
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
                  Jornada Laboral 2027
                </h1>
                <p className="text-2xl font-serif text-primary font-semibold mb-6">
                  Obligatorio: Registro Electrónico de la Jornada Laboral
                </p>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  Este miércoles <strong>16 de diciembre</strong> se publicaron en el Diario Oficial de la Federación las disposiciones de carácter general emitidas por la Secretaría del Trabajo y Previsión Social, que regulan la <strong>obligación de registrar electrónicamente la jornada laboral de los trabajadores</strong>, en cumplimiento del artículo 132, fracción XXXIV de la Ley Federal del Trabajo.
                </p>
                <img
                  src="/jornada-laboral-2027.webp"
                  alt="Registro electrónico de la jornada laboral 2027: obligación para patrones a partir del 1 de enero de 2027, con mazo y balanza de justicia"
                  width={1000}
                  height={1000}
                  fetchPriority="high"
                  className="w-full h-auto max-h-[500px] object-cover rounded-xl shadow-lg"
                />
              </div>

              <div className="prose prose-lg max-w-none">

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
                    Las disposiciones de carácter general de la STPS regulan la obligación de registrar electrónicamente la jornada laboral de los trabajadores, conforme al <strong>artículo 132, fracción XXXIV de la Ley Federal del Trabajo</strong>.
                  </p>
                  <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4 mb-4">
                    <p className="text-muted-foreground font-medium">
                      Entrarán en vigor el <strong>1 de enero de 2027</strong>, como parte de la reforma laboral que contempla la reducción gradual de la jornada de 48 a 40 horas semanales.
                    </p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Si quieres conocer el contexto de la reforma, consulta nuestro artículo{' '}
                    <Link to="/blog/reforma-laboral-2026" className="text-primary font-semibold hover:underline">
                      Reforma a la Ley Federal del Trabajo 2026
                    </Link>.
                  </p>
                </motion.section>

                {/* Contenido del registro */}
                <motion.section
                  id="contenido-registro"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    ¿Qué debe contener el registro?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    La información que deberá contener el registro electrónico es la siguiente:
                  </p>
                  <ul className="space-y-2">
                    {contenidoRegistro.map((texto) => (
                      <li key={texto} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary font-bold" aria-hidden="true">✓</span>
                        <span>{texto}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>

                {/* Obligaciones */}
                <motion.section
                  id="obligaciones"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    Obligaciones de las empresas
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Las empresas sujetas a esta disposición deberán:
                  </p>
                  <ul className="space-y-2">
                    {obligaciones.map((texto) => (
                      <li key={texto} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary font-bold" aria-hidden="true">✓</span>
                        <span>{texto}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>

                {/* Plazos */}
                <motion.section
                  id="plazos"
                  className="scroll-mt-32 mb-12"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-6 scroll-mt-32">
                    Plazos según el tamaño de empresa
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    La autoridad ha establecido diferentes plazos para el cumplimiento de esta obligación, dependiendo del número de trabajadores:
                  </p>
                  <div className="overflow-x-auto rounded-lg border border-border/50">
                    <table className="w-full text-left text-sm md:text-base">
                      <caption className="sr-only">Fechas de implementación del registro electrónico de la jornada laboral por tamaño de empresa</caption>
                      <thead className="bg-primary/10 text-foreground">
                        <tr>
                          <th scope="col" className="px-4 py-3 font-semibold">Tamaño de empresa</th>
                          <th scope="col" className="px-4 py-3 font-semibold">Trabajadores</th>
                          <th scope="col" className="px-4 py-3 font-semibold">Fecha de implementación</th>
                        </tr>
                      </thead>
                      <tbody>
                        {plazos.map((fila) => (
                          <tr key={fila.tamano} className="border-t border-border/50 even:bg-muted/30">
                            <th scope="row" className="px-4 py-3 font-semibold text-foreground">{fila.tamano}</th>
                            <td className="px-4 py-3 text-muted-foreground">{fila.trabajadores}</td>
                            <td className={`px-4 py-3 ${fila.fecha === 'Exentas' ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>{fila.fecha}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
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
                    ¿Quiénes están exentos?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Además de las microempresas, las disposiciones <strong>contemplan excepciones</strong> para determinadas actividades y categorías de trabajadores, entre las que destacan:
                  </p>
                  <ul className="space-y-2 mb-6">
                    {excepciones.map((texto) => (
                      <li key={texto} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary font-bold" aria-hidden="true">✓</span>
                        <span>{texto}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 rounded-r-lg p-5">
                    <AlertTriangle className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                    <p className="text-sm md:text-base font-medium text-amber-900 dark:text-amber-100 leading-relaxed">
                      Es importante precisar que estas excepciones <strong>no eximen a los patrones del cumplimiento de las demás obligaciones legales en materia de jornada laboral, descansos, pago de horas extraordinarias y conservación documental.</strong> Las empresas exentas pueden adoptar el sistema voluntariamente.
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
                  <ul className="space-y-2 mb-6">
                    {recomendaciones.map((texto) => (
                      <li key={texto} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary font-bold" aria-hidden="true">✓</span>
                        <span>{texto}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 bg-primary/5 border-l-4 border-primary rounded-r-lg p-4">
                    <Clock className="h-6 w-6 shrink-0 text-primary mt-0.5" />
                    <p className="text-muted-foreground font-medium">
                      Será de <strong>especial importancia</strong> que los registros electrónicos de las jornadas laborales sean congruentes con las incidencias reportadas para el procesamiento y timbrado de sus nóminas, particularmente en lo relativo a las horas extraordinarias.
                    </p>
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
                  <p className="text-muted-foreground leading-relaxed">
                    El registro electrónico de la jornada laboral será obligatorio de forma escalonada, comenzando por las empresas grandes el <strong>1 de mayo de 2027</strong>. Identificar tu fecha de cumplimiento, revisar tus sistemas de control de asistencia y alinear el registro con tu nómina te permitirá llegar preparado y evitar contingencias.
                  </p>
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
                    ¿Tu empresa está lista para el registro electrónico de jornada?
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    En Félix Reyes Contadores te asesoramos para identificar tu fecha de cumplimiento y alinear el registro de jornada con tu nómina. Contáctanos para una consulta personalizada.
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

export default JornadaLaboral2027Post;
