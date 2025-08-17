import React from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from './components/Home'
import Details from './components/Details'
import { NavLink } from 'react-router-dom'
import Create from './components/Create'
import Edit from './components/Edit'

function App() {

  const {search, pathname } = useLocation();

  return (
    <div className='h-screen w-screen flex'> 
    {(pathname != '/' || search.length > 0) && (
      <Link to='/'
      className='text-red-300 absolute left-[17%] top-[3%]'
      >
      Home
      </Link>
    )}


<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/details/:id' element={<Details/>}/>
  <Route path='/Create' element ={<Create/>}/>
  <Route path='/edit/:id' element = {<Edit/>} />
</Routes>
    
    </div>
  )
}

export default App