import { Route, Routes } from 'react-router-dom'
import './App.css'
import About from './pages/About'
import Home from './pages/Home'
import Layout from './HOC/Layout'

function App() {

  return (
  <div className=''>
   <Routes>
    <Route element={<Layout />}>

    <Route path='/' element={<Home />} />
    <Route path='/about' element={<About />} />
    </Route>

   </Routes>
  </div>
  )
}

export default App
