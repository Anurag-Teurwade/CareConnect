import { useState } from 'react'
import logo from './assets/logo.png'
import './App.css'
// 
import Navbar from './components/Navbar'

function App() {
 

  return (

      <div>
        <img src={logo} alt="CareConnect Logo"  width={150} height={100}/>
   {/* <h4>Welcome to CareConnect</h4> */}
   <Navbar/>
   {/* <Login/> */}
    </div>
  )
}

export default App
