import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const downloads = [
  {
    id: 1,
    title: "The Avengers",
    duration: "2h 34m",
    quality: "1080p",
    size: "1.8 GB",
    image:
      "https://i.pinimg.com/736x/89/10/06/891006ac9e4e446c2d7d7380b790c95a.jpg",
  },
  {
    id: 2,
    title: "Avengers Endgame",
    duration: "3h 01m",
    quality: "4K",
    size: "3.2 GB",
    image:
      "https://wallpapers.com/images/hd/avengers-endgame-poster-4k-l0v0wz7j6n5b7z9p.jpg",
  },
];

const Downloads = () => {
  return (
    <div className="lg:pl-[22%] w-full min-h-screen bg-[#0f0c1b] text-white">
      <Navbar />

      {/* Header */}
      <div className="px-5 py-6">
        <h1 className="text-3xl font-semibold">Downloads</h1>
        <p className="text-gray-400 mt-1">
          Movies & shows available offline
        </p>
      </div>

      {/* Downloads List */}
      <div className="px-5 pb-10 space-y-4">
        {downloads.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 bg-[#191526] rounded-xl p-4 items-center"
          >
            {/* Thumbnail */}
            <img
              src={item.image}
              alt={item.title}
              className="w-[120px] h-[70px] object-cover rounded-lg"
            />

            {/* Info */}
            <div className="flex-1">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-sm text-gray-400">
                {item.duration} • {item.quality} • {item.size}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-purple-600 rounded-lg text-sm font-semibold hover:bg-purple-700 transition">
                Play
              </button>

              <button
                className="px-4 py-2 bg-red-600/80 rounded-lg text-sm font-semibold hover:bg-red-700 transition"
                title="Remove download"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Downloads;
