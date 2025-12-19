import { useNavigate } from "react-router-dom";
import PromoBanner from "../components/PromoBanner";

const NAVBAR_HEIGHT = "72px";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen w-screen overflow-x-hidden bg-cover bg-center bg-no-repeat pt-[72px]"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/736x/7b/f0/9d/7bf09d10dfd7ed7e537f03918885645c.jpg')",
      }}
    >
      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center px-6 mt-12">
        <div className="w-full max-w-4xl bg-white/30 backdrop-blur-xl p-10 rounded-2xl shadow-xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
            RechargeX
          </h1>

          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-3">
            Recharge Instantly & Save More
          </h2>

          <p className="text-lg text-white/90 mb-8">
            Get access to 20+ OTT apps, exclusive offers, and fast recharges.
          </p>

          <button
            onClick={() => navigate("/plans")}
            className="px-10 py-3 bg-red-500 text-white rounded-full text-lg font-semibold shadow-lg hover:bg-red-600 transition"
          >
            Recharge Now
          </button>
        </div>
      </div>

      {/* WHY CHOOSE US SECTION */}
      <div className="mt-20 px-6">
        <div className="max-w-6xl mx-auto bg-white/20 backdrop-blur-lg rounded-2xl p-8 shadow-xl">
          <h2 className="text-4xl font-bold text-center text-white mb-8">Why Choose RechargeX?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="text-5xl mb-4"></div>
              <h3 className="text-xl font-bold text-white mb-2">Instant Recharge</h3>
              <p className="text-white/90">Lightning-fast recharges completed in seconds with 99.9% success rate</p>
            </div>
            
            <div className="text-center">
              <div className="text-5xl mb-4"></div>
              <h3 className="text-xl font-bold text-white mb-2">Best Offers</h3>
              <p className="text-white/90">Exclusive cashback offers and discounts on every recharge</p>
            </div>
            
            <div className="text-center">
              <div className="text-5xl mb-4"></div>
              <h3 className="text-xl font-bold text-white mb-2">20+ OTT Apps</h3>
              <p className="text-white/90">Access Netflix, Prime, Disney+ and more with our combo plans</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-full px-8 py-4 inline-block">
              <p className="text-2xl font-bold text-white">100M+ Happy Users Trust RechargeX</p>
            </div>
          </div>
        </div>
      </div>

      {/* PROMO SECTION */}
      <div className="mt-20 px-6">
        <PromoBanner />
      </div>
    </div>
  );
};

export default LandingPage;
