import React from 'react'
import Image from 'next/image'

const Contact = () => {
  return (
    <div className='bg-[#FC8338] p-20'>
      <div className='max-w-7xl m-auto bg-[#123332] flex flex-col gap-10 justify-center items-center p-20 mt-2'>
        
        {/* Section Title */}
        <h1 className='text-[#EF9C82] font-semibold text-xl tracking-wide'>
          Contact Us
        </h1>
        <h1 className='text-[#EF9C82] font-semibold text-6xl text-center'>
          Connect with <span className='text-[#FC8338]'> JSR Fintech</span>
        </h1>

        {/* Content */}
        <div className='flex max-w-7xl mx-auto items-start gap-10 mt-10'>
          {/* Left Side */}
          <div className='flex-1 flex flex-col gap-5'>
            <h2 className='text-[#EF9C82] text-2xl font-semibold'>Get in Touch</h2>
            <p className='text-gray-300 text-lg'>
              Have questions or need assistance? Our team is here to help you.
            </p>
            <h3 className='text-gray-200 text-lg'>📧 Email: info@jsrfintech.com</h3>
            <h3 className='text-gray-200 text-lg'>📞 Phone: +91 7903983741</h3>
            <p className='text-gray-300 text-lg leading-relaxed'>
              📍 Address: 5th Floor, The Iconic Corenthum, Opposite Electronic City Metro Station Road, 
              Block c, Industrial Area, Sector 62, Noida, Uttar Pradesh 201301
            </p>
          </div>

          {/* Right Side */}
          <div className='flex-1 flex justify-center'>
            <Image
              src="/jsr7.png"
              width={400}
              height={500}
              alt="Contact JSR Fintech"
              className="shadow-md"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
