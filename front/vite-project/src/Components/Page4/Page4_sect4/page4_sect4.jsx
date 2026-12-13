import clasess from '../Page4_sect4/page4_sect4.module.scss'
import { Photo } from '../../../Photo.js'

export default function Page4_sect4() {
  return (
    <>
      <section className={clasess.sect4}>
        <div className={clasess.big_container}>
          <div className={clasess.left}>
            <div className={clasess.verh}>
            <img src={Photo.Discover}/>
            <h2>Our Chef will Make<br/>
             You Satisfying
             </h2>
             </div>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit<br/>
               voluptatem accusantium doloremque laudantium,<br/>
                totam rem aperiam, eaque ipsa quae ab illo
            </p>
            <button type="button" className={clasess.btn}>
              ORDER NOW
            </button>
          </div>

          <div className={clasess.right}>
            <div className={clasess.grayBox} />
            <img src={Photo.Grouvwgfw} alt="" />
          </div>
        </div>
      </section>
    </>
  )
}
