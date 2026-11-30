import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Pause, Phone, Play, X } from 'lucide-react'

const services = [
  { number: '01', title: 'Dækhotel', text: 'Sæt sæsonskiftet på autopilot. Jeg opbevarer dine hjul tørt og sikkert – inkl. vask.', tag: '399,- pr. sæson' },
  { number: '02', title: 'Klargøring til syn', text: 'Grundig gennemgang af personvogne og trailere, så du møder synshallen med ro i maven.', tag: 'Personbil & trailer' },
  { number: '03', title: 'Renovering', text: 'Fra klassiske biler til amerikanerbiler, motorcykler og plæneklippere. Alt med en motor må komme forbi.', tag: 'Nyt liv til gamle ting' },
]

const projectImagePath = `${import.meta.env.BASE_URL}images/projects/redacted/`
const currentYear = new Date().getFullYear()
const projects = [
  { image: 'IMG_3640.webp', title: 'Jeep Wrangler', type: 'Klassisk amerikanerbil', text: 'Et ikonisk projekt med masser af karakter, afleveret foran værkstedet.' },
  { image: 'IMG_5433.webp', title: 'Mitsubishi 3000GT', type: 'Klassisk bil', text: 'En hvid klassiker, der får lov at fylde på gårdspladsen.' },
  { image: 'IMG_5702.webp', title: 'Klargøring i værkstedet', type: 'Personvogn', text: 'Når bilen er på liften, går Martin systematisk til værks.' },
  { image: 'IMG_4124.webp', title: 'ATV med sneplov', type: 'Alt med en motor', text: 'Også de praktiske maskiner hører hjemme hos Møller.' },
  { image: 'IMG_6027.webp', title: 'Møller’s værksted', type: 'Mødestedet', text: 'Et værksted med plads til både projekter og en god snak.' },
]

function BrandMark({ compact = false }: { compact?: boolean }) {
  return <a href="#top" className={`group flex items-center gap-3 ${compact ? '' : 'text-white'}`} aria-label="Møller's Salg & Service, gå til toppen">
    <span className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-current text-[#f26b38] transition-transform group-hover:rotate-12"><span className="absolute h-5 w-5 rounded-full border-[3px] border-current" /><span className="h-1 w-1 rounded-full bg-current" /></span>
    <span className="display text-[1.65rem] font-bold leading-[.78] tracking-tight">MØLLER'S<br /><span className="text-[#f26b38]">SALG & SERVICE</span></span>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="absolute inset-x-0 top-0 z-30"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-10"><BrandMark /><nav className="hidden items-center gap-8 text-sm font-semibold text-white/85 md:flex"><a className="transition-colors hover:text-white" href="#ydelser">Ydelser</a><a className="transition-colors hover:text-white" href="#om-martin">Om værkstedet</a><a className="transition-colors hover:text-white" href="#kontakt">Kontakt</a><a className="flex items-center gap-2 rounded-full bg-[#f26b38] px-4 py-2.5 text-white transition-transform hover:-translate-y-0.5" href="tel:+4522166375"><Phone size={15} /> 22 16 63 75</a></nav><button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Luk menu' : 'Åbn menu'}>{open ? <X /> : <Menu />}</button></div>{open && <nav className="mx-5 flex flex-col gap-4 rounded-xl bg-[#18324a] p-5 text-white shadow-xl md:hidden"><a href="#ydelser" onClick={() => setOpen(false)}>Ydelser</a><a href="#om-martin" onClick={() => setOpen(false)}>Om værkstedet</a><a href="#kontakt" onClick={() => setOpen(false)}>Kontakt</a><a className="flex items-center gap-2 font-semibold text-[#ffd166]" href="tel:+4522166375"><Phone size={16} /> 22 16 63 75</a></nav>}</header>
}

function Hero() {
  return <section id="top" className="relative min-h-[720px] overflow-hidden bg-[#18324a] text-white">
    <img className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" src={`${projectImagePath}IMG_3640.webp`} alt="Jeep foran Møller's Salg & Service" fetchPriority="high" decoding="async" />
    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,50,74,.94)_0%,rgba(24,50,74,.82)_35%,rgba(24,50,74,.2)_78%,rgba(24,50,74,.08)_100%)]" />
    <div className="absolute bottom-0 right-[8%] h-24 w-24 rounded-full bg-[#ffd166]/80 blur-3xl" />
    <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-end px-5 pb-20 pt-36 lg:px-10"><div className="max-w-3xl reveal"><p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-[#ffd166]"><span className="h-px w-8 bg-[#ffd166]" /> Værksted i Durup siden 2001</p><h1 className="display max-w-2xl text-6xl font-semibold leading-[.88] tracking-tight sm:text-8xl lg:text-[8.8rem]">Giv din bil<br /><em className="font-normal text-[#ffd166]">et nyt liv.</em></h1><p className="mt-8 max-w-lg text-lg leading-relaxed text-white/80">Fra små reparationer til komplette restaureringer. Hos Martin Møller får du kvalitet, godt håndværk og en direkte snak.</p><div className="mt-9 flex flex-wrap items-center gap-4"><a href="#kontakt" className="flex items-center gap-3 bg-[#f26b38] px-5 py-3.5 font-bold text-white transition-colors hover:bg-[#ff8554]">Få en snak <ArrowDownRight size={18} /></a><a href="#ydelser" className="flex items-center gap-2 font-semibold text-white/85 transition-colors hover:text-white">Se hvad jeg laver <ArrowDownRight size={17} /></a></div></div><div className="absolute bottom-8 right-5 hidden max-w-[190px] text-right text-xs leading-relaxed text-white/65 lg:block">Duruplundvej 1<br />7870 Roslev · Durup</div></div>
  </section>
}

