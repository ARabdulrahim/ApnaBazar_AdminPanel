import React from 'react'
import Left from './left/Left'
import AuthUser from '../context/AuthUser'

function Home() {
  return (
    <div className='flex h-screen'>
      <Left />
    </div>
  )
}

export default AuthUser(Home);
