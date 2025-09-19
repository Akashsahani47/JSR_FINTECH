import React from 'react'

const Openaccount = () => {
  return (
    <div className='bg-[#FC8338] h-280 p-20'>
      <div className='max-w-7xl m-auto bg-[#123332] flex flex-col gap-10 justify-center items-center p-20 mt-2 '>
        
        {/* Section Title */}
        <h1 className='text-[#EF9C82] font-semibold text-xl tracking-wide'>
          Ready to Invest?
        </h1>
        <h1 className='text-[#EF9C82] font-semibold text-7xl text-center'>
          Open Your <span className='text-[#FC8338]'> Account</span> Today
        </h1>

        {/* Content */}
        <div className='cards grid grid-cols-2 gap-9 w-full'>
          {/* Card 1 */}
          <div className="card flex flex-col gap-3 p-6  ">
            <h1 className="text-[#FC8338] text-4xl font-bold">01</h1>
            <hr className="border-[#FC8338] " />
            <h2 className="text-[#EF9C82] text-2xl font-semibold">Fill Online Form</h2>
            <p className="text-gray-300 text-lg">
              Quick and secure application process. Takes just a few minutes.
            </p>
          </div>

          {/* Card 2 */}
          <div className="card flex flex-col gap-3 p-6   ">
            <h1 className="text-[#FC8338] text-4xl font-bold">02</h1>
            <hr className="border-[#FC8338]" />
            <h2 className="text-[#EF9C82] text-2xl font-semibold">Submit Documents</h2>
            <p className="text-gray-300 text-lg">
              Upload required KYC documents easily and securely.
            </p>
          </div>

          {/* Card 3 */}
          <div className="card flex flex-col gap-3 p-6   ">
            <h1 className="text-[#FC8338] text-4xl font-bold">03</h1>
            <hr className="border-[#FC8338] " />
            <h2 className="text-[#EF9C82] text-2xl font-semibold">Verification</h2>
            <p className="text-gray-300 text-lg">
              Our team verifies your details to ensure a smooth onboarding.
            </p>
          </div>

          {/* Card 4 */}
          <div className="card flex flex-col gap-3 p-6   ">
            <h1 className="text-[#FC8338] text-4xl font-bold">04</h1>
            <hr className="border-[#FC8338] " />
            <h2 className="text-[#EF9C82] text-2xl font-semibold">Start Investing</h2>
            <p className="text-gray-300 text-lg">
              Begin your investment journey with expert support from JSR Fintech.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <button className='py-3 px-8 bg-[#f69153] text-white font-semibold rounded-lg hover:bg-[#fc8338] transition '>
          Start Application
        </button>
      </div>
    </div>
  )
}

export default Openaccount
