import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from './Home'
import Signup from './Signup'
import Login from './Login'

import {BrowserRouter, Routes, Route} from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Login/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/signup" element={<Signup/>} />
    <Route path="/home" element={<Home/>} />
   </Routes>
   </BrowserRouter>

   
  )
  
  
}

export default App
