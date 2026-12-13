import clasess from '../Page2_sect5/page2_sect5.module.scss'
import { Photo } from "../../../Photo.js"
import { useEffect, useState } from 'react'
function formatPrice(price) {
  const num = Number(price)
  if (Number.isNaN(num)) return ''
  return `$${Number.isInteger(num) ? num : num.toFixed(1)}`
}

export default function Page2_sect5() {
  const [items, setItems] = useState([])

   useEffect(() => {
    fetch('http://localhost:3000/api/menu')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setItems(Array.isArray(data) ? data.slice(30, 35) : []))
      .catch(console.error)
  }, [])
  return (
    <>
      <section className={clasess.sect5}>
                     <div className={clasess.big_container}>
                      <div className={clasess.left_container}>
                           <div className={clasess.card}>
                            <div className={clasess.verh}><img src={Photo.ExoticBiryanis}/></div>
                               <div className={clasess.menu}>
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
                           </div>
                      </div>
                      <div className={clasess.right_container}>
                         <div className={clasess.verh_foto}><img src={Photo.BYN}/></div>
                        <div className={clasess.niz}>
                          <img src={Photo.BY}/>
                          <img src={Photo.Groufwfwf}/>
                          <img src={Photo.B}/>
                          <img src={Photo.Groufdkjn}/>
                          </div>
                      </div>
                     </div>
                 </section>
    </>
)
}