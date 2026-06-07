import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const loveTranslations = [
  { language: 'Espanol', text: 'Te amo' },
  { language: 'English', text: 'I love you' },
  { language: 'Francais', text: "Je t'aime" },
  { language: 'Italiano', text: 'Ti amo' },
  { language: 'Portugues', text: 'Eu te amo' },
  { language: 'Deutsch', text: 'Ich liebe dich' },
  { language: 'Nederlands', text: 'Ik hou van jou' },
  { language: 'Catala', text: "T'estimo" },
  { language: 'Galego', text: 'Eu amote' },
  { language: 'Euskara', text: 'Maite zaitut' },
  { language: 'Polski', text: 'Kocham cie' },
  { language: 'Romana', text: 'Te iubesc' },
  { language: 'Svenska', text: 'Jag alskar dig' },
  { language: 'Norsk', text: 'Jeg elsker deg' },
  { language: 'Dansk', text: 'Jeg elsker dig' },
  { language: 'Suomi', text: 'Rakastan sinua' },
  { language: 'Cestina', text: 'Miluji te' },
  { language: 'Slovencina', text: 'Lubim ta' },
  { language: 'Magyar', text: 'Szeretlek' },
  { language: 'Hrvatski', text: 'Volim te' },
  { language: 'Srpski', text: 'Volim te' },
  { language: 'Slovenscina', text: 'Ljubim te' },
  { language: 'Russkiy', text: 'Ya tebya lyublyu' },
  { language: 'Ukrainska', text: 'Ya tebe kokhayu' },
  { language: 'Turkce', text: 'Seni seviyorum' },
  { language: 'Ellinika', text: 'Se agapo' },
  { language: 'Hebrew', text: 'Ani ohev otakh' },
  { language: 'Arabic', text: 'Uhibbuki' },
  { language: 'Hindi', text: 'Main tumse pyar karta hoon' },
  { language: 'Bengali', text: 'Ami tomake bhalobashi' },
  { language: 'Punjabi', text: 'Main tenu pyar karda haan' },
  { language: 'Urdu', text: 'Main tum se mohabbat karta hoon' },
  { language: 'Persian', text: 'Dooset daram' },
  { language: 'Swahili', text: 'Nakupenda' },
  { language: 'Afrikaans', text: 'Ek het jou lief' },
  { language: 'Zulu', text: 'Ngiyakuthanda' },
  { language: 'Amharic', text: 'Ewedihalehu' },
  { language: 'Chinese', text: 'Wo ai ni' },
  { language: 'Japanese', text: 'Aishiteru' },
  { language: 'Korean', text: 'Saranghae' },
  { language: 'Thai', text: 'Chan rak khun' },
  { language: 'Vietnamese', text: 'Anh yeu em' },
  { language: 'Indonesian', text: 'Aku cinta padamu' },
  { language: 'Malay', text: 'Saya cinta padamu' },
  { language: 'Tagalog', text: 'Mahal kita' },
  { language: 'Maori', text: 'Aroha ahau ki a koe' },
  { language: 'Hawaiian', text: 'Aloha wau ia oe' },
]

const galleryItems = [
  {
    src: '/photos/hero-dog.jpg',
    alt: 'Ustedes dos abrazados en casa, compartiendo un momento tierno con su perrito.',
    className: 'md:col-span-2 md:row-span-2',
    label: 'Nuestro rincon',
  },
  {
    src: '/photos/white-date.jpg',
    alt: 'Una salida tranquila juntos, de esas que se sienten ligeras y especiales.',
    className: 'md:row-span-2',
    label: 'Citas bonitas',
  },
  {
    src: '/photos/lights-kiss.jpg',
    alt: 'Un beso bajo las luces, en una noche que parece quedarse encendida.',
    className: 'md:col-span-2',
    label: 'Luces y besos',
  },
  {
    src: '/photos/ice-cream.jpg',
    alt: 'Una tarde compartiendo algo dulce, con esa complicidad que se nota sin hablar.',
    className: '',
    label: 'Dulce compania',
  },
  {
    src: '/photos/sunset-couple.jpg',
    alt: 'Los dos juntos viendo caer la tarde, envueltos en la luz tibia del atardecer.',
    className: 'md:col-span-2',
    label: 'Tardes que abrazan',
  },
  {
    src: '/photos/dog-kiss.jpg',
    alt: 'Un instante espontaneo y divertido con su perrito robandose parte del amor.',
    className: '',
    label: 'Amor con travesuras',
  },
]

