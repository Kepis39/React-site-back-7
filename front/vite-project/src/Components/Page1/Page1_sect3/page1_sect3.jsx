import clasess from '../Page1_sect3/page1_sect3.module.scss'
import { Photo } from "../../../Photo.js"
export default function Page1_sect3() {
  return (
    <>
      <section className={clasess.sect3}>
       <div className={clasess.big_container}>
        <div className={clasess.left}>
          <div className={clasess.l}>
          <img src={Photo.Rectanglgg}/>
          </div>
          <div className={clasess.r}>
          <img src={Photo.Rectanglefwf}/>
          </div>
        </div>
        <div className={clasess.right}>
          <div className={clasess.block}>
            <div className={clasess.soder}>
            <img src={Photo.Aboutwff}/>
            <h2>Our Story Make History</h2>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem<br/>
              accusantium doloremque laudantium, totam rem<br/>
              aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto </p>
              <button>Read More <img src={Photo.Arrow}/></button>
              </div>
          </div>
          <div className={clasess.niz}>
            <img src={Photo.Groufwfwf}/>
          </div>
        </div>
       </div>
      </section>
    </>
)
}