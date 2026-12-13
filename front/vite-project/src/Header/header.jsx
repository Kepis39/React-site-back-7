import { NavLink } from 'react-router-dom';
import clasess from './header.module.scss'
import { Photo } from "../Photo.js"
 const getLinkClass = ({ isActive }) =>`${clasess.navLink} ${isActive ? clasess.active : ""}`;
export default function Header({ isLight = false }) {
  return (
    <>
    <header className={`${clasess.header} ${isLight ? clasess.light : ''}`}>
        <nav>
            <img src={Photo.Groueef}/>
            <ul>
                <li><NavLink to="/" className={getLinkClass}>Home</NavLink></li>
                <li><NavLink to="/Page2" className={getLinkClass}>Our Menu</NavLink></li>
                <li><NavLink to="/Page3" className={getLinkClass}>Gallery</NavLink></li>
                <li><NavLink to="/Page4" className={getLinkClass}>About Us</NavLink></li>
                <li>More</li>
            </ul>
           
        </nav>
    </header>
    </>
)
}