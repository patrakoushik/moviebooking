import React from 'react'
import Navebar from './components/Navebar.jsx'
import Footer from './components/Footer.jsx'
import { Routes, Route, useLocation } from 'react-router-dom'
import Movies from './pages/Movies.jsx'
import MovieDeatils from './pages/MovieDeatils.jsx'
import Home from './pages/Home.jsx'
import SeatLayout from './pages/SeatLayout.jsx'
import Mybooking from './pages/Mybooking.jsx'
import Favourite from './pages/Favourite.jsx'
import {Toaster} from 'react-hot-toast'


const App = () => {
  const isAdmin=useLocation().pathname.startsWith('/admin')
  return (
    <>
    <Toaster/>
     { !isAdmin &&< Navebar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDeatils />} />
        <Route path="/movies/:id/:date" element={<SeatLayout />} />
        <Route path="/mybooking" element={<Mybooking/>} />
        <Route path="/Favourite" element={<Favourite/>} />
        
      </Routes>

      {/* {!isAdmin && <Footer />} */}
    </>
  )
}

export default App