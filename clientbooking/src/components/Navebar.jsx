import React from 'react'
import {assets} from '../assets/assets'
import {Link} from 'react-router-dom'

const Navebar = () => {
  return (
    <>
    <div className='fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5'>
   
     <img src={assets.favchat} alt='logo' className="w-[100px] top"/>

    </div>
    </>
  )
}

export default Navebar