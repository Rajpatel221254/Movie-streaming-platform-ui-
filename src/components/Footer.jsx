import React from 'react'

const Footer = () => {
  return (
    <div className='flex flex-col md:flex-row gap-5 p-10 bg-[#080816] mr-4 mb-2 rounded-xl '>
      <div className='w-full md:w-1/5'>
        <div className="flex gap-3 items-center mb-5">
        <i className="ri-bilibili-line bg-[#9D7EC5] px-3 py-2 rounded"></i>
        <h1 className="text-2xl font-semibold">Vidhub</h1>
      </div>
      <p className='text-sm text-[#555] font-semibold'>Your ultimate destination for unlimited entertainment. Stream thousands of movies and shows.</p>
      <div className='flex gap-2 mt-4'>
        <h4><i className="ri-instagram-line"></i></h4>
        <h4><i className="ri-facebook-line"></i></h4>
        <h4><i className="ri-twitter-line"></i></h4>
        <h4><i className="ri-youtube-line"></i></h4>
      </div>
      </div>

      <div className='w-full md:w-1/5 flex flex-col gap-2'>
        <h4 className='font-bold'>Company</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>About Us</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Careers</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Press</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Blog</h4>
      </div>

      <div className='w-full md:w-1/5 flex flex-col gap-2'>
        <h4 className='font-bold'>Support</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Help Center</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Contact Us</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Privacy Policy</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Terms of Service</h4>
      </div>

      <div className='w-full md:w-1/5 flex flex-col gap-2'>
        <h4 className='font-bold'>Content</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Movies</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>TV Shows</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Originals</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Coming Soon</h4>
      </div>

      <div className='w-full md:w-1/5 flex flex-col gap-2'>
        <h4 className='font-bold'>Account</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>My List</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Account Settings</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Redeem Gift Card</h4>
        <h4 className='hover:text-white curso-pointer text-sm text-[#555] font-semibold'>Buy Gift Card</h4>
      </div>
    </div>
  )
}

export default Footer
