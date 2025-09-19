import React from "react";
import { Handshake, SearchCheck, ShieldCheck } from "lucide-react";

const AboutUs = () => {
  return (
    <div className="bg-[#123332]">
      <div className="max-w-7xl mx-auto px-6 py-12 text-center">
        {/* Section Title */}
        <h3 className="text-[#EF9C82] font-semibold text-lg uppercase tracking-wide">
          About Us
        </h3>

        <h1 className="text-[#FFD9BE] text-3xl sm:text-5xl lg:text-7xl font-bold mt-2 mb-6 max-w-5xl mx-auto leading-tight">
          <span className="text-[#FC8338]">Trusted</span> Partnership, Inspired Growth
        </h1>

        <p className="text-gray-300 max-w-3xl mx-auto mb-12 text-lg">
          JSR Fintech Pvt Ltd is a premier financial partner. We are business partners of 
          JM Financial Services. Our focus is on your wealth creation.
        </p>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-[#325251] shadow-lg rounded-xl p-8 hover:shadow-xl hover:scale-105 transition transform duration-300 flex flex-col items-center gap-6">
            <Handshake className="w-16 h-16 text-[#FC8338]" />
            <h2 className="text-2xl font-semibold text-[#FFD9BE]">Partnership</h2>
            <p className="text-gray-300 text-center">
              Empowering your financial journey. Built on trust and mutual goals.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#325251] shadow-lg rounded-xl p-8 hover:shadow-xl hover:scale-105 transition transform duration-300 flex flex-col items-center gap-6">
            <SearchCheck className="w-16 h-16 text-[#FC8338]" />
            <h2 className="text-2xl font-semibold text-[#FFD9BE]">Growth</h2>
            <p className="text-gray-300 text-center">
              Strategic insights for long-term wealth. See your investments flourish.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#325251] shadow-lg rounded-xl p-8 hover:shadow-xl hover:scale-105 transition transform duration-300 flex flex-col items-center gap-6">
            <ShieldCheck className="w-16 h-16 text-[#FC8338]" />
            <h2 className="text-2xl font-semibold text-[#FFD9BE]">Trust</h2>
            <p className="text-gray-300 text-center">
              Reliable guidance, transparent dealings. Your financial security is paramount.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
