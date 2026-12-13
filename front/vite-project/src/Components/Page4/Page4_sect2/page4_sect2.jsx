import clasess from '../Page4_sect2/page4_sect2.module.scss'
import { Photo } from "../../../Photo.js"
import { useState } from 'react'
export default function Page4_sect2() {
   const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)
   const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)
    try {
      const res = await fetch('http://localhost:3000/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus(data.error || 'Не удалось отправить сообщение')
        return
      }
      setStatus('Сообщение успешно отправлено!')
      setName('')
      setEmail('')
      setPhone('')
      setSubject('')
      setMessage('')
    } catch {
      setStatus('Не удалось связаться с сервером')
    }
  }
  return (
    <>
       <section className={clasess.sect2}>
      <div className={clasess.big_container}>
        <div className={clasess.left}>
          <img src={Photo.ReachUs} alt="Reach Us" />
          <h2>Get in Touch with Us</h2>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt
          </p>

          <div className={clasess.contactsList}>
            <div className={clasess.contactItem}>
              <div className={clasess.iconCircle}>
                <img src={Photo.Vect} alt="" />
              </div>
              <div className={clasess.contactText}>
                <h3>+91 9515 889 944</h3>
                <p>Telephone</p>
              </div>
            </div>

            <div className={clasess.contactItem}>
              <div className={clasess.iconCircle}>
                <img src={Photo.Vecto} alt="" />
              </div>
              <div className={clasess.contactText}>
                <h3>hello@exoticindiaeats.com</h3>
                <p>Email</p>
              </div>
            </div>

            <div className={clasess.contactItem}>
              <div className={clasess.iconCircle}>
                <img src={Photo.Vec} alt="" />
              </div>
              <div className={clasess.contactText}>
                <h3>Braga St 28, Bandung, West Java</h3>
                <p>Location</p>
              </div>
            </div>
          </div>
        </div>

        <div className={clasess.right}>
          <form className={clasess.formBox} onSubmit={handleSubmit}>
            <div className={clasess.formInner}>
              <h3>Contact Form</h3>

              <div className={clasess.fields}>
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <div className={clasess.row}>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />

                  <input
                    type="text"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <textarea
                  placeholder="Message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className={clasess.btn}>
                SUBMIT
              </button>

              {status && <p>{status}</p>}
            </div>
          </form>

          <img src={Photo.Grogoije}/>
        </div>
      </div>
    </section>
    </>
)
}