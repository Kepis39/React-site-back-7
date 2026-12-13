import { useEffect, useState } from 'react'
import { Photo } from "../../../Photo.js"
import clasess from '../Page1_sect6/page1_sect6.module.scss'

function formatPrice(price) {
  const num = Number(price)
  if (Number.isNaN(num)) return ''
  return `$${Number.isInteger(num) ? num : num.toFixed(1)}`
}

export default function Page1_sect6() {
  const [packages, setPackages] = useState([])
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    fetch('http://localhost:3000/api/packages')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setPackages(Array.isArray(data) ? data : []))
      .catch(console.error)
  }, [])

  const togglePanel = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section className={clasess.sect6}>
      <div className={clasess.big_container}>
        <div className={clasess.verh}>
          <img src={Photo.ComboOffers} />
          <h2>Best Recommendation Menu</h2>
        </div>
        <div className={clasess.container}>
          {packages.map((pkg) => {
            const isOpen = openId === pkg.id

            return (
              <article key={pkg.id} className={clasess.card}>
                <div className={`${clasess.panel} ${isOpen ? clasess.open : ''}`}>
                  <div className={clasess.header}>
                    <button
                      type="button"
                      className={clasess.lineBtn}
                      onClick={() => togglePanel(pkg.id)}
                      aria-label={`Открыть ${pkg.title}`}
                    />
                    <h3 className={clasess.title}>{pkg.title}</h3>
                  </div>

                  <div className={clasess.body}>
                    <div className={clasess.bodyInner}>
                      <ul className={clasess.list}>
                        {(Array.isArray(pkg.items) ? pkg.items : []).map((dish, i) => (
                          <li key={i} className={clasess.dish}>
                            {dish}
                          </li>
                        ))}
                      </ul>

                      <p className={clasess.priceRow}>
                        <strong className={clasess.price}>
                          {formatPrice(pkg.price)}
                        </strong>
                        <small className={clasess.unit}>/person</small>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}