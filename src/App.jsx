import React from 'react'
import {Route, Routes} from "react-router"
import Home from './pages/Home'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'

function App() {
  return (
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
    </Routes>
  )
}

export default App
