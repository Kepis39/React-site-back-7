import classes from '../Footer/footer.module.scss'
import { Photo } from "../Photo.js"
export default function Footer() {
  return (
    <>
       <footer>
        <div className={classes.big_container}>
          <div className={classes.container}>
              <div className={classes.left_container}>
              <img src={Photo.EXOT}/>
              <p>Lorem ipsum dolor sit amet, consectetur<br/>
                adipiscing elit, sed do eiusmod tempor<br/>
                Sed ut perspiciatis unde omnis iste </p>
                <img src={Photo.Grfhfh}/>
              </div>
              <div className={classes.right_container}>
              <ul>
                <li><a>Menu</a></li>
                <li>Home</li>
                <li>Our Menu</li>
                <li> About Us</li>
                <li>News</li>
              </ul>
              <ul>
                <li><a>Find Us</a></li>
                <li>Manikonda, Hyderabad,</li>
                <li>Telangana, India, 500089</li>
                <li> +91 9515889944</li>
                <li>design@chasvi.com</li>
              </ul>
              </div>
          </div>
          <div className={classes.niz}>

            <p>© Copyright Chasvi Co 2020, All right reserved.</p>
          </div>
        </div>
       </footer>
    </>
)
}