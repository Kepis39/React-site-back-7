import classes from '../Page3_sect5/page3_sect5.module.scss'
import { Photo } from "../../../Photo.js"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

import { Navigation } from 'swiper/modules';
export default function Page3_sect5() {
  return (
    <>
       <section className={classes.sect5}>
   <div className={classes.big_container}>
    <div className={classes.zagolovok}>
      <img src={Photo.Testimonials}/>
      <h2>Customer Reviews</h2>
    </div>
    <div className={classes.swipper_block}>
      <Swiper className={classes.mySwiper} navigation={true} modules={[Navigation]}>
        <SwiperSlide>
          <div className={classes.block}>
            <div className={classes.container}>
              <div className={classes.socseti}>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
                doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
                veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
              </div>
              <div className={classes.slovo}>
              <img src={Photo.Vector} />
              <h2>Jonathan Xander</h2>
            </div>
            </div>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className={classes.block}>
            <div className={classes.container}>
              <div className={classes.socseti}>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
                doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
                veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
              </div>
              <div className={classes.slovo}>
              <img src={Photo.Vector} />
              <h2>Jonathan Xander</h2>
            </div>
            </div>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className={classes.block}>
            <div className={classes.container}>
              <div className={classes.socseti}>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
                doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
                veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
              </div>
              <div className={classes.slovo}>
              <img src={Photo.Vector} />
              <h2>Jonathan Xander</h2>
            </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </div>
</section>
    </>
)
}