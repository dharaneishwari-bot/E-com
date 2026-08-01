import {Route,Routes} from 'react-router-dom'
import Header from './Header'
import Home from './Home'
import './App.css'
import Card from './Card'
import Signup from './Signup'
import Products from './Product'
import About from './About'
import { useState } from 'react'

function App() {
 const [serachquery,setsearchquery]=useState('') 

 return (
   <div className="app-shell">
     <Header setsearchquery={setsearchquery}  />
     <div className="page-shell">
       <Routes>
         <Route  path='/'  element={<Home/>} />
         <Route path='/about' element={<About/>}  />
         <Route path='/foods' element={<Card/>}/>
         <Route path='/products' element={<Products serachquery={serachquery} />} />
         <Route path='/register' element={<Signup/>}  />
       </Routes>
     </div>
   </div>
 )
}

export default App