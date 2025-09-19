"use client"
import React from 'react'
import Image from 'next/image'

const Learn = () => {
  return (
    <div className='bg-[#FC8338] h-240 p-20'>
      <div className= 'max-w-7xl m-auto bg-[#123332] h-200  flex flex-col gap-10 justify-center items-center p-20 mt-2 '>
        
        {/* Section Title */}
        <h1 className='text-[#EF9C82] font-semibold text-xl tracking-wide'>
          Learn & Grow
        </h1>
        <h1 className='text-[#EF9C82] font-semibold text-7xl'>
          Knowledge is <span className='text-[#FC8338]'> Power</span>
        </h1>

        {/* Content */}
        <div className='flex max-w-7xl mx-auto items-start gap-10 mt-20'>
          <div className='flex-1 flex flex-col gap-5 justify-start items-start'>
            <p className='text-gray-300 text-xl'>
              Explore our resource library. Find articles, webinars, and guides. Enhance your investment knowledge.
            </p>
            <ul className='list-disc list-inside text-gray-300 text-lg space-y-2'>
              <li>Market trends explained</li>
              <li>Investment strategies simplified</li>
              <li>Financial planning insights</li>
            </ul>
          </div>

          <div className='flex-1 flex justify-center'>
            <Image
              src="/jsr6.png"
              width={400}
              height={500}
              alt="Knowledge Library"
              className="rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Learn
