import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import type { Route } from '../App'

const rows = [
  ['Полноценный Landing Page','✓','✓'],
  ['Адаптация Desktop + Mobile','✓','✓'],
  ['Услуги, проекты и блок «О нас»','✓','✓'],
  ['Преимущества, отзывы и территория','✓','✓'],
  ['Подача проектов','Классическая сетка','Интерактивная карусель'],
  ['Композиция','Профессиональная классика','Индивидуальная editorial'],
  ['Hero','Статичное изображение','Интерактивная зона ремонта'],
  ['Анимация','Лёгкие появления','Smooth motion + scroll effects'],
  ['Статистика выполненных работ','—','Интерактивные счётчики'],
  ['Первичное обращение','Контактная форма','Пошаговый бриф'],
  ['Данные о проекте','Свободное сообщение','Структурированные 6 шагов'],
  ['Загрузка фотографий','—','До 5 изображений'],
  ['Ценовая ориентация','—','Настраиваемый диапазон'],
  ['Документ после заявки','—','Предпросмотр + PDF'],
] as const

function Value({ children }: { children:string }) {
  if(children==='✓') return <i className="yes"><Check/></i>
  if(children==='—') return <i className="no">—</i>
  return <i className="comparison-text">{children}</i>
}

export function Comparison({ navigate }: { navigate: (r: Route) => void }) {
  return <div className="comparison-page">
    <button className="comparison-back" onClick={()=>navigate('/')}><ArrowLeft/> Вернуться к выбору</button>
    <header><span className="eyebrow">СРАВНЕНИЕ ДВУХ ПОДХОДОВ</span><h1>ESSENTIEL<br/><i>или</i> PREMIUM?</h1><p>Оба варианта профессионально представляют строительную компанию. Разница — в глубине пользовательского опыта и в том, насколько сайт помогает собрать и обработать новое обращение.</p></header>
    <section className="comparison-principle"><span>ОБЩАЯ ОСНОВА</span><p>В обоих примерах клиент увидит услуги, выполненные работы, информацию о компании, преимущества, отзывы, карту Côte d’Azur и способ связаться.</p></section>
    <div className="comparison-table">
      <div className="comparison-row comparison-head"><span>Возможность</span><b>ESSENTIEL</b><b>PREMIUM</b></div>
      {rows.map(([name,e,p])=><div className="comparison-row" key={name}><span>{name}</span><Value>{e}</Value><Value>{p}</Value></div>)}
    </div>
    <div className="comparison-summary">
      <article><small>01 · ESSENTIEL</small><h2>Понятный путь к заявке.</h2><p>Клиент знакомится с компанией, последовательно просматривает услуги и проекты, а затем отправляет сообщение через классическую форму.</p><button onClick={()=>navigate('/essentiel')}>Открыть ESSENTIEL <ArrowRight/></button></article>
      <article><small>02 · PREMIUM</small><h2>Более глубокий digital experience.</h2><p>Клиент взаимодействует с контентом, видит проекты в динамике, проходит структурированный бриф, добавляет фотографии и получает PDF.</p><button onClick={()=>navigate('/premium')}>Открыть PREMIUM <ArrowRight/></button></article>
    </div>
    <section className="comparison-conclusion"><span>КЛЮЧЕВОЕ ОТЛИЧИЕ</span><strong>ESSENTIEL приводит к обычной заявке. PREMIUM помогает заранее собрать больше полезной информации о проекте и делает первый контакт более подготовленным.</strong></section>
    <button className="solid-dark" onClick={()=>navigate('/')}>Вернуться к выбору <ArrowLeft size={17}/></button>
  </div>
}