const portraitMoments = [
  {
    src: '/photos/brown-portrait.jpg',
    alt: 'Ella sonriendo con una calma preciosa, iluminada por un ambiente calido y especial.',
    title: 'Tu luz tambien cuenta la historia',
    copy:
      'Hay fotos que no solo muestran un rostro: muestran la ternura con la que alguien puede habitar tu vida.',
  },
  {
    src: '/photos/mirror-soft.jpg',
    alt: 'Los dos frente al espejo, cerquita, como si el mundo se hubiera quedado en silencio.',
    title: 'Lo suave tambien puede ser inmenso',
    copy:
      'No hace falta exagerar nada cuando el carino ya se nota en la forma en que se miran y se quedan cerca.',
  },
  {
    src: '/photos/ring.jpg',
    alt: 'Ella levantando la mano con una sonrisa suave, celebrando un detalle que vale mucho.',
    title: 'Los detalles guardan promesas',
    copy:
      'A veces el amor se deja ver asi: en un gesto pequeno, en una alegria tranquila, en algo simple que se vuelve inolvidable.',
  },
]

const notes = [
  'Contigo entendi que el amor tambien vive en lo sencillo: en quedarnos cerquita, en reirnos de nada y en sentir paz.',
  'Cada foto guarda algo que no quiero olvidar: tu ternura, tu luz y lo bien que se siente compartir la vida contigo.',
  'Si algun dia me faltan palabras, quiero que estas imagenes sigan diciendo por mi cuanto te amo.',
]

const stats = [
  { value: '12+', label: 'recuerdos juntitos' },
  { value: '4', label: 'momentos que amo' },
  { value: '1', label: 'dedicatoria para ti' },
]

const sparkleBursts = [
  { top: '10%', left: '12%', delay: 0.05, size: 'h-7 w-7' },
  { top: '18%', right: '16%', delay: 0.16, size: 'h-5 w-5' },
  { top: '33%', left: '48%', delay: 0.28, size: 'h-6 w-6' },
  { bottom: '28%', left: '9%', delay: 0.38, size: 'h-8 w-8' },
  { bottom: '20%', right: '12%', delay: 0.48, size: 'h-6 w-6' },
  { top: '58%', right: '38%', delay: 0.58, size: 'h-4 w-4' },
]

const revealUp = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
}

