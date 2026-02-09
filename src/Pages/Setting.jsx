import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Settings = () => {
  return (
    <div className="lg:pl-[22%] w-full min-h-screen bg-[#0f0c1b] text-white">
      <Navbar />

      {/* Header */}
      <div className="px-5 py-6">
        <h1 className="text-3xl font-semibold">Settings</h1>
        <p className="text-gray-400 mt-1">
          Manage your account and preferences
        </p>
      </div>

      {/* Settings Sections */}
      <div className="px-5 pb-10 space-y-8 max-w-3xl">

        {/* Profile */}
        <div className="bg-[#191526] rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-4">Profile</h2>

          <div className="flex justify-between items-center py-3 border-b border-[#2a2540]">
            <span>Username</span>
            <span className="text-gray-400">Raj Patel</span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span>Email</span>
            <span className="text-gray-400">raj@email.com</span>
          </div>
        </div>

        {/* Playback */}
        <div className="bg-[#191526] rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-4">Playback</h2>

          <div className="flex justify-between items-center py-3 border-b border-[#2a2540]">
            <span>Autoplay next episode</span>
            <input type="checkbox" defaultChecked />
          </div>

          <div className="flex justify-between items-center py-3">
            <span>Video quality</span>
            <select className="bg-[#0f0c1b] border border-[#333] rounded px-3 py-1">
              <option>Auto</option>
              <option>1080p</option>
              <option>720p</option>
            </select>
          </div>
        </div>

        {/* Downloads */}
        <div className="bg-[#191526] rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-4">Downloads</h2>

          <div className="flex justify-between items-center py-3 border-b border-[#2a2540]">
            <span>Download quality</span>
            <select className="bg-[#0f0c1b] border border-[#333] rounded px-3 py-1">
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div className="flex justify-between items-center py-3">
            <span>Wi-Fi only downloads</span>
            <input type="checkbox" defaultChecked />
          </div>
        </div>

        {/* App Preferences */}
        <div className="bg-[#191526] rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-4">App Preferences</h2>

          <div className="flex justify-between items-center py-3 border-b border-[#2a2540]">
            <span>Dark mode</span>
            <input type="checkbox" defaultChecked />
          </div>

          <div className="flex justify-between items-center py-3">
            <span>Language</span>
            <select className="bg-[#0f0c1b] border border-[#333] rounded px-3 py-1">
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>

        {/* Logout */}
        <div className="bg-[#191526] rounded-xl p-5">
          <button className="w-full py-3 bg-red-600 rounded-xl font-semibold hover:bg-red-700 transition">
            Logout
          </button>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default Settings;
