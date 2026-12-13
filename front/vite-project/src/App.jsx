import Page1 from './Pages/Page1'
import Page2 from './Pages/Page2'
import Page3 from './Pages/Page3'
import Page4 from './Pages/Page4'
import Footer from './Footer/footer'
import './App.scss'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
export default function App() {
  return (
    <>
     <BrowserRouter>
    <Routes>
      <Route path="/" element={<Page1 />} />
      <Route path="/Page2" element={<Page2 />} />
      <Route path="/Page3" element={<Page3 />} />
      <Route path="/Page4" element={<Page4 />} />
    </Routes>
      <Footer/>
     </BrowserRouter>
    </>
  )
}


