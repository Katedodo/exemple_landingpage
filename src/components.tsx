import { ArrowLeft, Info, X } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Route } from './App'

export const Logo = ({ light = false }: { light?: boolean }) => <div className={`logo ${light ? 'logo-light' : ''}`} aria-label="Logo placeholder"><span>LOGO</span></div>

export const ZaurinoLogo = ({ compact = false }: { compact?: boolean }) => <div className={`zaurino-logo ${compact?'compact':''}`} aria-label="Zaurino Web">
  <span><svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M36.7321 0.000244141L6.56429 47.6961L12.2208 49.7911H0L15.7822 25.4194H6.63413L0.418997 29.6792L9.77661 14.316L8.51962 21.6484H18.2264L30.3773 3.28239H5.79613L1.95532 8.65952V0.000244141H36.7321Z" fill="currentColor"/><path d="M13.269 49.9966L43.1681 2.13184L37.4999 0.0686953L49.7205 -2.98872e-05L34.0756 24.46L43.2235 24.4086L49.4146 20.1139L40.1435 35.5295L41.3593 28.1901L31.6526 28.2447L19.6052 46.6788L44.186 46.5405L47.9965 41.1419L48.0452 49.801L13.269 49.9966Z" fill="currentColor"/></svg></span><b>Zaurino <i>Web</i><small>Digital studio</small></b>
</div>

export function DemoBar({ navigate, label, onInfo, dark = false }: { navigate: (r: Route) => void, label: string, onInfo: () => void, dark?: boolean }) {
  return <div className={`demo-bar ${dark ? 'demo-bar-dark' : ''}`}>
    <button onClick={() => navigate('/')}><ArrowLeft size={15} /><span>Вернуться к сравнению</span></button>
    <button onClick={onInfo}><Info size={15} /><span>{label}</span></button>
  </div>
}

export function Modal({ children, onClose, wide = false }: { children: ReactNode, onClose: () => void, wide?: boolean }) {
  return <div className="modal-backdrop" onMouseDown={onClose} role="presentation">
    <div className={`modal-card ${wide ? 'modal-wide' : ''}`} onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true">
      <button className="modal-close" onClick={onClose} aria-label="Закрыть"><X /></button>
      {children}
    </div>
  </div>
}

export const Img = ({ src, alt, className = '' }: { src: string, alt: string, className?: string }) => <img className={className} src={src} alt={alt} loading="lazy" />
