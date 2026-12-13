import clasess from '../Page1_sect2/page1_sect2.module.scss'
import { Photo } from "../../../Photo.js"
export default function Page1_sect2() {
  return (
    <>
    <section className={clasess.sect2}>
        <div className={clasess.big_container}>
          <div className={clasess.top_container}>
            <img src={Photo.Discover}/>
            <h2>Our Specialist Cuisine</h2>
          </div>
          <div className={clasess.blocki_container}>
            <div className={clasess.block}>
              <div className={clasess.left}>
                <img src={Photo.Groupgee}/>
              </div>
              <div className={clasess.right}>
                <p>Middle - East Food</p>
                <p>Sed ut perspiciatis unde omnis iste natus error sit<br/>
                voluptatem accusantium doloremque laudantium, </p>
              </div>
            </div>
            <div className={clasess.block}>
              <div className={clasess.left}>
                <img src={Photo.Fooddw}/>
              </div>
              <div className={clasess.right}>
                <p>Korean Food</p>
                <p>Sed ut perspiciatis unde omnis iste natus error sit<br/>
                voluptatem accusantium doloremque laudantium, </p>
              </div>
            </div>
            <div className={clasess.block}>
              <div className={clasess.left}>
                <img src={Photo.Layer}/>
              </div>
              <div className={clasess.right}>
                <p>Western Food</p>
                <p>Sed ut perspiciatis unde omnis iste natus error sit<br/>
                voluptatem accusantium doloremque laudantium, </p>
              </div>
            </div>
            <div className={clasess.block}>
              <div className={clasess.left}>
                <img src={Photo.Foofw}/>
              </div>
              <div className={clasess.right}>
                <p>Chinese Food</p>
                <p>Sed ut perspiciatis unde omnis iste natus error sit<br/>
                voluptatem accusantium doloremque laudantium, </p>
              </div>
            </div>
          </div>
        </div>
    </section>
    </>
)
}