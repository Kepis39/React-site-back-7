import { useState } from 'react'
import { Photo } from "../../../Photo.js"
import classes from "../Page1_sect7/page1_sect7.module.scss"

export default function Page1_sect7() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [guests, setGuests] = useState('2 Person')
  const [date, setDate] = useState('21/07/2024')
  const [time, setTime] = useState('18.00 PM')
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)

    try {
      const res = await fetch('http://localhost:3000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, guests, date, time }),
      })

      const data = await res.json()

      if (!res.ok) {
        setStatus({ type: 'error', text: data.error || 'Не удалось забронировать' })
        return
      }

      setStatus({ type: 'success', text: `Бронь #${data.booking.id} создана для ${data.booking.customer_name}!` })
      setName('')
      setPhone('')
    } catch {
      setStatus({ type: 'error', text: 'Не удалось связаться с сервером' })
    }
  }

  return (
    <section className={classes.sect}>
      <div className={classes.big_container}>
        <div className={classes.left}>
          <img src={Photo.Reservation}/>
          <h2>Fell Happiness by Making<br/>
           a Reservation</h2>
          <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem <br/>            
          accusantium doloremque laudantium, totam rem aperiam,<br/>             
          eaque ipsa quae ab illo inventore veritatis et quasi <br/>    
          architectoerror sit voluptatem accusantium doloremque<br/>             
          laudantium  ab illo inventore veritatis et quasi </p>
        </div>

        <form className={classes.formBox} onSubmit={handleSubmit}>
          <div className={classes.formInner}>
            <h3>Book Table</h3>

            <div className={classes.fields}>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <div className={classes.row}>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />

                <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                  <option value="1 Person">1 Person</option>
                  <option value="2 Person">2 Person</option>
                  <option value="4 Person">4 Person</option>
                  <option value="6 Person">6 Person</option>
                </select>
              </div>

              <div className={classes.row}>
                <select value={date} onChange={(e) => setDate(e.target.value)}>
                  <option value="21/07/2024">21/07/2024</option>
                  <option value="22/07/2024">22/07/2024</option>
                  <option value="23/07/2024">23/07/2024</option>
                </select>

                <select value={time} onChange={(e) => setTime(e.target.value)}>
                  <option value="18.00 PM">18.00 PM</option>
                  <option value="19.00 PM">19.00 PM</option>
                  <option value="20.00 PM">20.00 PM</option>
                </select>
              </div>
            </div>

            <button type="submit" className={classes.btn}>
              BOOK NOW
            </button>

            {status && <p>{status.text}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
