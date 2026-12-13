import clasess from '../Page1_sect1/page1_sect1.module.scss'
import { useNavigate } from 'react-router-dom'
import Header from '../../../Header/header'
import { Photo } from "../../../Photo.js"
export default function Page1_sect1() {
  return (
    <>
     <section className={clasess.sect1}>
      <Header/>
      <div className={clasess.big_container}>
        <div className={clasess.left}>
         <img src={Photo.Welcome}/>
         <h1>The Authentic<br/>
          South Indian Food </h1>
          <p>Sed ut perspiciatis unde omnis iste natus error sit<br/>
           voluptatem accusantium doloremque laudantium </p>
           <button>KNOW MORE</button>
        </div>
        <div className={clasess.right}>
           <img src={Photo.Biryani}/>
        </div>
      </div>
     </section>
    </>
)
}