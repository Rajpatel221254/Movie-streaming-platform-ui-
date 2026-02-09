import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const movies = [
  {
    id: 1,
    title: "The Avengers",
    image:
      "https://imgs.search.brave.com/cSH9OFEmUBRGlp84DxgTyKLzy_oQZwah2XTT7oDtUlM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDkwMjg5/MzcuanBn",
  },
  {
    id: 2,
    title: "Avengers Endgame",
    image:
      "https://imgs.search.brave.com/rSbSS5afYaDI0hA-8ftqtRd1WEv1ZvRORumyJ7qkSxo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzc5Lzkw/LzU3Lzc5OTA1NzBj/ZDRkNmJiZmFmYzk1/NTM3NjdkNDNhMDI3/LmpwZw",
  },
  {
    id: 3,
    title: "Iron Man",
    image:
      "https://imgs.search.brave.com/b5k3uI1HxM0va2rBPwmh13umGo-yLd1_Ag8nkn4RfbA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDM0MDUw/NzYuanBn",
  },
  {
    id: 4,
    title: "Thor",
    image:
      "https://imgs.search.brave.com/8XFjfSdbHjMUWyBuqcV3zsv3F17D_9KEJCWB6yh7Jrw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2EwLzBi/L2U1L2EwMGJlNTA2/NTI3NDlmNDEyNDc0/OTg1NjMyMjlkMDdj/LmpwZw",
  },
  {
    id: 5,
    title: "Captain America",
    image:
      "https://imgs.search.brave.com/A27q_Z-GPVwcY9MJPxxPWFkmqxIxbvsBM919RlXwjy0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzVhL2Vm/LzRhLzVhZWY0YTM1/YTAzOTU0NGM5ZjNi/MTRhNTk4YjE2Mzdm/LmpwZw",
  },
];

const Explore = () => {
  return (
    <div className="lg:pl-[22%] w-full min-h-screen bg-[#0f0c1b] text-white">
      <Navbar />

      {/* Search & Filter */}
      <div className="flex items-center justify-between px-5 py-6 gap-4">
        <div className="flex items-center gap-3 bg-[#191526] border border-[#333] px-4 py-3 rounded-2xl w-full md:w-[85%]">
          <i className="ri-search-line text-lg text-gray-400"></i>
          <input
            type="text"
            placeholder="Search movies, shows..."
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        <button className="flex items-center gap-2 px-5 py-3 bg-[#191526] border border-[#333] rounded-xl hover:bg-[#231c3b] transition">
          <i className="ri-filter-fill text-xl"></i>
          <span className="hidden md:block">Filter</span>
        </button>
      </div>

      {/* Movie Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-5 pb-10">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="group relative rounded-xl overflow-hidden bg-[#191526] cursor-pointer"
          >
            {/* Image */}
            <img
              src={movie.image}
              alt={movie.title}
              className="w-full h-[260px] object-cover transition-transform duration-300 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-4">
              <h2 className="text-lg font-semibold">{movie.title}</h2>

              <button className="mt-3 px-4 py-2 bg-purple-600 rounded text-sm font-semibold hover:bg-purple-700 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Explore;
