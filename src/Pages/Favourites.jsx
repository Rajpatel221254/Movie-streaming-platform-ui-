import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const favourites = [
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


const Favourites = () => {
  return (
    <div className="lg:pl-[22%] w-full min-h-screen bg-[#0f0c1b] text-white">
      <Navbar />

      <div className="px-5 py-6">
        <h1 className="text-3xl font-semibold">Your Favourites</h1>
        <p className="text-gray-400 mt-1">
          Movies & shows you’ve saved
        </p>
      </div>

      {/* Favourites Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-5 pb-10">
        {favourites.map((movie) => (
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

            {/* Remove button */}
            <button
              className="absolute top-3 right-3 bg-black/70 p-2 rounded-full hover:bg-red-600 transition"
              title="Remove from favourites"
            >
              <i className="ri-heart-fill text-white"></i>
            </button>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-end p-4">
              <h2 className="text-lg font-semibold">
                {movie.title}
              </h2>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Favourites;
