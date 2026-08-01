import { useState, useEffect } from 'react'
import './App.css'
import api from './api/axios'

function App() {
  useEffect(() => {
    api.get('/healthcheck').then((res)=>console.log(res))
  
  
  }, [])
  
  
  return (
    <>
    <button className='bg-amber-200'></button>
    </>
  )
}

export default App