function buildFloatingTranslations() {
  return loveTranslations
    .slice(0, 10)
    .sort(() => Math.random() - 0.5)
    .map((translation, index) => ({
      ...translation,
      id: `${translation.language}-${index}`,
      top: `${12 + Math.random() * 70}%`,
      left: `${8 + Math.random() * 74}%`,
      delay: index * 0.16,
      rotate: -12 + Math.random() * 24,
    }))
}

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  const openPhoto = (photo) => {
    setSelectedPhoto({
      ...photo,
      floatingTranslations: buildFloatingTranslations(),
    })
  }

  useEffect(() => {
    if (!selectedPhoto) {
      document.body.style.overflow = ''
      return undefined
    }

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedPhoto])

  return (
    <main id="top" className="relative overflow-hidden bg-[var(--ink)] text-[var(--sand)]">
      <div className="glow glow-top" aria-hidden="true" />
      <div className="glow glow-middle" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <section className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-5 pb-16 pt-8 sm:px-8 lg:px-10">
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="relative z-10"
          >
            <motion.div variants={revealUp} className="mb-5 inline-flex">
              <span className="glass-pill">para ti, con todo mi amor</span>
            </motion.div>

            <motion.h1
              variants={revealUp}
              className="max-w-4xl font-[var(--font-display)] text-5xl leading-[0.92] tracking-[-0.05em] text-[var(--cream)] sm:text-6xl lg:text-8xl"
            >
              Eres ese lugar bonito al que mi corazon siempre quiere volver.
            </motion.h1>

            <motion.p
              variants={revealUp}
              className="mt-6 max-w-2xl text-base leading-7 text-[color:rgba(245,237,226,0.76)] sm:text-lg"
            >
              Hice este espacio para recordarte lo mucho que amo cada momento contigo.
              Lo que vivimos en casa, en las salidas, en las risas pequenas y en los
              abrazos tranquilos. Todo aqui habla un poquito de nosotros, pero sobre
              todo habla de lo feliz que me haces.
            </motion.p>

            <motion.div
              variants={revealUp}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <a className="hero-button hero-button-primary" href="#galeria">
                Ver nuestros recuerdos
              </a>
              <a className="hero-button hero-button-secondary" href="#cierre">
                Leer mi dedicatoria
              </a>
            </motion.div>

            <motion.div
              variants={revealUp}
              className="mt-10 grid gap-4 sm:grid-cols-3"
            >
              {stats.map((item) => (
                <div key={item.label} className="glass-card rounded-[1.75rem] p-5 text-left">
                  <div className="font-[var(--font-display)] text-4xl text-[var(--cream)]">
                    {item.value}
                  </div>
                  <p className="mt-1 text-sm uppercase tracking-[0.24em] text-[color:rgba(245,237,226,0.52)]">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -left-6 top-10 hidden h-32 w-32 rounded-full bg-[rgba(212,161,116,0.18)] blur-3xl md:block" />
            <div className="absolute -bottom-2 right-0 h-40 w-40 rounded-full bg-[rgba(236,217,194,0.12)] blur-3xl" />

            <button
              type="button"
              onClick={() =>
                openPhoto({
                  src: '/photos/hero-dog.jpg',
                  alt: 'Ustedes en casa, abrazados con su perrito, en una escena llena de ternura cotidiana.',
                })
              }
              className="photo-shell rotate-[-4deg] cursor-pointer text-left transition duration-300 hover:scale-[1.01]"
              aria-label="Abrir dedicatoria sobre esta foto"
            >
              <img
                src="/photos/hero-dog.jpg"
                alt="Ustedes en casa, abrazados con su perrito, en una escena llena de ternura cotidiana."
                className="h-[28rem] w-full rounded-[2rem] object-cover sm:h-[34rem]"
              />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 40, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card absolute -bottom-8 -left-2 max-w-[15rem] rounded-[1.75rem] p-4 sm:left-auto sm:right-[-1rem]"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[color:rgba(245,237,226,0.48)]">
                uno de mis favoritos
              </p>
              <p className="mt-3 font-[var(--font-display)] text-2xl leading-6 text-[var(--cream)]">
                Una foto que me recuerda lo bonito que es coincidir contigo en esta vida.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36, x: -12, rotate: 6 }}
              animate={{ opacity: 1, y: 0, x: 0, rotate: 6 }}
              transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -right-3 top-8 hidden w-40 rounded-[1.5rem] border border-white/10 bg-[rgba(255,255,255,0.08)] p-2 shadow-2xl backdrop-blur md:block"
            >
              <button
                type="button"
                onClick={() =>
                  openPhoto({
                    src: '/photos/white-date.jpg',
                    alt: 'Una foto de ustedes dos en una salida tranquila, con esa complicidad que se nota al instante.',
                  })
                }
                className="block w-full cursor-pointer"
                aria-label="Abrir dedicatoria sobre esta foto"
              >
                <img
                  src="/photos/white-date.jpg"
                  alt="Una foto de ustedes dos en una salida tranquila, con esa complicidad que se nota al instante."
                  className="h-52 w-full rounded-[1rem] object-cover"
                />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="section-frame grid gap-6 rounded-[2.25rem] p-6 md:grid-cols-3 lg:p-8"
        >
          {notes.map((note) => (
            <motion.article
              key={note}
              variants={revealUp}
              className="rounded-[1.75rem] border border-white/8 bg-[rgba(255,248,239,0.04)] p-6"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-[color:rgba(245,237,226,0.42)]">
                nota
              </span>
              <p className="mt-4 text-lg leading-8 text-[color:rgba(245,237,226,0.84)]">
                {note}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section id="galeria" className="relative mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          <motion.div variants={revealUp} className="mb-8 max-w-3xl">
            <span className="glass-pill">nuestros recuerdos</span>
            <h2 className="mt-4 font-[var(--font-display)] text-4xl leading-tight tracking-[-0.04em] text-[var(--cream)] sm:text-5xl lg:text-6xl">
              Un pedacito de todo lo bonito que he vivido contigo.
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid auto-rows-[14rem] gap-4 md:grid-cols-3 md:auto-rows-[16rem]"
          >
            {galleryItems.map((item) => (
              <motion.article
                key={item.src}
                variants={revealUp}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                className={`${item.className} photo-card group relative overflow-hidden rounded-[1.9rem]`}
              >
                <button
                  type="button"
                  onClick={() => openPhoto({ src: item.src, alt: item.alt })}
                  className="block h-full w-full cursor-pointer text-left"
                  aria-label={`Abrir dedicatoria sobre ${item.label}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </button>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(14,10,8,0.88)] via-transparent to-[rgba(14,10,8,0.04)]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-[color:rgba(255,243,229,0.72)]">
                    {item.label}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="section-frame rounded-[2.25rem] p-6 lg:p-8"
          >
            <motion.span variants={revealUp} className="glass-pill">
              lo que mas amo de ti
            </motion.span>
            <motion.h2
              variants={revealUp}
              className="mt-5 max-w-xl font-[var(--font-display)] text-4xl leading-tight tracking-[-0.04em] text-[var(--cream)] sm:text-5xl"
            >
              Hay algo en tu sonrisa, en tu rostro y en tu forma de mirar que siempre me desarma bonito.
            </motion.h2>
            <motion.p
              variants={revealUp}
              className="mt-4 max-w-xl text-base leading-8 text-[color:rgba(245,237,226,0.76)]"
            >
              Quise dejar tambien estos detalles porque enamorarse no pasa solo en los
              grandes momentos. Pasa en una mirada, en una risa suave, en una foto
              sencilla que despues termina significando muchisimo.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid gap-4 md:grid-cols-3"
          >
            {portraitMoments.map((item) => (
              <motion.article
                key={item.src}
                variants={revealUp}
                className="glass-card overflow-hidden rounded-[1.9rem]"
              >
                <button
                  type="button"
                  onClick={() => openPhoto({ src: item.src, alt: item.alt })}
                  className="block w-full cursor-pointer text-left"
                  aria-label={`Abrir dedicatoria sobre ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-72 w-full object-cover"
                  />
                </button>
                <div className="p-5">
                  <h3 className="font-[var(--font-display)] text-3xl leading-8 text-[var(--cream)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[color:rgba(245,237,226,0.68)]">
                    {item.copy}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="cierre" className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-14 sm:px-8 lg:px-10 lg:pb-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="section-frame overflow-hidden rounded-[2.5rem] p-4 sm:p-6 lg:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_0.92fr] lg:items-center">
            <motion.div variants={revealUp} className="relative overflow-hidden rounded-[2rem]">
              <button
                type="button"
                onClick={() =>
                  openPhoto({
                    src: '/photos/mirror-standing.jpg',
                    alt: 'Ustedes frente al espejo, sonriendo juntos como quien ya encontro su lugar seguro.',
                  })
                }
                className="block w-full cursor-pointer text-left"
                aria-label="Abrir dedicatoria sobre esta foto"
              >
                <img
                  src="/photos/mirror-standing.jpg"
                  alt="Ustedes frente al espejo, sonriendo juntos como quien ya encontro su lugar seguro."
                  loading="lazy"
                  className="h-[34rem] w-full object-cover"
                />
              </button>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(13,9,8,0.58)] to-transparent" />
            </motion.div>

            <motion.div variants={staggerContainer} className="px-2 py-4 lg:px-6">
              <motion.span variants={revealUp} className="glass-pill">
                mi dedicatoria
              </motion.span>
              <motion.h2
                variants={revealUp}
                className="mt-5 font-[var(--font-display)] text-4xl leading-tight tracking-[-0.04em] text-[var(--cream)] sm:text-5xl lg:text-6xl"
              >
                Gracias por existir asi, tan bonita, tan tuya, y por hacer mi vida mucho mas dulce.
              </motion.h2>
              <motion.p
                variants={revealUp}
                className="mt-5 max-w-xl text-base leading-8 text-[color:rgba(245,237,226,0.78)]"
              >
                Si algun dia vuelves a ver esta pagina, quiero que recuerdes esto: te amo,
                admiro la persona que eres y me siento muy afortunado de compartir mi
                vida contigo. Ojala nunca nos falten motivos para seguir creando recuerdos
                tan nuestros como estos.
              </motion.p>

              <motion.div variants={revealUp} className="mt-8 flex flex-wrap gap-4">
                <a className="hero-button hero-button-primary" href="#top">
                  Volver al inicio
                </a>
                <span className="inline-flex items-center rounded-full border border-white/10 px-4 py-3 text-sm uppercase tracking-[0.24em] text-[color:rgba(245,237,226,0.54)]">
                  hecho con amor
                </span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {selectedPhoto ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(10,6,6,0.8)] p-4 backdrop-blur-md"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="section-frame relative grid max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-[2rem] lg:grid-cols-[0.95fr_1.05fr]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {sparkleBursts.map((sparkle, index) => (
                  <motion.span
                    key={`${sparkle.top ?? sparkle.bottom}-${index}`}
                    initial={{ opacity: 0, scale: 0.2, rotate: 0 }}
                    animate={{
                      opacity: [0, 0.95, 0],
                      scale: [0.2, 1.15, 0.4],
                      rotate: [0, 90, 180],
                    }}
                    transition={{
                      duration: 1.8,
                      delay: sparkle.delay,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      ease: 'easeInOut',
                    }}
                    className={`absolute ${sparkle.size} text-[rgba(255,236,196,0.95)] drop-shadow-[0_0_18px_rgba(255,220,160,0.85)]`}
                    style={{
                      top: sparkle.top,
                      right: sparkle.right,
                      bottom: sparkle.bottom,
                      left: sparkle.left,
                    }}
                  >
                    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
                      <path d="M50 0 61 39 100 50 61 61 50 100 39 61 0 50 39 39Z" />
                    </svg>
                  </motion.span>
                ))}
              </div>

              <div className="relative min-h-[18rem] bg-[rgba(255,248,239,0.03)]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(12,8,8,0.58)] via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  {selectedPhoto.floatingTranslations?.map((translation) => (
                    <motion.div
                      key={translation.id}
                      initial={{ opacity: 0, scale: 0.4, y: 14 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0.4, 1, 1, 0.92],
                        y: [14, 0, -10, -20],
                      }}
                      transition={{
                        duration: 2.8,
                        delay: translation.delay,
                        repeat: Infinity,
                        repeatDelay: 0.6,
                        ease: 'easeInOut',
                      }}
                      className="absolute rounded-full border border-white/14 bg-[rgba(19,12,11,0.34)] px-2.5 py-1.5 text-center shadow-[0_0_18px_rgba(255,215,170,0.12)] backdrop-blur-sm"
                      style={{
                        top: translation.top,
                        left: translation.left,
                        rotate: `${translation.rotate}deg`,
                      }}
                    >
                      <p className="text-[0.5rem] uppercase tracking-[0.18em] text-[rgba(245,237,226,0.42)]">
                        {translation.language}
                      </p>
                      <p className="mt-0.5 font-[var(--font-display)] text-lg leading-5 text-[var(--cream)] sm:text-xl">
                        {translation.text}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative flex max-h-[90vh] flex-col overflow-hidden p-6 sm:p-8">
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[rgba(255,248,239,0.08)] text-lg text-[var(--cream)] transition hover:bg-[rgba(255,248,239,0.14)]"
                  aria-label="Cerrar dedicatoria"
                >
                  ×
                </button>

                <span className="glass-pill w-fit">te amo en muchos idiomas</span>
                <h3 className="mt-5 max-w-xl font-[var(--font-display)] text-4xl leading-tight tracking-[-0.04em] text-[var(--cream)] sm:text-5xl">
                  No me alcanzan las palabras en un solo idioma para decirte lo mucho que te amo.
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[color:rgba(245,237,226,0.76)]">
                  Por eso ahora aparecen poquito a poquito, flotando sobre la foto, como si
                  cada idioma encontrara su turno para recordarte lo mismo: te amo.
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  )
}

export default App
