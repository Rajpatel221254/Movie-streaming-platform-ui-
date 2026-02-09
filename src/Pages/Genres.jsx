import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const genres = [
  {
    id: 1,
    name: "Action",
    image:
      "https://images.unsplash.com/photo-1606112219348-204d7d8b94ee",
  },
  {
    id: 2,
    name: "Drama",
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
  },
  {
    id: 3,
    name: "Comedy",
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
  },
  {
    id: 4,
    name: "Thriller",
    image:
      "https://images.unsplash.com/photo-1502134249126-9f3755a50d78",
  },
  {
    id: 5,
    name: "Romance",
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
  },
  {
    id: 6,
    name: "Sci-Fi",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
];

const Genres = () => {
  return (
    <div className="lg:pl-[22%] w-full min-h-screen bg-[#0f0c1b] text-white">
      <Navbar />

      <div className="px-5 py-6">
        <h1 className="text-3xl font-bold">Browse by Genres</h1>
        <p className="text-gray-400 mt-1">Choose your mood</p>
      </div>

      {/* Genre Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-5 pb-10">
        {genres.map((genre) => (
          <div
            key={genre.id}
            className="group relative h-[180px] rounded-xl overflow-hidden cursor-pointer"
          >
            {/* Image */}
            <img
              src={genre.image}
              alt={genre.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition flex items-center justify-center">
              <h2 className="text-2xl font-semibold tracking-wide">
                {genre.name}
              </h2>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Genres;
