import clasess from '../Page2_sect1/page2_sect1.module.scss'
import Header from '../../../Header/header'
import { Photo } from "../../../Photo.js"
export default function Page2_sect1() {
  return (
    <>
     <section className={clasess.sect1}>
      <Header isLight={true}/>
        <div className={clasess.container}>
          <img src={Photo.Groutfeeg}/>
          <h1>Our Menu</h1>
          <img src={Photo.Grogoije}/>
        </div>
     </section>
    </>
)
}