function IntroStrip() { return <section className="bg-[#ffd166] text-[#18324a]"><div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-3 lg:px-10"><div><p className="display text-4xl font-semibold">399,-</p><p className="text-sm text-[#18324a]/75">Dækhotel inkl. vask</p></div><div><p className="display text-4xl font-semibold">80'erne + 90'erne</p><p className="text-sm text-[#18324a]/75">Særligt glad for klassikere</p></div><div><p className="display text-4xl font-semibold">Én mand</p><p className="text-sm text-[#18324a]/75">Direkte kontakt til Martin</p></div></div></section> }

function SectionHeading({ eyebrow, title, dark = false }: { eyebrow: string; title: string; dark?: boolean }) { return <div className="mb-12"><p className={`mb-3 text-xs font-bold uppercase tracking-[.22em] ${dark ? 'text-[#ffd166]' : 'text-[#f26b38]'}`}>{eyebrow}</p><h2 className={`display max-w-2xl text-5xl font-semibold leading-[.9] tracking-tight sm:text-6xl ${dark ? 'text-white' : 'text-[#18324a]'}`}>{title}</h2></div> }

function ServiceCard({ service }: { service: typeof services[number] }) { return <article className="group border-t border-[#18324a]/20 pt-5"><div className="flex items-start justify-between"><span className="display text-2xl font-semibold text-[#f26b38]">{service.number}</span><ArrowUpRight size={20} className="text-[#18324a] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div><h3 className="display mt-12 text-4xl font-semibold text-[#18324a]">{service.title}</h3><p className="mt-4 max-w-sm leading-relaxed text-[#18324a]/65">{service.text}</p><p className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#18324a]"><Check size={15} className="text-[#f26b38]" /> {service.tag}</p></article> }

function Services() { return <section id="ydelser" className="paper-grid px-5 py-24 lg:px-10"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Det kan jeg hjælpe med" title="Mere end bare dæk." /><div className="grid gap-12 md:grid-cols-3 md:gap-8">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div></div></section> }

function ProjectCarousel() {
  const [active, setActive] = useState(0)
  const [isPlaying, setIsPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const project = projects[active]
  const previous = () => setActive((current) => (current - 1 + projects.length) % projects.length)
  const next = () => setActive((current) => (current + 1) % projects.length)

  useEffect(() => {
    if (!isPlaying || isHovered || isFocused) return
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % projects.length)
    }, 5000)
    return () => window.clearInterval(interval)
  }, [active, isFocused, isHovered, isPlaying])

  return <section id="projekter" className="bg-[#fff8e7] px-5 py-24 lg:px-10"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><SectionHeading eyebrow="Fra Martins værksted" title="Projekter med personlighed." /><div className="flex gap-2"><button className="grid h-11 w-11 place-items-center border border-[#18324a]/25 text-[#18324a] transition-colors hover:bg-[#ffd166]" onClick={previous} aria-label="Forrige projekt"><ArrowLeft size={18} /></button><button className="grid h-11 w-11 place-items-center border border-[#18324a]/25 text-[#18324a] transition-colors hover:bg-[#ffd166]" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? 'Sæt automatisk skift på pause' : 'Start automatisk skift'}>{isPlaying ? <Pause size={18} /> : <Play size={18} />}</button><button className="grid h-11 w-11 place-items-center bg-[#18324a] text-white transition-colors hover:bg-[#f26b38]" onClick={next} aria-label="Næste projekt"><ArrowRight size={18} /></button></div></div><div className="grid overflow-hidden bg-[#18324a] text-white lg:grid-cols-[1.3fr_.7fr]" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onFocusCapture={() => setIsFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsFocused(false) }}><div className="relative aspect-[4/3] min-h-[280px] overflow-hidden lg:aspect-auto lg:min-h-[520px]"><img className="project-image-enter absolute inset-0 h-full w-full object-cover" src={`${projectImagePath}${project.image}`} alt={`${project.title} hos Møller's Salg & Service`} key={project.image} loading="lazy" decoding="async" /></div><div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12"><div aria-live="polite"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#ffd166]">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</p><h3 className="display mt-8 text-5xl font-semibold leading-[.9] sm:text-6xl">{project.title}</h3><p className="mt-3 font-semibold text-[#f26b38]">{project.type}</p><p className="mt-8 max-w-sm leading-relaxed text-white/70">{project.text}</p></div><div className="mt-12 flex gap-2">{projects.map((item, index) => <button key={item.image} onClick={() => setActive(index)} className={`h-1.5 flex-1 transition-colors ${index === active ? 'bg-[#ffd166]' : 'bg-white/25 hover:bg-white/50'}`} aria-label={`Vis projekt ${index + 1}`} aria-current={index === active ? 'true' : undefined} />)}</div></div></div></div></section>
}

function About() { return <section id="om-martin" className="bg-[#18324a] px-5 py-24 text-white lg:px-10"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24"><div className="relative min-h-[420px] overflow-hidden bg-[#86b8c5]"><img className="absolute inset-0 h-full w-full object-cover contrast-110" src={`${projectImagePath}IMG_6027.webp`} alt="Møller's værksted i Durup" loading="lazy" decoding="async" /><div className="absolute inset-0 bg-[#ffd166]/20 mix-blend-color" /><span className="absolute bottom-5 left-5 bg-[#fff8e7] px-3 py-2 text-xs font-bold uppercase tracking-[.18em] text-[#18324a]">Håndværk siden 2001</span></div><div><SectionHeading dark eyebrow="Manden bag" title="Martin Møller. Helt enkelt." /><p className="max-w-xl text-lg leading-relaxed text-white/80">Jeg driver et lille, uafhængigt værksted i Durup. Her er der plads til de projekter, som ikke passer ind i et samlebånd – og tid til at gøre tingene ordentligt.</p><p className="mt-6 max-w-xl leading-relaxed text-white/65">Klassiske biler, amerikanerbiler, motorcykler, plæneklippere eller stort set alt med en motor, der trænger til et nyt liv. Har du et spændende projekt stående, hører jeg gerne fra dig.</p><a href="#kontakt" className="mt-9 inline-flex items-center gap-3 border-b border-[#ffd166] pb-2 font-bold text-[#ffd166]">Fortæl mig om dit projekt <ArrowDownRight size={18} /></a></div></div></section> }

function FAQ() { const [active, setActive] = useState(0); const questions = [['Skal jeg bestille tid?', 'Ja, ring eller skriv gerne først, så finder vi et tidspunkt, der passer.'], ['Hvad kan jeg få opbevaret?', 'Jeg opbevarer både komplette hjul og motorcykler. Motorcykler kan stå med adgang til værksted.'], ['Hvor ligger værkstedet?', 'Du finder mig på Duruplundvej 1 i Durup, 7870 Roslev.']]; return <section className="paper-grid px-5 py-24 lg:px-10"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]"><SectionHeading eyebrow="Praktisk info" title="Det folk typisk spørger om." /><div>{questions.map(([question, answer], index) => <div key={question} className="border-t border-[#18324a]/20"><button className="flex w-full items-center justify-between py-5 text-left font-semibold text-[#18324a]" onClick={() => setActive(index)} aria-expanded={active === index} aria-controls={`faq-answer-${index}`}>{question}<ChevronDown size={20} className={`transition-transform ${active === index ? 'rotate-180 text-[#f26b38]' : ''}`} /></button><div id={`faq-answer-${index}`} hidden={active !== index}><p className="pb-5 pr-8 leading-relaxed text-[#18324a]/60">{answer}</p></div></div>)}</div></div></section> }

function Contact() { return <section id="kontakt" className="bg-[#f26b38] px-5 py-20 text-white lg:px-10"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-12 lg:flex-row lg:items-end"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-white/75">Skal vi tage en snak?</p><h2 className="display max-w-2xl text-6xl font-semibold leading-[.88] tracking-tight sm:text-8xl">Kom forbi<br />værkstedet.</h2></div><div className="max-w-sm"><p className="mb-6 text-lg leading-relaxed text-white/85">Har du en bil stående, som fortjener et nyt liv? Ring til Martin på hverdage.</p><a className="display inline-flex items-center gap-3 text-4xl font-semibold underline decoration-2 underline-offset-8" href="tel:+4522166375"><Phone size={28} /> 22 16 63 75</a><p className="mt-7 text-sm text-white/75">Duruplundvej 1, Durup<br />7870 Roslev<br /><a className="underline" href="mailto:martin.moeller.ip@gmail.com">martin.moeller.ip@gmail.com</a></p></div></div></section> }

function Footer() { return <footer className="bg-[#18324a] px-5 py-7 text-white/60 lg:px-10"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center"><BrandMark compact /><p>© {currentYear} Møller's Salg & Service · Durup</p></div></footer> }

function App() { return <div><Header /><main><Hero /><IntroStrip /><Services /><ProjectCarousel /><About /><FAQ /><Contact /></main><Footer /></div> }

export default App
