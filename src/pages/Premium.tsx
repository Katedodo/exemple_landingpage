import { ArrowDown, ArrowLeft, ArrowRight, Check, Download, Eye, Paperclip, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Route } from '../App'
import { DemoBar, Img, Logo, Modal } from '../components'
import roomAfter from '../assets/premium-room-after.webp'
import roomBefore from '../assets/premium-room-before.webp'
import constructionProfessional from '../assets/premium-construction-professional.webp'

const projectData = [
  { no:'01', type:'Appartement', place:'Nice', work:'Rénovation complète', image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90' },
  { no:'02', type:'Villa', place:'Côte d’Azur', work:'Aménagement intérieur', image:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=90' },
  { no:'03', type:'Espace professionnel', place:'Nice', work:'Transformation', image:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=90' },
  { no:'04', type:'Maison de ville', place:'Antibes', work:'Restructuration', image:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90' },
  { no:'05', type:'Terrasse', place:'Cannes', work:'Travaux extérieurs', image:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=2000&q=90' },
]
const serviceData = [
  ['Rénovation complète','Repensons chaque volume pour créer un lieu cohérent, confortable et durable.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=88'],
  ['Aménagement intérieur','Des espaces fluides, dessinés autour de vos usages et de la lumière.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=88'],
  ['Construction','Un accompagnement précis, de la première intention à la réalisation.','https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=88'],
  ['Travaux extérieurs','Terrasses et espaces extérieurs pensés dans la continuité de votre lieu.','https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=88'],
]

const premiumReviews = [
  ['« Dès les premiers échanges, le projet était clair. Chaque choix nous a été expliqué avec beaucoup de précision. »','Appartement · Nice','Témoignage démo 01'],
  ['« Une transformation menée avec attention, du premier plan jusqu’aux derniers détails de l’espace. »','Villa · Côte d’Azur','Témoignage démo 02'],
  ['« Le suivi digital rendait chaque étape plus simple à comprendre et nous permettait de nous projeter. »','Maison · Antibes','Témoignage démo 03'],
]
const statsData = [
  {value:'48',label:'projets réalisés',detail:'Un ensemble de rénovations, aménagements et transformations présenté ici à titre de démonstration.',meter:'82%'},
  {value:'31',label:'rénovations complètes',detail:'Des projets qui mobilisent plusieurs corps de métier autour d’une transformation globale.',meter:'68%'},
  {value:'17',label:'aménagements ciblés',detail:'Des interventions concentrées sur une pièce, un usage ou une amélioration précise du lieu.',meter:'46%'},
  {value:'04',label:'villes couvertes',detail:'Nice, Antibes, Cannes et Monaco composent la zone d’intervention présentée dans ce prototype.',meter:'58%'},
]

function HeroConstructionMotion() {
  const overlayRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return
    let frame = 0
    let pointerX = 0
    let pointerY = 0
    const move = (event: PointerEvent) => {
      const box = overlay.getBoundingClientRect()
      pointerX = event.clientX-box.left
      pointerY = event.clientY-box.top
      overlay.classList.add('is-active')
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        overlay.style.setProperty('--hero-x', `${pointerX}px`)
        overlay.style.setProperty('--hero-y', `${pointerY}px`)
        frame = 0
      })
    }
    const leave = () => overlay.classList.remove('is-active')
    overlay.addEventListener('pointermove', move, { passive:true })
    overlay.addEventListener('pointerdown', move, { passive:true })
    overlay.addEventListener('pointerleave', leave)
    return () => {
      overlay.removeEventListener('pointermove', move)
      overlay.removeEventListener('pointerdown', move)
      overlay.removeEventListener('pointerleave', leave)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
  return <div className="hero-construction-motion" ref={overlayRef} aria-hidden="true">
    <div className="hero-site-lens"><Img src={roomBefore} alt=""/></div>
  </div>
}

type FormData = { project:string, property:string, city:string, postal:string, surface:string, status:string, priority:string, budget:string, timing:string, access:string, description:string, name:string, phone:string, email:string }
type UploadedPhoto = { file:File, url:string }
const initial: FormData = { project:'', property:'', city:'', postal:'', surface:'', status:'', priority:'', budget:'', timing:'', access:'', description:'', name:'', phone:'', email:'' }
const demoEstimate = (data:FormData) => {
  const byProject:Record<string,string> = {'Cuisine':'12 000–30 000 €','Salle de bain':'8 000–22 000 €','Extension':'45 000–120 000 €','Travaux extérieurs':'15 000–60 000 €','Aménagement intérieur':'20 000–65 000 €'}
  if(byProject[data.project]) return byProject[data.project]
  return ({'Moins de 30 m²':'18 000–40 000 €','30–60 m²':'35 000–75 000 €','60–100 m²':'70 000–135 000 €','Plus de 100 m²':'Sur étude personnalisée'} as Record<string,string>)[data.surface]||'À définir après échange'
}

function ProjectForm({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1), [data, setData] = useState<FormData>(initial), [submitted, setSubmitted] = useState(false), [ready, setReady] = useState(false), [pdf, setPdf] = useState(false)
  const [photos,setPhotos] = useState<UploadedPhoto[]>([])
  const fileInput = useRef<HTMLInputElement>(null)
  const set = (key: keyof FormData, value: string) => setData(d => ({...d, [key]:value}))
  const next = () => setStep(s => Math.min(6,s+1)), back = () => setStep(s => Math.max(1,s-1))
  const submit = () => { setSubmitted(true); window.setTimeout(() => setReady(true), 1600) }
  const estimate=demoEstimate(data)
  const rows = [['Projet',data.project||'Rénovation complète'],['Type de bien',data.property||'Appartement'],['Localisation',`${data.city||'Nice'} ${data.postal||'06000'}`],['Surface',data.surface||'60–100 m²'],['État du lieu',data.status||'À préciser'],['Priorité',data.priority||'Redistribution des espaces'],['Budget envisagé',data.budget||'À définir ensemble'],['Estimation indicative démo',estimate],['Démarrage',data.timing||'1–3 mois'],['Accès au chantier',data.access||'À préciser'],['Description',data.description||'Projet de rénovation et d’aménagement intérieur.'],['Pièces jointes',photos.length?`${photos.length} photo${photos.length>1?'s':''}`:'Aucune'],['Contact',`${data.name||'Jean Martin'} · ${data.phone||'+33 6 00 00 00 00'} · ${data.email||'jean@exemple.fr'}`]]
  const addPhotos = (files:FileList|null) => { if(!files)return; const selected=Array.from(files).filter(file=>file.type.startsWith('image/')).slice(0,5-photos.length).map(file=>({file,url:URL.createObjectURL(file)})); setPhotos(current=>[...current,...selected].slice(0,5)); if(fileInput.current)fileInput.current.value='' }
  const removePhoto = (index:number) => setPhotos(current=>current.filter((photo,i)=>{if(i===index)URL.revokeObjectURL(photo.url);return i!==index}))
  const photoAsJpeg = async (file:File) => { const bitmap=await createImageBitmap(file); const scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height)); const canvas=document.createElement('canvas'); canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d')?.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();return {data:canvas.toDataURL('image/jpeg',.78),ratio:canvas.height/canvas.width} }
  const downloadPdf = async () => { const { jsPDF } = await import('jspdf'); const doc = new jsPDF(); doc.setFillColor(35,37,35); doc.rect(0,0,210,38,'F'); doc.setTextColor(255); doc.setFontSize(9); doc.text('LOGO',18,16); doc.text('PROJET-001',168,16); doc.setTextColor(25); doc.setFontSize(24); doc.text('Votre projet',18,55); doc.setFontSize(8); doc.setTextColor(140,95,66); doc.text('RECAPITULATIF DE VOTRE DEMANDE',18,64); let y=76; rows.forEach(([label,value])=>{ if(y>270){doc.addPage();y=24} doc.setTextColor(105);doc.setFontSize(8);doc.text(label.toUpperCase(),18,y);doc.setTextColor(30);doc.setFontSize(10);const lines=doc.splitTextToSize(value,125);doc.text(lines,67,y);y+=Math.max(13,lines.length*5+5);doc.setDrawColor(220);doc.line(18,y-5,192,y-5)}); for(let i=0;i<photos.length;i++){try{const image=await photoAsJpeg(photos[i].file);doc.addPage();doc.setFontSize(9);doc.setTextColor(140,95,66);doc.text(`PHOTO ${String(i+1).padStart(2,'0')} / ${String(photos.length).padStart(2,'0')}`,18,20);const width=174,height=Math.min(235,width*image.ratio);doc.addImage(image.data,'JPEG',18,30,width,height)}catch{ /* Unsupported image stays listed in the summary. */ }} doc.save('recapitulatif-projet-001.pdf') }
  const options = (key:keyof FormData, items:string[]) => <div className="option-grid" role="radiogroup">{items.map(x=><button type="button" role="radio" aria-checked={data[key]===x} className={data[key]===x?'selected':''} onClick={()=>set(key,x)} key={x}>{x}<span aria-hidden="true"/></button>)}</div>
  if (pdf) return <div className="pdf-screen"><div className="pdf-toolbar"><button onClick={()=>setPdf(false)}><ArrowLeft/> Retour</button><button onClick={downloadPdf}>Télécharger <Download/></button></div><div className="pdf-sheet"><div className="pdf-head"><Logo/><span>PROJET-001</span></div><p className="pdf-kicker">RÉCAPITULATIF DE VOTRE DEMANDE</p><h2>Votre projet</h2><div className="pdf-rule"/><div className="pdf-estimate"><span>ESTIMATION INDICATIVE · DÉMONSTRATION</span><strong>{estimate}</strong><small>À configurer selon les tarifs et critères réels de l’entreprise.</small></div>{rows.filter(x=>x[0]!=='Estimation indicative démo').map(x=><div className="pdf-row" key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong></div>)}{photos.length>0&&<div className="pdf-photo-preview">{photos.map((photo,i)=><figure key={photo.url}><img src={photo.url} alt={`Pièce jointe ${i+1}`}/><figcaption>PHOTO {String(i+1).padStart(2,'0')}</figcaption></figure>)}</div>}<aside className="pdf-note"><b>Une première orientation, pas un devis</b><p>Le montant affiché est une simulation de démonstration. Seule l’étude réelle du projet permet d’établir un devis contractuel.</p></aside><footer><b>Merci pour votre demande.</b><p>Notre équipe prendra contact avec vous afin d’étudier votre projet et de préparer un devis personnalisé.</p></footer></div></div>
  if (submitted) return <div className="success-screen"><button className="devis-x" onClick={onClose} aria-label="Fermer"><X/></button><div className={`success-check ${ready?'done':''}`}><Check/></div><span>DEMANDE ENVOYÉE</span><h2>Merci.</h2><p>Votre demande est structurée et prête à être étudiée.</p><div className={`pdf-progress ${ready?'ready':''}`}>{ready?<><Check/> Document prêt</>:<>Préparation de votre document...<i/></>}</div>{ready&&<div className="pdf-actions"><button onClick={()=>setPdf(true)}><Eye/> Voir le PDF</button><button onClick={downloadPdf}>Télécharger <ArrowDown/></button></div>}<small>Démonstration front-end — aucun e-mail n’est réellement envoyé.</small></div>
  return <div className="devis-modal"><button className="devis-x" onClick={onClose} aria-label="Fermer"><X/></button><aside><Logo light/><div><span>BRIEF PROJET</span><h3>Simple à remplir. Précis pour préparer votre premier échange.</h3></div><div className="form-progress"><span style={{width:`${step/6*100}%`}}/></div><small>{String(step).padStart(2,'0')} / 06</small></aside><section className="devis-content"><div className="step-count">ÉTAPE {String(step).padStart(2,'0')}</div>
    {step===1&&<><h2>Que souhaitez-vous transformer ?</h2><p className="step-helper">Choisissez la réponse la plus proche — vous pourrez préciser ensuite.</p>{options('project',['Rénovation complète','Aménagement intérieur','Cuisine','Salle de bain','Extension','Travaux extérieurs'])}</>}
    {step===2&&<><h2>Parlons du lieu.</h2>{options('property',['Appartement','Maison','Villa','Local professionnel','Autre'])}<div className="large-fields compact"><label>Ville<input value={data.city} onChange={e=>set('city',e.target.value)} placeholder="Nice"/></label><label>Code postal<input inputMode="numeric" value={data.postal} onChange={e=>set('postal',e.target.value)} placeholder="06000"/></label></div></>}
    {step===3&&<><h2>Quelle est sa configuration actuelle ?</h2><p className="field-label">Surface approximative</p>{options('surface',['Moins de 30 m²','30–60 m²','60–100 m²','Plus de 100 m²'])}<p className="field-label">Le lieu est actuellement</p>{options('status',['Vide','Habité','En activité','En cours d’acquisition'])}</>}
    {step===4&&<><h2>Quel est votre objectif principal ?</h2>{options('priority',['Redistribuer les espaces','Moderniser le lieu','Améliorer le confort','Rénover avant emménagement'])}<p className="field-label">Enveloppe envisagée — facultatif</p>{options('budget',['À définir ensemble','Moins de 50 000 €','50 000–100 000 €','Plus de 100 000 €'])}</>}
    {step===5&&<><h2>Calendrier & accès.</h2><p className="field-label">Démarrage souhaité</p>{options('timing',['Dès que possible','1–3 mois','3–6 mois','Plus tard'])}<p className="field-label">Accès au chantier</p>{options('access',['Accès facile','Étage avec ascenseur','Étage sans ascenseur','À préciser ensemble'])}</>}
    {step===6&&<><h2>Les derniers détails.</h2><textarea className="project-text" value={data.description} onChange={e=>set('description',e.target.value)} placeholder="Pièces concernées, contraintes connues, résultat attendu..."/><input ref={fileInput} className="visually-hidden" type="file" accept="image/*" multiple onChange={e=>addPhotos(e.target.files)}/><button type="button" className="file-button" onClick={()=>fileInput.current?.click()}><Paperclip/> {photos.length?`${photos.length} photo${photos.length>1?'s':''} ajoutée${photos.length>1?'s':''}`:'Ajouter plans ou photos'} <small>{photos.length}/5</small></button>{photos.length>0&&<div className="upload-preview">{photos.map((photo,i)=><figure key={photo.url}><img src={photo.url} alt={`Photo sélectionnée ${i+1}`}/><button type="button" onClick={()=>removePhoto(i)} aria-label={`Supprimer la photo ${i+1}`}><X/></button></figure>)}</div>}<div className="personal-fields"><input value={data.name} onChange={e=>set('name',e.target.value)} placeholder="Nom"/><input inputMode="tel" value={data.phone} onChange={e=>set('phone',e.target.value)} placeholder="Téléphone"/><input type="email" value={data.email} onChange={e=>set('email',e.target.value)} placeholder="E-mail"/></div><p className="brief-privacy">Vos informations servent uniquement à préparer l’étude de votre demande.</p></>}
    <div className="step-actions">{step>1?<button type="button" onClick={back}><ArrowLeft/> Retour</button>:<span/>}<button type="button" className="next-step" onClick={step===6?submit:next}>{step===6?'Créer mon récapitulatif':'Continuer'} <ArrowRight/></button></div>
  </section></div>
}

export function Premium({ navigate }: { navigate: (r: Route) => void }) {
  const [info,setInfo]=useState(false), [menu,setMenu]=useState(false), [project,setProject]=useState(0), [service,setService]=useState(0), [stat,setStat]=useState(0), [review,setReview]=useState(0), [form,setForm]=useState(false), [scrolled,setScrolled]=useState(false)
  const [statCounts,setStatCounts]=useState([0,0,0,0])
  const statsRef=useRef<HTMLElement>(null)
  useEffect(()=>{ const onScroll=()=>setScrolled(window.scrollY>80); window.addEventListener('scroll',onScroll,{passive:true}); return()=>window.removeEventListener('scroll',onScroll)},[])
  useEffect(()=>{document.body.classList.toggle('premium-menu-open',menu);return()=>document.body.classList.remove('premium-menu-open')},[menu])
  useEffect(()=>{
    const section=statsRef.current
    if(!section)return
    let frame=0,running=false
    const targets=statsData.map(item=>Number(item.value))
    const startCounting=()=>{
      if(running)return
      running=true
      const start=performance.now()
      const tick=(now:number)=>{
        const progress=Math.min(1,(now-start)/1400),eased=1-Math.pow(1-progress,3)
        setStatCounts(targets.map(value=>Math.round(value*eased)))
        if(progress<1)frame=requestAnimationFrame(tick)
      }
      frame=requestAnimationFrame(tick)
    }
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.intersectionRatio>=.4)startCounting()
      if(entry.intersectionRatio<.08){running=false;setStatCounts([0,0,0,0]);if(frame)cancelAnimationFrame(frame)}
    },{threshold:[.08,.4]})
    observer.observe(section)
    return()=>{observer.disconnect();if(frame)cancelAnimationFrame(frame)}
  },[])
  useEffect(()=>{
    const site = document.querySelector<HTMLElement>('.premium-site')
    let frame = 0
    const updateProgress = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const maximum = document.documentElement.scrollHeight - window.innerHeight
        site?.style.setProperty('--page-progress', `${maximum > 0 ? Math.min(1, window.scrollY / maximum) : 0}`)
        frame = 0
      })
    }
    updateProgress()
    window.addEventListener('scroll',updateProgress,{passive:true})
    window.addEventListener('resize',updateProgress,{passive:true})
    return()=>{ window.removeEventListener('scroll',updateProgress); window.removeEventListener('resize',updateProgress); if(frame) window.cancelAnimationFrame(frame) }
  },[])
  useEffect(()=>{
    const site = document.querySelector<HTMLElement>('.premium-site')
    site?.classList.add('motion-ready')
    const elements = document.querySelectorAll<HTMLElement>('.premium-site [data-reveal]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach(element=>element.classList.add('is-revealed'))
      return () => site?.classList.remove('motion-ready')
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target) }
    }), { threshold: .08, rootMargin: '0px 0px -8% 0px' })
    elements.forEach(element => observer.observe(element))
    return () => { observer.disconnect(); site?.classList.remove('motion-ready') }
  }, [])
  useEffect(()=>{ document.body.classList.toggle('modal-open', form); return()=>document.body.classList.remove('modal-open') },[form])
  const scroll=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)}
  return <div className="premium-site">
    <DemoBar dark navigate={navigate} label="Почему Premium?" onInfo={()=>setInfo(true)}/>
    <div className="premium-scroll-progress" aria-hidden="true"><span>PAGE</span><b><i/></b></div>
    <header className={`premium-header ${scrolled?'scrolled':''} ${menu?'menu-active':''}`}><Logo light={!scrolled&&!menu}/><nav className={`premium-navigation ${menu?'open':''}`}>{['À propos','Projets','Services','Territoire','Contact'].map((x,i)=><button key={x} onClick={()=>scroll(['premium-about','premium-projects','premium-services','premium-location','premium-contact'][i])}><span>0{i+1}</span><b>{x}</b><ArrowRight/></button>)}<button className="header-project" onClick={()=>setForm(true)}><span>06</span><b>Parler de mon projet</b><ArrowRight/></button><div className="nav-construction-meta"><span>CONSTRUCTION · RÉNOVATION</span><small>NICE · CÔTE D’AZUR</small></div></nav><button className={`burger premium-burger ${menu?'active':''}`} onClick={()=>setMenu(v=>!v)} aria-label={menu?'Fermer le menu':'Ouvrir le menu'} aria-expanded={menu}><i/><i/></button></header>
    <section className="premium-hero"><Img src={roomAfter} alt="Salon entièrement rénové à Nice"/><div className="premium-veil"/><HeroConstructionMotion/><div className="premium-hero-copy"><span>CONSTRUCTION · RÉNOVATION · NICE</span><h1>Nous révélons<br/><i>le potentiel.</i></h1><p>Survolez l’espace pour retrouver la pièce avant les travaux.</p><div><button className="cream-btn" onClick={()=>scroll('premium-projects')}>Découvrir nos projets <ArrowDown/></button><button className="text-light-btn" onClick={()=>setForm(true)}>Parler de mon projet <ArrowRight/></button></div></div><div className="scroll-cue"><span>SCROLL</span><i/></div></section>
    <section className="premium-about" id="premium-about"><div className="premium-about-image image-curtain" data-reveal><Img className="scroll-drift" src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90" alt="Détail d'un intérieur rénové"/></div><div data-reveal><span>À PROPOS</span><h2>Construire avec<br/><i>une intention claire.</i></h2><p>Nous imaginons chaque projet comme une transformation complète : comprendre le lieu, écouter les usages et coordonner les choix jusqu’à la réalisation.</p><small>Contenu de démonstration — à adapter à l’histoire réelle de l’entreprise.</small></div></section>
    <section className="premium-stats" ref={statsRef}><div className="stats-person image-curtain" data-reveal><Img src={constructionProfessional} alt="Professionnel du bâtiment en tenue de travail et casque sur un chantier"/><span>PORTRAIT GÉNÉRÉ · DÉMONSTRATION</span><div className="stats-measure"><i/><small>CHANTIER · CÔTE D’AZUR</small></div></div><div className="stats-content" data-reveal><header><span>QUELQUES REPÈRES · DONNÉES DÉMO</span><h2>Le travail<br/><i>en chiffres.</i></h2><p>Sélectionnez un indicateur pour découvrir la répartition des réalisations présentées dans ce prototype.</p></header><div className="stats-selector">{statsData.map((item,i)=><button key={item.label} className={stat===i?'active':''} onMouseEnter={()=>setStat(i)} onClick={()=>setStat(i)} aria-pressed={stat===i}><strong>{String(statCounts[i]).padStart(item.value.startsWith('0')?2:1,'0')}</strong><span>{item.label}</span><ArrowRight/></button>)}</div><div className="stats-detail" key={statsData[stat].label}><div><span>{String(statCounts[stat]).padStart(statsData[stat].value.startsWith('0')?2:1,'0')}</span><small>{statsData[stat].label}</small></div><p>{statsData[stat].detail}</p><i><b style={{width:statsData[stat].meter}}/></i></div><small className="stats-disclaimer">Chiffres fictifs utilisés uniquement pour démontrer la mise en page. À remplacer par les données réelles de l’entreprise.</small></div></section>
    <section className="premium-advantages"><header data-reveal><span>NOS AVANTAGES</span><h2>Une expérience pensée<br/><i>à chaque étape.</i></h2></header><div data-reveal>{[['01','Vision globale','Une lecture cohérente du projet, de l’espace et de ses usages.'],['02','Échanges clairs','Des décisions compréhensibles et un suivi facile à consulter.'],['03','Coordination','Chaque intervention s’inscrit dans une progression structurée.'],['04','Attention au détail','Des finitions et des choix considérés dans leur ensemble.']].map(x=><article key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></section>
    <section className="project-experience" id="premium-projects"><header data-reveal><span>PROJETS SÉLECTIONNÉS · {String(projectData.length).padStart(2,'0')}</span><h2>Des espaces à explorer,<br/><i>un projet à la fois.</i></h2></header><div className="project-stage"><div className="project-image image-curtain" data-reveal><Img key={projectData[project].image} src={projectData[project].image} alt={projectData[project].type}/><span>{projectData[project].no} / {String(projectData.length).padStart(2,'0')}</span><div className="project-image-caption"><b>{projectData[project].type}</b><small>{projectData[project].place}</small></div></div><div className="project-details" data-reveal><span>{projectData[project].work}</span><h3 key={projectData[project].type}>{projectData[project].type}</h3><p key={projectData[project].place}>{projectData[project].place}</p><div className="project-track">{projectData.map((p,i)=><button style={{'--motion-order':i} as CSSProperties} key={p.no} onClick={()=>setProject(i)} className={project===i?'active':''}>{p.no}<span>{p.type}</span></button>)}</div><div className="project-arrows"><button onClick={()=>setProject(x=>(x+projectData.length-1)%projectData.length)} aria-label="Projet précédent"><ArrowLeft/></button><button onClick={()=>setProject(x=>(x+1)%projectData.length)} aria-label="Projet suivant"><ArrowRight/></button></div></div></div><div className="project-mobile-carousel" data-reveal aria-label="Carrousel des projets">{projectData.map((p,i)=><article key={p.no}><div><Img src={p.image} alt={`${p.type}, ${p.place}`}/><span>{p.no} / {String(projectData.length).padStart(2,'0')}</span></div><small>{p.work}</small><h3>{p.type}</h3><p>{p.place}</p><i>{String(i+1).padStart(2,'0')}</i></article>)}</div><p className="project-swipe-hint">Faites glisser pour explorer <ArrowRight/></p></section>
    <section className="premium-services" id="premium-services"><header data-reveal><span>NOTRE SAVOIR-FAIRE</span><h2>La maîtrise du chantier,<br/><i>dans chaque détail.</i></h2></header><div className="service-editorial"><div className="service-list" data-reveal>{serviceData.map((s,i)=><button style={{'--motion-order':i} as CSSProperties} key={s[0]} onMouseEnter={()=>setService(i)} onClick={()=>setService(i)} className={service===i?'active':''}><span>0{i+1}</span><strong>{s[0]}</strong><ArrowRight/></button>)}</div><div className="service-visual image-curtain" data-reveal><Img key={serviceData[service][2]} src={serviceData[service][2]} alt={serviceData[service][0]}/><p key={serviceData[service][1]}>{serviceData[service][1]}</p></div></div><div className="service-mobile-accordion" data-reveal>{serviceData.map((s,i)=><article className={service===i?'active':''} key={s[0]}><button onClick={()=>setService(i)} aria-expanded={service===i}><span>0{i+1}</span><strong>{s[0]}</strong><b>{service===i?'−':'+'}</b></button>{service===i?<div><Img src={s[2]} alt={s[0]}/><p>{s[1]}</p></div>:null}</article>)}</div></section>
    <section className="premium-location" id="premium-location"><div className="premium-google-map image-curtain" data-reveal><iframe title="Carte Google de la Côte d’Azur" src="https://www.google.com/maps?q=C%C3%B4te%20d%27Azur%2C%20France&z=9&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><span>CÔTE D’AZUR · MÉDITERRANÉE</span><a href="https://www.google.com/maps/search/?api=1&query=C%C3%B4te%20d%27Azur%2C%20France" target="_blank" rel="noreferrer">Ouvrir la carte ↗</a></div><div data-reveal><span>NOTRE TERRITOIRE</span><h2>Nous travaillons<br/><i>sur la Côte d’Azur.</i></h2><p>De Nice à Cannes, en passant par Antibes et jusqu’à Monaco, nous accompagnons des projets de construction, de rénovation et d’aménagement.</p><div className="location-list"><span>Nice</span><span>Antibes</span><span>Cannes</span><span>Monaco</span></div></div></section>
    <section className="premium-testimonials"><header data-reveal><span>PAROLES DE CLIENTS · TÉMOIGNAGES DÉMO</span><h2>Une relation de confiance,<br/><i>avant même les travaux.</i></h2></header><div className="premium-quote-stage" data-reveal><span className="quote-mark">“</span><blockquote key={premiumReviews[review][0]}><p>{premiumReviews[review][0]}</p><cite><b>{premiumReviews[review][1]}</b>{premiumReviews[review][2]}</cite></blockquote><div className="quote-nav"><span>{String(review+1).padStart(2,'0')} / {String(premiumReviews.length).padStart(2,'0')}</span><button onClick={()=>setReview(x=>(x+premiumReviews.length-1)%premiumReviews.length)}><ArrowLeft/></button><button onClick={()=>setReview(x=>(x+1)%premiumReviews.length)}><ArrowRight/></button></div></div></section>
    <section className="premium-contact" id="premium-contact"><div data-reveal><span>VOTRE PROJET</span><h2>Votre demande,<br/><i>clairement structurée.</i></h2><p>Répondez à quelques questions simples. Vous obtenez un récapitulatif PDF avec une première fourchette indicative de démonstration.</p><div className="devis-explainer"><div><b>01</b><span>Décrivez votre projet</span></div><ArrowRight/><div><b>02</b><span>Obtenez une orientation</span></div><ArrowRight/><div><b>03</b><span>Recevez votre PDF</span></div></div><button onClick={()=>setForm(true)}>Commencer ma demande <ArrowRight/></button><small>Les montants présentés dans cette démonstration devront être remplacés par vos tarifs et règles de calcul réels.</small></div></section>
    <footer className="premium-footer"><Logo light/><div><span>Nice · Côte d’Azur</span><span>Construction · Rénovation</span></div><small>Site de démonstration — contenu fictif</small></footer>
    {info&&<Modal onClose={()=>setInfo(false)} wide><span className="modal-kicker">DÉMONSTRATION 02</span><h2>Почему Premium?</h2><div className="premium-info">{['Более индивидуальная подача делает сайт визуально сильнее.','Проекты становятся частью digital experience.','Клиент описывает свой проект пошагово вместо обычного свободного сообщения.','После заявки система может автоматически сформировать фирменный PDF.'].map((x,i)=><div key={x}><span>0{i+1}</span><p>{x}</p></div>)}</div><small>Это демонстрация возможностей. Финальная логика будет адаптирована под реальный бизнес.</small></Modal>}
    {form&&<div className="devis-backdrop"><ProjectForm onClose={()=>setForm(false)}/></div>}
  </div>
}
