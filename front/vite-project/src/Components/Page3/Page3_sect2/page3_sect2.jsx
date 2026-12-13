import clasess from '../Page3_sect2/page3_sect2.module.scss'
import { Photo } from "../../../Photo.js"
export default function Page3_sect2() {
  return (
    <>
     <section className={clasess.sect2}>
      <div className={clasess.big_container}>
        <div className={clasess.top}>
          <div className={clasess.titleBlock}>
           <img src={Photo.Aboutwff}/>
            <h2>High Service for All<br/> Customer</h2>
          </div>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem<br/>
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa<br/>
            quae ab illo inventore veritatis et quasi architecto beatae vitae<br/>
            dicta sunt explicabo.
          </p>
        </div>
        <div className={clasess.media}>
          <img src={Photo.restaurant}/>
          <img src={Photo.Groutfeeg} />
        </div>
        <div className={clasess.stats}>
          <div className={clasess.statItem}>
            <h3>8</h3>
            <p>Years Experience</p>
          </div>
          <div className={clasess.statItem}>
            <h3>50+</h3>
            <p>Menu Dishes</p>
          </div>
        </div>
      </div>
    </section>
    </>
)
}