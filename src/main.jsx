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

const navItems = [['Tentang', 'about'], ['Perjalanan', 'experience'], ['Keahlian', 'skills'], ['Proyek', 'projects'], ['Sertifikat', 'certificates']]

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    down: <><path d="M12 5v14M19 12l-7 7-7-7" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    github: <><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.8a5.3 5.3 0 0 0-1.4-3.7 4.9 4.9 0 0 0-.1-3.7S18.6 1 15 3.4a13.4 13.4 0 0 0-7 0C4.4 1 3.2 1.2 3.2 1.2a4.9 4.9 0 0 0-.1 3.7 5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8A3.4 3.4 0 0 0 7 18v4"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.1 2.4L22.5 17.5l-2.4 1.1L19 21l-1.1-2.4-2.4-1.1 2.4-1.1L19 14Z"/></>
  }
  return <svg {...common}>{paths[name] || paths.arrow}</svg>
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { node.classList.add('is-visible'); observer.disconnect() }
    }, { threshold: 0.12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`} style={{ '--delay': `${delay}ms` }}>{children}</div>
}

function SectionHeading({ eyebrow, title, copy }) {
  return <Reveal className="section-heading"><span className="eyebrow"><i />{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</Reveal>
}

function ProjectPreview({ project }) {
  const previews = {
    solsel: { brand: 'SOLSELKAB', title: 'Kabupaten Solok Selatan', copy: 'Membangun daerah, melayani masyarakat.', action: 'JELAJAHI SOLSEL', stat: 'SOLSEL · SUMATERA BARAT' },
    dpmptsp: { brand: 'DPMPTSP', title: 'Sistem Antrian', copy: 'Layanan lebih teratur, proses lebih mudah.', action: 'AMBIL NOMOR ANTRIAN', stat: 'NOMOR ANTRIAN · A 014' },
    sipandu: { brand: 'SIPANDU', title: 'Perizinan Online', copy: 'Ajukan dan pantau perizinan secara digital.', action: 'LAYANAN PERIZINAN', stat: 'SISTEM INFORMASI PERIZINAN' }
  }
  const preview = previews[project.visual]
  return <div className="preview-screen"><div className="preview-nav"><span><i/>{preview.brand}</span><b>BERANDA　 PROFIL　 LAYANAN</b><i>MENU</i></div><div className="preview-body"><div className="preview-kicker">{preview.stat}</div><strong>{preview.title}</strong><p>{preview.copy}</p><span className="preview-action">{preview.action} <b>↗</b></span><div className="preview-panels"><i/><i/><i/></div></div><span className="preview-watermark">{preview.brand}</span></div>
}

const projectDestination = (project) => project.website || (project.github && project.github !== '#' ? project.github : '#projects')

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light')
  const [activeCertificate, setActiveCertificate] = useState(null)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  useEffect(() => {
    if (!activeCertificate) return
    const onKeyDown = (event) => { if (event.key === 'Escape') setActiveCertificate(null) }
    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('modal-open')
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.classList.remove('modal-open') }
  }, [activeCertificate])
  const closeMenu = () => setMenuOpen(false)
  return <>
    <div className="grain" aria-hidden="true" />
    <header className="site-header">
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu" aria-expanded={menuOpen}><span/><span/></button>
      <nav className={menuOpen ? 'nav-open' : ''} aria-label="Navigasi utama">
        {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Hubungi saya <Icon name="arrow" size={15}/></a>
        <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Aktifkan tema ${theme === 'light' ? 'gelap' : 'terang'}`} title={`Tema ${theme === 'light' ? 'gelap' : 'terang'}`}><span>{theme === 'light' ? '☾' : '☼'}</span></button>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="hero-content">
          <h1><span>FULLSTACK</span><strong>DEVELOPER</strong></h1>
        </div>
        <div className="hero-gallery" aria-label="Cuplikan proyek pilihan"><div className="gallery-card gallery-one"><img src="img/project5.png" alt="Pratinjau proyek aplikasi pengaduan"/></div><div className="gallery-card gallery-two"><img src="img/project3.png" alt="Pratinjau proyek Laracamp"/></div><div className="gallery-card gallery-three"><img src="img/project4.png" alt="Pratinjau proyek Organic"/></div><div className="gallery-card gallery-four"><img src="img/project1.png" alt="Pratinjau proyek Belajarcoding.id"/></div><div className="gallery-card gallery-five"><img src="img/project6.png" alt="Pratinjau proyek Creative Computer"/></div><div className="gallery-card gallery-six"><img src="img/project7.png" alt="Pratinjau proyek Survey App"/></div><div className="gallery-card gallery-seven"><img src="img/project2.png" alt="Pratinjau proyek Acme Rockets"/></div></div>
        <div className="hero-bottom"><span>BOGOR, INDONESIA</span><a href="#about">GULIR UNTUK MENJELAJAH <Icon name="down" size={14}/></a><span>01 / 05</span></div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="about-top"><SectionHeading eyebrow="SEDIKIT TENTANG SAYA" title={<>Perpaduan antara<br/><em>logika & kreativitas.</em></>} /></div>
        <div className="about-grid">
          <Reveal className="about-image-wrap"><div className="about-image"><img src="img/fauzi.jpg" alt="Muhammad Fauzi Habibi"/></div><div className="about-name">MUHAMMAD FAUZI HABIBI</div></Reveal>
          <Reveal className="about-copy" delay={120}><p className="lead">Saya developer yang senang mengubah masalah kompleks menjadi solusi digital yang mudah digunakan.</p><p>Dengan fokus pada pengembangan fullstack dan desain antarmuka, saya menikmati setiap tahap—dari menyusun ide, merancang pengalaman, hingga menulis kode yang siap digunakan.</p><div className="facts"><div><span>LOKASI</span><strong>Bogor, Indonesia</strong></div><div><span>PENDIDIKAN</span><strong>Politeknik IDN Bogor</strong></div><div><span>FOKUS</span><strong>Web & UI/UX</strong></div><div><span>STATUS</span><strong><i className="availability-dot"/> Siap berkolaborasi</strong></div></div><a className="under-link" href="mailto:habibi.muhammad.fauzi@gmail.com">habibi.muhammad.fauzi@gmail.com <Icon name="arrow" size={15}/></a></Reveal>
        </div>
      </section>

      <section className="experience section-wrap" id="experience"><SectionHeading eyebrow="PERJALANAN SAYA" title={<>Belajar, mencoba,<br/><em>terus berkembang.</em></>} copy="Setiap pengalaman membawa perspektif baru ke dalam pekerjaan saya."/><div className="timeline">{[
        {year:'2022 — 2025',title:'Siswa Rekayasa Perangkat Lunak',place:'Ma’had Dar El-Ilmi',text:'Mempelajari dasar rekayasa perangkat lunak dan membangun fondasi dalam pemrograman.'},
        {year:'2025 — SEKARANG',title:'Mahasiswa Rekayasa Perangkat Lunak',place:'Politeknik IDN Bogor',text:'Memperdalam rekayasa perangkat lunak, pengembangan aplikasi, dan praktik membangun produk digital.'},
        {year:'2026',title:'Magang Sebagai Fullstack Developer',place:'Diskominfo Solok Selatan',text:'Mengembangkan aplikasi dan layanan digital untuk mendukung kebutuhan pemerintahan daerah.'}
      ].map((item, i)=><Reveal key={item.year} className={`timeline-item ${i%2 ? 'timeline-right':''}`} delay={i*100}><div className="timeline-card"><span className="eyebrow">{item.year}</span><h3>{item.title}</h3><span className="timeline-place">{item.place}</span><p>{item.text}</p></div><span className="timeline-node">0{i+1}</span></Reveal>)}</div></section>

      <section className="skills section-wrap" id="skills"><SectionHeading eyebrow="PERALATAN SAYA" title={<>Teknologi di balik<br/><em>setiap karya.</em></>} copy="Memilih alat yang tepat untuk membuat ide terasa nyata."/><div className="skill-grid">{USER_DATA.skills.map((skill,i)=><Reveal key={skill.name} delay={i*45} className="skill-card"><span className="skill-number">{String(i+1).padStart(2,'0')}</span><img src={skill.icon} alt="" loading="lazy"/><span>{skill.name}</span></Reveal>)}</div></section>

      <section className="projects section-wrap" id="projects"><div className="projects-head"><SectionHeading eyebrow="PILIHAN KARYA" title={<>Dari ide, menjadi<br/><em>sesuatu yang nyata.</em></>} copy="Beberapa hal yang pernah saya rancang dan bangun."/><span className="project-count">{String(USER_DATA.projects.length).padStart(2,'0')} <small>PROYEK</small></span></div><div className="project-grid">{[...USER_DATA.projects].sort((a,b)=>a.id==='10'?-1:b.id==='10'?1:Number(a.id)-Number(b.id)).map((project,i)=><Reveal key={project.id} delay={(i%3)*80} className={`project-card ${project.id==='10'?'project-featured':''}`}><a href={projectDestination(project)} target={project.website || (project.github && project.github !== '#') ? '_blank' : undefined} rel="noreferrer" className={`project-image ${project.visual ? `project-visual ${project.visual}` : ''} ${project.fit === 'contain' ? 'fit-contain' : ''}`} aria-label={`Lihat proyek ${project.title}`}>{project.image ? <img src={project.image} alt={project.title} loading="lazy"/> : <ProjectPreview project={project}/>}<span className="project-open"><Icon name="arrow" size={20}/></span><span className="project-number">{String(project.id).padStart(2,'0')}</span></a><div className="project-info"><div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div><h3>{project.title}</h3><p>{project.description}</p></div></Reveal>)}</div></section>

      <section className="certificates section-wrap" id="certificates"><SectionHeading eyebrow="PROSES BELAJAR" title={<>Kecil langkahnya,<br/><em>besar tujuannya.</em></>} copy="Klik sertifikat untuk melihatnya dalam ukuran besar."/><div className="certificate-grid">{USER_DATA.certificates.map((cert,i)=><Reveal key={cert.id} delay={i*70} className="certificate-reveal"><button type="button" className="certificate-card" onClick={() => setActiveCertificate(cert)} aria-label={`Perbesar sertifikat ${cert.title}`}><div className="certificate-image"><img src={cert.image} alt="" loading="lazy"/><span>0{i+1}</span></div><div className="certificate-info"><span>{cert.issuer}</span><h3>{cert.title}</h3><p>{cert.description}</p></div><Icon name="arrow" size={17}/></button></Reveal>)}</div></section>

      <section className="contact" id="contact"><div className="contact-glow"/><div className="contact-content"><Reveal><span className="eyebrow"><i/> ADA IDE MENARIK?</span><h2>Mari buat sesuatu<br/><em>yang berarti.</em></h2><p>Punya proyek, kolaborasi, atau sekadar ingin menyapa? Saya senang mendengar kabar darimu.</p><a className="button button-light" href="https://wa.me/6282233021251" target="_blank" rel="noreferrer">Mulai percakapan <Icon name="arrow"/></a></Reveal><div className="social-row">{USER_DATA.socials.map(s=><a href={s.url} key={s.name} target={s.name==='Email'?undefined:'_blank'} rel="noreferrer"><Icon name={s.name==='Github'?'github':s.name==='Linkedin'?'linkedin':s.name==='Instagram'?'instagram':'mail'}/>{s.name}<Icon name="arrow" size={13}/></a>)}</div></div><footer><a className="brand" href="#home" aria-label="Muhammad Fauzi Habibi"><span className="brand-name">MUHAMMAD FAUZI HABIBI</span></a><span>© {new Date().getFullYear()} MUHAMMAD FAUZI HABIBI</span><a href="#home">KEMBALI KE ATAS ↑</a></footer></section>
    </main>
    {activeCertificate && <div className="certificate-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveCertificate(null) }}><div className="certificate-dialog" role="dialog" aria-modal="true" aria-label={`Sertifikat ${activeCertificate.title}`}><button className="certificate-close" type="button" onClick={() => setActiveCertificate(null)} aria-label="Tutup sertifikat">×</button>{activeCertificate.document ? <iframe src={activeCertificate.document} title={`Dokumen sertifikat ${activeCertificate.title}`} /> : <img src={activeCertificate.image} alt={`Sertifikat ${activeCertificate.title} dari ${activeCertificate.issuer}`}/>}<div className="certificate-modal-caption"><span>{activeCertificate.issuer}</span><strong>{activeCertificate.title}</strong></div></div></div>}
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
