import clasess from '../Page4_sect3/page4_sect3.module.scss'
import { Photo } from "../../../Photo.js"
const schedule = [
  { day: 'Monday', time: ': 09.00 - 23.00' },
  { day: 'Tuesday', time: ': 09.00 - 23.00' },
  { day: 'Wednesday', time: ': 09.00 - 23.00' },
  { day: 'Thursday', time: ': 09.00 - 23.00' },
  { day: 'Friday', time: ': 09.00 - 23.00' },
  { day: 'Saturday', time: ': 08.00 - 23.00' },
  { day: 'Sunday', time: 'Closed', closed: true },
]
export default function Page4_sect3() {
  return (
    <>
       <section className={clasess.sect3}>
      <div className={clasess.big_container}>
        <div className={clasess.card}>
          <div className={clasess.cardInner}>
            <img src={Photo.OpeningHours} alt="Opening Hours" />

            <div className={clasess.schedule}>
              {schedule.map((item) => (
                <div key={item.day} className={clasess.row}>
                  <p>{item.day}</p>
                  <p data-closed={item.closed ? 'true' : undefined}>
                    {item.time}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={clasess.centerCol}>
          <div className={clasess.grayTop} />
          <div className={clasess.grayBottom} />
        </div>

        <div className={clasess.rightCol}>
          <img src={Photo.Groufwfwf}/>
          <div className={clasess.grayRight} />
          <img src={Photo.Groufdkjn}/>
        </div>
      </div>
    </section>
    </>
)
}