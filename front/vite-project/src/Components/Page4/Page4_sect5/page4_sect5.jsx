import clasess from '../Page4_sect5/page4_sect5.module.scss'
import { Photo } from '../../../Photo.js'
const socials = [
  { id: 1, icon: Photo.Groupgwgm, href: 'https://facebook.com', name: 'Facebook' },
  { id: 2, icon: Photo.Groufgnwfgj, href: 'https://twitter.com', name: 'Twitter' },
  { id: 3, icon: Photo.Groqoeqen, href: 'https://instagram.com', name: 'Instagram' },
  { id: 4, icon: Photo.Groubcwl, href: 'https://youtube.com', name: 'YouTube' },
  { id: 5, icon: Photo.Groupfwkmf, href: 'https://line.me', name: 'LINE' },
]
export default function Page4_sect5() {
  return (
    <>
     <section className={clasess.sect5}>
      <div className={clasess.container}>
        {socials.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className={clasess.item}
          >
            <img src={item.icon} alt={item.name} />
          </a>
        ))}
      </div>
    </section>
    </>
)
}