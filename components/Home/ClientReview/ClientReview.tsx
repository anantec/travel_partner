import React from 'react'
import { FaStar } from 'react-icons/fa'
import SliderReview from './SliderReview'

const ClientReview = () => {
    return (
        <div
            className="pt-20 pb-20 items-center justify-center flex-col bg-[#13357b]"
        >

            <div
                className='w-[80%] mx-auto grid items-center grid-cols-1 lg:grid-cols-2 gap-10'
            >
                {/* text content */}
                <div>
                    <h1
                        className='text-2xl font-semibold text-white'
                    >
                        What our Customer says about us?
                    </h1>
                    <p
                        className="mt-6 text-gray-200"
                    >
                        We trea you as our family not like customer who will satisfy thier need in low hospitality
                        We also choose best for our family and you are the special member of our family
                    </p>

                    {/* rating */}
                    <div
                        className="mt-6 flex items-center space-x-6"
                    >
                        <div>
                            <p
                                className="text-2xl font-bold text-white"
                            >
                                4.88
                            </p>
                            <p
                                className="text-white mask-b-to-gray-200"
                            >OverAll rating</p>
                            <div
                                className="flex items-center"
                            >
                                <FaStar 
                                className="text-white"
                                />
                                <FaStar 
                                className="text-white"
                                />
                                <FaStar 
                                className="text-white"
                                />
                                <FaStar 
                                className="text-white"
                                />
                                <FaStar 
                                className="text-white"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                {/* slider */}
                <div
                className="overflow-hidden"
                >
                    <SliderReview />
                </div>
            </div>
        </div>
    )
}

export default ClientReview