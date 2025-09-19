import React from "react";
import Image from "next/image";

const Services = () => {
  return (
    <div className="bg-[#FC8338] py-12">
      {/* Services Cards Section */}
      <div className="max-w-7xl m-auto bg-[#123332] rounded-xl shadow-lg py-16 px-8 mt-12 flex flex-col gap-16 items-center">
        <h1 className="text-[#FFD9BE] text-3xl sm:text-4xl font-semibold leading-tight">
          Our Comprehensive Services
        </h1>
        <h1 className="text-[#FFD9BE] text-4xl sm:text-6xl lg:text-7xl font-bold text-center leading-tight">
          Investing Made Simple
        </h1>
 
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8 w-full">
          {[
            { title: "Equity Trading", desc: "Navigate the stock market with confidence. Expert insights guide your decisions." },
            { title: "Derivatives", desc: "Strategize with futures and options. Maximize returns, manage risk effectively." },
            { title: "Mutual Funds", desc: "Diversify your portfolio easily. Curated funds for every investor profile." },
            { title: "IPOs", desc: "Access new opportunities early. Participate in India's growing market." },
          ].map((service, idx) => (
            <div
              key={idx}
              className={`bg-[#325251] p-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300 ${idx === 3 ? "sm:col-span-2 md:col-span-1" : ""}`}
            >
              <h2 className="text-[#FFD9BE] text-2xl font-semibold mb-2">{service.title}</h2>
              <p className="text-gray-300 mb-4">{service.desc}</p>
              <button className="px-5 py-3 border border-[#EF9C82] text-[#FFD9BE] rounded hover:bg-[#EF9C82] hover:text-[#123332] transition">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Market Intelligence Section */}
      <div className="max-w-7xl mx-auto mt-46 px-4 gap-6 flex flex-col ">
        <h2 className="text-[#123332] text-3xl  mb-4 text-center">
          Market Intelligence
        </h2>
        <h3 className="text-[#123332] text-7xl  mb-12 text-center mr-27 ">
          Stay Ahead with <span className="ml-55">Research</span>
        </h3>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-25 ml-16">
          <p className="text-gray-700 text-xl max-w-md md:max-w-lg text-center md:text-left">
            Our dedicated research team provides in-depth analysis. Get daily market reports. Receive actionable trading ideas. Make informed investment decisions.
Access comprehensive sector reports. Benefit from personalized advisory. Stay updated with real-time market news. Never miss an opportunity.
          </p>
          <Image
            src="/jsr2.png"
            alt="Market Intelligence"
            width={500}
            height={300}
            className="rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default Services;
