import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const collections = [
  {
    id: 1,
    name: "Marvel Movies",
    count: 12,
    images: [
      "https://i.pinimg.com/736x/89/10/06/891006ac9e4e446c2d7d7380b790c95a.jpg",
      "https://wallpapers.com/images/hd/iron-man-poster-4k-3k0p2x5r0v0d2h9k.jpg",
      "https://wallpapers.com/images/hd/thor-movie-poster-4k-z8t0v9k6m1j3l2h4.jpg",
    ],
  },
  {
    id: 2,
    name: "Weekend Watch",
    count: 8,
    images: [
      "https://wallpapers.com/images/hd/avengers-endgame-poster-4k-l0v0wz7j6n5b7z9p.jpg",
      "https://wallpapers.com/images/hd/captain-america-poster-4k-m2k3p9v0r6j5z8.jpg",
    ],
  },
  {
    id: 3,
    name: "Crime & Thriller",
    count: 6,
    images: [
      "https://wallpapers.com/images/hd/joker-movie-poster-4k-1t2s3v4z5.jpg",
      "https://wallpapers.com/images/hd/batman-dark-knight-poster-4k-z5y7p9.jpg",
    ],
  },
];

const MyCollections = () => {
  return (
    <div className="lg:pl-[22%] w-full min-h-screen bg-[#0f0c1b] text-white">
      <Navbar />

      {/* Header */}
      <div className="sm:flex justify-between items-center px-5 py-6">
        <div>
          <h1 className="text-3xl font-semibold">My Collections</h1>
          <p className="text-gray-400 mt-1">
            Organize movies & shows your way
          </p>
        </div>

        <button className="mt-5 px-5 py-2 bg-purple-600 rounded-lg font-semibold hover:bg-purple-700 transition">
          + Create Collection
        </button>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-5 pb-10">
        {collections.map((collection) => (
          <div
            key={collection.id}
            className="rounded-2xl bg-[#191526] p-4 cursor-pointer hover:scale-105 transition"
          >
            {/* Image collage */}
            <div className="grid grid-cols-2 gap-1 h-[140px] overflow-hidden rounded-xl mb-4">
              {collection.images.slice(0, 4).map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ))}
            </div>

            <h2 className="text-lg font-semibold">{collection.name}</h2>
            <p className="text-sm text-gray-400">
              {collection.count} titles
            </p>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default MyCollections;
