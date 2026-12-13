import clasess from '../Page2_sect2/page2_sect2.module.scss'
import { Photo } from "../../../Photo.js"
import { useEffect, useState } from 'react'
function formatPrice(price) {
  const num = Number(price)
  if (Number.isNaN(num)) return ''
  return `$${Number.isInteger(num) ? num : num.toFixed(1)}`
}
export default function Page2_sect2() {
  const [dishes, setDishes] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/api/promo-dishes')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setDishes(Array.isArray(data) ? data : []))
      .catch(console.error)
  }, [])
  return (
    <>
    <section className={clasess.sect2}>
      <div className={clasess.big_container}>
        <div className={clasess.top_container}>
          <img src={Photo.HotPromo} alt="" />
          <h2>Special Offer on Sunday</h2>
        </div>

        <div className={clasess.container}>
          {dishes.map((item) => (
            <article key={item.id} className={clasess.card}>
              <div className={clasess.imageBox}>
                <img src={item.image_url} alt={item.title} />
                <p>{item.discount}</p>
              </div>

              <h3>{item.title}</h3>
              <p>{formatPrice(item.price)}</p>
            </article>
          ))}
        </div>
      </div>
      </section>
    </>
)
}