import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const continueData = [
  {
    id: 1,
    title: "Avengers",
    episode: "Ep. 3",
    duration: "2h 34m",
    progress: 70,
    image:
      "https://static0.colliderimages.com/wordpress/wp-content/uploads/the-avengers-movie-poster-banners-03-600x239.jpg",
  },
  {
    id: 2,
    title: "Iron Man",
    episode: "Ep. 1",
    duration: "1h 50m",
    progress: 40,
    image:
      "https://wallpapers.com/images/hd/iron-man-poster-4k-3k0p2x5r0v0d2h9k.jpg",
  },
  {
    id: 3,
    title: "Thor",
    episode: "Ep. 5",
    duration: "2h 10m",
    progress: 85,
    image:
      "https://wallpapers.com/images/hd/thor-movie-poster-4k-z8t0v9k6m1j3l2h4.jpg",
  },
];

const ContinueRow = ({ title }) => (
  <div className="mb-8">
    <h2 className="pl-5 text-xl lg:text-2xl font-semibold">{title}</h2>

    <div className="flex gap-4 overflow-x-auto px-5 py-4 continue">
      {continueData.map((item) => (
        <div
          key={item.id}
          className="shrink-0 w-[320px] h-[180px] rounded-2xl bg-cover bg-center relative overflow-hidden cursor-pointer group"
          style={{ backgroundImage: `url(${item.image})` }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-between p-4">
            <h3 className="text-lg font-semibold">{item.title}</h3>

            <div>
              <div className="flex justify-between text-sm text-gray-300 mb-1">
                <span>{item.episode}</span>
                <span>{item.duration}</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-600"
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Continue = () => {
  return (
    <div className="lg:pl-[22%] w-full min-h-screen bg-[#0f0c1b] text-white">
      <Navbar />

      <ContinueRow title="Continue Watching (Movies)" />
      <ContinueRow title="Continue Watching (TV Shows)" />
      <ContinueRow title="Continue Watching (Series)" />

      <Footer />
    </div>
  );
};

export default Continue;
