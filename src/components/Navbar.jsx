import React from 'react'
import "remixicon/fonts/remixicon.css";

const Navbar = () => {
  return (
    <>
     {/* Navbar */}
    <div className=" px-2 lg:pl-0 lg:pr-2 py-4">
      <div className=" flex items-center justify-between text-white ">
      {/* Navbar left Section */}
      <div className="flex gap-4 items-center w-[80%]">
        <h4>
          <i className="ri-menu-line lg:hidden  text-2xl"></i>
        </h4>

        <h1 className='text-2xl font-semibold lg:block hidden'>Home</h1>
        
      </div>

      {/* Navbar right Section */}
      <div className="flex gap-3 items-center">
        <i className="ri-notification-2-line text-2xl"></i>
        <img
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover object-top"
          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
      </div>

    </div>
      <div className="border border-[#333] mt-4"></div>
    </div>
    </>
  )
}

export default Navbar
