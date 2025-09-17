import React from 'react'
import Icons from './Icons'
import Navebar from '../right/Navebar';

function Left() {
  return (
    <div className='w-[20%]  bg-pink-500 text-white border-r-2 border-black'>
      <div className='bg-pink-500 text-white fixed top-0 left-0 bottom-0 z-50 bg-grey-500 '>
      <Icons/>
      <Navebar/>
    </div>
    </div>
  )
}

export default Left;
