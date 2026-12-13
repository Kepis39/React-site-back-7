import clasess from '../Page3_sect3/page3_sect3.module.scss'
import { Photo } from "../../../Photo.js"
export default function Page3_sect3() {
  return (
    <>
       <section className={clasess.sect3}>
      <div className={clasess.big_container}>
        <div className={clasess.left}>
          <div className={clasess.block}></div>
          <img src={Photo.Ghgelm}/>
        </div>

        <div className={clasess.right}>
          <div className={clasess.top}>
            <img src={Photo.Vector}/>
            <img src={Photo.Grouglglglgl}/>
          </div>

          <div className={clasess.card}>
            <div className={clasess.content}>
              <img src={Photo.Quotes}/>
              <h2>Our Founder</h2>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem<br/>
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa<br/>
                quae ab illo inventore veritatis et quasi architecto beatae vitae<br/>
                dicta sunt explicabo.
              </p>
              <p>Andrew Jonshon</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
)
}