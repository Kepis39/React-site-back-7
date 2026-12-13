import { useEffect, useState } from 'react'
import { Photo } from "../../../Photo.js"
import clasess from '../Page1_sect5/page1_sect5.module.scss'


function formatPrice(price) {
  const num = Number(price)
  if (Number.isNaN(num)) return ''
  return `$${Number.isInteger(num) ? num : num.toFixed(1)}`
}

export default function Page1_sect5() {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/api/menu')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setItems(Array.isArray(data) ? data.slice(0, 5) : []))
      .catch(console.error)
  }, [])

  return (
    <section className={clasess.sect5}>
      <div className={clasess.container}>
        <div className={clasess.card}>
          {items.map((item) => (
            <article key={item.id} className={clasess.item}>
              <div className={clasess.top}>
                <h3 className={clasess.title}>{item.title}</h3>
                <span className={clasess.dots} aria-hidden="true" />
                <span className={clasess.price}>
                  {formatPrice(item.price)}
                </span>
              </div>
              {item.description && (
                <p className={clasess.description}>{item.description}</p>
              )}
            </article>
          ))}
        </div>

        <div className={clasess.foto}>
          <div className ={clasess.ver}>
         <img src={Photo.Groufwfwf}/>
          </div>
          <div className={clasess.cen}>
          <img src={Photo.HSwqw}/>
          </div>
          <div className={clasess.niz}>
           <img src={Photo.Grouvwgfw}/>
          </div>
        </div>
      </div>
    </section>
  )
}