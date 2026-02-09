import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Navbarlaptop from './components/Navbarlaptop'
import Navbar from './components/Navbar'
import Home from './Pages/Home'
import Explore from './Pages/Explore'
import Genres from './Pages/Genres'
import Collection from './Pages/Collection'
import Continue from './Pages/Continue'
import Download from './Pages/Download'
import Favourites from './Pages/Favourites'
import Setting from './Pages/Setting'
import Recent from './Pages/Recent'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='h-full w-full bg-[#0F0F1F] text-white'>
      <div className='flex items-start'>
        <Navbarlaptop />

        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/genres" element={<Genres />} />
        <Route path="/collections" element={<Collection />} />
        <Route path="/continue" element={<Continue />} />
        <Route path="/downloads" element={<Download />} />
        <Route path="/settings" element={<Setting />} />
        <Route path="/recent" element={<Recent />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>

      </div>
    </div>
  )
}

export default App
