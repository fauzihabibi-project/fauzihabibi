import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { USER_DATA } from '../js/data.js'
import './styles.css'
import './portfolio-art.css'
import './theme.css'
import './hero.css'
import './layout-fixes.css'
import './about-name.css'
import './certificate-documents.css'

const navIds = ['about', 'experience', 'skills', 'projects', 'certificates']
const translations = {
  en: {
    nav: ['About', 'Experience', 'Skills', 'Projects', 'Certificates'], contact: 'Contact me', menu: 'Open menu', theme: ['Switch to dark theme', 'Switch to light theme'],
    heroGallery: 'Selected project previews', scroll: 'SCROLL TO EXPLORE', location: 'BOGOR, INDONESIA',
    aboutEyebrow: 'A LITTLE ABOUT ME', aboutTitle: <>Logic meets<br/><em>creativity.</em></>,
    lead: 'I am a developer who enjoys turning complex problems into easy-to-use digital solutions.', aboutCopy: 'Focused on full-stack development and interface design, I enjoy every step—from shaping ideas and designing experiences to writing production-ready code.',
    facts: ['LOCATION', 'EDUCATION', 'FOCUS', 'STATUS'], status: 'Open to collaboration',
    experienceEyebrow: 'MY JOURNEY', experienceTitle: <>Learning, building,<br/><em>always growing.</em></>, experienceCopy: 'Every experience brings a new perspective to my work.',
    experiences: [
      ['2022 — 2025', 'Software Engineering Student', 'Ma’had Dar El-Ilmi', 'Studied software engineering fundamentals and built a strong foundation in programming.'],
      ['2025 — PRESENT', 'Software Engineering Student', 'Politeknik IDN Bogor', 'Deepening my knowledge of software engineering, application development, and building digital products.'],
      ['2026', 'Full-Stack Developer Intern', 'Solok Selatan Communications and Informatics Office', 'Developed applications and digital services to support local government needs.']
    ],
    skillsEyebrow: 'MY TOOLKIT', skillsTitle: <>Technology behind<br/><em>every project.</em></>, skillsCopy: 'Choosing the right tools to bring ideas to life.',
    projectsEyebrow: 'SELECTED WORK', projectsTitle: <>From idea to<br/><em>something real.</em></>, projectsCopy: 'A few things I have designed and built.', projectCount: 'PROJECTS', projectView: 'View project',
    certificatesEyebrow: 'LEARNING IN PROGRESS', certificatesTitle: <>Small steps,<br/><em>big ambitions.</em></>, certificatesCopy: 'Select a certificate to view it in full size.', enlarge: 'Enlarge certificate',
    contactEyebrow: 'HAVE AN IDEA?', contactTitle: <>Let’s make something<br/><em>meaningful.</em></>, contactCopy: 'Have a project, want to collaborate, or just say hello? I would love to hear from you.', startChat: 'Start a conversation', backTop: 'BACK TO TOP ↑', closeCertificate: 'Close certificate', certificate: 'Certificate',
    internshipTags: ['Internship Project', 'Solok Selatan Communications and Informatics Office'],
    projectDescriptions: {
      '10': 'The official Solok Selatan Regency website, providing public information and access to local government services.',
      '11': 'A queue management system designed to organize and streamline DPMPTSP public services.',
      '12': 'An online licensing application for submitting and tracking permit requests digitally.'
    },
    certificateData: {
      '6': { description: 'Statement of Achievement, issued February 14, 2026.' },
      '7': { description: 'Course Certificate, issued June 1, 2026.' },
      '8': { title: 'Full-Stack Developer Internship', issuer: 'Solok Selatan Regency Communications and Informatics Office', description: 'August 3 – November 13, 2026 · Software Engineering Technology.' }
    }
  },
  id: {
    nav: ['Tentang', 'Perjalanan', 'Keahlian', 'Proyek', 'Sertifikat'], contact: 'Hubungi saya', menu: 'Buka menu', theme: ['Aktifkan tema gelap', 'Aktifkan tema terang'],
    heroGallery: 'Pratinjau proyek pilihan', scroll: 'GULIR UNTUK MENJELAJAH', location: 'BOGOR, INDONESIA',
    aboutEyebrow: 'SEDIKIT TENTANG SAYA', aboutTitle: <>Perpaduan antara<br/><em>logika & kreativitas.</em></>,
    lead: 'Saya developer yang senang mengubah masalah kompleks menjadi solusi digital yang mudah digunakan.', aboutCopy: 'Dengan fokus pada pengembangan fullstack dan desain antarmuka, saya menikmati setiap tahap—dari menyusun ide, merancang pengalaman, hingga menulis kode yang siap digunakan.',
    facts: ['LOKASI', 'PENDIDIKAN', 'FOKUS', 'STATUS'], status: 'Siap berkolaborasi',
    experienceEyebrow: 'PERJALANAN SAYA', experienceTitle: <>Belajar, mencoba,<br/><em>terus berkembang.</em></>, experienceCopy: 'Setiap pengalaman membawa perspektif baru ke dalam pekerjaan saya.',
    experiences: [
      ['2022 — 2025', 'Siswa Rekayasa Perangkat Lunak', 'Ma’had Dar El-Ilmi', 'Mempelajari dasar rekayasa perangkat lunak dan membangun fondasi dalam pemrograman.'],
      ['2025 — SEKARANG', 'Mahasiswa Rekayasa Perangkat Lunak', 'Politeknik IDN Bogor', 'Memperdalam rekayasa perangkat lunak, pengembangan aplikasi, dan praktik membangun produk digital.'],
      ['2026', 'Magang Sebagai Fullstack Developer', 'Diskominfo Solok Selatan', 'Mengembangkan aplikasi dan layanan digital untuk mendukung kebutuhan pemerintahan daerah.']
    ],
    skillsEyebrow: 'PERALATAN SAYA', skillsTitle: <>Teknologi di balik<br/><em>setiap karya.</em></>, skillsCopy: 'Memilih alat yang tepat untuk membuat ide terasa nyata.',
    projectsEyebrow: 'PILIHAN KARYA', projectsTitle: <>Dari ide, menjadi<br/><em>sesuatu yang nyata.</em></>, projectsCopy: 'Beberapa hal yang pernah saya rancang dan bangun.', projectCount: 'PROYEK', projectView: 'Lihat proyek',
    certificatesEyebrow: 'PROSES BELAJAR', certificatesTitle: <>Kecil langkahnya,<br/><em>besar tujuannya.</em></>, certificatesCopy: 'Klik sertifikat untuk melihatnya dalam ukuran besar.', enlarge: 'Perbesar sertifikat',
    contactEyebrow: 'ADA IDE MENARIK?', contactTitle: <>Mari buat sesuatu<br/><em>yang berarti.</em></>, contactCopy: 'Punya proyek, kolaborasi, atau sekadar ingin menyapa? Saya senang mendengar kabar darimu.', startChat: 'Mulai percakapan', backTop: 'KEMBALI KE ATAS ↑', closeCertificate: 'Tutup sertifikat', certificate: 'Sertifikat',
    internshipTags: ['Proyek Magang', 'Diskominfo Solok Selatan'],
    projectDescriptions: {
      '10': 'Website resmi Kabupaten Solok Selatan untuk menyajikan informasi publik dan akses layanan pemerintah daerah.',
      '11': 'Sistem pengelolaan antrean untuk membantu menata dan memperlancar layanan publik DPMPTSP.',
      '12': 'Aplikasi perizinan online untuk mengajukan dan memantau permohonan izin secara digital.'
    },
    certificateData: {
      '6': { description: 'Sertifikat pencapaian, diterbitkan 14 Februari 2026.' },
      '7': { description: 'Sertifikat kursus, diterbitkan 1 Juni 2026.' },
      '8': { title: 'Praktik Kerja Lapangan / Magang', issuer: 'Diskominfo Kabupaten Solok Selatan', description: '3 Agustus – 13 November 2026 · DIV Teknologi Rekayasa Perangkat Lunak.' }
    }
  }
}

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    arrow: <path d="M7 17 17 7M7 7h10v10" />, down: <path d="M12 5v14M19 12l-7 7-7-7" />, mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    github: <><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.8a5.3 5.3 0 0 0-1.4-3.7 4.9 4.9 0 0 0-.1-3.7S18.6 1 15 3.4a13.4 13.4 0 0 0-7 0C4.4 1 3.2 1.2 3.2 1.2a4.9 4.9 0 0 0-.1 3.7 5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8A3.4 3.4 0 0 0 7 18v4"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>
  }
  return <svg {...common}>{paths[name] || paths.arrow}</svg>
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { node.classList.add('is-visible'); observer.disconnect() } }, { threshold: 0.12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`} style={{ '--delay': `${delay}ms` }}>{children}</div>
}

function SectionHeading({ eyebrow, title, copy }) {
  return <Reveal className="section-heading"><span className="eyebrow"><i />{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</Reveal>
}

const projectDestination = (project) => project.website || (project.github && project.github !== '#' ? project.github : '#projects')

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light')
  const [language, setLanguage] = useState(() => localStorage.getItem('portfolio-language') || 'en')
  const [activeCertificate, setActiveCertificate] = useState(null)
  const t = translations[language]
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('portfolio-theme', theme) }, [theme])
  useEffect(() => { document.documentElement.lang = language; localStorage.setItem('portfolio-language', language) }, [language])
  useEffect(() => {
    if (!activeCertificate) return
    const onKeyDown = (event) => { if (event.key === 'Escape') setActiveCertificate(null) }
    document.addEventListener('keydown', onKeyDown); document.body.classList.add('modal-open')
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.classList.remove('modal-open') }
  }, [activeCertificate])
  const closeMenu = () => setMenuOpen(false)
  const localizedCertificate = (cert) => ({ ...cert, ...(t.certificateData[cert.id] || {}) })
  return <>
    <div className="grain" aria-hidden="true" />
    <header className="site-header">
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={t.menu} aria-expanded={menuOpen}><span/><span/></button>
      <nav className={menuOpen ? 'nav-open' : ''} aria-label={language === 'en' ? 'Main navigation' : 'Navigasi utama'}>
        {navIds.map((id, i) => <a key={id} href={`#${id}`} onClick={closeMenu}>{t.nav[i]}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>{t.contact} <Icon name="arrow" size={15}/></a>
        <button className="language-toggle" type="button" onClick={() => setLanguage(language === 'en' ? 'id' : 'en')} aria-label={language === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'} title={language === 'en' ? 'Switch to Indonesian' : 'Ganti ke bahasa Inggris'}><span className={language === 'en' ? 'selected' : ''}>EN</span><i aria-hidden="true">/</i><span className={language === 'id' ? 'selected' : ''}>ID</span></button>
        <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={t.theme[theme === 'light' ? 0 : 1]} title={t.theme[theme === 'light' ? 0 : 1]}><span>{theme === 'light' ? '☾' : '☼'}</span></button>
      </nav>
    </header>
    <main>
      <section className="hero" id="home"><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/><div className="hero-content"><h1><span>FULLSTACK</span><strong>DEVELOPER</strong></h1></div>
        <div className="hero-gallery" aria-label={t.heroGallery}><div className="gallery-card gallery-one"><img src="img/project5.png" alt="Public complaint app project preview"/></div><div className="gallery-card gallery-two"><img src="img/project3.png" alt="Laracamp project preview"/></div><div className="gallery-card gallery-three"><img src="img/project4.png" alt="Organic project preview"/></div><div className="gallery-card gallery-four"><img src="img/project1.png" alt="Belajarcoding.id project preview"/></div><div className="gallery-card gallery-five"><img src="img/project6.png" alt="Creative Computer project preview"/></div><div className="gallery-card gallery-six"><img src="img/project7.png" alt="Survey App project preview"/></div><div className="gallery-card gallery-seven"><img src="img/project2.png" alt="Acme Rockets project preview"/></div></div>
        <div className="hero-bottom"><span>{t.location}</span><a href="#about">{t.scroll} <Icon name="down" size={14}/></a><span>01 / 05</span></div>
      </section>
      <section className="about section-wrap" id="about"><div className="about-top"><SectionHeading eyebrow={t.aboutEyebrow} title={t.aboutTitle}/></div><div className="about-grid">
        <Reveal className="about-image-wrap"><div className="about-image"><img src="img/fauzi.jpg" alt="Muhammad Fauzi Habibi"/></div><div className="about-name">MUHAMMAD FAUZI HABIBI</div></Reveal>
        <Reveal className="about-copy" delay={120}><p className="lead">{t.lead}</p><p>{t.aboutCopy}</p><div className="facts"><div><span>{t.facts[0]}</span><strong>Bogor, Indonesia</strong></div><div><span>{t.facts[1]}</span><strong>Politeknik IDN Bogor</strong></div><div><span>{t.facts[2]}</span><strong>Web & UI/UX</strong></div><div><span>{t.facts[3]}</span><strong><i className="availability-dot"/> {t.status}</strong></div></div><a className="under-link" href="mailto:habibi.muhammad.fauzi@gmail.com">habibi.muhammad.fauzi@gmail.com <Icon name="arrow" size={15}/></a></Reveal>
      </div></section>
      <section className="experience section-wrap" id="experience"><SectionHeading eyebrow={t.experienceEyebrow} title={t.experienceTitle} copy={t.experienceCopy}/><div className="timeline">{t.experiences.map(([year,title,place,text], i)=><Reveal key={year} className={`timeline-item ${i%2 ? 'timeline-right':''}`} delay={i*100}><div className="timeline-card"><span className="eyebrow">{year}</span><h3>{title}</h3><span className="timeline-place">{place}</span><p>{text}</p></div><span className="timeline-node">0{i+1}</span></Reveal>)}</div></section>
      <section className="skills section-wrap" id="skills"><SectionHeading eyebrow={t.skillsEyebrow} title={t.skillsTitle} copy={t.skillsCopy}/><div className="skill-grid">{USER_DATA.skills.map((skill,i)=><Reveal key={skill.name} delay={i*45} className="skill-card"><span className="skill-number">{String(i+1).padStart(2,'0')}</span><img src={skill.icon} alt="" loading="lazy"/><span>{skill.name}</span></Reveal>)}</div></section>
      <section className="projects section-wrap" id="projects"><div className="projects-head"><SectionHeading eyebrow={t.projectsEyebrow} title={t.projectsTitle} copy={t.projectsCopy}/><span className="project-count">{String(USER_DATA.projects.length).padStart(2,'0')} <small>{t.projectCount}</small></span></div><div className="project-grid">{[...USER_DATA.projects].sort((a,b)=>a.id==='10'?-1:b.id==='10'?1:Number(a.id)-Number(b.id)).map((project,i)=><Reveal key={project.id} delay={(i%3)*80} className={`project-card ${project.id==='10'?'project-featured':''}`}><a href={projectDestination(project)} target={project.website || (project.github && project.github !== '#') ? '_blank' : undefined} rel="noreferrer" className={`project-image ${project.visual ? `project-visual ${project.visual}` : ''} ${project.fit === 'contain' ? 'fit-contain' : ''}`} aria-label={`${t.projectView}: ${project.title}`}>{project.image ? <img src={project.image} alt={project.title} loading="lazy"/> : null}<span className="project-open"><Icon name="arrow" size={20}/></span><span className="project-number">{String(project.id).padStart(2,'0')}</span></a><div className="project-info"><div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag==='Proyek Magang'?t.internshipTags[0]:tag==='Diskominfo Solok Selatan'?t.internshipTags[1]:tag}</span>)}</div><h3>{project.title}</h3><p>{t.projectDescriptions[project.id] || project.description}</p></div></Reveal>)}</div></section>
      <section className="certificates section-wrap" id="certificates"><SectionHeading eyebrow={t.certificatesEyebrow} title={t.certificatesTitle} copy={t.certificatesCopy}/><div className="certificate-grid">{USER_DATA.certificates.map((raw,i)=>{const cert=localizedCertificate(raw);return <Reveal key={cert.id} delay={i*70} className="certificate-reveal"><button type="button" className="certificate-card" onClick={() => setActiveCertificate(cert)} aria-label={`${t.enlarge}: ${cert.title}`}><div className="certificate-image"><img src={cert.image} alt="" loading="lazy"/><span>0{i+1}</span></div><div className="certificate-info"><span>{cert.issuer}</span><h3>{cert.title}</h3><p>{cert.description}</p></div><Icon name="arrow" size={17}/></button></Reveal>})}</div></section>
      <section className="contact" id="contact"><div className="contact-glow"/><div className="contact-content"><Reveal><span className="eyebrow"><i/> {t.contactEyebrow}</span><h2>{t.contactTitle}</h2><p>{t.contactCopy}</p><a className="button button-light" href="https://wa.me/6282233021251" target="_blank" rel="noreferrer">{t.startChat} <Icon name="arrow"/></a></Reveal><div className="social-row">{USER_DATA.socials.map(s=><a href={s.url} key={s.name} target={s.name==='Email'?undefined:'_blank'} rel="noreferrer"><Icon name={s.name==='Github'?'github':s.name==='Linkedin'?'linkedin':s.name==='Instagram'?'instagram':'mail'}/>{s.name}<Icon name="arrow" size={13}/></a>)}</div></div><footer><a className="brand" href="#home" aria-label="Muhammad Fauzi Habibi"><span className="brand-name">MUHAMMAD FAUZI HABIBI</span></a><span>© {new Date().getFullYear()} MUHAMMAD FAUZI HABIBI</span><a href="#home">{t.backTop}</a></footer></section>
    </main>
    {activeCertificate && <div className="certificate-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveCertificate(null) }}><div className="certificate-dialog" role="dialog" aria-modal="true" aria-label={`${t.certificate} ${activeCertificate.title}`}><button className="certificate-close" type="button" onClick={() => setActiveCertificate(null)} aria-label={t.closeCertificate}>×</button>{activeCertificate.document ? <iframe src={activeCertificate.document} title={`${t.certificate} document: ${activeCertificate.title}`} /> : <img src={activeCertificate.image} alt={`${t.certificate} ${activeCertificate.title} from ${activeCertificate.issuer}`}/>}<div className="certificate-modal-caption"><span>{activeCertificate.issuer}</span><strong>{activeCertificate.title}</strong></div></div></div>}
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
