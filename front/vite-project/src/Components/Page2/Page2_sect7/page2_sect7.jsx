import clasess from '../Page2_sect7/page2_sect7.module.scss'
import { Photo } from "../../../Photo.js"
export default function Page2_sect7() {
  return (
    <>
     <section className={clasess.sect7}>
      <div className={clasess.container}>
        <div className={clasess.verh}>
          <img src={Photo.Discover}/>
          <h2>The Best Ingredients</h2>
        </div>
        <img src={Photo.Groupfff}/>
      </div>
     </section>
    </>
)
}