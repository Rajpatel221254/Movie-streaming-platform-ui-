import React from 'react'
import Navbar from "../components/Navbar";

const Recent = () => {
  return (
    <div className='lg:pl-[22%] lg:w-full w-full'>
      <Navbar />

      <div>
        <h1 className='pl-3 text-3xl font-bold mb-2'>Recently Added</h1>
        <h2 className='pl-3 text-xl font-semibold mb-2'>Latest movies & shows</h2>

         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 px-5 sm:px-10 py-5 overflow-x-auto'>

        <div className=' flex gap-4 flex-col rounded-xl overflow-hidden bg-[#191526] hover:scale-105 transition-all duration-150 ease'>
          <img className='w-full h-[50vh] object-cover object-center' src="https://i.pinimg.com/736x/89/10/06/891006ac9e4e446c2d7d7380b790c95a.jpg" alt="" />

          <div className='flex flex-col gap-4 px-2 pb-2'>

            <h1 className='text-2xl font-semibold text-center'>The Avengers</h1>

          <div className='flex items-center pb-2 gap-10 lg:justify-between lg:gap-0 justify-center'>
            <button className='px-4 py-2 bg-blue-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Play</button>
            <button className='px-4 py-2 bg-green-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Download</button>
          </div>
          </div>
        </div>
        
        <div className=' flex gap-4 flex-col rounded-xl overflow-hidden bg-[#191526] hover:scale-105 transition-all duration-150 ease'>
          <img className='w-full h-[50vh] object-cover object-center' src="https://i.pinimg.com/736x/89/10/06/891006ac9e4e446c2d7d7380b790c95a.jpg" alt="" />

          <div className='flex flex-col gap-4 px-2 pb-2'>

            <h1 className='text-2xl font-semibold text-center'>The Avengers</h1>

          <div className='flex items-center pb-2 gap-10 lg:justify-between lg:gap-0 justify-center'>
            <button className='px-4 py-2 bg-blue-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Play</button>
            <button className='px-4 py-2 bg-green-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Download</button>
          </div>
          </div>
        </div>
        
        <div className=' flex gap-4 flex-col rounded-xl overflow-hidden bg-[#191526] hover:scale-105 transition-all duration-150 ease'>
          <img className='w-full h-[50vh] object-cover object-center' src="https://i.pinimg.com/736x/89/10/06/891006ac9e4e446c2d7d7380b790c95a.jpg" alt="" />

          <div className='flex flex-col gap-4 px-2 pb-2'>

            <h1 className='text-2xl font-semibold text-center'>The Avengers</h1>

          <div className='flex items-center pb-2 gap-10 lg:justify-between lg:gap-0 justify-center'>
            <button className='px-4 py-2 bg-blue-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Play</button>
            <button className='px-4 py-2 bg-green-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Download</button>
          </div>
          </div>
        </div>
        
        <div className=' flex gap-4 flex-col rounded-xl overflow-hidden bg-[#191526] hover:scale-105 transition-all duration-150 ease'>
          <img className='w-full h-[50vh] object-cover object-center' src="https://i.pinimg.com/736x/89/10/06/891006ac9e4e446c2d7d7380b790c95a.jpg" alt="" />

          <div className='flex flex-col gap-4 px-2 pb-2'>

            <h1 className='text-2xl font-semibold text-center'>The Avengers</h1>

          <div className='flex items-center pb-2 gap-10 lg:justify-between lg:gap-0 justify-center'>
            <button className='px-4 py-2 bg-blue-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Play</button>
            <button className='px-4 py-2 bg-green-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Download</button>
          </div>
          </div>
        </div>
        
        <div className=' flex gap-4 flex-col rounded-xl overflow-hidden bg-[#191526] hover:scale-105 transition-all duration-150 ease'>
          <img className='w-full h-[50vh] object-cover object-center' src="https://i.pinimg.com/736x/89/10/06/891006ac9e4e446c2d7d7380b790c95a.jpg" alt="" />

          <div className='flex flex-col gap-4 px-2 pb-2'>

            <h1 className='text-2xl font-semibold text-center'>The Avengers</h1>

          <div className='flex items-center pb-2 gap-10 lg:justify-between lg:gap-0 justify-center'>
            <button className='px-4 py-2 bg-blue-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Play</button>
            <button className='px-4 py-2 bg-green-800 font-semibold rounded text-sm hover:scale-105 active:scale-95 transition-all duration-150 ease'>Download</button>
          </div>
          </div>
        </div>
      


      </div>
      </div>
    </div>
  )
}

export default Recent
