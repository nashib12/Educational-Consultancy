import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Footer from './Components/Footer'
import BackToTop from './Components/BackToTop'
import WhatsappBtn from './Components/WhatsappBtn'
import IntroductionPage from './Pages/IntroductionPage'

function App() {


  return (
  <>
  <BrowserRouter >
  <Navbar />
    <Routes>
      <Route path='/' element={ <Home />} />
      <Route path='/introduction' element={ <IntroductionPage />} />
    </Routes>
    <WhatsappBtn />
    <BackToTop />
    <Footer />
  </BrowserRouter>
  </>
  )
}

export default App
