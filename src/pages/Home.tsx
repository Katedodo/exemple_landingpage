import { ArrowRight, Check } from 'lucide-react'
import type { Route } from '../App'
import { ZaurinoLogo } from '../components'

const essential = ['Структура Landing Page', 'Desktop + Mobile', 'Услуги и проекты', 'Форма Demande de devis']
const premium = ['Индивидуальный UX/UI', 'Light Motion', 'Interactive content', 'Online Devis + PDF']

function ProductCard({ kind, title, subtitle, text, list, onClick }: { kind: 'essential' | 'premium', title: string, subtitle: string, text: string, list: string[], onClick: () => void }) {
  return <article className={`product-card ${kind}`}>
    <div className="card-topline"><span>{kind === 'essential' ? '01' : '02'}</span><span className="card-type">{kind === 'essential' ? 'CLASSIC' : 'SIGNATURE'}</span></div>
    <div className={`site-preview ${kind}-preview`}>
      <div className="preview-browser"><i/><i/><i/></div>
      <div className="preview-nav"><b>ZW</b><span/><span/><span/></div>
      <div className="preview-content"><div><small>CONSTRUCTION · NICE</small><strong>{kind === 'essential' ? 'Construction &\nrénovation.' : 'Nous transformons\nles espaces.'}</strong><em/></div><div className="preview-image"/></div>
    </div>
    <div className="product-copy">
      <h2>{title}</h2><h3>{subtitle}</h3><p>{text}</p>
      <ul>{list.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul>
      <button onClick={onClick}>Посмотреть {title} <ArrowRight size={18}/></button>
    </div>
  </article>
}

export function Home({ navigate }: { navigate: (r: Route) => void }) {
  return <div className="home">
    <header className="home-nav"><ZaurinoLogo/><span>Landing page · Démonstration</span></header>
    <section className="home-hero">
      <span className="eyebrow">ДЕМОНСТРАЦИОННЫЕ ПРИМЕРЫ</span>
      <h1>Два подхода к одному<br/>Landing Page.</h1>
      <p>Я подготовила два примера, чтобы наглядно показать разницу между классическим Landing Page и более индивидуальным Premium-решением.</p>
    </section>
    <section className="choice-section">
      <div className="choice-heading"><span>Выберите вариант</span><small>01 — 02</small></div>
      <div className="product-grid">
        <ProductCard kind="essential" title="ESSENTIEL" subtitle="Классический Landing Page" text="Профессиональная и понятная структура для презентации компании, услуг, реализованных проектов и получения заявок." list={essential} onClick={() => navigate('/essentiel')} />
        <ProductCard kind="premium" title="PREMIUM" subtitle="Более индивидуальный digital experience" text="Landing Page с более выразительной подачей проектов, лёгкой анимацией и расширенным сценарием получения заявки." list={premium} onClick={() => navigate('/premium')} />
      </div>
      <button className="compare-link" onClick={() => navigate('/comparison')}>Сравнить варианты <ArrowRight size={18}/></button>
    </section>
    <section className="disclaimer"><span>Это демонстрационные примеры.</span><p>Они показывают возможную структуру, пользовательский опыт и функциональность.<br/>Финальный дизайн будет разработан индивидуально под бизнес клиента.</p></section>
    <footer className="home-footer"><ZaurinoLogo compact/><span>© 2026</span></footer>
  </div>
}
