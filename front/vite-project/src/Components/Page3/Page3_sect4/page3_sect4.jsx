import clasess from '../Page3_sect4/page3_sect4.module.scss'
import { Photo } from "../../../Photo.js"
export default function Page3_sect4() {
  return (
    <>
      <section className={clasess.sect4}>
        <div className={clasess.big_container}>
        <div className={clasess.left}>
          <img src={Photo.OurVisionMission} alt="Our Vision & Mission" />

          <div className={clasess.list}>
            <div className={clasess.item}>
              <img src={Photo.fwjfpiwofinwfji}/>
              <div className={clasess.text}>
                <h3>Delicious Cuisine</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus<br/>
                   error sit voluptatem accusantium
                </p>
              </div>
            </div>
            <div className={clasess.item}>
              <img src={Photo.Groupgnrjg}/>
              <div className={clasess.text}>
                <h3>Fast Delivery</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus<br/>
                   error sit voluptatem accusantium
                </p>
              </div>
            </div>
            <div className={clasess.item}>
              <img src={Photo.Grohmkhkm}/>
              <div className={clasess.text}>
                <h3>Professional Chef</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus<br/>
                   error sit voluptatem accusantium
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={clasess.right}>
          <img src={Photo.Groufwfwf}/>
          <img src={Photo.Grklnbklrnlk}/>
        </div>
      </div>
      </section>
    </>
)
}