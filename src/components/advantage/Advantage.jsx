import React from 'react'
 import Image from 'next/image'
const Advantage = () => {
  return (
    <div className='bg-[#123332] h-550 p-25 '>
      <div className='max-w-7xl m-auto flex flex-col justify-center items-center gap-3 '>
        <h1 className='text-[#EF9C82] font-semibold text-lg  tracking-wide'>Why Choose JSR Fintech?</h1>
        <h1 className='text-[#EF9C82] font-semibold text-6xl tracking-wide'>Your <span className='text-[#FC8338]'> Advantage</span>  in the Market</h1>
        <div className="cards grid grid-cols-2 gap-8 mt-5   ">
          <div className="card flex  flex-col rounded-tl-4xl rounded-br-4xl p-5 gap-2 bg-[#325251]  ">
            <h1 className='text-gray-300 text-2xl'>Personalized Support</h1>
            <p className='text-gray-300 text-xl'>Dedicated advisors for your unique needs. Receive tailored investment strategies.</p>
          </div>

          <div className="card flex  flex-col rounded-tl-4xl rounded-br-4xl p-5 gap-2 bg-[#325251] ">
            <h1  className='text-gray-300 text-2xl'>Cutting-Edge Tech</h1>
            <p className='text-gray-300 text-xl'>Seamless trading experience. Advanced platforms for quick execution.</p>
          </div>

          <div className="card flex  flex-col rounded-tl-4xl rounded-br-4xl p-5 gap-2 bg-[#325251] ">
            <h1  className='text-gray-300 text-2xl'>Transparent Dealings</h1>
            <p className='text-gray-300 text-xl'>Clear fees and honest advice. Build trust with complete transparency.</p>
          </div>

          <div className="card flex  flex-col rounded-tl-4xl rounded-br-4xl p-5 gap-2 bg-[#325251] ">
            <h1  className='text-gray-300 text-2xl'>Wealth Creation Focus</h1>
            <p className='text-gray-300 text-xl'>Long-term partnership for lasting prosperity. Grow your capital steadily.</p>
          </div>
        </div>

{/* Our Diverse Clientele/ */}
        <div className='mt-40 max-w-7xl max-auto flex flex-col justify-center items-center gap-10'>
        <h1 className='text-[#EF9C82] font-semibold text-lg  tracking-wide'>Our Diverse Clientele</h1>
        <h1 className='text-[#EF9C82] font-semibold text-6xl tracking-wide'>Serving <span className='text-[#FC8338]'> Every</span> Investor</h1>
    <div className="grid grid-cols-3 gap-8">
  <div className="card flex flex-col  p-5 gap-3 ">
    <h1 className="text-[#EF9C82] text-2xl">Retail Investors</h1>
    <p className="text-gray-300 text-l">
      Start your investment journey. Access easy-to-use platforms. Get essential guidance.
    </p>
    <Image
      src="/jsr3.png"
      alt="Retail Investors"
      width={500}
      height={300}
      className="rounded-lg shadow-md"
    />
  </div>

  <div className="card flex flex-col  p-5 gap-3 ">
    <h1 className="text-[#EF9C82] text-2xl">HNIs & NRIs</h1>
    <p className="text-gray-300 text-x">
      Tailored strategies for high-net-worth. Expert advice for Non-Resident Indians.
    </p>
    <Image
      src="/jsr4.png"
      alt="HNIs & NRIs"
      width={500}
      height={300}
      className="rounded-lg shadow-md"
    />
  </div>

  <div className="card flex flex-col  p-5 gap-3 ">
    <h1 className="text-[#EF9C82] text-2xl">Institutional Clients</h1>
    <p className="text-gray-300 text-x">
      Robust solutions for large entities. Comprehensive brokerage services. Partner for growth and stability.
    </p>
    <Image
      src="/jsr5.png"
      alt="Institutional Clients"
      width={500}
      height={300}
      className="rounded-lg shadow-md"
    />
  </div>
</div>

      </div>

  {/* Missions */}
     {/* Missions */}
<div className="mt-45 max-w-7xl  mx-auto flex flex-col justify-center items-center gap-10">
  <h1 className="text-[#EF9C82] font-semibold text-lg tracking-wide">
    Your Success, Our Mission
  </h1>
  <h1 className="text-[#EF9C82] font-semibold text-6xl tracking-wide">
    Stories of <span className="text-[#FC8338]"> Impact</span>
  </h1>

  <div className=" cards grid grid-cols-3 gap-3 mt-5 ">
    <div className="card flex flex-col p-9 gap-3   border-2 border-[#325251]">
      <p className="text-gray-300 text-xl">
        "JSR Fintech transformed my savings. Their personalized advice led to
        significant growth. Truly a partner in my financial future."
      </p>
      <h2 className="text-[#EF9C82] text-lg font-semibold">
        — Priya Sharma, Retail Investor
      </h2>
    </div>

    <div className="card flex flex-col p-9 gap-3 border-2 border-[#325251]">
      <p className="text-gray-300 text-xl">
        "As an NRI, I needed clear guidance. JSR Fintech provided seamless
        service. Their team understands complex international needs."
      </p>
      <h2 className="text-[#EF9C82] text-lg font-semibold">
        — Rajeev Kumar, NRI Client
      </h2>
    </div>

    <div className="card flex flex-col p-9 gap-3 border-2 border-[#325251]  ">
      <p className="text-gray-300 text-xl">
        "Our institution relies on their research. JSR Fintech delivers
        consistent insights. They are a valuable asset to our portfolio
        management."
      </p>
      <h2 className="text-[#EF9C82] text-lg font-semibold">
        — Aditya Mehta, Institutional Head
      </h2>
    </div>
  </div>
</div>

      </div>





      
      
    </div>
  )
}

export default Advantage
