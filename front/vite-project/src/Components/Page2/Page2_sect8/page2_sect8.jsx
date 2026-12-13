import clasess from '../Page2_sect8/page2_sect8.module.scss'
import { Photo } from "../../../Photo.js"
export default function Page2_sect8() {
  return (
    <>
     <section className={clasess.sect8}>
      <div className={clasess.big_container}>
        <div className={clasess.left}>
           <img src={Photo.Newslet}/>
           <h2>Subscribe Now !</h2>
        </div>
        <div className={clasess.right}>
          <input type="email" className={clasess.Pole} placeholder="Your Email" />
          <button>SUBSCRIBE</button>
        </div>
      </div>
     </section>
    </>
)
}