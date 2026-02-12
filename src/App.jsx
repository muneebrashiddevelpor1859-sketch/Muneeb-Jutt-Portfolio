import React from 'react'
import Navbar from './components/shared/Navbar'
import Home from './components/pages/Home'
import Footer from './components/shared/Footer'
import About from './components/pages/About'
import Blog from './components/Blog'
import Contact from './components/Contact'
import {BrowserRouter,Routes,Route} from'react-router-dom'
import Price from './components/Price'

function App() {
  return (
    <BrowserRouter>
       <Navbar/>
       <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About/>} />
        <Route path='/Price' element={<Price/>}/>
        <Route path='/Blog' element={<Blog/>} />
        <Route path='/Contact' element={<Contact/>} />
       </Routes>
     <Footer/>
      
    </BrowserRouter>
  )
}

export default App
